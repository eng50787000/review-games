// كل قسم = بنت/صف. لإضافة مادة: حط مجلد اللعبة داخل مجلد الصف، وزيد سطر في subjects.
const SECTIONS=[
  {dir:'grade1',title:'الصف الأول',color:'#12607f',subjects:[
    {dir:'math2',title:'الرياضيات، الفصل الثاني',game:'طريق الأعداد',color:'#12607f'},
    {dir:'english2',title:'الإنجليزي، الفصل الثاني',game:'طريق الكلمات',color:'#17703f'},
    {dir:'science2',title:'العلوم، الفصل الثاني',game:'طريق الاكتشاف',color:'#0b625c'},
    {dir:'islamic2',title:'الإسلامية، الفصل الثاني',game:'طريق الخير',color:'#5b3a8c'}]},
  {dir:'grade4',title:'الصف الرابع',color:'#0c7f95',subjects:[
    {dir:'english',title:'الإنجليزي',game:'مغامرة الإنجليزي',color:'#0c7f95'},
    {dir:'math2',title:'الرياضيات، الفصل الثاني',game:'قطار الأرقام',color:'#24407a'},
    {dir:'english2',title:'الإنجليزي، الفصل الثاني',game:'مغامرة الإنجليزي ٢',color:'#2b2f6b'},
    {dir:'science2',title:'العلوم، الفصل الثاني',game:'روبوت المختبر',color:'#0f5c6e'},
    {dir:'islamic2',title:'الإسلامية، الفصل الثاني',game:'فانوس المعرفة',color:'#0e5a52'}]},
  {dir:'grade7',title:'الصف السابع',color:'#8a5210',subjects:[
    {dir:'social',title:'الاجتماعيات',game:'رحلة الوطن العربي',color:'#8a5210'},
    {dir:'science2',title:'العلوم، الفصل الثاني',game:'مختبر الاكتشاف',color:'#176a43'},
    {dir:'math2',title:'الرياضيات، الفصل الثاني',game:'مدينة الأرقام',color:'#123f5c'},
    {dir:'english2',title:'الإنجليزي، الفصل الثاني',game:'رحلة الكلمات',color:'#0c4a56'},
    {dir:'islamic2',title:'الإسلامية، الفصل الثاني',game:'قافلة الخير',color:'#14463c'}]},
  {dir:'grade9',title:'الصف التاسع',color:'#0b5a5a',subjects:[
    {dir:'islamic',title:'الإسلامية',game:'مراجعة الإسلامية',color:'#0b5a5a'},
    {dir:'social',title:'الاجتماعيات',game:'مراجعة الاجتماعيات',color:'#1b4d70'},
    {dir:'science2',title:'العلوم، الفصل الثاني',game:'رحلة المستكشف',color:'#26306b'},
    {dir:'math2',title:'الرياضيات، الفصل الثاني',game:'مدينة المهندس',color:'#0f4c5c'},
    {dir:'english2',title:'الإنجليزي، الفصل الثاني',game:'سيارة الأخبار',color:'#3b2a5c'},
    {dir:'islamic2',title:'الإسلامية، الفصل الثاني',game:'سفينة العلم',color:'#5b2333'}]}
];
{
  const here=document.body.dataset.section,main=document.querySelector('main');
  const card=(href,color,title,sub)=>{const a=document.createElement('a'),s=document.createElement('small');a.href=href;a.style.background=color;a.textContent=title;s.textContent=sub;a.append(s);main.append(a)};
  if(here){const x=SECTIONS.find(s=>s.dir==here);document.title=x.title;document.querySelector('h1').textContent='مواد '+x.title;x.subjects.forEach(s=>card(s.dir+'/',s.color,s.title,s.game))}
  else SECTIONS.forEach(s=>card(s.dir+'/',s.color,s.title,s.subjects.map(x=>x.title).join('، ')));
  for(const [d,t] of [['results/','الدرجات والهدايا'],['exam/','اختبار ولي الأمر']]){const a=document.createElement('a');a.href=(here?'../':'')+d;a.textContent=t;a.className='res';document.querySelector('header').append(a)}
}
