import {catalog,paths} from './catalog.js';
const $=selector=>document.querySelector(selector);
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let group='All'; let query='';
const searchable=value=>String(value).toLowerCase().replace(/[^a-z0-9]/g,'');
const bySlug=new Map(catalog.map(course=>[course.slug,course]));
function completed(course){try{const value=JSON.parse(localStorage.getItem(course.storageKey));return new Set((value?.completed||[]).filter(id=>course.lessons.some(lesson=>lesson.id===id))).size;}catch{return 0;}}
function renderStats(){const total=catalog.reduce((sum,c)=>sum+c.lessons.length,0);const done=catalog.reduce((sum,c)=>sum+completed(c),0);$('#library-stats').innerHTML=`<span><strong>${catalog.length}</strong> substantial courses</span><span><strong>${total}</strong> lessons to explore</span><span><strong>${done}</strong> completed in this browser</span>`;}
function renderCourses(){
 const lower=searchable(query);
 const matches=catalog.filter(course=>(group==='All'||course.group===group)&&searchable(`${course.title} ${course.description} ${course.topics.join(' ')} ${course.lessons.map(l=>l.title+' '+l.moduleTitle).join(' ')} ${(course.concepts||[]).map(c=>c.title).join(' ')}`).includes(lower));
 $('#search-status').textContent=`${matches.length} ${matches.length===1?'course matches':'courses match'}`;
 $('#course-grid').innerHTML=matches.length?matches.map(course=>{
  const done=completed(course);const matchingLessons=lower?course.lessons.filter(l=>searchable(`${l.title} ${l.moduleTitle}`).includes(lower)).slice(0,3):[];
  const matchingGuides=lower?(course.concepts||[]).filter(c=>searchable(c.title).includes(lower)).slice(0,2):[];
  return `<article class="course-card"><p class="eyebrow">${escape(course.group)}</p><h3><a href="${course.url}">${escape(course.title)}</a></h3><p>${escape(course.description)}</p><details class="course-environment"><summary>Practice environment</summary><p class="small-note">${escape(course.requirementsNotice)}</p></details><div class="course-facts"><span>${course.lessons.length} lessons</span><span>${course.modules} modules</span></div><p class="small-note">${course.prerequisites.length?'Useful first: '+course.prerequisites.map(slug=>`<a href="${bySlug.get(slug).url}">${escape(bySlug.get(slug).title)}</a>`).join(', '):'Start here. No prior course required.'}</p>${matchingLessons.length?`<ul class="matching-lessons">${matchingLessons.map(l=>`<li><a href="${course.url}#/lesson/${l.id}">${escape(l.title)}</a></li>`).join('')}</ul>`:''}${matchingGuides.length?`<ul class="matching-lessons">${matchingGuides.map(c=>`<li><a href="${course.url}#/concept/${c.id}${c.lesson?"?lesson="+c.lesson:""}">Guide: ${escape(c.title)}</a></li>`).join('')}</ul>`:''}<div class="course-progress"><progress value="${done}" max="${course.lessons.length}" aria-label="${escape(course.title)} progress"></progress><span class="small-note">${done} / ${course.lessons.length} complete</span></div><div class="button-row"><a class="button primary" href="${course.url}">Open course</a><a class="text-button" href="https://github.com/SnowWulf96/${course.slug}" target="_blank" rel="noreferrer">GitHub</a></div></article>`;
 }).join(''):'<p class="empty-state">No matches. Try a broader term or choose All courses.</p>';
}
$('#learning-paths').innerHTML=paths.map(path=>`<details class="learning-path"><summary>${escape(path.title)}</summary><p>${escape(path.description)}</p><ol>${path.courses.map(slug=>`<li><a href="${bySlug.get(slug).url}">${escape(bySlug.get(slug).title)}</a></li>`).join('')}</ol></details>`).join('');
$('#course-search').addEventListener('input',event=>{query=event.target.value;renderCourses();});
document.addEventListener('click',event=>{const button=event.target.closest('[data-group]');if(!button)return;group=button.dataset.group;for(const item of document.querySelectorAll('[data-group]'))item.setAttribute('aria-pressed',String(item===button));renderCourses();});
window.addEventListener('focus',()=>{renderStats();renderCourses();});window.addEventListener('storage',()=>{renderStats();renderCourses();});renderStats();renderCourses();
