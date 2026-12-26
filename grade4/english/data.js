// بنك المحتوى: الكلمات من جداول "Minimum words to be taught" في كتاب Skyline 4A. الجمل والقطع مؤلفة للتدريب.
// w | المعنى | صورة | جملة | خيارات خطأ
const RAW = {
1:`fitness|لياقة|🏋️|We go to the _ centre to exercise.|dairy,brain,grain
app|تطبيق|📱|I use an _ on my phone to count my steps.|coach,stadium,habit
coach|مدرّب|🧢|The _ teaches the team how to play.|vitamin,app,grain
stretch|يتمدّد / يمطّ جسمه|🤸|_ your arms and legs before you run.|Spend,Drink,Read
interesting|ممتع / مثير للاهتمام|📖|This story is so _ . I want to read it again!|hydrated,sleepy,hungry
smart|ذكي|🤓|Sara is _ . She always gets full marks.|dairy,wisely,rest
rest|يرتاح|🛋️|I am tired. I need to _ .|spend,warm up,run
habit|عادة|🪥|Brushing your teeth every day is a good _ .|stadium,app,coach
cycling|ركوب الدراجة|🚴|I ride my bike every day. I like _ .|swimming,reading,cooking
do judo|يلعب جودو|🥋|My brother goes to the club to _ . He has a black belt.|look for,hydrated,spend
spend|يقضي (الوقت)|⏳|Don't _ all your time on video games.|stretch,rest,warm up
wisely|بحكمة|🦉|Use your time _ . Don't waste it.|excited,smart,sharp
sharp|حادّ / نشيط الذهن|✨|Good sleep keeps your brain _ .|dairy,sleepy,sad
brain|دماغ / عقل|🧠|We think with our _ .|stadium,coach,grain
stadium|ملعب / استاد|🏟️|We watched the football match in the _ .|brain,vitamin,habit
walkathon|ماراثون مشي|🚶|Many people walked together in the _ .|protein,brain,app
excited|متحمّس|🤩|The trip is tomorrow! I am so _ .|hydrated,sharp,dairy
get ready|يستعدّ|🎒|Pack your bag and _ for school.|do judo,rest,spend
hydrated|مرتوي بالماء|💧|Drink water to stay _ .|excited,interesting,hungry
warm up|يسخّن (قبل الرياضة)|🔥|Players run slowly and stretch to _ before the match.|sleep,eat lunch,go home
table tennis|تنس الطاولة|🏓|We hit a small ball on a table when we play _ .|football,judo,basketball
grain|حبوب|🌾|Wheat is a _ . We use it to make bread.|vitamin,coach,dairy
energy|طاقة|⚡|Breakfast gives you _ to play and think.|habit,stadium,app
vitamin|فيتامين|🍊|Oranges have a lot of _ C.|grain,protein,energy
protein|بروتين|🥚|Meat and eggs have _ . It helps your body grow.|app,grain,habit
dairy|ألبان|🧀|Milk and cheese are _ foods.|grain,fitness,sweet
fats|دهون|🍟|Chips have a lot of _ . Don't eat too many!|vitamins,apps,habits`,
2:`carry|يحمل|🧺|The bag is heavy. Can you help me _ it?|attend,celebrate,sing
loudly|بصوت عالٍ|📢|The fans cheered _ when the team won.|quietly,ago,patient
politely|بأدب|🙇|Say "please" and "thank you". Always speak _ .|loudly,ago,angrily
decorate|يزيّن|🎀|We _ the house with flags and lights.|carry,attend,offer
beads|خرز|📿|She made a necklace with colourful _ .|blocks,parades,speeches
block|قطعة (سكنية)|🏘️|Our house is in Salmiya, _ 9.|pillar,anthem,speech
attend|يحضر (حفلة أو حدث)|🎟️|We are going to _ a wedding party tonight.|carry,sing,offer
concert|حفلة موسيقية|🎤|We listened to beautiful music at the _ .|pillar,discount,block
journey|رحلة (سفر)|🐪|Hajj is a special _ to Makkah.|discount,concert,rooftop
pillar|ركن / عمود|🕋|Hajj is the fifth _ of Islam.|block,parade,concert
patient|صبور|🧘|Be _ and wait for your turn.|loudly,free,angry
thankful|شاكر / ممتنّ|🤲|I am _ to my mum for her help.|traditional,free,ago
liberation|تحرير|🕊️|The 26th of February is _ Day in Kuwait.|concert,discount,rooftop
parade|مسيرة / عرض|🚩|People marched and waved flags in the National Day _ .|pillar,beads,discount
anthem|نشيد وطني|🎶|We sing the national _ at school every morning.|discount,block,parade
rooftop|سطح البيت|🌃|We went up to the _ to watch the fireworks.|anthem,speech,unity
organise|ينظّم|🗂️|The teachers _ a big party every year.|carry,wear,eat
speech|خطاب / كلمة|🎙️|The Amir gave a _ on TV.|rooftop,block,concert
unity|وحدة / تكاتف|🤝|When we all work together, we show _ .|discount,beads,block
ago|قبل / مضت|⏪|I visited my grandmother two days _ .|tomorrow,next,going
traditional|تقليدي / تراثي|👘|Old clothes like the daraa are _ clothes.|patient,loudly,thankful
offer|يقدّم / يعرض|🎁|Shops _ good prices in February.|sing,wear,attend
discount|خصم / تخفيض|🏷️|This dress is cheaper today. It has a _ .|speech,pillar,concert
free|مجاني / حرّ|🆓|I didn't pay money for it. It was _ .|patient,traditional,heavy
proudly|بفخر|🇰🇼|I love my country, so I wave my flag _ .|sadly,ago,traditional`,
3:`hoop|حلقة|⭕|The dolphin jumped through a big red _ .|bone,ticket,shrimp
trainer|مدرّب (حيوانات)|🧑‍🏫|The _ teaches the dolphins new tricks.|hoop,shrimp,bone
signal|إشارة|👋|The dolphin jumps when the trainer gives a _ with his hand.|bone,snake,ticket
through|من خلال|🚪|We walked _ the door to go inside.|under,ago,then
splash|يرشّ الماء / يطرطش|💦|Children _ water in the pool.|migrate,shine,climb
tickets|تذاكر|🎫|We buy _ before we go into the zoo.|bones,signals,snakes
octopus|أخطبوط|🐙|The _ is a sea animal with eight arms.|gazelle,lizard,snake
tentacle|ذراع الأخطبوط|🦑|An arm of an octopus is called a _ .|hoop,bone,ticket
spray|يرشّ (حبر أو ماء)|🫧|Octopuses _ ink when they are in danger.|migrate,camp,shine
change|يغيّر|🎨|Some octopuses can _ their colour.|splash,camp,migrate
hide|يختبئ|🙈|The lizard can _ under a rock.|shine,spray,change
bone|عظمة|🦴|My dog likes to eat a _ .|signal,hoop,ticket
shiny|لامع|💎|My mum has a _ gold ring.|wild,sleepy,hungry
shine|يلمع / يضيء|🌟|The stars _ at night.|hide,camp,splash
camp|يخيّم|⛺|In winter, we _ in the desert.|shine,spray,migrate
wild|برّي / متوحّش|🐺|A fox is not a pet. It is a _ animal.|shiny,curved,thankful
lizard|سحلية|🦎|The _ is a small desert animal with four legs and a long tail.|octopus,shrimp,dolphin
gazelle|غزال|🦌|The _ is an animal that runs very fast in the desert.|octopus,turtle,shrimp
snake|ثعبان|🐍|The _ is long and has no legs.|gazelle,lizard,flamingo
migrate|يهاجر|🦆|In winter, birds _ to warm countries.|splash,spray,camp
shrimp|روبيان|🦐|Flamingos are pink because they eat _ .|bones,snakes,tickets
curved|منحنٍ / مقوّس|🦩|A flamingo has a long _ neck, not a straight one.|wild,shiny,warm
look for|يبحث عن|🔍|I can't find my pen. Help me _ it.|splash,change,shine`,
4:`poem|قصيدة|📜|He wrote a beautiful _ about Kuwait.|castle,hotel,currency
poet|شاعر|✍️|A person who writes poems is a _ .|coach,doctor,farmer
culture|ثقافة|🎭|Food, clothes and music are part of a country's _ .|hotel,island,currency
magazine|مجلة|📰|I like to read a _ about animals.|castle,gulf,kimono
ring|يرنّ|🔔|The school bell will _ at 8 o'clock.|relax,lie on,travel
Asia|آسيا|🌏|Kuwait and Japan are countries in _ .|Africa,Europe,Tokyo
lie on|تقع على|🗺️|Kuwait and Qatar _ the Arabian Gulf.|ring,relax,look for
meaning|معنى|💡|Use a dictionary to find the _ of the new word.|island,trip,hotel
capital|عاصمة|🏙️|Kuwait City is the _ of Kuwait.|currency,island,poem
currency|عملة|💵|The Dinar is the _ of Kuwait.|capital,culture,castle
peacefully|بسلام / بهدوء|😌|The baby is sleeping _ .|proudly,politely,wisely
island|جزيرة|🏝️|Failaka is an _ . It has water all around it.|airport,castle,hotel
right|صحيح|✅|Well done! Your answer is _ .|wrong,heavy,Japanese
gulf|خليج|🌊|Kuwait is next to the Arabian _ .|castle,island,capital
Lebanon|لبنان|🇱🇧|Beirut is the capital of _ .|Japan,Oman,Qatar
trip|رحلة|🧳|Our class went on a _ to the museum.|poem,currency,hotel
relax|يسترخي|😎|After school, I like to _ on the sofa.|ring,travel,spend
hotel|فندق|🏨|When we travel, we sleep in a _ .|poem,magazine,museum
Japan|اليابان|🗾|Tokyo is the capital of _ .|Lebanon,Kuwait,Oman
Japanese|ياباني|🇯🇵|People in Japan speak _ .|Arabic,Kuwaiti,English
actually|في الحقيقة|🤔|I thought the shop was closed, but _ it was open.|peacefully,politely,wisely
castle|قلعة|🏯|The king lived in a big old _ with high walls.|island,magazine,poem
sushi|سوشي|🍣|_ is a Japanese food made of rice and fish.|Pizza,Kimono,Falafel
chopsticks|عيدان الأكل|🥢|Japanese people eat with _ .|kimonos,castles,magazines
kimono|كيمونو|👘|A _ is a traditional Japanese dress.|sushi,castle,poem`};
const UNITS = {
1:{ar:'الصحة ثروة',en:'Health Is Wealth',place:'ملعب اللياقة'},
2:{ar:'الاحتفالات والمناسبات',en:'Celebrations',place:'ساحة الاحتفال'},
3:{ar:'عالم الحيوان',en:'The Animal World',place:'شاطئ الحيوانات'},
4:{ar:'الكويت والعالم',en:'Kuwait and the World',place:'مطار المسافرين'}};
const WORDS = {};
for (const u in RAW) WORDS[u] = RAW[u].split('\n').map(l => { const [w,ar,pic,s,d] = l.split('|'); return {w,ar,pic,s,d:d.split(','),u:+u}; });

// القواعد: السؤال | الصح | خطأ | خطأ | ليش
const GRAW = {
1:`I like _ in the sea.|swimming|swim|swam|بعد like نحط الفعل + ing
She enjoys _ stories.|reading|reads|read|بعد enjoy نحط الفعل + ing
My brother likes _ football.|playing|plays|played|بعد likes نحط الفعل + ing
They enjoy _ in the park.|walking|walk|walked|بعد enjoy نحط الفعل + ing
My mother likes _ cakes.|making|makes|made|بعد likes نحط الفعل + ing
I am going to _ my homework.|do|doing|did|بعد going to الفعل يرجع لأصله بدون إضافات
He is going to _ an apple.|eat|eats|ate|بعد going to الفعل يرجع لأصله، حتى مع he
We _ going to visit the zoo tomorrow.|are|is|am|we معاها are
She _ going to play tennis tonight.|is|are|am|she معاها is
I _ going to sleep early tonight.|am|is|are|I معاها am دايماً`,
2:`I _ my uncle two days ago.|visited|visit|visiting|ago يعني ماضي، فنختار visited
We _ to the beach last week.|went|go|going|last week يعني ماضي، وماضي go هو went
She _ a new dress an hour ago.|bought|buys|buying|ago يعني ماضي، وماضي buy هو bought
They _ the classroom yesterday.|decorated|decorate|decorating|yesterday يعني ماضي، والفعل آخره e فنضيف d بس
He _ a story a month ago.|wrote|writes|writing|ago يعني ماضي، وماضي write هو wrote
I _ my lunch three hours ago.|ate|eat|eating|ago يعني ماضي، وماضي eat هو ate
They are going to _ a party next week.|organise|organised|organising|بعد going to الفعل يرجع لأصله
My friends _ going to attend the concert.|are|is|am|friends جمع، يعني they، ومعاها are
We _ our teacher at the mall a week ago.|met|meet|meeting|ago يعني ماضي، وماضي meet هو met
Dad is going to _ a new car next month.|buy|buys|bought|next month مستقبل، وبعد going to الفعل بأصله`,
3:`What _ your sister like doing?|does|do|doing|sister وحدة (she)، فنسأل بـ does
What _ dolphins do?|do|does|doing|dolphins جمع (they)، فنسأل بـ do
A monkey _ trees.|climbs|climb|climbing|monkey واحد، فالفعل ياخذ s
Birds _ to warm countries in winter.|migrate|migrates|migrating|birds جمع، فالفعل بدون s
The octopus _ in the ocean.|lives|live|living|octopus واحد، فالفعل ياخذ s
The whale is the _ animal in the sea.|biggest|bigger|big|قبلها the يعني "الأكثر"، نستخدم est ونكرر حرف g
A gazelle is _ than a turtle.|faster|fastest|fast|بعدها than يعني مقارنة بين اثنين، نستخدم er
The giraffe is the _ animal in the zoo.|tallest|taller|tall|قبلها the يعني "الأكثر"، نستخدم est
The ant is _ than the cat.|smaller|smallest|small|بعدها than، نستخدم er
A camel is _ than a gazelle.|heavier|heaviest|heavy|بعدها than، و heavy تصير heavier`,
4:`I _ sleeping when the phone rang.|was|were|am|I مع الماضي المستمر معاها was
We were _ tennis when it rained.|playing|play|played|بعد were نحط الفعل + ing
They _ reading when Dad came home.|were|was|are|they معاها were
She was cooking when the door bell _ .|rang|ring|ringing|بعد when نستخدم الماضي البسيط: rang
What _ you doing when I called?|were|was|are|you معاها were
Where _ you go last summer?|did|do|does|last summer ماضي، فنسأل بـ did
My father _ to Oman last month.|travelled|travels|travelling|last month يعني ماضي
We _ in a big hotel last week.|stayed|stay|staying|last week يعني ماضي، نضيف ed
He was _ home when he saw a cat.|walking|walk|walked|بعد was نحط الفعل + ing
I _ sushi in Japan last year.|ate|eat|eating|last year يعني ماضي، وماضي eat هو ate`};
const GRAMMAR = {};
for (const u in GRAW) GRAMMAR[u] = GRAW[u].split('\n').map(l => { const [q,a,x,y,why] = l.split('|'); return {q,o:[a,x,y],why,u:+u}; });

// القطع: كل سؤال معه الجملة اللي فيها الدليل
const READ = [
{u:1,t:'Healthy Hala',p:`Hala is a <u>smart</u> girl. She wakes up early every day. She eats eggs, cheese and fruit for breakfast. After school, Hala goes to the park with her brother Omar. They enjoy cycling there. Hala drinks a lot of water to stay hydrated. She doesn't like fizzy drinks because <u>they</u> are bad for her teeth. At nine o'clock, she goes to bed. Good sleep keeps her brain sharp.`,
 q:[['The best title for the passage could be:',['Hala\'s Healthy Day','A Trip to the Zoo','My Brother Omar','Fizzy Drinks'],'Hala is a','العنوان لازم يغطي القطعة كلها، مو جملة وحدة منها'],
 ['The underlined word "smart" means:',['clever','tired','small','sad'],'Hala is a','smart = clever = ذكية'],
 ['The underlined word "they" refers to:',['fizzy drinks','teeth','eggs','Hala and Omar'],'She doesn\'t like fizzy drinks because','ارجعي للكلمة اللي قبل they: المشروبات الغازية'],
 ['Hala goes to bed at _ o\'clock.',['nine','seven','eight','ten'],'At nine o\'clock','دوري على رقم الساعة بالقطعة']],
 w:[['What do Hala and Omar enjoy doing?','They enjoy cycling.',['cycl']],['Why does Hala drink a lot of water?','To stay hydrated.',['hydrat']]]},
{u:2,t:'Eid at Grandma\'s House',p:`Last Eid, Maryam woke up very early. She was so <u>happy</u>. She wore a new green dress. After Eid prayer, the family went to Grandma's house. Maryam's cousins were there too. Grandpa gave the children Eidiya, and <u>they</u> thanked him politely. For lunch, they ate rice and chicken. In the evening, they watched the fireworks from the rooftop. It was a wonderful day.`,
 q:[['The best title for the passage could be:',['A Happy Eid','The Green Dress','Rice and Chicken','A Day at School'],'Last Eid','القطعة كلها عن يوم العيد'],
 ['The opposite of the underlined word "happy" is:',['sad','glad','new','kind'],'She was so','انتبهي! opposite يعني العكس، مو المعنى'],
 ['The underlined word "they" refers to:',['the children','the dresses','the fireworks','Grandma'],'Grandpa gave the children Eidiya','منو اللي شكر الجد؟ الأطفال'],
 ['They watched the fireworks from the _ .',['rooftop','park','beach','stadium'],'In the evening','دوري على كلمة fireworks بالقطعة']],
 w:[['What did Maryam wear?','She wore a new green dress.',['green','dress']],['Where did the family go after Eid prayer?',"They went to Grandma's house.",['grandm']]]},
{u:3,t:'The Clever Dolphin',p:`Dolphins live in the sea, but they are not fish. They are <u>clever</u> animals. Dolphins eat fish and shrimps. They swim very fast and they jump high. A dolphin can't stay under the water for a long time because <u>it</u> needs air. People love dolphin shows. The trainer gives a signal and the dolphins jump through hoops. Then they splash water on the children!`,
 q:[['The best title for the passage could be:',['All About Dolphins','Fish and Shrimps','The Red Hoop','Cold Water'],'Dolphins live in the sea','القطعة كلها عن الدلافين'],
 ['The underlined word "clever" means:',['smart','slow','big','dangerous'],'They are','clever = smart = ذكي'],
 ['The underlined word "it" refers to:',['the dolphin','the water','the trainer','the hoop'],'A dolphin can\'t stay','منو اللي يحتاج هوا؟ الدلفين'],
 ['The dolphins jump through _ .',['hoops','rocks','doors','trees'],'The trainer gives a signal','دوري على jump through بالقطعة']],
 w:[['What do dolphins eat?','They eat fish and shrimps.',['fish','shrimp']],['Why can\'t a dolphin stay under the water for a long time?','Because it needs air.',['air']]]},
{u:4,t:'A Trip to Oman',p:`Last summer, Yousef and his family travelled to Oman by car. Muscat is the capital of Oman. They stayed in a <u>big</u> hotel near the sea. On the first day, they visited an old castle and took many photos. Yousef bought a book about the castle. <u>It</u> was very interesting. On the last day, they relaxed on the beach because the weather was nice. It was a great trip.`,
 q:[['The best title for the passage could be:',['A Visit to Oman','A New Car','The Interesting Book','A Rainy Day'],'Last summer','القطعة كلها عن رحلة عمان'],
 ['The opposite of the underlined word "big" is:',['small','large','tall','new'],'They stayed in a','opposite يعني العكس'],
 ['The underlined word "It" refers to:',['the book','the hotel','the car','the beach'],'Yousef bought a book','ارجعي للشي اللي شراه يوسف'],
 ['The capital of Oman is _ .',['Muscat','Doha','Tokyo','Beirut'],'Muscat is','دوري على كلمة capital بالقطعة']],
 w:[['How did the family travel to Oman?','They travelled by car.',['car']],['Why did they relax on the beach?','Because the weather was nice.',['weather','nice']]]}
];
// مجموعات "املئي الفراغ من القائمة": كلمات ما تتلخبط مع بعض
const FILL = {1:[['brain','stadium','coach','wisely'],['habit','grain','excited','stretch'],['app','hydrated','energy','rest']],
2:[['anthem','rooftop','carry','politely'],['discount','journey','decorate','patient'],['ago','concert','block','organise']],
3:[['octopus','hide','tickets','curved'],['trainer','migrate','bone','camp'],['wild','splash','snake','through']],
4:[['capital','ring','castle','chopsticks'],['island','currency','relax','magazine'],['poet','hotel','peacefully','trip']]};
// الإملاء والتركيب (الورقة الأولى)
const COMBINE = [['swim','ing','swimming','نكرر حرف m'],['play','ing','playing','نضيف ing على طول'],['skip','ing','skipping','نكرر حرف p'],['draw','ing','drawing','نضيف ing على طول'],['loud','ly','loudly','نضيف ly على طول'],['polite','ly','politely','حرف e يبقى'],['thank','ful','thankful','ful فيها l وحدة بس'],['tradition','al','traditional','نضيف al على طول'],['heavy','er','heavier','حرف y يصير i'],['fast','est','fastest','نضيف est على طول'],['small','er','smaller','نضيف er على طول'],['relax','ed','relaxed','نضيف ed على طول'],['actual','ly','actually','تصير l مرتين'],['peaceful','ly','peacefully','تصير l مرتين']];
if (typeof module !== 'undefined') module.exports = {WORDS,UNITS,GRAMMAR,READ,FILL,COMBINE};
