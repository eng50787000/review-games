// رسوم رياضيات أصلية تتولد من مفتاح قصير، مثل pie:1/6 أو hun:48. المقاس 0 0 200 150
const art0=(()=>{const I='#26323a',BL='#2f86c4',OR='#f08a24',RD='#d63f24',P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,L=(d,w=2,c=I,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,R=(x,y,w,h,f,r=0,k='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${k}/>`,C=(x,y,r,f,k='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${k}/>`,N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const ar=s=>String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace('.','٫');
const T=(s,x,y,z=13,c=I)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="middle" font-weight="700" font-family="Plx,sans-serif">${ar(s)}</text>`;
const bg=c=>R(0,0,200,150,c,14),st=`stroke="${I}" stroke-width="1.600"`;
const pie=(x,y,r,n,k,c=OR)=>n==1?C(x,y,r,k?c:'#fff',st):N(n,i=>{const q=j=>{const a=j*2*Math.PI/n;return`${(x+r*Math.sin(a)).toFixed(1)} ${(y-r*Math.cos(a)).toFixed(1)}`};return P(`M${x} ${y}L${q(i)}A${r} ${r} 0 0 1 ${q(i+1)}z`,i<k?c:'#fff',st+' stroke-linejoin="round"')});
// شريط مقسوم، والتلوين يبدأ من اليمين مثل الكتاب
const bar=(x,y,w,h,n,f)=>N(n,i=>R(+(x+w-(i+1)*w/n).toFixed(2),y,+(w/n).toFixed(2),h,f(i)||'#fff',0,st));
// شبكة المئة: كل عمود عشرة، والتلوين أعمدة من اليمين ومن الأعلى
const hun=(x,y,s,f)=>{const q=s/10;return R(x,y,s,s,'#fff')+N(100,i=>{const c=f(i);return c?R(+(x+s-(Math.floor(i/10)+1)*q).toFixed(2),+(y+i%10*q).toFixed(2),q,q,c):''})+L(N(11,i=>`M${(x+i*q).toFixed(2)} ${y}V${y+s}M${x} ${(y+i*q).toFixed(2)}H${x+s}`),.9,'#5b7282')+R(x,y,s,s,'none',0,st)};
const clock=(x,y,r,h,m,s)=>{const H=(a,l,w,c)=>L(`M${x} ${y}L${(x+l*Math.sin(a)).toFixed(1)} ${(y-l*Math.cos(a)).toFixed(1)}`,w,c),t=Math.PI*2;return C(x,y,r,'#fff',`stroke="#8b5bb0" stroke-width="${r*.09}"`)+N(60,i=>{const a=i*t/60,q=i%5?.93:.89;return L(`M${(x+r*.96*Math.sin(a)).toFixed(1)} ${(y-r*.96*Math.cos(a)).toFixed(1)}L${(x+r*q*Math.sin(a)).toFixed(1)} ${(y-r*q*Math.cos(a)).toFixed(1)}`,i%5?.6:1.4,'#6b7680')})+N(12,i=>T(i+1,+(x+r*.75*Math.sin((i+1)*t/12)).toFixed(1),+(y-r*.75*Math.cos((i+1)*t/12)+r*.075).toFixed(1),+(r*.21).toFixed(1)))+H((h%12+m/60)*t/12,r*.46,r*.085,I)+H((m+(s||0)/60)*t/60,r*.66,r*.06,I)+(s==null?'':H(s*t/60,r*.72,r*.025,RD))+C(x,y,r*.06,I)};
// خط أعداد من 0 إلى 1. الأعداد تكبر باتجاه اليمين مثل الكتاب
const axis=(n,y=88)=>L(`M14 ${y}H186`,2.500)+N(n+1,i=>L(`M${(24+i*152/n).toFixed(1)} ${y-6}V${y+6}`,2));
const cell=(x,y,q)=>C(x,y,q,BL);
const K={
dots:([a])=>{const[g,n]=a.split('x').map(Number),w=180/g;return bg('#eef6fb')+N(g,i=>R(10+i*w+4,28,w-8,94,'#fff',14,'stroke="#9cc3dc" stroke-width="2"')+N(n,j=>cell(10+i*w+w/2+(j%2?12:-12),54+Math.floor(j/2)*40,9)))},
groups:([t,g])=>{const q=Math.floor(t/g),r=t%g,w=184/g;return bg('#eef6fb')+N(+g,i=>R(8+i*w+3,16,w-6,76,'#fff',12,'stroke="#9cc3dc" stroke-width="2"')+N(q,j=>cell(8+i*w+w/2,32+j*22,7.500)))+T('الباقي',150,125,13)+N(r,j=>C(112-j*22,120,7.500,OR))},
arr:([a])=>{const[m,n]=a.split('x').map(Number);return bg('#eef6fb')+N(m,i=>N(n,j=>cell(100+(j-(n-1)/2)*28,75+(i-(m-1)/2)*36,10)))},
jump:([t,s])=>{const X=v=>14+v*172/t;return bg('#eef6fb')+L('M8 98H192',2.500)+N(+t+1,i=>L(`M${X(i).toFixed(1)} 92V104`,1.800)+(i%s?'':T(i,+X(i).toFixed(1),124,13)))+N(t/s,i=>{const a=X(t-i*s),b=X(t-(i+1)*s);return L(`M${a.toFixed(1)} 90Q${((a+b)/2).toFixed(1)} 34 ${(b+3).toFixed(1)} 86`,3,RD)+P(`M${b.toFixed(1)} 91L${(b+1).toFixed(1)} 79 ${(b+10).toFixed(1)} 84z`,RD)+T('− '+s,+((a+b)/2).toFixed(1),50,12,RD)})},
long:([a,b,q])=>bg('#fdf6e8')+L('M92 40V112M92 62H160',3)+T(a,56,58,24)+T(b,126,54,24)+T('\u202d'+String(q)[0]+'؟\u202c',126,92,24,RD),
pie:([f])=>{const[k,n]=f.split('/').map(Number);return bg('#fff3e2')+pie(100,75,58,n,k)},
pies:([n,...k])=>{const w=186/k.length,r=Math.min(w/2-6,40);return bg('#fff3e2')+k.map((v,i)=>pie(+(193-w*(i+.5)).toFixed(1),75,r,+n,+v)).join('')},
grid:([a,k])=>{const[m,n]=a.split('x').map(Number),q=34;return bg('#fff3e2')+N(m*n,i=>R(100+n*q/2-(i%n+1)*q,75-m*q/2+Math.floor(i/n)*q,q,q,i<k?OR:'#fff',0,st))},
line:([n,k])=>bg('#eef6fb')+axis(+n)+T(0,24,116,16)+T(1,176,116,16)+C(+(24+k*152/n).toFixed(1),88,7,RD),
dline:([a,b])=>bg('#eef6fb')+axis(10)+T(a,24,116,16)+T(+a+1,176,116,16)+C(+(24+b*1.52).toFixed(1),88,7,RD)+T(a+'.'+b,+(24+b*1.52).toFixed(1),68,15,RD),
bars:([s])=>{const l=s.split(','),h=l.length>2?30:38,g=(130-l.length*h)/(l.length+1);return bg('#fff3e2')+l.map((f,i)=>{const[k,n]=f.split('/').map(Number);return bar(12,+(10+g+i*(h+g)).toFixed(1),176,h,n,j=>j<k&&[OR,BL,'#46a04b'][i])}).join('')},
add:([n,a,b])=>bg('#fff3e2')+bar(12,48,176,54,+n,i=>i<a?OR:i<+a+ +b?BL:0),
sub:([n,k,x])=>bg('#fff3e2')+bar(12,48,176,54,+n,i=>i<k&&OR)+N(+x,i=>{const w=176/n,a=188-(k-i)*w;return L(`M${(a+7).toFixed(1)} 58L${(a+w-7).toFixed(1)} 92M${(a+w-7).toFixed(1)} 58L${(a+7).toFixed(1)} 92`,3.500,RD)}),
ten:([k])=>bg('#eaf7ee')+bar(46,20,108,110,10,i=>i<k&&'#46a04b'),
wten:([w,k])=>bg('#eaf7ee')+N(+w,i=>bar(110-i*4,34,78,82,10,()=>'#46a04b'))+bar(12,34,78,82,10,i=>i<k&&'#46a04b'),
hun:([k])=>bg('#eaf7ee')+hun(43,18,114,i=>i<k&&'#46a04b'),
hunhun:([a,b])=>bg('#eaf7ee')+hun(106,32,86,i=>i<a&&'#46a04b')+hun(8,32,86,i=>i<b&&BL),
whun:([w,k])=>{const s=44;return bg('#eaf7ee')+N(+w,i=>hun(152-i*48,53,s,()=>'#46a04b'))+hun(152-w*48,53,s,i=>i<k&&'#46a04b')},
hadd:([a,b])=>bg('#eaf7ee')+hun(43,18,114,i=>i<a?OR:i<+a+ +b?BL:0),
hsub:([a,b])=>{const s=114,q=11.4;return bg('#eaf7ee')+hun(43,18,s,i=>i<a&&'#46a04b')+N(+b,j=>{const i=a-1-j,x=43+s-(Math.floor(i/10)+1)*q,y=18+i%10*q;return L(`M${(x+2.500).toFixed(1)} ${(y+2.500).toFixed(1)}l6.400 6.400m0-6.400l-6.400 6.400`,2,RD)})},
clock:([h,m,s])=>bg('#f3ebfa')+clock(100,75,64,+h,+m,+s),
clock2:([h,m,a,b])=>bg('#f3ebfa')+clock(149,68,43,+h,+m)+clock(51,68,43,+a,+b)+T('البداية',149,134,13)+T('النهاية',51,134,13),
ruler:([k])=>bg('#fdf6e8')+R(17,42,+(k*16).toFixed(1),14,RD,4)+R(8,66,184,44,'#f2c879',4,'stroke="#b98a35" stroke-width="2"')+N(11,i=>L(`M${17+i*16} 68V${i%5?80:84}`,1.600)+T(i,17+i*16,100,12)),
scale:([g])=>bg('#fdf6e8')+P('M52 62H148L138 74H62z','#8fa1b3')+R(70,74,60,8,'#5a6b7d')+P('M48 82H152L164 132H36z','#dfe6ec',st)+R(64,94,72,26,'#1f2b36',5)+T(g+' جم',100,113,16,'#8ff0b0')+C(82,48,14,'#d63f24')+C(108,46,16,'#d63f24')+C(130,50,12,'#e8553b')+C(96,28,13,'#e8553b')+L('M108 30Q110 22 116 20M96 15Q97 10 101 8',2.500,'#2f7d3b'),
jug:([w,q])=>{const n=+w,W=186/n;return bg('#eef6fb')+N(n,i=>{const x=193-W*(i+1)+8,l=i<n-1?4:q-1,h=84;return R(x,+(118-h*l/4).toFixed(1),W-24,+(h*l/4).toFixed(1),'#f0653a')+L(`M${x} 30V118H${x+W-24}V30`,3,'#5b7282')+L(`M${x+W-24} 46q14 4 14 24t-14 24`,3,'#5b7282')+N(4,j=>L(`M${x+3} ${118-h*(j+1)/4}h10`,1.800,'#26323a'))+T('١ لتر',x+(W-24)/2,138,12)})},
coins:([v,n])=>bg('#fdf6e8')+N(+n,i=>{const x=36+i%5*32,y=62+i%2*28;return C(x,y,19,'#c3ccd6','stroke="#7f8d9a" stroke-width="2.500"')+C(x,y,14.500,'none','stroke="#9aa8b4" stroke-width="1.200"')+T(v,x,y+3,12)+T('فلس',x,y+12,7)})
};
return k=>{const[t,...a]=k.split(':');return K[t](a)}})();
const ART={};PICQ.forEach(q=>ART[q[1]]=art0(q[1]));
const art=(k,c='')=>`<svg class="${c}" viewBox="0 0 200 150" aria-hidden="true">${ART[k]||art0(k)}</svg>`;
