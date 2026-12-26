// كل قسم = بنت/صف. لإضافة مادة: حط مجلد اللعبة داخل مجلد الصف، وزيد سطر في subjects.
const SECTIONS=[
  {dir:'grade4',title:'الصف الرابع',color:'#0c7f95',subjects:[
    {dir:'english',title:'الإنجليزي',game:'مغامرة الإنجليزي',color:'#0c7f95'}]},
  {dir:'grade7',title:'الصف السابع',color:'#8a5210',subjects:[
    {dir:'social',title:'الاجتماعيات',game:'رحلة الوطن العربي',color:'#8a5210'}]}
];
{
  const here=document.body.dataset.section,main=document.querySelector('main');
  const card=(href,color,title,sub)=>{const a=document.createElement('a'),s=document.createElement('small');a.href=href;a.style.background=color;a.textContent=title;s.textContent=sub;a.append(s);main.append(a)};
  if(here){const x=SECTIONS.find(s=>s.dir==here);document.title=x.title;document.querySelector('h1').textContent='مواد '+x.title;x.subjects.forEach(s=>card(s.dir+'/',s.color,s.title,s.game))}
  else SECTIONS.forEach(s=>card(s.dir+'/',s.color,s.title,s.subjects.map(x=>x.title).join('، ')));
  {const a=document.createElement('a');a.href=(here?'../':'')+'results/';a.textContent='الدرجات والهدايا';a.className='res';document.querySelector('header').append(a)}
}
