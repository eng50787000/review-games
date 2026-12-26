const PICQ=[];
// زخرفة النجمة الثمانية: كل نجمة تتلون مع التقدم، من الوسط للأطراف
const starHero=p=>{const W=10,H=4,C=100,cl=['#1f4e8c','#0d6b57','#b0701a','#96382a'],cells=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)cells.push({x,y,d:Math.hypot(x-4.5,(y-1.5)*1.6)+((x*7+y*3)%5)*.07});
 [...cells].sort((a,b)=>a.d-b.d).forEach((c,i)=>c.on=i<Math.round(p/100*W*H));
 const star=(r)=>Array.from({length:16},(_,i)=>{const a=i*Math.PI/8,q=i%2?r*.7654:r;return`${(q*Math.cos(a)).toFixed(1)},${(q*Math.sin(a)).toFixed(1)}`}).join(' ');
 return`<svg viewBox="0 0 1000 400" role="img" aria-label="زخرفة إسلامية تتلون نجومها مع التقدم"><rect width="1000" height="400" fill="#0b4a4a"/>${cells.map(c=>`<g transform="translate(${c.x*C+50} ${c.y*C+50})"><polygon points="${star(50)}" fill="${c.on?cl[(c.x+c.y*2)%4]:'#eef4f1'}" stroke="#0b4a4a" stroke-width="3"/><polygon points="${star(25)}" fill="${c.on?'#f3d27a':'#d3e2dc'}"/><circle r="8" fill="${c.on?'#fff':'#eef4f1'}"/></g>`).join('')}</svg>`};
const inD=k=>b=>b.d==k;
const GAME={key:'islam9',title:'مراجعة الإسلامية',total:50,hero:starHero,domains:DOMAINS,domTitle:'مجالات الاختبار',
 domNote:'توزيع الدرجات من نموذج تجريبي ٢٠٢٦–٢٠٢٧. الحديث الشريف ما طلع في النماذج التجريبية اللي عندنا، لكنه من الكتاب.',
 intro:'كل دروس الفصل الأول، الصف التاسع. مع كل جواب صح تتلون نجوم الزخرفة:',
 modes:[['tf','tf','مع تصحيح الخطأ',1],['rule','rule','يجوز أو لا يجوز',2],['who','who','الصحابة والأقوال',3],['term','terms','من التعريف',1],['fix','fix','ما تحته خط',2],['sort','sort','كل شي بمكانه',3]],who:'من هو؟ ومن القائل؟',
 examNote:'ترتيب الأسئلة ودرجاتها مثل نموذج تجريبي ٢٠٢٦–٢٠٢٧، وورقة المدرسة ممكن تختلف. المقالي تصحيحه ذاتي من نقاط الجواب.',
 exam:[{t:'السؤال الأول: العقيدة',f:inD('aq'),parts:[['n',4,1],['mt',3,1],['e',1,4]]},{t:'السؤال الثاني: الفقه',f:inD('fq'),parts:[['n',4,1],['r',4,1],['e',1,4]]},{t:'السؤال الثالث: السيرة',f:inD('sr'),parts:[['m',3,1],['w',4,1],['e',1,4]]},{t:'السؤال الرابع: التهذيب',f:inD('tz'),parts:[['n',3,1],['mtw',3,1],['e',1,4]]},{t:'السؤال الخامس: الثقافة الإسلامية',f:inD('th'),parts:[['n',3,1],['e',1,3]]}],
 footer:'الأسئلة مبنية على كتاب التربية الإسلامية للصف التاسع، الفصل الأول ٢٠٢٦–٢٠٢٧، ومع كل جواب رقم صفحته. صفحة عائلية وليست موقعاً رسمياً.'};
