// بنك أسئلة الاختبار: يقرا ملفات الأسئلة نفسها اللي بالألعاب، فأي تصليح هناك يوصل هني.
// مادة جديدة بنفس شكل ألعاب سابع وتاسع؟ زيد سطر في SUBJ وبس.
const AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},uniq=a=>[...new Set(a)];
const SUBJ={
 'grade4/english':{grade:'grade4',g:'الصف الرابع',t:'الإنجليزي',c:'#0c7f95',files:['grade4/english/data.js']},
 'grade7/social':{grade:'grade7',g:'الصف السابع',t:'الاجتماعيات',c:'#8a5210',files:['grade7/social/data.js','grade7/social/map-data.js','grade7/social/art.js','stages/draw.js','grade7/social/world.js']},
 'grade9/islamic':{grade:'grade9',g:'الصف التاسع',t:'الإسلامية',c:'#0b5a5a',files:['grade9/islamic/data.js','grade9/islamic/setup.js','stages/draw.js','grade9/islamic/world.js']},
 'grade9/social':{grade:'grade9',g:'الصف التاسع',t:'الاجتماعيات',c:'#1b4d70',files:['grade9/social/data.js','grade9/social/art.js','grade9/social/setup.js','stages/draw.js','grade9/social/world.js']}
};
// ألعاب الفصل الثاني: كلها بنفس الملفات. إنجليزي = جمل التصويب من اليسار
for(const [grade,g,L] of [['grade4','الصف الرابع',[['math2','الرياضيات','#24407a'],['english2','الإنجليزي','#2b2f6b'],['science2','العلوم','#0f5c6e'],['islamic2','الإسلامية','#0e5a52']]],['grade7','الصف السابع',[['science2','العلوم','#176a43'],['math2','الرياضيات','#123f5c'],['english2','الإنجليزي','#0c4a56'],['islamic2','الإسلامية','#14463c']]],['grade9','الصف التاسع',[['science2','العلوم','#26306b'],['math2','الرياضيات','#0f4c5c'],['english2','الإنجليزي','#3b2a5c'],['islamic2','الإسلامية','#5b2333']]]])
 for(const [d,t,c] of L){const f=grade+'/'+d;SUBJ[f]={grade,g,t:t+'، الفصل الثاني',c,en:d=='english2',files:[f+'/data.js',f+'/art.js',f+'/setup.js','stages/draw.js',f+'/world.js']}}
const LISTS=['UNITS','TF','MCQ','WHO','TERMS','FIX','RULE','LINK','PICQ','MAPQ','SORT','ORDER','WORLD','GAME','MAP','art','WORDS','GRAMMAR','READ','COMBINE'],BANKS={};
// كل مادة تنفتح داخل دالة لحالها، لأن أسماء المتغيرات نفسها بكل المواد
async function loadBank(sub){if(BANKS[sub])return BANKS[sub];
 const src=await Promise.all(SUBJ[sub].files.map(async f=>{const r=await fetch('../'+f);if(!r.ok)throw Error(f+' '+r.status);return r.text()}));
 const s=document.createElement('script');s.textContent=`window.__bank=(()=>{${src.join('\n;')}\n;return{${LISTS.map(k=>`${k}:typeof ${k}=='undefined'?null:${k}`).join(',')}}})()`;
 window.__bank=null;document.head.append(s);s.remove();const d=window.__bank;delete window.__bank;if(!d)throw Error('bank '+sub);
 return BANKS[sub]=sub=='grade4/english'?english(d):arabic(d,SUBJ[sub].en)}
// ---- سابع وتاسع. رقم السؤال هو نفسه رقمه باللعبة
// الدرس المحذوف بملف locks.js ما يطلع بالاختيارات ولا بالأسئلة
function arabic(d,en){const L=k=>d[k]||[],B=[],W=d.WORLD,GM=d.GAME||{},who=GM.who||'الشخصيات',LK=(typeof LOCKS!='undefined'&&LOCKS[GM.key])||[],cut=(u,i)=>LK.includes(u+'-'+(i+1));
 const add=(id,u,p,x)=>{const b={id,u,p,...x};const o=W.lesson&&W.lesson(b);let i=0;if(o!=null)i=o;else W.lessons[u].forEach((s,j)=>{if(parseInt(p)>=s)i=j});b.l=i;if(GM.src)b.src=GM.src;if(!cut(u,i))B.push(b)};
 L('TF').forEach((q,i)=>add('n'+i,q[0],q[4],{k:'صح أو خطأ',ty:'tf',q:q[1],a:q[2]?'صح':'خطأ',o:['صح','خطأ'],note:q[3]}));
 L('RULE').forEach((q,i)=>add('r'+i,q[0],q[4],{k:'الحكم',ty:'tf',q:q[1],a:q[2],o:['يجوز','لا يجوز'],note:q[3]}));
 L('MCQ').forEach((q,i)=>add('m'+i,q[0],q[6],{k:'اختيار',ty:'mcq',q:q[1],a:q[2],w:q.slice(3,6).filter(Boolean)}));
 L('WHO').forEach((q,i)=>add('w'+i,q[0],q[6],{k:who,ty:'mcq',q:q[1],a:q[2],w:q.slice(3,6).filter(Boolean)}));
 L('TERMS').forEach((q,i)=>add('t'+i,q[0],q[3],{k:'المصطلح',ty:'mcq',q:q[2],a:q[1],get w(){return sh(uniq(L('TERMS').filter(x=>x[0]==q[0]).map(x=>x[1])).filter(x=>x!=q[1])).slice(0,3)}}));
 L('FIX').forEach((q,i)=>add('f'+i,q[0],q[7],{k:'التصويب',ty:'mcq',en,h:'الكلمة الصحيحة بدل ما تحته خط:',q:`${q[1]}${/ و$/.test(q[1])?'':' '}<u>${q[2]}</u>${q[3]=='.'?'':' '}${q[3]}`,a:q[4],w:[q[5],q[6]]}));
 L('LINK').forEach((q,i)=>add('l'+i,q[0],q[5],{k:'الرابط المشترك',ty:'mcq',h:'شنو الرابط بينهم؟',q:q[1],a:q[2],w:[q[3],q[4]]}));
 L('PICQ').forEach((q,i)=>add('p'+i,q[0],q[6],{k:'صورة',ty:'mcq',q:q[7]||'شنو تمثل هالرسمة؟',art:()=>d.art(q[1],'artb'),a:q[2],w:q.slice(3,6).filter(Boolean)}));
 if(d.MAP){const m=mapKit(d.MAP,d.MAPQ);d.MAPQ.forEach((q,i)=>add('g'+i,q[0],q[3],{k:'الخريطة',ty:'map',h:'الرقم اللي يدل على:',q:q[2],a:q[2],pins:()=>m(q[1])}))}
 L('SORT').forEach((q,i)=>add('s'+i,q.u,q.p,{k:'التوصيل',ty:'match',q:q.t,r:q.r}));
 L('ORDER').forEach((q,i)=>add('o'+i,q.u,q.p,{k:'الترتيب',ty:'order',q:q.t,r:q.r}));
 return{B,seq:'nrmwtflpgso',T:Object.keys(d.UNITS).map(u=>({u:+u,t:(GM.ord?`الوحدة ${GM.ord[u]}: `:'')+d.UNITS[u].t,
  L:d.UNITS[u].L.reduce((a,l,i)=>{if(!cut(u,i))a[i]=l;return a},[])})).filter(t=>t.L.length)}}
// ---- رابع إنجليزي: كل وحدة كلمات وقواعد وقطعة، والإملاء لحاله
function english(d){const B=[],en=1,cap=(s,o)=>/^_|Arabian _|_ Day\b/.test(s)?o[0].toUpperCase()+o.slice(1):o,blank=s=>s.replace('_','<u class="b">&nbsp;</u>').replace('</u> .','</u>.');
 for(const u of [1,2,3,4]){d.WORDS[u].forEach(w=>B.push({id:'w:'+w.w,u,l:0,k:'الكلمات',ty:'mcq',en,q:blank(w.s),a:cap(w.s,w.w),w:w.d.map(x=>cap(w.s,x)),note:`${w.w} = ${w.ar}`}));
  d.GRAMMAR[u].forEach((g,i)=>B.push({id:'g:'+u+':'+i,u,l:1,k:'القواعد',ty:'mcq',en,q:blank(g.q),a:g.o[0],w:g.o.slice(1),note:g.why}))}
 d.READ.forEach(r=>r.q.forEach((q,i)=>B.push({id:'r:'+r.u+':'+i,u:r.u,l:2,k:'القطعة',ty:'mcq',en,pass:r.p,q:blank(q[0]),a:q[1][0],w:q[1].slice(1),note:q[3]})));
 d.COMBINE.forEach(c=>B.push({id:'c:'+c[2],u:5,l:0,k:'الإملاء',ty:'type',en,h:'تركيب الكلمتين مع بعض:',q:`${c[0]} + ${c[1]} = ?`,a:c[2],note:c[3]}));
 return{B,seq:'wrgc',T:[1,2,3,4].map(u=>({u,t:`الوحدة ${AR(u)}: ${d.UNITS[u].ar}`,L:['الكلمات','القواعد','القطعة']})).concat({u:5,t:'الإملاء',L:['تركيب الكلمة (Combine)']})}}
// ---- الخريطة: نفس رسم لعبة سابع (grade7/social/play.js)
function mapKit(MAP,MAPQ){
 const rp=k=>{const q=MAP.R[k].match(/[\d.]+ [\d.]+/g).map(s=>s.split(' ').map(Number));return /A$/.test(k)?q.reduce((s,a)=>[s[0]+a[0]/q.length,s[1]+a[1]/q.length],[0,0]):q[q.length>>1]};
 const pos=k=>k=='eq'?[560,MAP.eq]:k=='km'?[772,603]:MAP.P[k]||(MAP.ar[k]?MAP.ar[k].c:rp(k));
 const box=ks=>{const p=ks.map(pos),X=p.map(a=>a[0]),Y=p.map(a=>a[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),w=Math.min(1000,Math.max(x1-x0+170,(y1-y0+150)*1.45,480)),h=Math.min(648,w/1.45);return[Math.max(0,Math.min(1000-w,(x0+x1)/2-w/2)),Math.max(0,Math.min(648-h,(y0+y1)/2-h/2)),w,h]};
 const put=(k,v)=>{const z=v[2]/360,r=16.5*z,p=pos(k);return[Math.min(v[0]+v[2]-r,Math.max(v[0]+r,p[0])),Math.min(v[1]+v[3]-r,Math.max(v[1]+r,p[1]))]};
 const clash=ks=>{const v=box(ks),d=31*v[2]/360,P=ks.map(k=>put(k,v));return P.some((a,i)=>P.some((b,j)=>j<i&&Math.hypot(a[0]-b[0],a[1]-b[1])<d))};
 const near=(a,b,d)=>{const p=pos(a),q=pos(b);return Math.hypot(p[0]-q[0],p[1]-q[1])<d};
 const TIE=['so eq','nile sd','nile kushA','sd kushA','nile cairo','ly hayat','kw kazma','rafid baghdad','ps nabatA'],tie=(a,b)=>TIE.includes(a+' '+b)||TIE.includes(b+' '+a),ty=k=>MAP.ar[k]?1:0;
 const one=key=>{const out=[key];for(const q of sh(MAPQ.filter(q=>q[1]!=key)).sort((x,y)=>(ty(x[1])!=ty(key))-(ty(y[1])!=ty(key)))){if(out.length>=4)break;if(out.every(k=>k!=q[1]&&!near(k,q[1],70)&&!tie(k,q[1])))out.push(q[1])}return sh(out)};
 const draw=ks=>{const v=box(ks),z=v[2]/360;let o='';
  if(ks.includes('eq'))o+=`<path d="M0 ${MAP.eq}H1000" stroke="#b3342a" stroke-width="${2.4*z}" stroke-dasharray="${8*z} ${5*z}"/>`;if(ks.includes('dz'))o+=`<path d="M${MAP.gr} 0V648" stroke="#1d4f7c" stroke-width="${2*z}" stroke-dasharray="${3*z} ${5*z}" opacity=".6"/>`;
  for(const k of ks){if(k=='nile'||k=='rafid')o+=(k=='nile'?['nile']:['tigris','euph']).map(r=>`<path d="${MAP.R[r]}" fill="none" stroke="#2b78b8" stroke-width="${2.6*z}" stroke-linejoin="round"/>`).join('');if(/A$/.test(k))o+=`<path d="${MAP.R[k]}" fill="#b3342a55" stroke="#b3342a" stroke-width="${1.2*z}"/>`}
  const land=`<path d="${MAP.land}" fill="#e6dec9"/>`+Object.entries(MAP.ar).map(([k,a])=>`<path d="${a.d}" fill="${ks.includes(k)&&!MAP.P[k]?'#dba84a':'#f0dcae'}" stroke="#fffaf0" stroke-width="1.8"/>`).join('');
  return`<div class="mapw"><svg viewBox="${v.map(x=>x.toFixed(1)).join(' ')}" role="img" aria-label="خريطة الوطن العربي وعليها أرقام">${land}${o}${ks.map((k,i)=>{const p=put(k,v);return`<g class="pin" data-i="${i}" transform="translate(${p[0]} ${p[1]}) scale(${z})"><circle r="22" fill="transparent"/><circle class="d" r="14.5" fill="#2b2118" stroke="#fff" stroke-width="2.4"/><text y="6" text-anchor="middle" font-family="Alx" font-weight="800" font-size="16" fill="#fff">${AR(i+1)}</text></g>`}).join('')}</svg></div>`};
 return key=>{let ks,n=0;do ks=one(key);while(clash(ks)&&n++<40);return{svg:draw(ks),names:ks.map(k=>MAPQ.find(q=>q[1]==k)[2]),a:ks.indexOf(key)}}}
// ---- اختيار الأسئلة: نفس العدد تقريباً من كل موضوع، ومن أنواع مختلفة، بدون تكرار نفس الجواب إذا قدرنا
const inTopics=(bank,tp)=>bank.B.filter(b=>tp.includes(b.u+'-'+b.l));
function build(bank,tp,n){const pool=inTopics(bank,tp);n=Math.min(n,pool.length);const out=[],used=new Set(),count={},lim={match:Math.ceil(n*.15),order:Math.ceil(n*.1),map:3},key=b=>b.ty=='tf'||!b.a?b.id:b.a;
 const Q=sh(tp).map(t=>{const by={};sh(pool.filter(b=>b.u+'-'+b.l==t)).forEach(b=>(by[b.id[0]]=by[b.id[0]]||[]).push(b));const G=sh(Object.values(by)),l=[];while(G.some(g=>g.length))G.forEach(g=>g.length&&l.push(g.pop()));return l});
 for(const strict of [1,0])for(let go=1;go&&out.length<n;){go=0;for(const l of Q){if(out.length>=n)break;const i=l.findIndex(b=>!strict||(!used.has(key(b))&&(count[b.ty]||0)<(lim[b.ty]||1e3)));if(i<0)continue;const b=l.splice(i,1)[0];used.add(key(b));count[b.ty]=(count[b.ty]||0)+1;out.push(b);go=1}}
 return out.sort((a,b)=>bank.seq.indexOf(a.id[0])-bank.seq.indexOf(b.id[0])||(a.pass&&b.pass?a.u-b.u:0)).map(freeze)}
// نسخة ثابتة من السؤال: الترتيب والخيارات ما تتغير لو انفتحت الصفحة مرة ثانية
function freeze(b){const q={id:b.id,ty:b.ty,k:b.k,q:b.q,p:b.p};for(const k of ['h','en','pass','note','src'])if(b[k])q[k]=b[k];if(b.art)q.art=b.art();
 if(b.ty=='mcq'){q.o=sh([b.a,...b.w]);q.a=b.a}else if(b.ty=='tf'){q.o=b.o;q.a=b.a}else if(b.ty=='type')q.a=b.a;
 else if(b.ty=='map'){const m=b.pins();q.art=m.svg;q.o=m.names;q.o[m.a]=q.a=b.a}
 else if(b.ty=='match'){q.r=b.r;q.L=sh(b.r.map(x=>x[0]));q.R=sh(b.r.map(x=>x[1]))}
 else if(b.ty=='order'){q.r=b.r;do q.o=sh(b.r);while(q.o.join()==b.r.join())}
 return q}
// ---- التصحيح: من ٠ إلى ١. التوصيل والترتيب لهم جزء من الدرجة
const norm=s=>String(s).trim().toLowerCase();
function mark(q,a){if(a==null)return 0;if(q.ty=='match')return q.L.filter((l,i)=>q.r.find(x=>x[0]==l)[1]==q.R[a[i]]).length/q.L.length;if(q.ty=='order')return q.r.filter((x,i)=>q.o[a[i]]==x).length/q.r.length;if(q.ty=='type')return norm(a)==norm(q.a)?1:0;return q.o[a]==q.a?1:0}
const rightOf=q=>q.ty=='match'?q.L.map(l=>l+' ← '+q.r.find(x=>x[0]==l)[1]).join('، '):q.ty=='order'?q.r.join(' ← '):q.a;
const gaveOf=(q,a)=>q.ty=='match'?q.L.map((l,i)=>l+' ← '+q.R[a[i]]).join('، '):q.ty=='order'?a.map(i=>q.o[i]).join(' ← '):q.ty=='type'?String(a):q.o[a];
if(typeof module!='undefined')module.exports={SUBJ,LISTS,arabic,english,build,mark,inTopics,rightOf,gaveOf};
