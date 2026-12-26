// رسومات أولى ابتدائي: كلها مرسومة عندنا. كل دالة ترجع صورة جاهزة تنحط داخل السؤال أو داخل الخيار.
// الوسوم مكتوبة كاملة (بدون إغلاق مختصر) عشان نص الخيار يطابق اللي يرجعه المتصفح.
const ART={},art=()=>'';
const H=(()=>{
const A=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),I='#26323a',f1=x=>+x.toFixed(1);
const e=(t,o,b='')=>`<${t}${Object.entries(o).map(([k,v])=>` ${k}="${v}"`).join('')}>${b}</${t}>`;
const R=(x,y,width,height,fill,rx=0,o={})=>e('rect',{x,y,width,height,rx,fill,...o}),C=(cx,cy,r,fill,o={})=>e('circle',{cx,cy,r,fill,...o}),P=(d,fill,o={})=>e('path',{d,fill,...o}),L=(d,w=3,c=I,o={})=>e('path',{d,fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round',...o});
const T=(s,x,y,z=20,c=I,o={})=>e('text',{x,y,'font-size':z,fill:c,'text-anchor':'middle','font-weight':800,'font-family':'Alx,Plx,sans-serif',...o},s);
const M=(s,x,y,z=30)=>e('text',{x,y:f1(y+z*.36),'font-size':z,'text-anchor':'middle'},s); // إيموجي متوسط على النقطة
const N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const g=(w,h,b,c='')=>e('svg',{class:('g '+c).trim(),viewBox:`0 0 ${w} ${h}`,'aria-hidden':'true'},b);
const n=x=>`<b class="n">${A(x)}</b>`,bx=(s='؟')=>`<i class="bx">${s}</i>`,eq=s=>`<span class="eq">${A(s).replace(/-/g,'−').replace(/\?/g,bx())}</span>`;
// ---- الأعداد: أعمدة العشرات والآحاد، المعداد، الحزم، لوحة العشرة، خط الأعداد
const cube=(x,y,c='#2f86d6',s=11)=>R(x,y,s,s,c,2,{stroke:'#ffffff','stroke-width':1.2});
const heads=(x1,x2)=>T('عشرات',x1,17,14,'#8a5210')+T('آحاد',x2,17,14,'#8a5210');
const rods=(t,o)=>{const w=t*17;const W=Math.max(w+20,70)+100,x0=Math.max(w+20,70);return g(W,146,R(0,0,W,146,'#fff',14)+R(0,0,W,24,'#ffd9a0',12)+heads(x0/2,x0+50)+L(`M${x0} 4V142`,2,'#e3b36b')+N(t,i=>N(10,j=>cube(x0/2-w/2+2+i*17,29+j*11.3)))+N(o,i=>cube(x0+22+(i%3)*20,40+(i/3|0)*28,'#e5484d',16)))};
const hundred=()=>g(150,150,R(0,0,150,150,'#fff',14)+N(100,i=>cube(17+(i%10)*11.7,17+(i/10|0)*11.7)));
const abacus=(t,o)=>g(170,150,R(0,0,170,150,'#fff',14)+L('M50 12V112M120 12V112',4,'#9aa5b1')+N(t,i=>e('ellipse',{cx:50,cy:107-i*10.4,rx:16,ry:5.4,fill:'#d6453d'}))+N(o,i=>e('ellipse',{cx:120,cy:107-i*10.4,rx:16,ry:5.4,fill:'#d6453d'}))+R(16,112,138,30,'#f2a65a',6)+T('عشرات',50,133,17,'#4a2a08')+T('آحاد',120,133,17,'#4a2a08'));
const stick=(x,h=84,y=30)=>R(x,y,5,h,'#5fa83c',2);
const bundles=(t,o)=>{const W=t*40+o*13+34;return g(W,140,R(0,0,W,140,'#fff',14)+N(t,i=>N(6,j=>stick(14+i*40+j*5))+R(11+i*40,62,34,11,'#ffc21a',4))+N(o,i=>stick(24+t*40+i*13)))};
const frame=(a,b=0,x=0,c1='#d6453d',c2='#ffc21a')=>{const tot=a+b,fr=Math.ceil(Math.max(tot,1)/10),W=fr*166+8;return g(W,82,N(fr,f=>N(10,i=>{const k=f*10+i,X=170*f+8-f*4+(i%5)*31,Y=8+(i/5|0)*33;return R(X,Y,31,33,'#fff',0,{stroke:'#8a94a3','stroke-width':2})+(k<tot?C(X+15.5,Y+16.5,11,k<a?c1:c2):'')+(k<x?L(`M${X+5} ${Y+27}L${X+26} ${Y+6}`,4,I):'')})))};
const line=l=>{const s=l.length>7?44:56,W=l.length*s+20;return g(W,74,L(`M6 20H${W-6}`,3)+N(l.length,i=>{const x=10+s*(i+.5),v=l[i];return C(x,20,5,'#d6453d')+(v==='?'?R(x-20,35,40,34,'#fff4d6',8,{stroke:'#e08a1e','stroke-width':3})+T('؟',x,60,22,'#b45309'):T(A(v),x,60,l.length>7?20:23))}))};
const cars=l=>{const W=l.length*54+62;return g(W,72,N(l.length,i=>{const x=6+(l.length-1-i)*54,v=l[i];return R(x,14,48,38,v==='?'?'#fff4d6':['#2f86d6','#2f9a55','#8a5bc4','#d6453d','#0f8f9c'][i%5],7,v==='?'?{stroke:'#e08a1e','stroke-width':3}:{})+T(v==='?'?'؟':A(v),x+24,41,22,v==='?'?'#b45309':'#fff')+C(x+12,56,7,I)+C(x+36,56,7,I)})+P(`M${W-52} 52V20H${W-30}V32H${W-8}V52z`,'#e23d4b')+R(W-18,16,8,16,I,2)+C(W-42,56,8,I)+C(W-18,56,8,I))};
const col=(a,b,op)=>{const d=(v,y)=>{const s=A(v);return T(s[s.length-1],86,y,38)+(s.length>1?T(s[s.length-2],56,y,38):'')};return g(150,150,R(0,0,150,150,'#fff',14)+d(a,42)+d(b,84)+T(op=='-'?'−':'+',120,82,34,'#d6453d')+L('M34 96H134',4)+R(42,104,64,38,'#fff4d6',8,{stroke:'#e08a1e','stroke-width':3})+T('؟',74,132,26,'#b45309'))};
const cell=(v,x,y,w=54)=>R(x-w/2,y,w,42,v==='?'?'#fff4d6':'#fff',9,{stroke:v==='?'?'#e08a1e':'#5b7282','stroke-width':3})+T(v==='?'?'؟':A(v),x,y+30,24,v==='?'?'#b45309':I);
const tree=(w,a,b)=>g(180,130,L('M90 44L48 84M90 44L132 84',3,'#5b7282')+cell(w,90,4)+cell(b,48,84)+cell(a,132,84));
const parts=(w,a,b)=>g(220,124,L('M14 46V38H206V46',3,'#a2348f')+T(w==='?'?'؟':A(w),110,28,26,w==='?'?'#b45309':I)+R(14,54,192,60,'#fff',12,{stroke:'#a2348f','stroke-width':4})+L('M110 54V114',4,'#a2348f')+T(b==='?'?'؟':A(b),62,94,30,b==='?'?'#b45309':I)+T(a==='?'?'؟':A(a),158,94,30,a==='?'?'#b45309':I));
// رمز المقارنة: الفتحة دايماً جهة العدد الأكبر. s=1 يعني اليمين أكبر، -1 اليسار أكبر، 0 متساويين
const sgn=(s,x,y,c='#d6453d')=>s?L(s>0?`M${x+14} ${y-15}L${x-14} ${y}L${x+14} ${y+15}`:`M${x-14} ${y-15}L${x+14} ${y}L${x-14} ${y+15}`,6,c):L(`M${x-14} ${y-7}H${x+14}M${x-14} ${y+7}H${x+14}`,6,c);
const cmp=(a,b)=>g(260,84,cell2(a,216)+cell2(b,44)+C(130,42,30,'#fff4d6',{stroke:'#e08a1e','stroke-width':4})+T('؟',130,53,30,'#b45309'));
const cell2=(v,x)=>R(x-40,8,80,68,'#fff',14,{stroke:'#5b7282','stroke-width':3})+T(A(v),x,56,38);
const sign=s=>g(70,50,sgn(s,35,25,'#26323a'),'s');
// ---- مجموعات للعد
const em=(k,c,x=0,per=5,z=34)=>{const s=z+8,r=Math.ceil(c/per),W=Math.min(c,per)*s+12,Hh=r*s+10;return g(W,Hh,N(c,i=>{const X=W-6-s*(i%per+.5),Y=6+s*((i/per|0)+.5);return M(k,X,Y,z)+(i<x?L(`M${f1(X-14)} ${f1(Y+14)}L${f1(X+14)} ${f1(Y-14)}`,5,'#d6453d'):'')}),r>3?'tall':'')};
const two=(k,a,m,b)=>`<span class="two2">${em(k,a)}<i>+</i>${em(m,b)}</span>`;
const grp=(k,gs,c)=>{const w=c>3?72:46,W=gs*w+8;return g(W,c>3?112:c*34+36,N(gs,i=>{const x=W-4-w*(i+.5);return R(x-w/2+3,4,w-6,c>3?72:c*34+2,'#fff',12,{stroke:'#c9d3dc','stroke-width':2})+(c>3?N(c,j=>M(k,x+[-16,16,0,-16,16][j],[20,20,40,60,60][j],22)):N(c,j=>M(k,x,22+j*34,28)))+T(A((i+1)*c).replace(/.*/,s=>i==gs-1?'؟':s),x,c>3?102:c*34+28,20,i==gs-1?'#b45309':'#2f6d9a')}))};
const ord=(k,c,i)=>{const W=c*36+20;return g(W,62,R(0,0,W,62,'#fff',12)+N(c,j=>{const x=W-10-36*(j+.5);return(j==i?R(x-17,6,34,46,'#ffc21a',10):'')+M(k,x,29,27)})+P(`M${W-6} 58l-12-5v10z`,'#d6453d'))};
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const jar=c=>{const r=rnd(c*31+7),pt=[];let R0=c>40?5.6:c>25?6.9:c>15?9:12,t=0;while(pt.length<c&&t++<40000){const x=30+r()*90,y=50+r()*96;if(pt.every(p=>Math.hypot(p[0]-x,p[1]-y)>R0*1.92))pt.push([x,y])}if(pt.length<c)throw Error('jar '+c);return g(150,166,R(38,6,74,16,'#c0453a',5)+R(16,20,118,140,'#e6f4fb',22,{stroke:'#8fb7cb','stroke-width':4})+pt.map((p,i)=>C(f1(p[0]),f1(p[1]),R0,['#e5484d','#2f86d6','#2f9a55','#ffc21a','#8a5bc4'][i%5])).join(''))};
// ---- البيانات: علامات العد وتمثيل بالصور
const tl=(c,x,y,k=1)=>N(c,i=>{const q=i/5|0,j=i%5,X=x-q*46*k;return j<4?L(`M${f1(X-j*8*k)} ${y}V${f1(y+30*k)}`,3.4):L(`M${f1(X+6*k)} ${f1(y+25*k)}L${f1(X-30*k)} ${f1(y+5*k)}`,3.4)});
const tally=c=>{const W=Math.ceil(c/5)*46+20;return g(W,50,R(0,0,W,50,'#fff',10)+tl(c,W-14,10),'s')};
const tabl=rows=>{const W=330;return g(W,rows.length*46+6,rows.map(([k,c],i)=>R(3,3+i*46,W-6,46,i%2?'#fff':'#eef6fb',0,{stroke:'#a9bccb','stroke-width':2})+M(k,W-30,26+i*46,28)+tl(c,W-70,12+i*46,.95)).join(''))};
const graph=rows=>{const m=Math.max(...rows.map(r=>r[1])),s=Math.min(28,Math.floor(300/m)),W=m*s+62;return g(W,rows.length*42+6,rows.map(([k,c],i)=>R(3,3+i*42,W-6,42,'#fff',0,{stroke:'#a9bccb','stroke-width':2})+R(W-49,3+i*42,46,42,'#e3f0e6',0,{stroke:'#a9bccb','stroke-width':2})+M(k,W-26,24+i*42,26)+N(c,j=>C(W-56-s*(j+.5),24+i*42,f1(s*.36),'#fff',{stroke:'#d6453d','stroke-width':3}))).join(''))};
// ---- المجسمات والأشكال
const S3={
cube:(c='#5bc8b8',f='#8fe0d4')=>P('M20 40L46 16H100L74 40z','#bff0e8',{stroke:I,'stroke-width':2.5})+P('M74 40L100 16V74L74 98z','#3fa899',{stroke:I,'stroke-width':2.5})+R(20,40,54,58,f,0,{stroke:I,'stroke-width':2.5}),
cuboid:(f='#f09aa8')=>P('M6 52L30 32H114L90 52z','#f9ccd3',{stroke:I,'stroke-width':2.5})+P('M90 52L114 32V68L90 90z','#cf6f7f',{stroke:I,'stroke-width':2.5})+R(6,52,84,38,f,0,{stroke:I,'stroke-width':2.5}),
sphere:()=>C(60,58,42,'#aab4ec',{stroke:I,'stroke-width':2.5})+e('ellipse',{cx:60,cy:58,rx:42,ry:13,fill:'none',stroke:I,'stroke-width':2,'stroke-dasharray':'5 5'})+e('ellipse',{cx:46,cy:38,rx:11,ry:7,fill:'#ffffffaa'}),
cyl:(f='#f3b3d6')=>P('M28 26V88A32 11 0 0 0 92 88V26z','#e58abf',{stroke:I,'stroke-width':2.5})+e('ellipse',{cx:60,cy:26,rx:32,ry:11,fill:f,stroke:I,'stroke-width':2.5}),
cone:()=>P('M60 10L94 88A34 11 0 0 1 26 88z','#b9bec6',{stroke:I,'stroke-width':2.5})+L('M26 88A34 11 0 0 1 94 88',2,I,{'stroke-dasharray':'5 5'}),
pyr:(f='#ffe06b')=>P('M58 10L14 84H78z',f,{stroke:I,'stroke-width':2.5})+P('M58 10L78 84L108 64z','#e0b32c',{stroke:I,'stroke-width':2.5})};
const solid=(k,c='')=>g(120,104,S3[k](...(c?[c,c]:[])));
const F2={sq:(c)=>R(22,14,76,76,c,0,{stroke:I,'stroke-width':3}),rect:c=>R(8,28,104,48,c,0,{stroke:I,'stroke-width':3}),tri:c=>P('M60 10L106 92H14z',c,{stroke:I,'stroke-width':3}),circ:c=>C(60,52,42,c,{stroke:I,'stroke-width':3})};
const flat=(k,c='#8fc7f2',s=1,r=0,sx=1)=>g(120,104,e('g',{transform:`translate(60 52) rotate(${r}) scale(${f1(s*sx)} ${s}) translate(-60 -52)`},F2[k](c)));
const cg=(k,c,s,r,sx)=>flat(k,c,s,r,sx).replace('class="g"','class="g c"');
// ---- الكسور: bar أشرطة، sq مربع بأربعة، circ دائرة، tri مثلث
const y='#ffc21a',w='#fff',O={stroke:I,'stroke-width':3};
const FR={
bar:(p,s,ws)=>{ws=ws||Array(p).fill(1);const t=ws.reduce((a,b)=>a+b),W=128;let x=6;return ws.map((q,i)=>{const d=W*q/t,r=R(f1(x),20,f1(d),58,i<s?y:w,0,O);x+=d;return r}).join('')},
rows:(p,s,ws)=>{ws=ws||Array(p).fill(1);const t=ws.reduce((a,b)=>a+b);let x=8;return ws.map((q,i)=>{const d=84*q/t,r=R(14,f1(x),112,f1(d),i<s?y:w,0,O);x+=d;return r}).join('')},
sq:(p,s)=>N(4,i=>R(24+(i%2)*46,6+(i/2|0)*44,46,44,i<s?y:w,0,O)),
circ:(p,s,ws)=>{ws=ws||Array(p).fill(1/p);let a=-Math.PI/2;return ws.map((q,i)=>{const b=a+q*2*Math.PI,d=`M70 50L${f1(70+44*Math.cos(a))} ${f1(50+44*Math.sin(a))}A44 44 0 ${q>.5?1:0} 1 ${f1(70+44*Math.cos(b))} ${f1(50+44*Math.sin(b))}z`;a=b;return P(d,i<s?y:w,O)}).join('')},
tri:(p,s)=>P('M70 6L22 92H70z',s>0?y:w,O)+P('M70 6L118 92H70z',s>1?y:w,O),
tri4:(p,s)=>P('M70 4L44 50H96z',s>0?y:w,O)+P('M44 50L18 96H70z',w,O)+P('M44 50H96L70 96z',w,O)+P('M96 50L70 96H122z',w,O),
triH:(p,s)=>P('M70 6L118 92H22z',w,O)+P('M33 72H107L118 92H22z',s>0?y:w,O),
diag:(p,s)=>P('M26 6V94H114z',s>0?y:w,O)+P('M26 6H114V94z',w,O)};
const fr=(k,p,s,ws)=>g(140,100,FR[k](p,s,ws)),frac=b=>`<span class="fr"><i>${A(1)}</i><i>${A(b)}</i></span>`;
// ---- الطول والوزن والسعة
const PC=['#d6453d','#2f86d6','#2f9a55','#8a5bc4','#e08a1e'];
const pencil=(x,y0,l,c)=>R(x,y0,14,22,'#f29bb0',4)+R(x+13,y0,7,22,'#c3ccd6')+R(x+20,y0,l-42,22,c)+R(x+20,y0+7,l-42,7,'#ffffff44')+P(`M${x+l-22} ${y0}L${x+l} ${y0+11}L${x+l-22} ${y0+22}z`,'#f3d2a2')+P(`M${x+l-8} ${y0+7}L${x+l} ${y0+11}L${x+l-8} ${y0+15}z`,I);
const pencils=l=>g(300,l.length*38+10,R(0,0,300,l.length*38+10,'#fff',12)+l.map((q,i)=>pencil(12,12+i*38,q,PC[i])).join('')),pen=(l,c=0)=>g(300,40,pencil(10,9,l,PC[c]),'w');
const clip=(x,yy,s)=>L(`M${x+s-7} ${yy+6}H${x+9}a6 6 0 0 0 0 12H${x+s-9}a4 4 0 0 0 0-8H${x+13}`,2.6,'#6b7a88'),cb=(x,yy,s)=>R(x+1,yy,s-2,20,'#2f86d6',4,{stroke:'#1c5fa0','stroke-width':2});
const meas=(c,u='clip',col='#2f9a55')=>{const s=34,W=c*s+20;return g(W,82,R(0,0,W,82,'#fff',12)+(col?R(10,12,c*s,24,col,6)+R(10,12,c*s,8,'#ffffff44',6):pencil(10,12,c*s-16,PC[1]))+N(c,i=>(u=='clip'?clip:cb)(10+i*s,46,s)))};
const small=(k,z)=>g(110,110,M(k,55,55,z));
// الميزان: d=1 الكفة اليمين أثقل، -1 اليسار أثقل، 0 متكافئتين. المحتوى إيموجي أو عدد مكعبات
const load=(v,x,yy)=>typeof v=='number'?N(v,i=>{const per=Math.min(5,v),r=i/per|0,inr=Math.min(per,v-r*per);return cube(f1(x-inr*8+(i%per)*16),f1(yy-16-r*16),'#2f86d6',15)}):[...new Intl.Segmenter().segment(v)].map((s,i,a)=>M(s.segment,x+(i-(a.length-1)/2)*26,yy-17,a.length>1?28:36)).join('');
const bal=(r,l,d)=>{const h=d*13;return g(260,150,P('M130 54L112 132H148z','#8a5bc4')+R(80,130,100,12,'#6a3d9a',6)+L(`M60 ${72-h}L130 54L200 ${72+h}`,7,'#6a3d9a')+C(130,54,8,'#ffc21a')+[[200,72+h,r],[60,72-h,l]].map(([x,yy,v])=>P(`M${x-50} ${yy}H${x+50}Q${x+40} ${yy+18} ${x} ${yy+18}T${x-50} ${yy}z`,'#b58fe0')+load(v,x,yy)).join(''))};
const jug=(s=1,c='#ffb13d')=>g(110,120,e('g',{transform:`translate(55 116) scale(${s})`},P('M-32-96H30L36-10Q36 0 26 0H-26Q-36 0-36-10z','#e6f4fb',{stroke:'#5b7f92','stroke-width':3})+P('M-33-70H32L36-10Q36 0 26 0H-26Q-36 0-36-10z',c)+L('M34-76Q60-72 38-34',5,'#5b7f92')));
const cup=(s=1,c='#ffb13d')=>g(110,120,e('g',{transform:`translate(55 116) scale(${s})`},P('M-22-60H22L16 0H-16z','#e6f4fb',{stroke:'#5b7f92','stroke-width':3})+P('M-20-44H20L16 0H-16z',c)));
const bucket=s=>g(110,120,e('g',{transform:`translate(55 116) scale(${s})`},L('M-38-74Q0-116 38-74',4,'#5b6b76')+P('M-40-74H40L30 0H-30z','#aab7c0',{stroke:'#5b6b76','stroke-width':3})+e('ellipse',{cx:0,cy:-74,rx:40,ry:9,fill:'#dbe3e8',stroke:'#5b6b76','stroke-width':3})));
const bottle=s=>g(110,120,e('g',{transform:`translate(55 116) scale(${s})`},R(-9,-108,18,12,'#2f86d6',3)+P('M-8-96H8V-86Q26-78 26-60V-8Q26 0 18 0H-18Q-26 0-26-8V-60Q-26-78-8-86z','#cdeaf8',{stroke:'#4b89a8','stroke-width':3})+R(-26,-52,52,22,'#4db4dd')));
const bot=(x,k=1)=>e('g',{transform:`translate(${x} 104) scale(${k})`},R(-8,-92,16,10,'#1c5fa0',3)+P('M-7-82H7V-74Q22-68 22-52V-6Q22 0 16 0H-16Q-22 0-22-6V-52Q-22-68-7-74z','#4a8fe0',{stroke:'#1c5fa0','stroke-width':3})),cp=(x,k=.62)=>e('g',{transform:`translate(${x} 104) scale(${k})`},P('M-22-60H22L16 0H-16z','#fff',{stroke:'#5b7f92','stroke-width':4})+P('M-20-46H20L16 0H-16z','#bfe3f7'));
const pour=(b,c)=>{const W=b*56+c*32+46;return g(W,112,R(0,0,W,112,'#fff',12)+N(b,i=>bot(W-34-i*56))+T('=',W-b*56-20,74,30)+N(c,i=>cp(W-b*56-52-i*32)))};
// ---- النقود: رسم مبسط، مو صورة العملة
const coin=(v,x=50,yy=50)=>{const c=v<20,r=v==5?30:v==10?33:v==20?31:v==50?35:39;return C(x,yy,r,c?'#c98a3c':'#b9c2cb')+C(x,yy,r-5,c?'#e3ab5c':'#dfe5ea')+T(A(v),x,yy+4,25,I)+T('فلس',x,yy+20,13,I)};
const note=(v,x=2,yy=14)=>{const c={1:['#8d9aa6','#dfe5ea'],5:['#7d5bb0','#e2d5f3'],10:['#c2553f','#f7d9cf'],20:['#2f6fb0','#d3e6f7']}[v];return R(x,yy,116,62,c[1],7,{stroke:c[0],'stroke-width':4})+C(x+26,yy+31,15,c[0],{opacity:.35})+T(A(v),x+78,yy+33,28,c[0])+T(v==1?'دينار':v<11?'دنانير':'دينارًا',x+78,yy+52,14,c[0])};
const money=l=>{const m=l[0][0]=='d',s=m?122:82,per=m?3:5,r=Math.ceil(l.length/per),W=Math.min(l.length,per)*s+4,hh=m?74:86;return g(W,r*hh+4,l.map((v,i)=>{const x=(i%per)*s,yy=(i/per|0)*hh;return m?note(+v.slice(1),x+4,yy+6):coin(+v.slice(1),x+43,yy+44)}).join(''),l.length>1?'m':'m1')};
return{A,n,eq,bx,rods,hundred,abacus,bundles,frame,line,cars,col,tree,parts,cmp,sign,em,two,grp,ord,jar,tally,tabl,graph,solid,flat,cg,fr,frac,pencils,pen,meas,small,bal,jug,cup,bucket,bottle,pour,money,g,R,C,P,L,T,M,N}})();
if(typeof module!='undefined')module.exports=H;
