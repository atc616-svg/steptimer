/* StepTimer · 차 레시피와 다기
   단계: T(이름, 초, 종류, 팁, 멈춤)  종류 = heat 예열 · cool 물 식히기 · rinse 세차 · add 물 붓기 · steep 우리기 · serve 따르기 · whisk 격불
   멈춤(true) = 그 단계가 끝나면 타이머가 멈추고 [다음 우림 시작]을 기다려요
   infuse([초, 초, ...], 따르는 초, 첫 팁) = 우리기·따르기를 여러 탕 만들어 줘요 */
window.ST=window.ST||{};
ST.tea={
 methods:{cn:'중국식',kr:'한국식',jp:'일본식'},
 recipes:(T,infuse)=>[
{id:'cn-oolong',cat:'tea',m:'cn',dev:'gaiwan',name:'우롱차 공부차 (개완)',by:'공부차 일반 가이드',url:'https://china-sourcing-guide.pages.dev/culture/chinese-tea-ceremony-guide/',yt:'gongfu cha oolong gaiwan',c:7,water:105,temp:'95',grind:'철관음·대홍포 등 우롱',unit:'tea',
 steps:[T('다구 예열',15,'heat','개완·공도배·잔에 뜨거운 물을 부어 데우고 버려요'),T('세차 (찻잎 씻기)',8,'rinse','물을 붓고 바로 따라 버려요. 찻잎이 깨어나요',true),...infuse([20,25,30,40,50,60],10,'뚜껑을 덮고 기다려요')]},
{id:'cn-shou',cat:'tea',m:'cn',dev:'gaiwan',name:'보이 숙차 공부차',by:'Yunnan Sourcing 가이드',url:'https://yunnansourcing.com/pages/brewing-guide-for-green-black-oolong-and-pu-erh-teas',yt:'ripe pu erh gongfu brewing',c:6,water:100,temp:'100',grind:'숙차(익힌 보이차)',unit:'tea',
 steps:[T('다구 예열',15,'heat','끓는 물로 데워요. 보이차는 팔팔 끓는 물이 좋아요'),T('1차 세차',10,'rinse','물을 붓고 5~10초 뒤 따라 버려요. 오래 두면 맛이 빠져요'),T('2차 세차',5,'rinse','짧게 한 번 더. 잎이 깨끗하면 생략해도 돼요',true),...infuse([10,15,20,30,45,60],10,'짧게 우려요. 진하면 시간을 줄여요')]},
{id:'cn-longjing',cat:'tea',m:'cn',dev:'glass',name:'서호 용정 (유리잔)',by:'Teavivre 가이드',url:'https://www.teavivre.com/info/brew-dragon-well-green-tea.html',yt:'how to brew longjing dragon well glass',c:2,water:150,temp:'80~85',grind:'롱징(용정) 녹차',unit:'tea',
 steps:[T('유리잔 예열',10,'heat','뜨거운 물로 잔을 데우고 버려요'),T('물 1/3 붓기',5,'add','80℃ 물을 잔의 1/3만 부어요'),T('돌리며 향 맡기',15,'whisk','잔을 살살 돌려 찻잎을 적시고 향을 맡아요'),T('물 채우기',5,'add','잔의 3/4까지 채워요'),T('1탕 우리기',120,'steep','찻잎이 펴지며 가라앉는 걸 보세요'),T('1/3 남기고 마시기',20,'serve','다 마시지 말고 1/3을 남겨요',true),T('물 다시 채우기',5,'add','남긴 차에 물을 채워요'),T('2탕 우리기',120,'steep'),T('1/3 남기고 마시기',20,'serve','',true),T('물 다시 채우기',5,'add'),T('3탕 우리기',140,'steep','갈수록 10~20초씩 늘려요'),T('마시기',20,'serve')]},
{id:'kr-sejak',cat:'tea',m:'kr',dev:'dagwan',name:'녹차 세작 (다관·숙우)',by:'우리 녹차 우리는 법',url:'https://damoang.net/lecture/8792',yt:'녹차 우리는 법 다관 숙우',c:3,water:150,temp:'70',grind:'세작(두물차) 녹차',unit:'tea',
 steps:[T('다관·잔 예열',15,'heat','끓는 물로 다관과 잔을 데우고 버려요'),T('숙우에 물 식히기',30,'cool','끓는 물을 숙우에 따라 70℃쯤으로 식혀요'),T('다관에 물 붓기',8,'add','식힌 물을 찻잎 위로 살며시 부어요'),T('1탕 우리기',60,'steep','뚜껑을 덮고 기다려요'),T('1탕 따르기',15,'serve','잔에 조금씩 번갈아 따라 농도를 맞춰요',true),T('물 식히기',20,'cool'),T('2탕 우리기',90,'steep','앞보다 30초 더'),T('2탕 따르기',15,'serve','',true),T('물 식히기',20,'cool'),T('3탕 우리기',120,'steep'),T('3탕 따르기',15,'serve')]},
{id:'kr-jiheo',cat:'tea',m:'kr',dev:'dagwan',name:'녹차 여러 번 우리기 (지허 우림법)',by:'다음 카페 차 모임',url:'https://m.cafe.daum.net/choinmock/Ixuy/1447',yt:'녹차 여러번 우리기',c:2,water:100,temp:'80',grind:'우전·세작 녹차',unit:'tea',
 steps:[T('다관·잔 예열',15,'heat'),T('물 식히기',25,'cool','80℃쯤으로 식혀요'),...infuse([60,20,30,45,68],12,'첫 잔은 1분, 그다음은 짧게 시작해 50%씩 늘려요')]},
{id:'kr-hwangcha',cat:'tea',m:'kr',dev:'dagwan',name:'황차 (발효차)',by:'Rare Tea Company',url:'https://rareteacompany.com/en-ca/products/korean-hwangcha-yellow-tea',yt:'황차 우리는 법',c:3,water:150,temp:'85~90',grind:'한국 황차·발효차',unit:'tea',
 steps:[T('다관·잔 예열',15,'heat'),T('물 식히기',15,'cool','85~90℃쯤으로 살짝 식혀요. 발효차라 녹차보다 뜨겁게'),...infuse([90,90,120],15,'꿀 같은 단맛이 우러나요. 조금 넘겨도 잘 쓰지 않아요')]},
{id:'jp-sencha',cat:'tea',m:'jp',dev:'kyusu',name:'센차 (큐스)',by:'Just One Cookbook',url:'https://www.justonecookbook.com/how-to-make-japanese-green-tea',yt:'how to brew sencha kyusu',c:10,water:210,temp:'80',grind:'센차(전차)',unit:'tea',
 steps:[T('잔에 물 식히기',30,'cool','끓는 물을 찻잔에 먼저 따라 식혀요'),T('큐스에 물 붓기',8,'add','잔의 물을 찻잎 위로 부어요'),T('1탕 우리기',60,'steep','큐스를 흔들지 마세요. 쓴맛이 나요'),T('1탕 따르기',15,'serve','잔마다 조금씩 돌려 따르고 마지막 한 방울까지',true),T('2탕 우리기',20,'steep','찻잎이 이미 펴져서 짧게'),T('2탕 따르기',15,'serve','',true),T('3탕 우리기',60,'steep','조금 더 뜨거운 물로 길게'),T('3탕 따르기',15,'serve')]},
{id:'jp-ureshino',cat:'tea',m:'jp',dev:'kyusu',name:'센차 감칠맛 우리기 (우레시노)',by:'일본 관광청 다국어 해설',url:'https://www.mlit.go.jp/tagengo-db/common/001917437.docx',yt:'嬉野茶 淹れ方',c:9,water:120,temp:'70',grind:'센차·다마료쿠차',unit:'tea',
 steps:[T('잔에 물 식히기',40,'cool','끓는 물을 잔에 따라 70℃까지 식혀요'),T('큐스에 물 붓기',8,'add','식힌 물을 찻잎 위로'),T('1탕 우리기',90,'steep','뚜껑을 덮고 흔들지 마세요'),T('1탕 따르기',20,'serve','잔마다 조금씩 번갈아, 마지막 방울까지 털어요',true),T('뜨거운 물 붓기',5,'add','두 번째는 식히지 않은 물'),T('2탕 우리기',90,'steep'),T('2탕 따르기',20,'serve')]},
{id:'jp-gyokuro',cat:'tea',m:'jp',dev:'kyusu',name:'교쿠로 (옥로)',by:'Japanese Tea SG',url:'https://japanesetea.sg/japanese-tea-pedia/behind-the-leaves/how-to-brew-gyokuro-the-traditional-way/',yt:'how to brew gyokuro traditional',c:8,water:100,temp:'50 → 70',grind:'교쿠로',unit:'tea',
 steps:[T('물 50℃로 식히기',60,'cool','그릇을 두세 번 옮겨 담으면 한 번에 약 10℃씩 내려가요'),T('큐스에 물 붓기',8,'add'),T('1탕 우리기',120,'steep','50℃로 2분. 진한 감칠맛이 나요'),T('1탕 따르기',15,'serve','마지막 한 방울이 가장 진해요',true),T('70℃ 물 붓기',5,'add','두 번째는 70℃'),T('2탕 우리기',60,'steep'),T('2탕 따르기',15,'serve')]},
{id:'jp-matcha',cat:'tea',m:'jp',dev:'chawan',name:'말차 우스차',by:'Ippodo Tea',url:'https://global.ippodo-tea.co.jp/blogs/tea-recipe/basic-usucha-matcha',yt:'ippodo usucha how to make',c:2,water:60,temp:'80',grind:'말차 가루',unit:'matcha',
 steps:[T('다완·차선 데우기',30,'heat','뜨거운 물에 차선 끝을 담가 부드럽게 해요'),T('물 버리고 닦기',10,'serve','다완의 물기를 닦아요'),T('말차 체에 걸러 넣기',15,'add','덩어리 없이 고와야 거품이 잘 나요'),T('뜨거운 물 붓기',5,'add','80℃ 물'),T('격불 (거품 내기)',15,'whisk','M자로 빠르게 저어 고운 거품을 내요'),T('마무리',5,'serve','차선을 가운데서 살며시 들어 올려요')]},
{id:'jp-hojicha',cat:'tea',m:'jp',dev:'kyusu',name:'호지차',by:'Just One Cookbook',url:'https://www.justonecookbook.com/how-to-make-japanese-green-tea',yt:'how to brew hojicha',c:10,water:240,temp:'100',grind:'호지차(볶은 녹차)',unit:'tea',
 steps:[T('큐스 예열',10,'heat'),T('끓는 물 붓기',8,'add','팔팔 끓는 물이 좋아요'),...infuse([35,40],15,'고소한 향이 금방 우러나요')]}
 ],
 /* 다기: n 이름, h 한자·원어, r 쓰임새, a 없을 때 대신 쓰는 법, g 그림 */
 ware:WG=>({
 gaiwan:{n:'개완',h:'蓋碗',r:'뚜껑 달린 찻사발. 찻잎을 우리고 뚜껑 틈으로 찻물만 따라요',a:'뚜껑 있는 머그잔에 우리고 거름망으로 걸러요',g:WG('<path d="M10 22q2 14 14 14t14-14z"/><path d="M12 19q12-9 24 0"/><circle cx="24" cy="12" r="2"/><path d="M8 40q16 5 32 0"/>')},
 gongdaobei:{n:'공도배',h:'公道杯',r:'우린 차를 한 번에 모아 잔마다 농도를 고르게 해요',a:'작은 피처나 머그잔에 먼저 모았다가 나눠 따라요',g:WG('<path d="M14 12h20l-2 26H16z"/><path d="M14 12l-5-3"/>')},
 strainer:{n:'거름망',h:'茶濾',r:'찻잎 부스러기가 잔에 들어가지 않게 걸러요',a:'고운 체나 커피 드리퍼에 종이 필터',g:WG('<circle cx="22" cy="24" r="10"/><path d="M14 20h16M13 25h18M15 30h14M32 24h10"/>')},
 cupcn:{n:'찻잔',h:'品茗杯',r:'한두 모금 크기의 작은 잔. 향을 맡고 맛을 봐요',a:'에스프레소 잔이나 소주잔 크기의 작은 컵',g:WG('<path d="M14 18h20l-3 16H17z"/><path d="M17 38h14"/>')},
 glass:{n:'유리잔',h:'玻璃杯',r:'찻잎이 펴지며 가라앉는 모습을 보며 우려요',a:'손잡이 없는 투명한 내열 유리컵이면 돼요',g:WG('<path d="M15 8h18l-2 32H17z"/><path d="M19 30l4-2M25 34l4-3M21 24l3-1"/>')},
 dagwan:{n:'다관',h:'茶罐',r:'차를 우리는 주전자. 주둥이 안쪽에 거름 구멍이 있어요',a:'거름망이 달린 작은 티포트',g:WG('<path d="M12 22q-1 15 12 15t12-15z"/><path d="M15 21q9-7 18 0"/><circle cx="24" cy="15" r="2"/><path d="M12 26q-6-1-8-7M36 24q8 1 6 10"/>')},
 sukwoo:{n:'숙우',h:'熟盂',r:'끓인 물을 옮겨 담아 알맞은 온도로 식혀요',a:'빈 머그잔에 한 번 옮겨 담으면 약 10℃ 내려가요',g:WG('<path d="M12 18q1 18 12 18t12-18z"/><path d="M12 18l-5-4"/>')},
 cupkr:{n:'찻잔',h:'茶盞',r:'손잡이 없는 우리 찻잔. 두 손으로 감싸 마셔요',a:'작은 찻잔이나 머그잔',g:WG('<path d="M12 18q1 16 12 16t12-16z"/>')},
 chatak:{n:'차탁',h:'茶托',r:'찻잔 받침. 뜨거운 잔을 내려놓고 건넬 때 써요',a:'작은 접시',g:WG('<ellipse cx="24" cy="30" rx="16" ry="5"/><path d="M16 26q1 -10 8-10t8 10"/>')},
 kyusu:{n:'큐스',h:'急須',r:'옆에 손잡이가 달린 일본 주전자. 한 손으로 기울여 따라요',a:'거름망이 달린 작은 티포트',g:WG('<path d="M12 22q-1 14 12 14t12-14z"/><path d="M15 21q9-6 18 0"/><path d="M12 26q-6-1-8-6"/><path d="M36 26h9"/>')},
 yuzamashi:{n:'유자마시',h:'湯冷まし',r:'끓인 물을 옮겨 담아 식히는 그릇. 옮길 때마다 약 10℃씩 내려가요',a:'머그잔이나 찻잔에 옮겨 담아 식혀요',g:WG('<path d="M12 16h24l-3 20H15z"/><path d="M12 16l-4-3"/>')},
 yunomi:{n:'유노미',h:'湯呑',r:'손잡이 없는 일본 찻잔',a:'작은 컵',g:WG('<path d="M15 12h18l-2 24H17z"/>')},
 thermo:{n:'온도계',h:'',r:'교쿠로처럼 낮은 온도(50℃)를 맞출 때 있으면 편해요',a:'그릇을 두세 번 옮겨 담아 식혀요',g:WG('<rect x="20" y="6" width="8" height="26" rx="4"/><circle cx="24" cy="36" r="6"/><path d="M24 16v20"/>')},
 chawan:{n:'다완',h:'茶碗',r:'말차를 젓는 넓은 사발. 차선을 마음껏 움직일 수 있어요',a:'넓고 바닥이 둥근 밥그릇이나 카페오레 볼',g:WG('<path d="M8 20q2 18 16 18t16-18z"/><path d="M18 42h12"/>')},
 chasen:{n:'차선',h:'茶筅',r:'대나무 거품기. 말차를 빠르게 저어 고운 거품을 내요',a:'작은 전동 우유 거품기',g:WG('<path d="M24 4v14"/><path d="M18 18h12l-2 22h-8z"/><path d="M21 22v16M24 22v16M27 22v16"/>')},
 chashaku:{n:'차샤쿠',h:'茶杓',r:'대나무 숟가락. 한 번 반 듬뿍 뜨면 약 2g',a:'작은술 1(평평하게) ≈ 2g',g:WG('<path d="M6 38L36 12"/><path d="M36 12q6-4 6 2t-6 2"/>')},
 furui:{n:'체',h:'篩',r:'말차를 체에 걸러 덩어리를 풀어야 거품이 고와요',a:'고운 차거름망에 넣고 티스푼으로 살살 눌러요',g:WG('<circle cx="22" cy="24" r="11"/><path d="M15 19h14M13 24h18M15 29h14"/><path d="M33 24h9"/>')},
 scale:{n:'저울',h:'',r:'0.1g 단위 저울이 있으면 찻잎 양을 정확히 맞춰요',a:'작은술로 재요. 찻잎 모양에 따라 1작은술이 약 2~3g이에요',g:WG('<rect x="8" y="22" width="32" height="16" rx="3"/><path d="M14 22v-4h20v4"/><path d="M20 30h8"/>')}
 }),
 /* 레시피별 준비할 다기 */
 wareOf:{'cn-oolong':['gaiwan','gongdaobei','strainer','cupcn','scale'],'cn-shou':['gaiwan','gongdaobei','strainer','cupcn','scale'],'cn-longjing':['glass','scale'],
 'kr-sejak':['dagwan','sukwoo','cupkr','chatak'],'kr-jiheo':['dagwan','sukwoo','cupkr','chatak'],'kr-hwangcha':['dagwan','sukwoo','cupkr'],
 'jp-sencha':['kyusu','yunomi','scale'],'jp-ureshino':['kyusu','yunomi','scale'],'jp-gyokuro':['kyusu','yuzamashi','yunomi','thermo'],'jp-matcha':['chawan','chasen','chashaku','furui'],'jp-hojicha':['kyusu','yunomi']}
};
