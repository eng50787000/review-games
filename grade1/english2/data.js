// إنجليزي أولى، الفصل الثاني (كتاب Skyline 1B، الوحدات ٥ إلى ٨).
// المصدر: بنك أسئلة الوزارة مع نموذج الإجابة، الفصل الثاني، ١٤ صفحة. الرقم الأخير صفحة البنك.
// كل كلمة وجملة هني من البنك نفسه. الخيارات الخطأ والصور وترتيب الكلام من عندنا.
// رقم السؤال = ترتيبه بالقائمة، فالجديد ينضاف آخر الملف فقط. LES يقول كل سؤال بأي درس.
const LES={};
const {UNITS,SUM,TF,MCQ,WHO,TERMS,FIX,RULE,LINK,PICQ,SORT,ORDER,ESSAY,VIDS}=(()=>{
const X=H.pics,LN=['نقرأ ونجاوب','الكلمة المختلفة','الجملة وصورتها','نكتب الكلمة','نرتب الجملة'];
const UNITS={1:{t:'المزرعة والبيت',s:'',L:LN},2:{t:'الأكل والنزهة',s:'',L:LN},3:{t:'الرياضة واللعب',s:'',L:LN},4:{t:'الطبيعة والمزارعون',s:'',L:LN}};
const TF=[],MCQ=[],WHO=[],TERMS=[],FIX=[],RULE=[],LINK=[],PICQ=[],SORT=[],ORDER=[],ESSAY=[],VIDS=[];
const pic=k=>`<span class="pic">${X[k]}</span>`,en=(s,say=s)=>`<span class="en" data-say="${say}">${s}</span>`,w=s=>`<span class="en">${s}</span>`,say=s=>`<span data-say="${s}"></span>`;
const q=(u,l,p,t,a,...o)=>{LES['m'+MCQ.length]=l;MCQ.push([u,t,a,o[0]||'',o[1]||'','',p])};
const tf=(u,p,s,k,real)=>{LES['n'+TF.length]=0;TF.push([u,en(s)+pic(k),real?0:1,real?`الصورة: ${w(real)}`:'',p])};
const odd=(u,p,a,...o)=>q(u,1,p,'أَيُّ كَلِمَةٍ نِهايَتُها <b>مُخْتَلِفَةٌ</b>؟'+say([a,...o].sort().join(', ')),w(a),...o.map(w));
const rhyme=(u,p,k,a,...o)=>q(u,1,p,'أَيُّ كَلِمَةٍ لَها نَفْسُ النِّهايَةِ؟'+en(k),w(a),...o.map(w));
const word=(u,l,p,k,a,...o)=>q(u,l,p,'أَيُّ كَلِمَةٍ تُناسِبُ الصّورَةَ؟'+pic(k),w(a),...o.map(w));
const s2p=(u,p,s,a,...o)=>q(u,2,p,en(s)+'<small>أَيْنَ الصّورَةُ؟</small>',X[a],...o.map(k=>X[k]));
const p2s=(u,p,k,a,...o)=>q(u,2,p,'أَيُّ جُمْلَةٍ تُناسِبُ الصّورَةَ؟'+pic(k),w(a),...o.map(w));
const miss=(u,p,k,full,t,a,...o)=>q(u,3,p,'أَكْمِلِ الحُروفَ النّاقِصَةَ.'+pic(k)+`<span class="en big" data-say="${full}">${t.replace(/_/g,'<i>_</i>')}</span>`,w(a),...o.map(w));
const spell=(u,p,k,a,...o)=>q(u,3,p,'أَيُّ كِتابَةٍ صَحيحَةٌ؟'+say(a)+pic(k),w(a),...o.map(w));
const first=(u,p,k,full,...o)=>q(u,3,p,'ما أَوَّلُ حَرْفٍ في الكَلِمَةِ؟'+say(full)+pic(k),w(full[0]),...o.map(w));
const fill=(u,p,k,s,a,...o)=>q(u,4,p,'ما الكَلِمَةُ النّاقِصَةُ؟'+pic(k)+`<span class="en">${s.replace('_','<i>____</i>')}</span>`,w(a),...o.map(w));
const right=(u,p,...o)=>q(u,4,p,'أَيُّ جُمْلَةٍ مَكْتوبَةٌ صَحيحَةً؟',...o.map(w));
// الجواب يطلع جملة عادية بدل كلمات بينها أسهم
const ord=(u,p,s,ar,cut)=>{const r=(cut?s.split('|'):s.split(' '));LES['o'+ORDER.length]=4;r.join=()=>Array.prototype.join.call(r,' ');ORDER.push({u,p,t:'رَتِّبِ الكَلِماتِ: '+`«${ar}»`,r})};
const sort=(u,l,p,r)=>{LES['s'+SORT.length]=l;SORT.push({u,p,t:'صِلِ الصّورَةَ بِالكَلامِ.',r})};

// ==== الوحدة ٥ (صفحات ٣ إلى ٥) ====
tf(1,3,'It is a big farm.','farm');tf(1,3,'This is a tap.','van','a van');tf(1,3,'This is a tap.','tap');tf(1,4,'The cat is on the mat.','mat');tf(1,4,'I can see corn.','cap','a cap');tf(1,4,'This is the Kuwaiti flag.','flag');tf(1,4,'It is between the boxes.','behind','behind the box');tf(1,5,'She can clap.','clap');tf(1,5,'in the barn','floor','on the floor');tf(1,5,'in the barn','barn');
odd(1,3,'tap','can','ran');odd(1,3,'pan','map','nap');odd(1,3,'cap','van','man');odd(1,3,'map','van','pan');odd(1,3,'man','tap','cap');odd(1,3,'nap','can','man');
rhyme(1,3,'van','man','tap','map');rhyme(1,3,'map','cap','can','ran');rhyme(1,3,'nap','tap','pan','van');
word(1,1,3,'map','map','man','pan');word(1,1,3,'pan','pan','cap','van');word(1,1,3,'cap','cap','can','tap');word(1,1,3,'van','van','nap','man');word(1,1,3,'nap','nap','map','ran');word(1,1,3,'tap','tap','cap','pan');
sort(1,1,3,[['🗺️','map'],['🍳','pan'],['🧢','cap'],['🚐','van']]);
s2p(1,4,'It is between the boxes.','btw','behind','onbox');s2p(1,4,'This is the Kuwaiti flag.','flag','dhow','farm');s2p(1,4,'The cat is on the mat.','mat','btw','floor');s2p(1,4,'I can see corn.','corn','tap','garden');s2p(1,3,'It is a big farm.','farm','garden','dhow');s2p(1,5,'on the floor','floor','barn','onbox');
p2s(1,4,'mat','The cat is on the mat.','It is between the boxes.','I can see corn.');p2s(1,4,'btw','It is between the boxes.','The cat is on the mat.','This is a tap.');p2s(1,4,'corn','I can see corn.','This is the Kuwaiti flag.','She can clap.');p2s(1,4,'flag','This is the Kuwaiti flag.','It is a big farm.','I can see corn.');p2s(1,5,'clap','She can clap.','This is a tap.','in the barn');
miss(1,5,'gate','gate','g__e','at','it','ot');miss(1,5,'behind','behind','b__ind','eh','he','ah');miss(1,5,'garden','garden','ga__en','rd','dr','rt');miss(1,5,'dhow','dhow','dh__','ow','wo','aw');
spell(1,5,'gate','gate','gaet','gete');spell(1,5,'garden','garden','gadren','gardin');spell(1,5,'dhow','dhow','dohw','dhaw');spell(1,5,'behind','behind','behaind','bihend');
word(1,3,5,'garden','garden','gate','dhow');word(1,3,5,'dhow','dhow','behind','garden');first(1,5,'gate','gate','d','b');first(1,5,'dhow','dhow','b','g');
ord(1,5,'in the barn','في الحَظيرَةِ');ord(1,5,'on the floor','عَلى الأَرْضِ');ord(1,5,'She can clap.','هِيَ تَسْتَطيعُ أَنْ تُصَفِّقَ');ord(1,4,'I can see corn.','أَسْتَطيعُ أَنْ أَرى الذُّرَةَ');ord(1,3,'It is a big farm.','إِنَّها مَزْرَعَةٌ كَبيرَةٌ');
fill(1,5,'barn','in the _','barn','floor','flag');fill(1,5,'floor','on the _','floor','barn','farm');fill(1,5,'clap','She can _.','clap','corn','cap');fill(1,4,'mat','The cat is on the _.','mat','map','man');
right(1,5,'She can clap.','she can clap.','She canclap.');

// ==== الوحدة ٦ (صفحات ٦ إلى ٨) ====
tf(2,6,'The juice is yummy.','juice');tf(2,6,'The boy has pizza.','boyb','a burger');tf(2,6,'The boy has pizza.','boyp');tf(2,7,'There are 6 carrots.','six');tf(2,7,'There are 6 carrots.','four','4 carrots');tf(2,7,'She eats ice cream.','ice');tf(2,7,'We are in a picnic.','milk','She buys milk.');tf(2,8,'I am hungry.','hungry');tf(2,8,'She buys milk.','milk');tf(2,8,'It is an ice cream.','choc','chocolate');
odd(2,6,'kam','sit','kit');odd(2,6,'tam','pit','fit');odd(2,6,'pan','jam','yam');odd(2,6,'jam','sit','fit');odd(2,6,'yam','pit','kit');odd(2,6,'sit','jam','yam');
rhyme(2,6,'sit','fit','jam','pan');rhyme(2,6,'jam','yam','kit','pan');rhyme(2,6,'kit','pit','yam','pan');
word(2,1,6,'jam','jam','yam','sit');word(2,1,6,'yam','yam','kit','jam');word(2,1,6,'pan','pan','pit','jam');
sort(2,1,6,[['🍠','yam'],['🍳','pan'],['🍕','pizza'],['🥕','carrot']]);
s2p(2,7,'There are 6 carrots.','six','four','corn');s2p(2,7,'He likes pizza.','boyp','boyb','ice');s2p(2,7,'We are in a picnic.','picnic','farm','milk');s2p(2,7,'She eats ice cream.','ice','boyp','milk');s2p(2,6,'The juice is yummy.','juice','burger','jam');s2p(2,8,'She buys milk.','milk','hungry','boyb');
p2s(2,7,'picnic','We are in a picnic.','He likes pizza.','There are 6 carrots.');p2s(2,7,'six','There are 6 carrots.','The juice is yummy.','She eats ice cream.');p2s(2,7,'boyp','He likes pizza.','She buys milk.','We are in a picnic.');p2s(2,7,'ice','She eats ice cream.','He likes pizza.','There are 6 carrots.');p2s(2,8,'hungry','I am hungry.','She buys milk.','The juice is yummy.');
miss(2,8,'choc','chocolate','ch_co_ate','o , l','a , l','o , n');miss(2,8,'basket','basket','ba_k_t','s , e','c , i','s , o');miss(2,8,'peanut','peanut','pe_n_t','a , u','i , u','a , o');miss(2,8,'burger','burger','b_r_er','u , g','a , g','u , j');
spell(2,8,'burger','burger','borger','burjer');spell(2,8,'basket','basket','bascit','baskt');spell(2,8,'peanut','peanut','penaut','peanot');spell(2,8,'choc','chocolate','chocolat','shocolate');
word(2,3,8,'basket','basket','burger','peanut');word(2,3,8,'peanut','peanut','chocolate','basket');first(2,8,'peanut','peanut','b','d');first(2,8,'basket','basket','p','c');
sort(2,3,8,[['🍫','chocolate'],['🧺','basket'],['🥜','peanut'],['🍔','burger']]);
ord(2,8,'It is an ice cream.','إِنَّها مُثَلَّجاتٌ');ord(2,8,'I am hungry.','أَنا جائِعٌ');ord(2,8,'She buys milk.','هِيَ تَشْتَري الحَليبَ');ord(2,7,'He likes pizza.','هُوَ يُحِبُّ البيتزا');ord(2,6,'The juice is yummy.','العَصيرُ لَذيذٌ');
fill(2,8,'milk','She buys _.','milk','juice','pizza');fill(2,8,'hungry','I am _.','hungry','yummy','picnic');fill(2,7,'six','There are 6 _.','carrots','burgers','baskets');fill(2,6,'juice','The _ is yummy.','juice','pizza','milk');
right(2,8,'I am hungry.','i am hungry.','I amhungry.');

// ==== الوحدة ٧ (صفحات ٩ إلى ١١) ====
tf(3,9,'I go to the gym.','gym');tf(3,9,'I play with my kite.','readb','a book');tf(3,9,'I play with my kite.','kite');tf(3,10,'She is sleeping.','sleep');tf(3,10,'She is sleeping.','swing','swing in the park');tf(3,10,'Kick the ball.','kick');tf(3,10,'a hot pot','hot');tf(3,11,'She is reading.','read');tf(3,11,'a red pot','blue','a blue pot');tf(3,11,'running fast','run');
odd(3,9,'can','mop','hop');odd(3,9,'top','dot','hot');odd(3,9,'man','got','pot');odd(3,9,'hop','dot','pot');odd(3,9,'hot','top','mop');odd(3,9,'pot','can','man');
rhyme(3,9,'hot','pot','mop','man');rhyme(3,9,'mop','top','dot','can');rhyme(3,9,'got','dot','hop','man');
word(3,1,9,'red','pot','hop','can');word(3,1,9,'man','man','mop','dot');
s2p(3,10,'She is sleeping.','sleep','read','swing');s2p(3,10,'Kick the ball.','kick','run','kite');s2p(3,10,'a hot pot','hot','blue','mug');s2p(3,10,'swing in the park','swing','slide','gym');s2p(3,9,'I play with my kite.','kite','kick','readb');s2p(3,11,'a red pot','red','blue','hot');
p2s(3,10,'kick','Kick the ball.','She is sleeping.','a hot pot');p2s(3,10,'swing','swing in the park','I go to the gym.','She is sleeping.');p2s(3,10,'sleep','She is sleeping.','She is reading.','Kick the ball.');p2s(3,9,'gym','I go to the gym.','I play with my kite.','swing in the park');p2s(3,11,'read','She is reading.','She is sleeping.','running fast');
miss(3,11,'sports','sports','s_or_s','p , t','b , t','p , d');miss(3,11,'park','park','pa__','rk','kr','rc');miss(3,11,'slide','slide','s_i_e','l , d','r , d','l , b');miss(3,11,'down','down','d_w_','o , n','a , n','o , m');
spell(3,11,'park','park','prak','barck');spell(3,11,'slide','slide','silde','slaid');spell(3,11,'sports','sports','sborts','sprots');spell(3,11,'down','down','dwon','daun');
word(3,3,11,'slide','slide','sports','down');word(3,3,11,'sports','sports','park','slide');first(3,11,'park','park','b','d');first(3,11,'down','down','b','p');
ord(3,11,'She is reading.','هِيَ تَقْرَأُ');ord(3,11,'a red pot','قِدْرٌ أَحْمَرُ');ord(3,10,'Kick the ball.','ارْكُلِ الكُرَةَ');ord(3,10,'swing in the park','تَأَرْجَحْ في الحَديقَةِ');ord(3,9,'I go to the gym.','أَذْهَبُ إِلى الصّالَةِ الرِّياضِيَّةِ');
fill(3,11,'read','She is _.','reading','running','sleeping');fill(3,11,'red','a _ pot','red','hot','fast');fill(3,10,'kick','Kick the _.','ball','pot','kite');fill(3,9,'kite','I play with my _.','kite','ball','park');
right(3,11,'She is reading.','she is reading.','Sheis reading.');

// ==== الوحدة ٨ (صفحات ١٢ إلى ١٤) ====
tf(4,12,'He drinks water.','drink');tf(4,12,'The monkey climbs a tree.','climb');tf(4,12,'The monkey climbs a tree.','ducks','The ducks swim in the pond.');tf(4,13,'There are 27 sheep.','s7','7 sheep');tf(4,13,'He waters the plants.','water');tf(4,13,'They feed the rabbits.','feed');tf(4,13,'The ducks swim in the pond.','hens','Hens lay eggs.');tf(4,14,"It's a sunny day.",'sunny');tf(4,14,'Birds can fly.','birds');tf(4,14,'Hens lay eggs.','hens');
odd(4,12,'ted','rug','bug');odd(4,12,'jug','fed','red');odd(4,12,'mug','bed','ted');odd(4,12,'bed','jug','mug');odd(4,12,'bug','red','bed');odd(4,12,'red','rug','jug');
rhyme(4,12,'bed','red','bug','mug');rhyme(4,12,'bug','rug','fed','red');rhyme(4,12,'jug','mug','bed','ted');
word(4,1,12,'bed','bed','bug','fed');word(4,1,12,'bug','bug','bed','jug');word(4,1,12,'mug','mug','red','rug');word(4,1,12,'jug','jug','ted','bug');word(4,1,12,'rug','rug','bed','mug');
s2p(4,13,'There are 27 sheep.','s27','s7','ducks');s2p(4,13,'He waters the plants.','water','drink','feed');s2p(4,13,'They feed the rabbits.','feed','hens','water');s2p(4,13,'The ducks swim in the pond.','ducks','birds','s7');s2p(4,12,'The monkey climbs a tree.','climb','climbn','feed');s2p(4,14,'Birds can fly.','birds','rooster','ducks');
p2s(4,13,'water','He waters the plants.','He drinks water.','They feed the rabbits.');p2s(4,13,'ducks','The ducks swim in the pond.','Birds can fly.','There are 27 sheep.');p2s(4,13,'feed','They feed the rabbits.','Hens lay eggs.','He waters the plants.');p2s(4,12,'drink','He drinks water.','He waters the plants.','The monkey climbs a tree.');p2s(4,14,'hens','Hens lay eggs.','Birds can fly.','The ducks swim in the pond.');
miss(4,14,'farmers','farmers','f_r_ers','a , m','e , m','a , n');miss(4,14,'picture','picture','p_c_ure','i , t','e , t','i , d');miss(4,14,'rooster','rooster','r_o_ter','o , s','a , s','o , z');miss(4,14,'care','take care','tak_ ca_e','e , r','a , r','e , l');
spell(4,14,'farmers','farmers','farmrs','farmars');spell(4,14,'picture','picture','pictur','bicture');spell(4,14,'rooster','rooster','ruster','roostar');spell(4,14,'care','take care','tak care','take kare');
word(4,3,14,'rooster','rooster','farmers','picture');word(4,3,14,'farmers','farmers','take care','rooster');first(4,14,'picture','picture','b','t');first(4,14,'rooster','rooster','l','w');
sort(4,3,14,[['🐓','rooster'],['🖼️','picture'],['👨‍🌾👩‍🌾','farmers'],['👧❤️👵','take care']]);
ord(4,14,"It's a sunny day.",'إِنَّهُ يَوْمٌ مُشْمِسٌ');ord(4,14,'Birds can fly.','الطُّيورُ تَسْتَطيعُ أَنْ تَطيرَ');ord(4,14,'Hens lay eggs.','الدَّجاجُ يَبيضُ');ord(4,12,'He drinks water.','هُوَ يَشْرَبُ الماءَ');ord(4,13,'They feed the rabbits.','هُمْ يُطْعِمونَ الأَرانِبَ');
fill(4,14,'birds','Birds can _.','fly','swim','lay');fill(4,14,'hens','Hens lay _.','eggs','ducks','plants');fill(4,14,'sunny',"It's a _ day.",'sunny','yummy','hungry');fill(4,13,'ducks','The ducks _ in the pond.','swim','fly','drink');
right(4,14,'Birds can fly.','birds can fly.','Birds canfly.');

// ==== الخلاصات: الجملة ومعناها ====
const S=l=>l.map(([k,s,ar])=>`${X[k]||''}${en(s)}<small>${ar}</small>`),F=(a,b)=>[`${en(a)}<small>نَفْسُ النِّهايَةِ</small>`,`${en(b)}<small>نَفْسُ النِّهايَةِ</small>`];
const SUM={
1:[S([['farm','It is a big farm.','إِنَّها مَزْرَعَةٌ كَبيرَةٌ.'],['tap','This is a tap.','هَذا صُنْبورُ ماءٍ.'],['clap','She can clap.','هِيَ تَسْتَطيعُ أَنْ تُصَفِّقَ.']]),F('can, ran, pan, van, man','tap, map, nap, cap'),S([['btw','It is between the boxes.','هُوَ بَيْنَ الصُّنْدوقَيْنِ.'],['mat','The cat is on the mat.','القِطَّةُ عَلى البِساطِ.'],['corn','I can see corn.','أَسْتَطيعُ أَنْ أَرى الذُّرَةَ.']]),S([['gate','gate','بَوّابَةٌ'],['behind','behind','خَلْفَ'],['garden','garden','حَديقَةٌ'],['dhow','dhow','بومٌ (سَفينَةٌ)']]),S([['barn','in the barn','في الحَظيرَةِ'],['floor','on the floor','عَلى الأَرْضِ']])],
2:[S([['juice','The juice is yummy.','العَصيرُ لَذيذٌ.'],['boyp','The boy has pizza.','الوَلَدُ مَعَهُ بيتزا.']]),F('sit, kit, pit, fit','jam, yam'),S([['six','There are 6 carrots.','هُناكَ ٦ جَزَراتٍ.'],['picnic','We are in a picnic.','نَحْنُ في نُزْهَةٍ.'],['ice','She eats ice cream.','هِيَ تَأْكُلُ المُثَلَّجاتِ.']]),S([['choc','chocolate','شوكولاتَةٌ'],['basket','basket','سَلَّةٌ'],['peanut','peanut','فولٌ سودانِيٌّ'],['burger','burger','بَرْغَرٌ']]),S([['hungry','I am hungry.','أَنا جائِعٌ.'],['milk','She buys milk.','هِيَ تَشْتَري الحَليبَ.']])],
3:[S([['gym','I go to the gym.','أَذْهَبُ إِلى الصّالَةِ الرِّياضِيَّةِ.'],['kite','I play with my kite.','أَلْعَبُ بِطائِرَتي الوَرَقِيَّةِ.']]),F('mop, hop, top','dot, hot, got, pot'),S([['sleep','She is sleeping.','هِيَ نائِمَةٌ.'],['kick','Kick the ball.','ارْكُلِ الكُرَةَ.'],['swing','swing in the park','تَأَرْجَحْ في الحَديقَةِ']]),S([['sports','sports','رِياضاتٌ'],['park','park','حَديقَةٌ عامَّةٌ'],['slide','slide','زُحْلوقَةٌ'],['down','down','تَحْتَ، إِلى الأَسْفَلِ']]),S([['read','She is reading.','هِيَ تَقْرَأُ.'],['run','running fast','يَجْري بِسُرْعَةٍ'],['red','a red pot','قِدْرٌ أَحْمَرُ']])],
4:[S([['drink','He drinks water.','هُوَ يَشْرَبُ الماءَ.'],['climb','The monkey climbs a tree.','القِرْدُ يَتَسَلَّقُ الشَّجَرَةَ.']]),F('ted, fed, red, bed','rug, bug, jug, mug'),S([['water','He waters the plants.','هُوَ يَسْقي النَّباتاتِ.'],['feed','They feed the rabbits.','هُمْ يُطْعِمونَ الأَرانِبَ.'],['ducks','The ducks swim in the pond.','البَطُّ يَسْبَحُ في البِرْكَةِ.']]),S([['farmers','farmers','مُزارِعونَ'],['picture','picture','صورَةٌ'],['rooster','rooster','ديكٌ'],['care','take care','اعْتَنِ']]),S([['sunny',"It's a sunny day.",'إِنَّهُ يَوْمٌ مُشْمِسٌ.'],['birds','Birds can fly.','الطُّيورُ تَسْتَطيعُ أَنْ تَطيرَ.'],['hens','Hens lay eggs.','الدَّجاجُ يَبيضُ.']])]
};
return{UNITS,SUM,TF,MCQ,WHO,TERMS,FIX,RULE,LINK,PICQ,SORT,ORDER,ESSAY,VIDS}})();
