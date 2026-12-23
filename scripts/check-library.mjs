import {access,readFile,writeFile,readdir} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {courses} from '../catalog-source.js';

const strict=process.argv.includes('--strict');
const results=[];const missing=[];
function run(command,args,cwd){const result=spawnSync(command,args,{cwd,env:process.env,encoding:'utf8',timeout:180_000,maxBuffer:5*1024*1024});if(result.error)throw result.error;if(result.status!==0)throw new Error(`${cwd}: ${command} ${args.join(' ')} failed\n${result.stdout}\n${result.stderr}`);return result.stdout;}
for(const definition of courses){
 const root=new URL(`../../${definition.slug}/`,import.meta.url);
 try{await access(new URL('curriculum.js',root));}catch{missing.push(definition.slug);continue;}
 const directory=fileURLToPath(root);const {course}=await import(new URL('course.js',root));const curriculum=await import(new URL('curriculum.js',root));
 const nodeOutput=run(process.execPath,['--test'],directory);
 const executionOutput=run(process.execPath,[course.runtime==='powershell'?'scripts/check-powershell.mjs':course.runtime==='scenario'?'scripts/check-scenarios.mjs':'scripts/check-python.mjs'],directory);
 const buildOutput=run(process.execPath,['scripts/build.mjs'],directory);
 const passed=Number(nodeOutput.match(/# pass (\d+)/)?.[1]||0);const executionChecks=Number(executionOutput.match(/(\d+) (?:execution|native PowerShell) checks passed/)?.[1]||0);
 if(passed<5||executionChecks<curriculum.lessons.length*3)throw new Error('Incomplete check report for '+definition.slug);
 const sourceHash=createHash('sha256').update(await readFile(new URL('curriculum.js',root))).digest('hex');
 const fileHashes={};for(const file of (await readdir(root)).filter(file=>/\.(js|html|css)$/.test(file)))fileHashes[file]=createHash('sha256').update((await readFile(new URL(file,root),'utf8')).replaceAll('\r\n','\n')).digest('hex');
 const result={slug:definition.slug,lessons:curriculum.lessons.length,modules:curriculum.modules.length,nodeTests:passed,executionChecks,sourceHash,fileHashes,status:'passed',runtime:course.runtime==='powershell'?'native PowerShell 7':course.runtime==='scenario'?'browser scenario validator (external labs unexecuted)':process.env.PYODIDE_MODULE?'Pyodide 0.27.7':'native Python/SQLite'};
 await writeFile(new URL('verification.json',root),JSON.stringify(result,null,2)+'\n');results.push(result);
 console.log(`${definition.slug}: ${result.lessons} lessons, ${executionChecks} execution checks, ${passed} engine tests. ${buildOutput.trim()}`);
}
await writeFile(new URL('../verification.json',import.meta.url),JSON.stringify({courses:results,missing},null,2)+'\n');
if(missing.length){console.log('Content still pending: '+missing.join(', '));if(strict)throw new Error('The library is incomplete.');}
console.log(`Verified ${results.length} courses: ${results.reduce((sum,r)=>sum+r.lessons,0)} lessons and ${results.reduce((sum,r)=>sum+r.executionChecks,0)} execution checks.`);
