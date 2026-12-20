import {mkdir,rm,copyFile} from 'node:fs/promises';
const output=new URL('../dist/',import.meta.url);
await rm(output,{recursive:true,force:true});await mkdir(output,{recursive:true});
for(const file of ['index.html','styles.css','app.js','catalog.js','favicon.svg'])await copyFile(new URL(`../${file}`,import.meta.url),new URL(file,output));
console.log('Built the static learning hub.');
