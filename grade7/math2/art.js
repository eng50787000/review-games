// رسومات رياضيات أصلية: viewBox 0 0 200 150. الأشكال الهندسية مرسومة بقياساتها الحقيقية.
const ART=(()=>{const I='#26323a',RED='#d63f24',BLU='#1a5f96',AR0=s=>String(s).replace(/(\d)\.(\d)/g,'$1٫$2').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace(/%/g,'٪');
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L=(d,w=2,c=I,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,R=(x,y,w,h,f,r=0,k='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${k}/>`,C=(x,y,r,f,k='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${k}/>`,N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const T=(s,x,y,z=13,c=I)=>`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${z}" fill="${c}" text-anchor="middle" font-weight="700" font-family="Plx,sans-serif">${AR0(s)}</text>`;
const bg=(c='#eef4fa')=>R(0,0,200,150,c,14),n1=v=>v.toFixed(1);
// ---- هندسة
const V=(x,y)=>({x,y}),D2=Math.PI/180,go=(p,a,r)=>V(p.x+r*Math.cos(a*D2),p.y-r*Math.sin(a*D2)),dir=(a,b)=>Math.atan2(a.y-b.y,b.x-a.x)/D2,mid=(a,b)=>V((a.x+b.x)/2,(a.y+b.y)/2),len=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const apex=(A,B,a,b)=>go(A,a+dir(A,B),len(A,B)*Math.sin(b*D2)/Math.sin((a+b)*D2)); // A يسار، B يمين
const seg=(a,b,o={})=>{const m=mid(a,b),q=dir(a,b),h=[];h.push(L(`M${n1(a.x)} ${n1(a.y)}L${n1(b.x)} ${n1(b.y)}`,o.w||2.4,o.c||I,o.d?'stroke-dasharray="5 5"':''));
 for(let i=0;i<(o.t||0);i++){const p=go(m,q,(i-((o.t-1)/2))*5),x=go(p,q+75,6),y=go(p,q+255,6);h.push(L(`M${n1(x.x)} ${n1(x.y)}L${n1(y.x)} ${n1(y.y)}`,2,RED))}
 for(let i=0;i<(o.v||0);i++){const p=go(m,q,i*7),x=go(p,q+145,8),y=go(p,q+215,8);h.push(L(`M${n1(x.x)} ${n1(x.y)}L${n1(p.x)} ${n1(p.y)}L${n1(y.x)} ${n1(y.y)}`,2,BLU))}
 if(o.l){const p=go(m,q+90,o.s||12);h.push(T(o.l,p.x,p.y+4,12,BLU))}return h.join('')};
const ray=(a,b,o={})=>{const q=dir(a,b),x=go(b,q+155,9),y=go(b,q+205,9);return seg(a,b,o)+P(`M${n1(b.x)} ${n1(b.y)}L${n1(x.x)} ${n1(x.y)}L${n1(y.x)} ${n1(y.y)}z`,o.c||I)};
const line=(a,b,o={})=>ray(a,b,o)+ray(mid(a,b),a,{c:o.c});
const ang=(v,a,b,l,r=15,c)=>{let p=dir(v,a),q=dir(v,b),d=((q-p)%360+360)%360;if(d>180){[p,q]=[q,p];d=360-d}const u=l=='؟';c=c||(u?RED:BLU);
 if(l==='r'){const x=go(v,p,9),y=go(v,q,9),z=V(x.x+y.x-v.x,x.y+y.y-v.y);return L(`M${n1(x.x)} ${n1(x.y)}L${n1(z.x)} ${n1(z.y)}L${n1(y.x)} ${n1(y.y)}`,1.8,BLU)}
 const x=go(v,p,r),y=go(v,p+d,r),t=go(v,p+d/2,r+(d<40?18:d<65?14:11));return P(`M${n1(v.x)} ${n1(v.y)}L${n1(x.x)} ${n1(x.y)}A${r} ${r} 0 0 0 ${n1(y.x)} ${n1(y.y)}z`,c,'opacity=".25"')+L(`M${n1(x.x)} ${n1(x.y)}A${r} ${r} 0 0 0 ${n1(y.x)} ${n1(y.y)}`,1.8,c)+(l?T(u?l:l+'°',t.x,t.y+4.5,u?17:12.5,c):'')};
const nm=(p,s,from,k=11)=>{const q=dir(from,p),x=go(p,q,k);return T(s,x.x,x.y+4,13)};
const fig=(p,f)=>P('M'+p.map(a=>`${n1(a.x)} ${n1(a.y)}`).join('L')+'z',f||'#fff');
// مثلث بقاعدة أفقية: زاويتا القاعدة a (يسار) و b (يمين)
const TR=(a,b,w=110,x=45,y=122)=>{const A=V(x,y),B=V(x+w,y),K=apex(A,B,a,b);return{A,B,K,f:fig([A,B,K])}};
const names=(o,k,a,b)=>{const c=V((o.A.x+o.B.x+o.K.x)/3,(o.A.y+o.B.y+o.K.y)/3);return nm(o.K,k,c)+nm(o.A,a,c)+nm(o.B,b,c)};
const iso=(t,f,s='')=>bg()+t.f+seg(t.A,t.K,{t:2})+seg(t.B,t.K,{t:2})+seg(t.A,t.B)+f+s;
const sides=(t,o={})=>seg(t.A,t.K,o.l)+seg(t.B,t.K,o.r)+seg(t.A,t.B,o.b);
// زاوية خارجة: امتداد القاعدة يمين
const ext=(t,l)=>{const E=V(t.B.x+42,t.B.y);return ray(t.B,E)+l(E)};
// ---- كسور ونسب واحتمال
const pie=(cx,cy,r,cs,st='#fff',lab)=>cs.map((c,i)=>{const n=cs.length,a=90-i*360/n,b=a-360/n,p=go(V(cx,cy),a,r),q=go(V(cx,cy),b,r),m=go(V(cx,cy),(a+b)/2,r*.66);return P(`M${cx} ${cy}L${n1(p.x)} ${n1(p.y)}A${r} ${r} 0 0 1 ${n1(q.x)} ${n1(q.y)}z`,c,`stroke="${st}" stroke-width="2"`)+(lab?T(lab[i],m.x,m.y+5,14,'#1c2a35'):'')}).join('');
const spin=(cx,cy,r,cs,lab,a=60)=>C(cx,cy,r+4,'#33424f')+pie(cx,cy,r,cs,'#fff',lab)+(q=>ray(V(cx,cy),q,{w:3}))(go(V(cx,cy),a,r*(lab?.42:.6)))+C(cx,cy,4,I);
const grid=(x,y,n,c='#f59e42',z=9)=>N(100,i=>{const col=Math.floor(i/10),row=i%10;return R(x+col*z,y+row*z,z,z,i<n?c:'#fff',0,'stroke="#7d8d99" stroke-width=".7"')})+R(x,y,z*10,z*10,'none',0,'stroke="#33424f" stroke-width="1.6"');
const cells=(x,y,z,cols,rows,on,c='#5bb7e0')=>N(cols*rows,i=>R(x+(i%cols)*z,y+Math.floor(i/cols)*z,z,z,on(i%cols,Math.floor(i/cols))?c:'#fff',0,'stroke="#7d8d99" stroke-width="1"'))+R(x,y,cols*z,rows*z,'none',0,'stroke="#33424f" stroke-width="2"');
const die=(x,y,s,n,c='#e23d4b')=>R(x,y,s,s,c,s*.18)+({1:[[1,1]],2:[[0,0],[2,2]],3:[[0,0],[1,1],[2,2]],4:[[0,0],[2,0],[0,2],[2,2]],5:[[0,0],[2,0],[1,1],[0,2],[2,2]],6:[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]}[n]).map(([a,b])=>C(x+s*(.25+a*.25),y+s*(.25+b*.25),s*.085,'#fff')).join('');
const coin=(x,y,r,s='ص')=>C(x,y,r,'#a9b4bc')+C(x,y,r*.86,'#d9e0e5')+T(s,x,y+r*.3,r*.8,'#5b6b76');
const slice=(x,y,a0,a1,r=34)=>{const p=go(V(x,y),a0,r),q=go(V(x,y),a1,r),b=a1-a0>180?1:0,m=go(V(x,y),(a0+a1)/2,r*.6);return P(`M${x} ${y}L${n1(p.x)} ${n1(p.y)}A${r} ${r} 0 ${b} 0 ${n1(q.x)} ${n1(q.y)}z`,'#f4b942','stroke="#a9713f" stroke-width="3" stroke-linejoin="round"')+C(m.x,m.y,4.5,'#d63f24')};
const card=(x,y,s,c)=>R(x,y,30,42,c,5,'stroke="#fff" stroke-width="2"')+T(s,x+15,y+27,17,'#fff');
const br=(x1,y1,x2,y2)=>L(`M${x1} ${y1}L${x2} ${y2}`,2,'#5b7282'),tag=(s,x,y,c='#dcecf7')=>R(x-22,y-11,44,20,c,8)+T(s,x,y+4,11);
const par=(a,x=100)=>{const p=V(x,52),q=V(x-46/Math.tan(a*D2),98);return{p,q,a,lines:seg(V(18,52),V(182,52),{v:1})+line(V(18,52),V(182,52))+seg(V(18,98),V(182,98),{v:1})+line(V(18,98),V(182,98))+line(go(q,a+180,46),go(p,a,42))}};
const pg=(a,w=100,h=66,x=40,y=112)=>{const A=V(x,y),B=V(x+w,y),k=h/Math.tan(a*D2);return[A,B,V(B.x+k,y-h),V(A.x+k,y-h)]};
const pgs=(p,o)=>p.map((a,i)=>seg(a,p[(i+1)%4],o?o[i]:{})).join(''),pn=(p,s)=>{const c=V((p[0].x+p[2].x)/2,(p[0].y+p[2].y)/2);return p.map((a,i)=>nm(a,s[i],c)).join('')};
const rh=(a,s=62)=>{const c=V(100,76),h=s*Math.sin(a/2*D2),w=s*Math.cos(a/2*D2);return[V(c.x-w,c.y),V(c.x,c.y+h),V(c.x+w,c.y),V(c.x,c.y-h)]}; // a = زاوية الرأسين اليمين واليسار
const X={};
// الوحدة الخامسة
X.pizza=bg('#fff4e2')+slice(58,82,0,89)+slice(56,80,91,179)+slice(56,86,181,269)+slice(60,86,271,359)+slice(138,96,45,135,40);
X.strip=bg('#eef4fa')+R(20,26,32,24,'#ff9d7a',0,'stroke="#33424f" stroke-width="1.5"')+R(52,26,128,24,'#fff',0,'stroke="#33424f" stroke-width="1.5"')+N(3,i=>L(`M${84+i*32} 26V50`,1.2))+N(10,i=>R(20+i*16,84,16,24,i<2?'#ff9d7a':i<6?'#7cc6ea':'#fff',0,'stroke="#33424f" stroke-width="1.2"'));
X.chips=bg('#fff7e0')+N(4,i=>R(24+(i%3)*52,34+Math.floor(i/3)*44,44,28,'#ffc93c',4,'stroke="#8a6a10" stroke-width="2"')+L(`M${46+(i%3)*52} ${34+Math.floor(i/3)*44}v28`,1.2,'#8a6a10','stroke-dasharray="3 3"'))+R(76,78,22,28,'#ffc93c',4,'stroke="#8a6a10" stroke-width="2"');
// الوحدة السادسة
X.sticks=bg()+L('M40 112H160',7,'#2f6b3f')+L('M160 112L89 43',7,'#d9a514')+L('M40 112L54 97',7,'#cfd8de')+T('6 سم',100,132,13)+T('5 سم',143,72,13)+T('1 سم',28,98,13);
{const t=TR(56,56,104,48,124);X.isoparts=bg()+t.f+seg(t.A,t.K,{t:2,c:BLU})+seg(t.B,t.K,{t:2,c:BLU})+seg(t.A,t.B,{c:'#2f9a55'})+ang(t.K,t.A,t.B,'؟')+ang(t.A,t.B,t.K,'',15,'#e08a1e')+ang(t.B,t.A,t.K,'',15,'#e08a1e')}
{const t=TR(25,25,150,25,100);X.isow=iso(t,ang(t.K,t.A,t.B,'130',12)+ang(t.A,t.B,t.K,'؟',38))}
{const t=TR(70,70,72,64,126);X.isot=iso(t,ang(t.A,t.B,t.K,'70',13)+ang(t.B,t.A,t.K,'70',13)+ang(t.K,t.A,t.B,'؟',15))}
{const t=TR(45,45,130,35,112);X.isor=iso(t,ang(t.A,t.B,t.K,'؟')+ang(t.B,t.A,t.K,'45'))}
{const K=V(118,52),B=go(K,250,78),A=go(K,290,78),E=go(K,70,40);X.isoe=bg()+fig([K,A,B])+seg(K,A,{t:2})+seg(K,B,{t:2})+seg(A,B)+ray(K,E)+ang(K,A,E,'140',13)+ang(A,B,K,'؟',14)}
{const K=V(100,54),A=go(K,255,78),B=go(K,285,78);X.isov=bg()+fig([K,A,B])+seg(K,A,{t:2})+seg(K,B,{t:2})+seg(A,B)+ray(K,go(K,75,44))+ray(K,go(K,105,44))+ang(K,go(K,75,40),go(K,105,40),'30',12)+ang(A,B,K,'؟',13)}
{const t=TR(50,50,116,42,116);X.isochk=bg()+t.f+sides(t)+ang(t.K,t.A,t.B,'80')+ang(t.B,t.A,t.K,'50')+names(t,'م','ن','ل')}
{const A=V(42,112),B=V(152,112),M=V(108,112),K=V(108,34);X.altno=bg()+fig([A,B,K])+seg(A,K)+seg(B,K)+seg(A,B)+seg(K,M,{d:1,c:RED})+ang(M,B,K,'r')+T('3 سم',75,130,13,BLU)+T('2 سم',131,130,13,BLU)}
{const A=V(38,112),B=V(162,112),M=V(100,112),K=V(100,46);X.altyes=bg()+fig([A,B,K])+seg(A,K)+seg(B,K)+seg(A,B)+seg(K,M,{d:1,c:RED})+ang(M,B,K,'r')+T('4 سم',69,130,13,BLU)+T('4 سم',131,130,13,BLU)}
{const A=V(48,116),B=V(140,116),M=V(94,116),K=V(114,36);X.medno=bg()+fig([A,B,K])+seg(A,K)+seg(B,K)+seg(A,M,{t:2})+seg(M,B,{t:2})+seg(K,M,{d:1,c:RED})}
{const t=TR(60,60,96,34,120);X.eqext=bg()+t.f+seg(t.A,t.K,{t:1})+seg(t.B,t.K,{t:1})+seg(t.A,t.B,{t:1})+ext(t,E=>ang(t.B,E,t.K,'؟',15))}
X.eqfull=(t=>bg()+t.f+seg(t.A,t.K,{t:1})+seg(t.B,t.K,{t:1})+seg(t.A,t.B,{t:1})+ang(t.B,t.A,t.K,'؟'))(TR(60,60,104,48,122));
X.eqside=(t=>bg()+t.f+seg(t.A,t.K,{t:1,l:'4 سم',s:22})+seg(t.B,t.K,{t:1,l:'4 سم',s:-22})+seg(t.A,t.B)+ang(t.K,t.A,t.B,'60')+T('؟',100,140,17,RED))(TR(60,60,100,50,122));
{const t=TR(60,60,96,34,120);X.eqiso=bg()+t.f+seg(t.A,t.K,{t:2})+seg(t.B,t.K,{t:2})+seg(t.A,t.B)+ext(t,E=>ang(t.B,E,t.K,'120',13))}
{const K=V(100,84),A=go(K,60,62),B=go(K,120,62);X.eqver=bg()+fig([K,A,B])+seg(K,A,{t:1})+seg(K,B,{t:1})+seg(A,B)+ray(K,go(K,240,54))+ray(K,go(K,300,54))+ang(K,go(K,240,40),go(K,300,40),'60',14)+ang(A,B,K,'؟',14)}
{const t=TR(45,45,130,35,112),M=mid(t.A,t.B);X.eqno=bg()+t.f+sides(t)+seg(t.K,M,{d:1,c:RED})+ang(M,t.B,t.K,'r')+ang(t.B,t.A,t.K,'45')}
const EX=(a,k,o)=>{const t=TR(a,180-a-k,o.w||96,o.x||30,o.y||118),h=[bg(),t.f,sides(t,o.s)];if(o.a)h.push(ang(t.A,t.B,t.K,o.a,15));if(o.k)h.push(ang(t.K,t.A,t.B,o.k,14));return h.join('')+ext(t,E=>ang(t.B,E,t.K,o.e,14))};
X.exa=EX(30,70,{a:'30',k:'70',e:'؟',w:104});X.exb=EX(60,70,{a:'60',k:'70',e:'؟',w:82});X.exc=EX(80,55,{a:'؟',k:'55',e:'135',w:88,x:32,y:130});X.exd=EX(70,50,{a:'70',k:'؟',e:'120',w:72,x:44});
X.exe=EX(65,65,{a:'65',e:'؟',w:78,s:{r:{t:2},b:{t:2}}});X.exf=EX(50,50,{k:'50',e:'؟',w:90,s:{l:{},r:{t:1},b:{t:1}}});X.exg=EX(40,60,{a:'40',k:'60',e:'؟',w:96});X.exh=EX(30,50,{a:'30',k:'50',e:'؟',w:110,x:24});
{const t=TR(90,40,84,60,124),E=V(t.B.x+42,t.B.y);X.exr=bg()+t.f+sides(t)+ang(t.A,t.B,t.K,'r')+ray(t.B,E)+ang(t.B,E,t.K,'130',null)}
{const t=TR(90,50,84,52,128),E=V(t.B.x+46,t.B.y);X.exr=bg()+t.f+sides(t)+ang(t.A,t.B,t.K,'r')+ray(t.B,E)+ang(t.B,E,t.K,'130',13)+ang(t.K,t.A,t.B,'؟',14)}
{const t=TR(55,65,88,36,122);X.exyes=bg()+t.f+sides(t)+ext(t,E=>ang(t.B,E,t.K,'؟',15))}
{const t=TR(55,65,88,56,128),E=go(t.K,160,52);X.exno=bg()+t.f+sides(t)+ray(t.K,E)+ang(t.K,E,t.A,'؟',15)}
{const A=V(45,120),B=V(155,120),K=go(A,42,82);X.sss=bg()+seg(A,B,{w:3})+L(`M${n1(go(A,20,82).x)} ${n1(go(A,20,82).y)}A82 82 0 0 0 ${n1(go(A,64,82).x)} ${n1(go(A,64,82).y)}`,2,BLU)+(r=>L(`M${n1(go(B,154,r).x)} ${n1(go(B,154,r).y)}A${n1(r)} ${n1(r)} 0 0 1 ${n1(go(B,112,r).x)} ${n1(go(B,112,r).y)}`,2,'#2f9a55'))(len(B,K))+seg(A,K,{d:1,w:1.6})+seg(B,K,{d:1,w:1.6})+C(K.x,K.y,4,RED)+T('أ',34,124)+T('ب',166,124)+T('جـ',K.x,K.y-10)}
const proto=(v,r)=>P(`M${v.x-r} ${v.y}A${r} ${r} 0 0 1 ${v.x+r} ${v.y}z`,'#cfe6f2','stroke="#5b7282" stroke-width="1.5"')+N(19,i=>{const a=go(v,i*10,r),b=go(v,i*10,r-(i%3?5:9));return L(`M${n1(a.x)} ${n1(a.y)}L${n1(b.x)} ${n1(b.y)}`,1,'#5b7282')});
{const v=V(74,116);X.proto=bg()+proto(v,52)+seg(v,V(176,116),{w:3})+ray(v,go(v,70,92),{c:RED})+ang(v,V(176,116),go(v,70,60),'70',18)+C(v.x,v.y,3.5,I)+T('ب',70,133)+T('جـ',178,133)}
{const v=V(40,118),k=go(v,40,92);X.sas=bg()+seg(v,V(155,118),{w:3})+ray(v,go(v,40,120))+L(`M${n1(go(v,28,92).x)} ${n1(go(v,28,92).y)}A92 92 0 0 0 ${n1(go(v,52,92).x)} ${n1(go(v,52,92).y)}`,2,'#2f9a55')+seg(k,V(155,118),{d:1,c:RED})+ang(v,V(155,118),k,'40',20)+C(k.x,k.y,4,RED)+T('ل',28,122)+T('ع',166,122)+T('م',k.x-2,k.y-12)+T('5 سم',98,136,12,BLU)+T('4 سم',62,74,12,BLU)}
{const {p,q,lines}=par(65,112),e=(v,a,s)=>{const t=go(v,a,17);return T(s,t.x,t.y+5,14,BLU)};X.eight=bg()+lines+e(p,32,'1')+e(p,122,'2')+e(p,212,'3')+e(p,302,'4')+e(q,32,'5')+e(q,122,'6')+e(q,212,'7')+e(q,302,'8')}
const PP=(a,f)=>{const o=par(a,a<90?118:86);const u=go(o.p,a,40),d=go(o.q,a+180,40),W=v=>V(10,v.y),Ee=v=>V(190,v.y);return bg()+o.lines+f({...o,u,d,W,Ee})};
X.parz=PP(70,o=>ang(o.p,o.W(o.p),o.q,'110',12)+ang(o.q,o.Ee(o.q),o.p,'؟',12)).replace('110','70');
X.parz=PP(70,o=>ang(o.p,o.W(o.p),o.q,'70',13)+ang(o.q,o.Ee(o.q),o.p,'؟',13));
X.paru=PP(80,o=>ang(o.q,o.Ee(o.q),o.p,'80',13)+ang(o.p,o.Ee(o.p),o.q,'؟',13));
X.parf=PP(60,o=>ang(o.p,o.Ee(o.p),o.u,'60',13)+ang(o.q,o.Ee(o.q),o.p,'؟',13));
X.parg=PP(40,o=>ang(o.q,o.W(o.q),o.p,'140',11)+ang(o.p,o.Ee(o.p),o.q,'؟',11));
X.parh=PP(45,o=>ang(o.q,o.Ee(o.q),o.p,'45',16)+ang(o.p,o.Ee(o.p),o.q,'؟',12));
const zz=(v,a,b,c,s)=>line(V(16,52),V(184,52))+line(V(16,100),V(184,100))+line(go(V(88,100),248,34),go(V(108,52),68,34));
const pc=(k,s)=>{const p=V(108,50),q=V(88.6,98),c='#e23d4b';return bg()+line(V(16,50),V(184,50))+line(V(16,98),V(184,98))+line(go(q,248,34),go(p,68,34))+(k=='z'?L('M30 50H108L88.6 98H170',6,c,'opacity=".55"'):k=='u'?L('M170 50H108L88.6 98H170',6,'#e0a000','opacity=".6"'):L(`M170 50H108M${n1(go(p,68,24).x)} ${n1(go(p,68,24).y)}L88.6 98H170`,6,'#2f9a55','opacity=".6"'))+(k=='z'?ang(p,V(16,50),q,'',13)+ang(q,V(184,98),p,'',13):k=='u'?ang(p,V(184,50),q,'',13)+ang(q,V(184,98),p,'',13):ang(p,V(184,50),go(p,68,30),'',13)+ang(q,V(184,98),p,'',13))};
X.pz=pc('z');X.pu=pc('u');X.pf=pc('f');
{const p=pg(65,96,70,32,116);X.pga=bg()+fig(p)+pgs(p,[{v:1},{v:2},{},{}])+ang(p[0],p[1],p[3],'؟',14)+ang(p[1],p[0],p[2],'130',12)}
{const p=pg(50,96,70,24,118);X.pga=bg()+fig(p)+pgs(p)+ang(p[1],p[0],p[2],'130',12)+ang(p[0],p[1],p[3],'؟',14)+pn(p,['د','جـ','ب','أ'])}
{const p=pg(60,96,66,30,116),m=mid(p[0],p[2]);X.pgd=bg()+fig(p)+pgs(p)+seg(p[0],p[2],{c:RED})+seg(p[1],p[3],{c:BLU})+T('و',m.x,m.y-9)+pn(p,['ن','م','ل','ع'])+T('ل و = 4 سم',100,141,12,BLU)}
{const p=[V(30,112),V(170,112),V(170,42),V(30,42)],m=V(100,77);X.rec=bg()+fig(p)+pgs(p)+seg(p[0],p[2],{c:RED})+seg(p[1],p[3],{c:RED})+T('م',100,70)+T('5 سم',60,88,12,BLU)+pn(p,['ع','ص','س','ل'])}
{const h=140*Math.tan(20*D2),y=76+h/2,p=[V(30,y),V(170,y),V(170,y-h),V(30,y-h)];X.recang=bg()+fig(p)+pgs(p)+seg(p[0],p[2],{c:RED})+ang(p[0],p[1],p[2],'20',30)+ang(p[0],p[2],p[3],'؟',18)+ang(p[1],p[0],p[2],'r')}
{const p=rh(60,74);X.rho=bg()+fig(p)+pgs(p,[{t:1},{t:1},{t:1},{t:1}])+seg(p[0],p[2],{c:BLU})+seg(p[1],p[3],{c:BLU})+ang(V(100,76),p[2],p[3],'؟',12)}
{const p=rh(60,76);X.rhoa=bg()+fig(p)+pgs(p,[{t:1},{t:1},{t:1},{t:1}])+ang(p[0],p[1],p[3],'60',16)+ang(p[3],p[0],p[2],'؟',13)}
{const p=rh(70,76);X.rhob=bg()+fig(p)+pgs(p,[{t:1},{t:1},{t:1},{t:1}])+seg(p[1],p[3],{c:BLU})+ang(p[3],p[0],p[1],'55',17)+ang(p[3],p[1],p[2],'؟',17)}
{const p=[V(60,120),V(142,120),V(142,38),V(60,38)];X.squ=bg()+fig(p)+pgs(p,[{t:1},{t:1},{t:1},{t:1}])+seg(p[0],p[2],{c:BLU})+seg(p[1],p[3],{c:BLU})+ang(p[0],p[1],p[2],'؟',18)+ang(p[1],p[0],p[2],'r')}
const mk=(p,o,d,r)=>bg()+fig(p)+pgs(p,o)+(d?seg(p[0],p[2],{c:BLU})+seg(p[1],p[3],{c:BLU}):'')+(r||'');
{const p=[V(34,112),V(166,112),V(166,42),V(34,42)],m=V(100,77),t=(a)=>seg(a,m,{c:BLU,t:1});X.whatrec=bg()+fig(p)+pgs(p)+p.map(t).join('')+ang(p[0],p[1],p[3],'r')}
{const p=[V(58,120),V(142,120),V(142,36),V(58,36)],m=V(100,78);X.whatsqu=bg()+fig(p)+pgs(p)+p.map(a=>seg(a,m,{c:BLU,t:1})).join('')+ang(m,p[1],p[2],'r')+ang(p[0],p[1],p[3],'r')}
{const p=rh(66,80),m=V(100,76);X.whatrho=bg()+fig(p)+pgs(p,[{t:1},{},{},{}])+seg(p[0],m,{c:BLU,t:1})+seg(p[2],m,{c:BLU,t:1})+seg(p[1],m,{c:BLU,t:2})+seg(p[3],m,{c:BLU,t:2})+ang(m,p[2],p[3],'r')}
{const p=pg(62,100,62,28,110);X.whatpar=bg()+fig(p)+pgs(p,[{v:1},{v:2},{},{}])+seg(p[3],p[2],{v:1})+seg(p[0],p[3],{v:2})}
// الوحدة السابعة
X.gA=bg('#fff7ec')+grid(6,30,100,'#f59e42',9)+grid(104,30,25,'#f59e42',9);
X.gB=bg('#f5f0fb')+grid(6,30,100,'#a98bd0',9)+grid(104,30,43,'#a98bd0',9);
X.gC=bg('#fdeef6')+grid(50,20,61,'#e65aa8',10.5);
X.gD=bg('#eef8ea')+grid(6,30,100,'#8fce7a',9)+grid(104,30,30,'#8fce7a',9);
X.gE=bg('#fff7ec')+grid(50,20,38,'#f59e42',10.5);
{const S=(x,on,c)=>{const o=V(x+38,76),q=[[0,0],[38,0],[76,0],[76,38],[76,76],[38,76],[0,76],[0,38]].map(([a,b])=>V(x+a,38+b));return q.map((a,i)=>P(`M${o.x} ${o.y}L${a.x} ${a.y}L${q[(i+1)%8].x} ${q[(i+1)%8].y}z`,on.includes(i)?c:'#fff','stroke="#33424f" stroke-width="1.6"')).join('')};X.oct=bg()+S(62,[2,4,6,0],'#f58f7a');X.octb=bg()+S(16,[1,3,4],'#7f9fe0')+S(108,[0,1,2,3,4,5,6,7],'#7f9fe0');X.octb=bg()+R(16,38,76,76,'#7f9fe0',0,'stroke="#33424f" stroke-width="1.6"')+S(108,[1,2,6,5],'#7f9fe0');X.octc=bg()+S(62,[1,4],'#ffb27a');X.octd=bg()+S(62,[0,1,3,4,6,7],'#7cc47a')}
{const t=(x,f)=>{const A=V(x,112),B=V(x+76,112),K=V(x+38,46),a=mid(A,K),b=mid(B,K),c=mid(A,B);return f?fig([A,B,K],'#a5b4ea')+fig([a,b,c],'#fff')+L(`M${A.x} ${A.y}L${B.x} ${B.y}L${K.x} ${K.y}zM${a.x} ${a.y}L${b.x} ${b.y}L${c.x} ${c.y}z`,1.8):fig([A,B,K],'#a5b4ea')+L(`M${A.x} ${A.y}L${B.x} ${B.y}L${K.x} ${K.y}z`,1.8)};X.tria=bg()+t(14,0)+t(110,1)}
X.bars=bg()+R(40,26,120,22,'#a9dba2',0,'stroke="#33424f" stroke-width="1.6"')+R(40,62,120,22,'#a9dba2',0,'stroke="#33424f" stroke-width="1.6"')+N(4,i=>R(40+i*30,98,30,22,i?'#fff':'#a9dba2',0,'stroke="#33424f" stroke-width="1.6"'));
X.circ=bg('#fdeef6')+pie(100,75,54,['#f08ac0','#f08ac0','#f08ac0','#f08ac0','#f08ac0','#f08ac0','#f08ac0','#f08ac0','#fff','#fff'],'#33424f');
X.dec=bg()+cells(72,20,22,2,5,(x,y)=>y<3||(y==3&&x==0),'#a98bd0').replace(/$/,'');
X.model=bg()+cells(20,56,16,10,1,x=>x<4,'#9bd59a')+T('200 متعلم',100,42,13)+T('كل جزء 10%',100,98,13,BLU);
X.hobby=(()=>{const c=['#8f8fd8','#ffb27a','#9bd59a','#f08ac0'],v=[18,20,24,38],l=['فروسية','سلة','سباحة','قدم'];let a=90;return bg()+v.map((x,i)=>{const s=a,e=a-x*3.6;a=e;const p=go(V(100,75),s,62),q=go(V(100,75),e,62),m=go(V(100,75),(s+e)/2,40);return P(`M100 75L${n1(p.x)} ${n1(p.y)}A62 62 0 0 1 ${n1(q.x)} ${n1(q.y)}z`,c[i],'stroke="#fff" stroke-width="2"')+T(l[i],m.x,m.y,11.5)+T(x+'%',m.x,m.y+13,12)}).join('')})();
X.sale=bg('#fff4ea')+P('M28 60L60 34H170Q178 34 178 42V104Q178 112 170 112H60L28 86z','#e23d4b')+C(52,73,7,'#fff')+T('خصم 25%',116,68,20,'#fff')+T('السعر 300 دينار',116,94,13,'#fff');
// الوحدة الثامنة
X.tree=bg()+T('البداية',100,20,13)+br(100,26,52,42)+br(100,26,148,42)+tag('فطائر',148,54)+tag('بيض',52,54)+[148,52].map(x=>[-30,0,30].map((d,i)=>br(x,64,x+d*1.02,88)+T(['عصير','حليب','قهوة'][i],x+d*1.02,102,10.5)).join('')).join('');
X.shirt=bg()+T('البداية',100,18,12)+[['أزرق',52],['أحمر',148]].map(([c,x])=>br(100,23,x,36)+tag(c,x,47)+[['رمادي',-24],['أسود',24]].map(([s,d])=>br(x,57,x+d,72)+T(s,x+d,86,10.5)+[['بني',-11],['أبيض',11]].map(([z,e])=>br(x+d,91,x+d+e,106)+T(z,x+d+e,120,9)).join('')).join('')).join('');
X.coindie=bg()+coin(60,76,32)+die(112,46,58,6,'#2f9a55');
X.cards=bg()+[[1,'#f08a24'],[2,'#2f9a55'],[3,'#f08a24'],[4,'#2f9a55'],[5,'#f08a24'],[6,'#2f9a55'],[7,'#f08a24'],[8,'#2f9a55']].map(([n,c],i)=>card(24+(i%4)*40,24+Math.floor(i/4)*54,n,c)).join('');
X.spfive=bg()+spin(100,75,56,['#9aa4ad','#ffd23f','#4fb06a','#4f9be8','#e23d4b'],null,40);
X.spsix=bg()+spin(100,75,56,['#e23d4b','#e23d4b','#e23d4b','#4fb8e8','#ffd23f','#ffd23f'],null,40);
X.speight=bg()+spin(100,75,56,['#e23d4b','#7c6bc4','#ffe04a','#ffe04a','#8fd07a','#8fd07a','#8fd07a','#8fd07a'],null,20);
X.spnum=bg()+spin(100,75,56,['#bfe08a','#a9d46c','#bfe08a','#a9d46c','#bfe08a','#a9d46c','#bfe08a','#a9d46c'],['1','2','2','3','4','4','4','5'],70);
X.splet=bg()+spin(100,75,56,['#8fd3f0','#6bbfe6','#8fd3f0','#6bbfe6','#8fd3f0','#6bbfe6'],['ب','ج','ج','أ','ب','ج'],60);
X.spfour=bg()+spin(100,75,56,['#fff','#e23d4b','#4f9be8','#e23d4b'],null,50);
X.spwin=bg()+spin(54,75,40,['#e9a35c','#d98a3c','#e9a35c'],['أ','ج','ب'],60)+spin(148,75,40,['#e23d4b','#ffe04a','#4f9be8','#ffe04a'],null,130);
X.spgreen=bg()+spin(100,75,56,['#e23d4b','#ffd23f','#ffd23f','#4fb06a','#ffd23f','#4fb06a'],null,60);
X.bag=bg()+P('M78 34Q100 44 122 34L114 48Q160 70 152 112 146 138 100 138 54 138 48 112 40 70 86 48z','#e9dcc2','stroke="#a9713f" stroke-width="3"')+[['#4f9be8',4],['#4fb06a',5],['#e23d4b',3]].flatMap(([c,n])=>Array(n).fill(c)).map((c,i)=>C(70+(i%4)*20,82+Math.floor(i/4)*19,8,c)).join('');
X.flow=bg()+P('M76 88H124L116 140H84z','#6fb6dc')+[['#ffd23f',3],['#f07ab0',4],['#d3312f',1]].flatMap(([c,n])=>Array(n).fill(c)).map((c,i)=>{const x=36+(i%4)*42,y=i<4?26:62;return L(`M${x} ${y}L100 92`,2,'#3f8f4f')+N(6,k=>{const g=go(V(x,y),k*60,8);return C(g.x,g.y,6,c)})+C(x,y,5,'#5a3a1c')}).join('');
X.balls=bg()+R(24,34,152,82,'#d5efff',12,'stroke="#4fb8e8" stroke-width="4"')+['r','r','b','r','b','r','r','b'].map((c,i)=>C(48+(i%4)*35,56+Math.floor(i/4)*38,13,c=='r'?'#e23d4b':'#4f9be8')).join('');
X.signs=bg()+N(8,i=>{const x=44+(i%4)*38,y=48+Math.floor(i/4)*52;return P(`M${x} ${y-22}L${x+14} ${y}L${x} ${y+22}L${x-14} ${y}z`,i?'#3a9ad9':'#e23d4b')});
X.eyes=bg()+[['أسود',18,'#23272e'],['بني',9,'#b4561c'],['عسلي',3,'#f3b92c'],['أخرى',2,'#2fa556']].map(([t,v,c],i)=>R(48,22+i*27,v*7,18,c,2)+T(t,25,36+i*27,11.5)+T(v,58+v*7,36+i*27,12,BLU)).join('')+L('M48 14V130H184',2);
X.safe=bg('#d9dee2')+R(76,58,42,42,'#8fd000',0,'stroke="#33424f" stroke-width="2"')+R(16,14,168,122,'none',0,'stroke="#33424f" stroke-width="3"')+T('آمنة',97,84,13)+T('2 سم',97,52,12)+T('8 سم',100,130,13)+T('6 سم',36,78,13);
X.dart=bg()+C(100,75,64,'#fff','stroke="#33424f" stroke-width="3"')+C(100,75,16,'#e23d4b')+L('M36 75H164',1.4,'#7d8d99','stroke-dasharray="4 4"')+T('80 سم',62,69,12)+T('20 سم',100,108,12,RED);
X.trig=bg()+cells(50,24,20,5,5,()=>0)+P('M50 124L90 44 150 124z','#5bb7e0','opacity=".8" stroke="#1a5f96" stroke-width="2"');
X.trib=bg()+cells(50,34,20,5,4,()=>0)+P('M70 114L110 34 130 114z','#7cc99a','opacity=".85" stroke="#1f7a43" stroke-width="2"');
X.field=bg()+cells(25,25,10,15,10,()=>0)+P('M75 125L125 25H175L125 125z','#e23d4b','opacity=".8"');
X.para=bg()+cells(50,24,20,5,5,(x,y)=>x>0&&x<4&&y>0&&y<4,'#f5a623');
X.trap=bg()+P('M40 116V38H172V116z','#7cc6ea','stroke="#33424f" stroke-width="2"')+P('M40 116L80 68H132L172 116z','#fff','stroke="#33424f" stroke-width="2"')+T('4 م',106,62,12)+T('10 م',106,134,12)+T('3 م',94,98,12)+L('M80 68V116',1.6,RED,'stroke-dasharray="4 4"')+T('4.9 م',22,80,12);
X.boxl=bg()+[['أ','#4fb06a'],['أ','#7cc99a'],['ب','#ffd23f'],['ج','#4f9be8'],['ج','#6bbfe6'],['د','#a98bd0']].map(([s,c],i)=>card(40+(i%3)*44,26+Math.floor(i/3)*54,s,c)).join('');
for(const k in X)if(!X[k])delete X[k];
return X})();
const art=(k,c='art')=>`<svg class="${c}" viewBox="0 0 200 150" aria-hidden="true">${ART[k]}</svg>`;
