// نظام المتابعة: يقرا تقدم اللعبة من حفظها، ويحسب النقاط والأوسمة. اللعبة نفسها ما تتأثر لو صار خطأ هني.
// لعبة جديدة؟ عرّف window.TRACK_GAME قبل هالملف بنفس شكل ADAPTERS تحت (key, max, units, read).
const Follow=(()=>{
const KEY='follow1',GKEY='follow1-gifts',FKEY='follow1-family';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const day=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
// كل لعبة: units = أسماء المراحل وعدد أسئلتها، read = الأسئلة المحلولة صح {رقم السؤال: رقم المرحلة}
// ألعاب grade9/game/engine.js كلها بنفس الشكل
const engine9=(key,title)=>({key,title,max:typeof GAME=='undefined'?50:GAME.exam?GAME.total||50:0,units:()=>US.map(u=>({t:UNITS[u].t,n:B.filter(b=>b.u==u).length})),
 read:s=>{const ok={};for(const id in s.ok||{})if(byId[id])ok[id]=US.indexOf(byId[id].u);return{ok,wrong:Object.keys(s.bad||{}).filter(i=>byId[i]).length,cut:typeof LKQ=='undefined'?[]:LKQ}}});
const ADAPTERS={
 'grade4/english':{key:'adv1',title:'الإنجليزي',max:25,
  units:()=>[1,2,3,4].map(u=>({t:UNITS[u].ar,n:WORDS[u].length+GRAMMAR[u].length+1})).concat({t:'الإملاء',n:COMBINE.length}),
  read:s=>{const ok={};for(const id in s.m||{}){const [t,a]=id.split(':');const u=t=='w'?[1,2,3,4].find(u=>WORDS[u].some(w=>w.w==a)):t=='g'?+a:t=='c'?5:0;if(u)ok[id]=u-1}
   for(const u of [1,2,3,4])if(((s.g||{})[u+'read']||0)>=2)ok['r:'+u]=u-1;return{ok,wrong:Object.keys(s.w||{}).length}}},
 'grade7/social':{key:'watan7',title:'الاجتماعيات',max:50,
  units:()=>[1,2,3,4].map(u=>({t:UNITS[u].t,n:B.filter(b=>b.u==u).length})),
  read:s=>{const ok={};for(const id in s.ok||{})if(byId[id])ok[id]=byId[id].u-1;return{ok,wrong:Object.keys(s.bad||{}).filter(i=>byId[i]).length}}},
 'grade1/math2':engine9('math1b','الرياضيات، الفصل الثاني'),'grade1/english2':engine9('eng1b','الإنجليزي، الفصل الثاني'),'grade1/science2':engine9('sci1b','العلوم، الفصل الثاني'),'grade1/islamic2':engine9('islam1b','الإسلامية، الفصل الثاني'),'grade4/math2':engine9('math4b','الرياضيات، الفصل الثاني'),'grade4/english2':engine9('eng4b','الإنجليزي، الفصل الثاني'),'grade4/science2':engine9('sci4b','العلوم، الفصل الثاني'),'grade4/islamic2':engine9('isl4b','الإسلامية، الفصل الثاني'),'grade7/science2':engine9('sci7b','العلوم، الفصل الثاني'),'grade7/math2':engine9('math7b','الرياضيات، الفصل الثاني'),'grade7/english2':engine9('eng7b','الإنجليزي، الفصل الثاني'),'grade7/islamic2':engine9('islam7b','الإسلامية، الفصل الثاني'),'grade9/islamic':engine9('islam9','الإسلامية'),'grade9/social':engine9('social9','الاجتماعيات'),'grade9/science2':engine9('sci9b','العلوم، الفصل الثاني'),'grade9/math2':engine9('math9b','الرياضيات، الفصل الثاني'),'grade9/english2':engine9('eng9b','الإنجليزي، الفصل الثاني'),'grade9/islamic2':engine9('isl9b','الإسلامية، الفصل الثاني')
};
const empty=()=>({title:'',max:0,units:[],earned:{},exams:[],best:0,wrong:0,last:0,days:{}});
const pct=g=>g.max?Math.round(g.best/g.max*100):0;
// النقاط: نقطة لكل سؤال ينحل صح أول مرة + نسبة أحسن درجة بالاختبار. الإعادة ما تزيد شي.
const gamePoints=g=>Object.keys(g.earned).length+pct(g);
const gradePoints=G=>Object.values(G||{}).reduce((a,g)=>a+gamePoints(g),0);
const prog=(g,i)=>{const n=g.units[i].n;return n?Math.min(100,Math.round(Object.values(g.earned).filter(u=>u==i).length/n*100)):0};
const MEDALS=[[100,'ذهبي','#f5b400'],[80,'فضي','#a9b1c4'],[50,'برونزي','#c77b3c']];
const medal=p=>MEDALS.find(m=>p>=m[0]);
const mergeGame=(a,b)=>{if(!a)return b;if(!b)return a;const n=b.last>a.last?b:a,ex={};[...a.exams,...b.exams].forEach(e=>ex[e[0]]=Math.max(ex[e[0]]??-1,e[1]));
 const days={...a.days};for(const d in b.days)days[d]=Math.max(days[d]||0,b.days[d]);
 return{...n,earned:{...a.earned,...b.earned},exams:Object.entries(ex).map(([t,s])=>[+t,s]).sort((x,y)=>x[0]-y[0]).slice(-40),best:Math.max(a.best,b.best),days}};
const mergeGrade=(a={},b={})=>{const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=mergeGame(a[k],b[k]);return o};
// الأونلاين
const C=typeof FOLLOW_CLOUD=='undefined'?{}:FOLLOW_CLOUD,cloud=()=>!!(C.project&&C.key),family=()=>cloud()?localStorage.getItem(FKEY)||'':'';
const url=q=>`${C.base}/projects/${C.project}/databases/(default)/documents/families/${family()}?key=${C.key}${q||''}`;
const pull=async()=>{if(!family())return null;const r=await fetch(url(),{cache:'no-store'});if(r.status==404)return{};if(!r.ok)throw Error('pull '+r.status);const f=(await r.json()).fields||{},o={};for(const k in f)try{o[k]=JSON.parse(f[k].stringValue)}catch(e){}return o};
const push=async(k,v)=>{if(!family())return;const r=await fetch(url('&updateMask.fieldPaths='+k),{method:'PATCH',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:{[k]:{stringValue:JSON.stringify(v)}}})});if(!r.ok)throw Error('push '+r.status)};
const all=()=>load(KEY,{}),gifts=()=>load(GKEY,{at:0,pin:'',list:[]});
let synced=0;const sync=async only=>{const c=await pull();if(!c)return;const A=all();
 for(const k of new Set([...Object.keys(A),...Object.keys(c)])){if(!/^grade\d+$/.test(k))continue;A[k]=mergeGrade(A[k],c[k]);if((!only||only==k)&&JSON.stringify(A[k])!=JSON.stringify(c[k]))await push(k,A[k])}
 const L=all();for(const k in L)A[k]=mergeGrade(L[k],A[k]);put(KEY,A);synced=1;const g=gifts();if(c.gifts&&c.gifts.at>g.at)put(GKEY,c.gifts);else if(g.at>(c.gifts?c.gifts.at:0))await push('gifts',g)};
const saveGifts=g=>{g.at=Date.now();put(GKEY,g);return sync().catch(()=>{})};
const toast=t=>{const e=document.createElement('div');e.setAttribute('role','status');e.textContent=t;e.style.cssText='position:fixed;inset-inline:16px;bottom:max(16px,env(safe-area-inset-bottom));z-index:99;margin:auto;max-width:420px;padding:14px 18px;border-radius:16px;background:#1f2340;color:#fff;font-weight:800;text-align:center;pointer-events:none';document.body.append(e);setTimeout(()=>e.remove(),4500)};
// داخل صفحة اللعبة
const seg=location.pathname.split('/').filter(x=>x&&x!='index.html').slice(-2),id=seg.join('/'),AD=window.TRACK_GAME||ADAPTERS[id];
if(AD){
 const grade=seg[0];let timer,sent;
 const absorb=()=>{try{const s=load(AD.key,null),A=all(),G=A[grade]=A[grade]||{};if(!s){if(!G[id]){G[id]=Object.assign(empty(),{title:AD.title,max:AD.max,units:AD.units()});put(KEY,A)}return}const isNew=!G[id],g=G[id]=Object.assign(empty(),G[id]),before=JSON.stringify(g),p0=gradePoints(G),m0=g.units.map((_,i)=>(medal(prog(g,i))||[0])[0]);
  g.title=AD.title;g.max=AD.max;g.units=AD.units();const r=AD.read(s);Object.assign(g.earned,r.ok);(r.cut||[]).forEach(q=>delete g.earned[q]);g.wrong=r.wrong;
  g.best=Math.max(g.best,s.best||0);const ex=Object.fromEntries(g.exams);(s.xs||[]).forEach(e=>ex[e[0]]=e[1]);g.exams=Object.entries(ex).map(([t,x])=>[+t,x]).sort((a,b)=>a[0]-b[0]).slice(-40);
  if(JSON.stringify(g)==before)return;const p1=gradePoints(G);g.last=Date.now();
  if(!isNew){const d=day(g.last);g.days[d]=(g.days[d]||0)+Math.max(0,p1-p0);const old=Object.keys(g.days).sort().slice(0,-60);old.forEach(k=>delete g.days[k]);
   const gift=gifts().list.find(x=>x.grade==grade&&!x.given&&p0<x.pts&&p1>=x.pts);const i=g.units.findIndex((u,i)=>(medal(prog(g,i))||[0])[0]>(m0[i]||0));
   if(gift)toast('🎁 وصلنا للهدية: '+(gift.surprise?'مفاجأة':gift.name));else if(i>=0)toast(`🏅 وسام ${medal(prog(g,i))[1]}: ${g.units[i].t}`)}
  put(KEY,A);clearTimeout(sent);sent=setTimeout(()=>sync(grade).catch(()=>{}),3000)}catch(e){console.warn('follow',e)}};
 const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(k==AD.key){clearTimeout(timer);timer=setTimeout(absorb,400)}};
 addEventListener('pagehide',()=>{absorb();if(family()&&synced)push(grade,all()[grade]).catch(()=>{})});
 sync(grade).catch(()=>{}).then(absorb);
}
return{all,gifts,saveGifts,sync,cloud,family,setFamily:c=>localStorage.setItem(FKEY,c),gamePoints,gradePoints,pct,prog,medal,day,MEDALS};
})();
