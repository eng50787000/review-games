// خريطة المراحل المشتركة لألعاب سابع وتاسع. تستخدم WORLD (من world.js) وبيانات اللعبة: UNITS, SUM, VIDS, B, ES, S.
// WORLD.lessons = أول صفحة من كل درس بالكتاب، ومنها يتحدد السؤال تابع لأي درس.
const fm=(a,b)=>WORLD.fem?a:b,NU=Object.keys(UNITS).map(Number),ORDU=(typeof GAME!='undefined'&&GAME.ord)||['','الأولى','الثانية','الثالثة','الرابعة','الخامسة'];
const lesOf=b=>{const o=WORLD.lesson&&WORLD.lesson(b);if(o!=null)return o;const p=parseInt(b.p),l=WORLD.lessons[b.u];let i=0;l.forEach((s,j)=>{if(p>=s)i=j});return i};
// ---- قفل الدروس المحذوفة (locks.js): الدرس المقفول يبين بالخريطة، لكن أسئلته برا الحساب كله
const LK=(typeof LOCKS!='undefined'&&typeof GAME!='undefined'&&LOCKS[GAME.key])||[],isL=(u,i)=>LK.includes(u+'-'+(i+1)),openL=u=>UNITS[u].L.map((_,i)=>i).filter(i=>!isL(u,i)),isLU=u=>!openL(u).length;
// لعبة بدون اختبار (مثل أول ابتدائي): GAME.exam ما ينكتب، فينشال تبويب الاختبار وآخر محطة
const EX=typeof GAME=='undefined'||!!GAME.exam,TOT=(typeof GAME!='undefined'&&GAME.total)||50;
const vs=()=>VIDS.filter(v=>{const m=WORLD.vids[v[0].slice(0,2)]||[];return!m.length||m.some(k=>!LK.includes(k.replace('.','-')))});
// اللي بعد الدرس: أول درس مفتوح بنفس الوحدة، أو تحدي الوحدة
const nextOf=(u,i)=>{const j=openL(u).find(j=>j>i);return j==null?null:[`l${u}-${j+1}`,UNITS[u].L[j]]},nextU=u=>NU.find(v=>v>u&&!isLU(v));
const LOCK='<rect x="-19" y="-5" width="38" height="29" rx="7" fill="#fff"/><path d="M-12-5v-9a12 12 0 0 1 24 0v9" fill="none" stroke="#fff" stroke-width="6.500"/><circle cy="8" r="4.500" fill="#7a838c"/><rect x="-2" y="9" width="4" height="8" rx="2" fill="#7a838c"/>';
const LQ={};const lq=(u,i)=>LQ[u+'-'+i]=LQ[u+'-'+i]||B.filter(b=>b.u==u&&lesOf(b)==i);
const solved=l=>l.filter(b=>S.ok[b.id]).length;
// النجوم: كل ثلث من أسئلة الدرس بنجمة. تنحسب من التقدم المحفوظ نفسه، فالتقدم القديم يبين نجوم على طول
const lst=(u,i)=>{const l=lq(u,i);return l.length?Math.floor(solved(l)/l.length*3+1e-6):0},chs=u=>(S.ch||{})[u]||0;
const toStar=(u,i)=>{const l=lq(u,i),s=lst(u,i);return s>2?0:Math.ceil((s+1)/3*l.length-1e-6)-solved(l)};
const ustars=u=>UNITS[u].L.reduce((a,_,i)=>a+lst(u,i),0)+(isLU(u)?0:chs(u)),umax=u=>isLU(u)?0:openL(u).length*3+3;
const allStars=()=>NU.reduce((a,u)=>a+ustars(u),0),maxStars=NU.reduce((a,u)=>a+umax(u),0);
const nextL=()=>{for(const g of [2,3])for(const u of NU)for(const i of openL(u))if(lst(u,i)<g)return[u,i];return null};
const roundN=l=>Math.max(5,Math.min(10,Math.ceil(l.length/3)));
// ---- مراجعة على فترات: السؤال الصح يرجع بعد يوم، ٣، ٧، ١٦ يوم. الوقت محفوظ مكان الرقم ١ القديم
const GAPS=[1,3,7,16],isDue=b=>{const t=S.ok[b.id];if(!t)return false;const l=(S.lv||{})[b.id]||0;return l<GAPS.length&&Date.now()-t>(GAPS[l]*24-6)*36e5};
const dueL=()=>B.filter(isDue).sort((a,b)=>S.ok[a.id]-S.ok[b.id]);
const setOk=b=>{const d=isDue(b);S.ok[b.id]=Date.now();if(d){S.lv=S.lv||{};S.lv[b.id]=(S.lv[b.id]||0)+1}},setBad=b=>{S.bad[b.id]=1;delete S.ok[b.id];if(S.lv)delete S.lv[b.id]};
// ---- قطع الواجهة
const STAR='M12 1.600l3.200 6.700 7.300.9-5.400 5 1.400 7.300L12 17.900l-6.500 3.600 1.400-7.300-5.400-5 7.300-.9z';
const starI=(on,c='')=>`<svg class="${c}" viewBox="0 0 24 24"><path d="${STAR}" fill="${on?'#ffc21a':'#fff'}" stroke="${on?'#b97800':'#0000002e'}" stroke-width="1.600" stroke-linejoin="round"/></svg>`;
const stars=(n,from=9)=>`<span class="stars" role="img" aria-label="${AR(n)} من ${AR(3)} نجوم">${[0,1,2].map(i=>starI(i<n,i<n&&i>=from?'pop':'')).join('')}</span>`;
const SH={circle:r=>`<circle r="${r}" pathLength="100"`,hex:r=>`<path pathLength="100" stroke-linejoin="round" d="M0 ${-r}L${r*.88} ${-r*.5}V${r*.5}L0 ${r}L${-r*.88} ${r*.5}V${-r*.5}z"`,star:r=>`<polygon pathLength="100" stroke-linejoin="round" points="${D.star8(r*1.06)}"`};
let tid=0;
// رمز المرحلة: الشكل، الرسمة، نسبة التقدم
function tok(art,p,c,big){const f=SH[WORLD.shape],k='k'+(tid++),full=p>=1;return`<svg class="tok" viewBox="-52 -52 104 112" aria-hidden="true"><g transform="translate(0 7)">${f(46)} fill="${full?'#a86a00':WORLD.tokBase||'#00000055'}"/></g>${f(46)} fill="${full?'#ffc21a':'#fff'}"/><clipPath id="${k}">${f(37)}/></clipPath>${f(37)} fill="${WORLD.tokIn||c}"/><g clip-path="url(#${k})">${art}</g>${f(41.5)} fill="none" stroke="${full?'#ffe28a':'#e3e6ec'}" stroke-width="7"/>${p>0&&!full?`${f(41.5)} fill="none" stroke="#ffb300" stroke-width="7" stroke-dasharray="${(p*100).toFixed(1)} 100" ${WORLD.shape=='circle'?'transform="rotate(-90)"':''}/>`:''}</svg>`}
const ltok=(u,i)=>{const l=lq(u,i);return isL(u,i)?lockTok():tok(WORLD.icon(u,i),solved(l)/l.length,UCO(u))},UCO=u=>WORLD.bands[u-1].t,lockTok=()=>`<svg class="tok" viewBox="-52 -52 104 112" aria-hidden="true"><circle cy="7" r="44" fill="#00000040"/><circle r="44" fill="#e3e6ec"/><circle r="36" fill="#8d969f"/>${LOCK}</svg>`,CUT='<span class="cut">محذوف</span>';
const TAB=[['','map','الخريطة'],['train','tr','التدريب'],['exam','exam','الاختبار'],['wrong','err','أخطائي'],['videos','vid','الفيديوهات']];
const TI={map:'<path d="M9 4L3 7v13l6-3 6 3 6-3V4l-6 3zM9 4v13M15 7v13"/>',tr:'<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',exam:'<path d="M6 3h9l4 4v14H6zM9 11l2 2 4-4M9 17h6"/>',err:'<path d="M4 12a8 8 0 1 1 3 6.200M4 19v-5h5"/>',vid:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M10 8.500v7l5.500-3.500z"/>'};
function tabs(h){let n=$('#tabs');if(!n){n=document.createElement('nav');n.id='tabs';n.setAttribute('aria-label','أقسام اللعبة');document.body.append(n)}
 const T=TAB.filter(t=>(t[0]!='videos'||vs().length)&&(t[0]!='exam'||EX)),on=T.some(t=>t[0]==h);n.style.gridTemplateColumns=`repeat(${T.length},1fr)`;n.hidden=!on;document.body.classList.toggle('tabbed',on);const w=Object.keys(S.bad).filter(i=>byId[i]).length;
 if(on)n.innerHTML=T.map(([g,i,t])=>`<button data-go="${g}" ${g==h?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${TI[i]}</svg>${t}${g=='wrong'&&w?`<i>${AR(w)}</i>`:''}</button>`).join('')}
// ---- الخريطة
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function bandSvg(u,W,A,H,pts){const k=u-1,T=WORLD.bands[k],p=prog(u)/100,h=W/2,ROW=WORLD.row,x0=pts[0],edge=`M${-h} 26${D.N(Math.ceil(W/80)+1,i=>`q20 ${i%2?-22:20} 40 0t40 0`)}V${H+40}H${-h}z`;
 const sub=(a,b)=>`M${a.x} ${a.y}C${a.x} ${a.y+(b.y-a.y)*.55} ${b.x} ${b.y-(b.y-a.y)*.55} ${b.x} ${b.y}`,P=[{x:0,y:k?0:60},...pts,...(u<NU.length?[{x:0,y:H+4}]:[])],seg=P.slice(1).map((b,i)=>sub(P[i],b));
 const reach=i=>i<UNITS[u].L.length?(isL(u,i)?i>0&&reach(i-1):lst(u,i)>0):i==UNITS[u].L.length?chs(u)>0:chs(u)>0;
 const items=[];pts.forEach((q,i)=>{const g=T.gaps[i%T.gaps.length];if(q.x)g.forEach(([f,x,y,s,fl])=>items.push([f(p),-Math.sign(q.x)*(A+x),q.y+y,s,fl]))});
 const last=pts[pts.length-1];(T.end||[]).forEach(([f,x,y,s,fl])=>items.push([f(p),x,last.y+y,s,fl]));
 const r=rnd(u*97+5);for(const sg of[-1,1])for(let c=0,x=A+215;x<h+40;c++,x+=165)for(let y=150+(c%2)*70+(sg>0?50:0);y<H-20;y+=150+r()*40){const f=T.side[r()*T.side.length|0];items.push([f(p),sg*(x+(r()-.5)*44),y,.82+r()*.3,r()>.5])}
 items.sort((a,b)=>a[2]-b[2]);
 return`<svg class="land" viewBox="${-h} 0 ${W} ${H}" aria-hidden="true">${k||WORLD.edge0?`<path d="${edge}" fill="${T.rim}" transform="translate(0 -9)"/>`:''}<path d="${edge}" fill="${T.g}"/>${T.ground?T.ground({W,h,H,A,p,pts,r}):''}${WORLD.road(seg,reach,T)}${items.map(a=>D.at(...a)).join('')}${T.over?T.over({W,h,H,A,p,pts,r}):''}</svg>`}
function home(){const W0=document.documentElement.clientWidth,s=W0<620?1:W0<900?1.12:1.24,W=W0/s,A=Math.max(Math.min(94,W*.25),Math.min(W*.19,190)),nx=nextL(),p=prog(),due=dueL().length,row=WORLD.row||158;
 const bands=NU.map(u=>{const L=UNITS[u].L,n=L.length,pts=L.map((_,i)=>({x:(i%2?-1:1)*A,y:200+i*row}));pts.push({x:0,y:200+n*row+6});const H=200+n*row+176;
  const node=(q,h,l,i)=>`<button class="node ${i<n?'':'chal'} ${nx&&nx[0]==u&&nx[1]==i?'cur':''}" data-go="${h}" style="left:calc(50% + ${(q.x*s).toFixed(0)}px);top:${(q.y*s).toFixed(0)}px">${nx&&nx[0]==u&&nx[1]==i?`<svg class="mark" viewBox="-60 -112 120 116" aria-hidden="true">${WORLD.marker()}</svg>`:''}${l}</button>`;
  return`<section class="band u${u}" style="height:${(H*s).toFixed(0)}px${u>1?`;background:${WORLD.bands[u-2].g}`:''}" aria-label="${UNITS[u].t}">${bandSvg(u,W,A,H,pts)}<button class="sign" data-go="u${u}"><small>الوحدة ${ORDU[u]}</small><strong>${UNITS[u].t}</strong><span>${isLU(u)?'محذوفة':`${starI(1)}${AR(ustars(u))} من ${AR(umax(u))}`}</span></button>${L.map((t,i)=>node(pts[i],`l${u}-${i+1}`,`${ltok(u,i)}<span class="lab">${t}</span>${isL(u,i)?CUT:stars(lst(u,i))}`,i)).join('')}${node(pts[n],'c'+u,isLU(u)?`${lockTok()}<span class="lab">تحدي الوحدة</span>${CUT}`:`${tok(WORLD.trophy(),chs(u)/3,UCO(u))}<span class="lab">تحدي الوحدة</span>${stars(chs(u))}`,n)}</section>`}).join('');
 const go=nx?`l${nx[0]}-${nx[1]+1}`:EX?'exam':'due';
 show(`<header class="hud"><h2>${WORLD.title}</h2><button class="pill" data-go="album" aria-label="${WORLD.album}">${starI(1)}<b>${AR(allStars())}</b><span>${WORLD.album}</span></button></header>
 <section class="hero"><svg class="land" viewBox="${-W/2} 0 ${W} 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${WORLD.hero({W,h:W/2,p:p/100})}</svg><div class="hi"><h1>${WORLD.hello}</h1><p>${left0(p)}</p><button class="btn cta" data-go="${go}">${nx?`${p?fm('كمّلي','نكمّل'):fm('ابدئي','نبدأ')}: ${UNITS[nx[0]].L[nx[1]]}`:EX?'الاختبار التجريبي':'مراجعة اليوم'}</button>${due>=5?`<button class="btn soft" data-go="due">مراجعة اليوم: ${AR(Math.min(10,due))} أسئلة من اللي طاف</button>`:''}</div></section>
 ${bands}<section class="fin"><svg class="land" viewBox="${-W/2} 0 ${W} 250" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${WORLD.fin({W,h:W/2})}</svg><div>${EX?`<h2>آخر محطة: الاختبار التجريبي</h2><p>${S.best?`أحسن نتيجة ${AR(S.best)} من ${AR(TOT)}`:`${AR(TOT)} درجة، مثل ورقة الاختبار`}</p><button class="btn cta" data-go="exam">${fm('ابدئي الاختبار','بدء الاختبار')}</button>`:`<h2>${WORLD.finT||'وصلنا آخر الطريق'}</h2>`}</div></section><footer>${WORLD.footer}</footer>`);
 M.classList.add('map');document.body.style.background=WORLD.finBg;
 const c=$('.cur');if(c&&p&&!home.y){const y=c.offsetTop+c.parentNode.offsetTop-innerHeight*.42;scrollTo(0,y<330?0:y)}else if(home.y)scrollTo(0,home.y)}
const left0=p=>p==100?fm('خلصتي كل المراحل. كفو عليج!','خلصت كل المراحل. كفو!'):p?`${AR(solved(B))} من ${AR(B.length)} سؤال خلصت`:WORLD.sub;
addEventListener('scroll',()=>{if(M.classList.contains('map'))home.y=scrollY},{passive:true});
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!=rw){rw=innerWidth;if(M.classList.contains('map')){home.y=0;home()}}});
// ---- صفحة الدرس
function lessonPg(u,i){const t=UNITS[u].L[i];if(!t)return home();if(isL(u,i))return cutPg(u,i);const l=lq(u,i),d=solved(l),s=lst(u,i),v=vs().filter(v=>(WORLD.vids[v[0].slice(0,2)]||[]).includes(u+'.'+(i+1))),e=ES.filter(x=>x.u==u&&lesOf(x)==i),nxt=nextOf(u,i)||['c'+u,'تحدي الوحدة'];
 show(hd('الوحدة '+ORDU[u],u,`<span class="sm">الدرس ${AR(i+1)}</span>`)+`<div class="card stage">${ltok(u,i)}<h1>${t}</h1>${stars(s)}<div class="bar"><i style="width:${d/l.length*100}%"></i></div><p class="mu">${s>2?'كل أسئلة الدرس محلولة صح':`${AR(d)} من ${AR(l.length)} سؤال. باقي ${qn(toStar(u,i))} على النجمة ${['الأولى','الثانية','الثالثة'][s]}`}</p><button class="btn" data-go="r${u}-${i+1}">${d==l.length?'جولة إعادة':d?'الجولة الجاية':fm('ابدئي الجولة','بدء الجولة')}</button></div>
 <h2 class="sec">الخلاصة</h2><div class="card"><ul class="sum">${SUM[u][i].map(x=>`<li>${hl(x)}</li>`).join('')}</ul></div>
 ${v.length||e.length?`<h2 class="sec">بعد</h2><div class="vids">${v.map(vcard).join('')}${e.length?`<button class="vid ess" data-go="e${u}-${i+1}"><strong>مقالي الدرس</strong><span>${qn(e.length)}، ${fm('تكتبين وتقارنين','كتابة ومقارنة بالنموذج')}</span></button>`:''}</div>`:''}<button class="btn alt nxt" data-go="${nxt[0]}">بعده: ${nxt[1]}</button>`,u)}
// درس أو وحدة محذوفة من المقرر: صفحة قصيرة بدون أسئلة
function cutPg(u,i=-1){const n=i<0?null:nextOf(u,i),v=nextU(u);show(hd('الوحدة '+ORDU[u],u,i<0?'':`<span class="sm">الدرس ${AR(i+1)}</span>`)+`<div class="card stage">${lockTok()}<h1>${i<0?UNITS[u].t:UNITS[u].L[i]}</h1>${CUT}<p class="mu">${i<0?'هذه الوحدة محذوفة':'هذا الدرس محذوف'} من المقرر. أسئلته ما تنحسب بالنقاط ولا النجوم ولا الاختبار.</p><button class="btn" data-go="${n?n[0]:''}">${n?`بعده: ${n[1]}`:'للخريطة'}</button></div>`,u)}
const qn=n=>n==1?'سؤال واحد':n==2?'سؤالين':`${AR(n)} ${n<11?'أسئلة':'سؤال'}`;
const sortQ=l=>sh(l).sort((a,b)=>(S.ok[a.id]||0)-(S.ok[b.id]||0));
function lessonRun(u,i){const l=lq(u,i);start(sh(sortQ(l).slice(0,roundN(l))),UNITS[u].L[i],`r${u}-${i+1}`,{les:[u,i],s0:lst(u,i),up:`l${u}-${i+1}`})}
// تحدي الوحدة: أسئلة مخلوطة من كل دروس الوحدة
function chal(u){if(isLU(u))return cutPg(u);show(hd('الوحدة '+ORDU[u],u)+`<div class="card stage">${tok(WORLD.trophy(),chs(u)/3,UCO(u))}<h1>تحدي الوحدة</h1>${stars(chs(u))}<p class="mu">${AR(10)} أسئلة مخلوطة من كل دروس «${UNITS[u].t}». ${AR(5)} صح بنجمة، و${AR(7)} بنجمتين، و${AR(9)} بثلاث.</p><button class="btn" data-go="x${u}">${fm('ابدئي التحدي','بدء التحدي')}</button></div>`,u)}
function chalRun(u){const O=openL(u),n=O.length,q=[];if(!n)return cutPg(u);for(const i of O)q.push(...pick(lq(u,i),Math.floor(10/n)));q.push(...pick(B.filter(b=>b.u==u&&!q.includes(b)),10-q.length));start(sh(q),'تحدي الوحدة','x'+u,{chal:u,s0:chs(u),up:'c'+u})}
// ---- نتيجة الجولة
const need=(k,s0,s1)=>s0<2&&s1>=2;
function endStage(r){const n=r.n0,o=r.o;let s1,h='';if(o.chal){const g=r.ok>=9?3:r.ok>=7?2:r.ok>=5?1:0;S.ch=S.ch||{};S.ch[o.chal]=Math.max(chs(o.chal),g);save();s1=chs(o.chal);h=g>=s1?'':`أحسن نتيجة ${AR(s1)} نجوم`}else{const[u,i]=o.les;s1=lst(u,i);h=s1>2?'خلصت أسئلة الدرس كلها':`باقي ${qn(toStar(u,i))} على النجمة ${['الأولى','الثانية','الثالثة'][s1]}`}
 const u=o.chal||o.les[0],i=o.les?o.les[1]:-1,win=o.les&&need(0,o.s0,s1),up=s1>o.s0;if(up)fanfare();
 const no=o.les&&nextOf(u,i),nu=nextU(u),nl=o.les?(no?[no[0],'الدرس الجاي']:['c'+u,'تحدي الوحدة']):nu?[`l${nu}-${openL(nu)[0]+1}`,'الوحدة الجاية']:EX?['exam','الاختبار التجريبي']:['album',WORLD.album];
 show(hd(r.title,u,'',o.up)+`<div class="card stage res">${up&&WORLD.confetti?conf():''}${o.les?ltok(u,i):tok(WORLD.trophy(),s1/3,UCO(u))}<h1>${r.ok==n?WORLD.say[0]:r.ok>=n*.7?WORLD.say[1]:WORLD.say[2]}</h1>${stars(s1,o.s0)}<p class="big">${AR(r.ok)} <small>من ${AR(n)}</small></p><p class="mu">${h}</p>${win?`<p class="win">${WORLD.won}</p>`:''}</div>${missed(r)}<div class="row"><button class="btn" id="ag">${o.les&&s1<3?'الجولة الجاية':'مرة ثانية'}</button><button class="btn alt" data-go="${nl[0]}">${nl[1]}</button><button class="btn txt" data-go="">للخريطة</button></div>`,u);$('#ag').onclick=()=>route(r.back)}
const conf=()=>`<span class="conf" aria-hidden="true">${D.N(26,i=>`<i style="left:${(i*37)%100}%;background:${['#ffc21a','#e23d4b','#1b93b8','#2f9a55','#fff'][i%5]};animation-delay:${(i%9)*.07}s;--r:${i*47}deg"></i>`)}</span>`;
const fanfare=()=>{try{[523,659,784,1047].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+.1+i*.11;o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+.4);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.42)})}catch(e){}};
// ---- مجموعة المكافآت: كل درس له قطعة، تنكسب بنجمتين
function album(){let n=0;const T=NU.reduce((a,u)=>a+openL(u).length,0);const g=NU.filter(u=>!isLU(u)).map(u=>`<h2 class="sec">${UNITS[u].t}</h2><div class="alb ${UNITS[u].L.length==4?'a4':''}">${UNITS[u].L.map((t,i)=>{if(isL(u,i))return'';const on=lst(u,i)>1;n+=on;return`<button class="${on?'':'off'}" data-go="l${u}-${i+1}">${tok(WORLD.icon(u,i),on?1:0,UCO(u))}<span>${t}</span></button>`}).join('')}</div>`).join('');show(hd(WORLD.album)+`<div class="card stage">${WORLD.panel?WORLD.panel():''}<p class="big">${AR(n)} <small>من ${AR(T)}</small></p><p class="mu">${WORLD.albNote}</p></div>${g}`)}
const stageRoute=h=>{let m;if(m=h.match(/^l(\d)-(\d)$/))return UNITS[m[1]]?(lessonPg(+m[1],m[2]-1),1):0;if(m=h.match(/^r(\d)-(\d)$/))return UNITS[m[1]]&&UNITS[m[1]].L[m[2]-1]?((isL(m[1],m[2]-1)?cutPg:lessonRun)(+m[1],m[2]-1),1):0;if((m=h.match(/^c(\d)$/))&&UNITS[m[1]])return chal(+m[1]),1;if((m=h.match(/^x(\d)$/))&&UNITS[m[1]])return chalRun(+m[1]),1;
 if(m=h.match(/^e(\d)-(\d)$/)){if(UNITS[m[1]]&&isL(m[1],m[2]-1))return cutPg(+m[1],m[2]-1),1;start(sh(ES.filter(x=>x.u==m[1]&&lesOf(x)==m[2]-1)).sort((a,b)=>(S.es[a.id]||0)-(S.es[b.id]||0)),'مقالي الدرس',h,{essay:1,up:`l${m[1]}-${m[2]}`});return 1}
 if(h=='album')return album(),1;if(h=='due')return start(dueL().slice(0,10),'مراجعة اليوم','due',{empty:'ما فيه شي للمراجعة اليوم.'}),1;return 0};
