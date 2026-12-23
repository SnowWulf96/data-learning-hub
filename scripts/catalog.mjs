import {writeFile} from 'node:fs/promises';
import {courses,paths} from '../catalog-source.js';
const catalog=[];
for(const definition of courses){
 const repository=new URL(`../../${definition.slug}/`,import.meta.url);
 const {course}=await import(new URL('course.js',repository));
 const {modules,lessons}=await import(new URL('curriculum.js',repository));
 const {concepts}=await import(new URL('concepts.js',repository));
 const {termsFor}=await import(new URL('learning-notes.js',repository));
 catalog.push({...definition,storageKey:course.storageKey,requirementsNotice:course.requirementsNotice || 'Browser exercises run locally. See individual lessons for external lab requirements.',runtime:course.runtime || 'browser',url:`https://snowwulf96.github.io/${definition.slug}/`,modules:modules.length,concepts:concepts.map(c=>({id:c.id,title:c.title,lesson:c.lessons?.[0]||lessons.find(l=>termsFor(l).some(t=>t.id===c.id))?.id})),lessons:lessons.map(({id,title,moduleTitle})=>({id,title,moduleTitle}))});
}
await writeFile(new URL('../catalog.js',import.meta.url),`// Generated from the checked course sources.\nexport const catalog=${JSON.stringify(catalog,null,2)};\nexport const paths=${JSON.stringify(paths,null,2)};\n`);
console.log(`Catalogued ${catalog.length} courses and ${catalog.reduce((sum,c)=>sum+c.lessons.length,0)} lessons.`);
