/* StepTimer · 카페 바리에이션 (카페오레·라떼 등 우유 음료)
   단계: T(이름, 초, 종류, 팁, 멈춤)  종류 = brew 커피 추출 · heat 우유 데우기 · whisk 거품·휘핑·섞기 · add 붓기·담기 · serve 완성·토핑
   멈춤(true) = 그 단계가 끝나면 타이머가 멈추고 [다음]을 기다려요 (전자레인지, 다른 추출 도구를 쓰는 단계)
   c = 기본 잔 수(1), water = 한 잔 양(ml), ing = 한 잔 재료 [이름, 양, 단위], kit = 준비할 도구 */
window.ST=window.ST||{};
ST.var={
 methods:{vdrip:'드립 베이스',vesp:'진한 커피 베이스',vcold:'아이스·특별 메뉴'},
 recipes:T=>{
  const ESP='에스프레소 2샷, 또는 모카포트·에어로프레스로 진하게 내린 커피 40ml';
  const milkHeat=(sec=50)=>T('우유 데우기',sec,'heat','냄비 약불이나 전자레인지로 60~65℃. 끓으면 거품이 잘 안 나고 비린 맛이 나요',true);
  const froth=(sec,tip)=>T('거품 내기',sec,'whisk',tip||'프렌치프레스 플런저를 위아래로 빠르게. 부피가 두 배쯤 되면 멈춰요');
  const settle=T('탁탁 치고 돌리기',8,'whisk','바닥에 살짝 쳐서 큰 거품을 없애고 돌려 매끈하게');
  const espStep=T('진한 커피 준비',60,'brew',ESP,true);
  return [
{id:'v-aulait',cat:'var',m:'vdrip',name:'카페오레',by:'프랑스식 기본',url:'https://copenhagencoffeelab.com/en/blogs/inside-the-lab/cafe-au-lait',yt:'café au lait how to make at home',c:1,water:240,temp:'우유 60~65',grind:'드립 커피 + 데운 우유 1:1',
 ing:[['원두',10,'g'],['추출용 물',150,'g'],['우유',120,'ml']],kit:['dripAny','grinder','kettle','milkpan','bowlcup'],
 steps:[T('진한 드립 커피 내리기',150,'brew','재료 표의 원두·물로 1:15, 평소보다 진하게. 아무 드리퍼나 좋아요',true),milkHeat(60),T('양손으로 동시에 붓기',10,'add','커피와 우유를 같은 높이에서 동시에 부어 고르게 섞어요'),T('완성',5,'serve','큰 잔이나 볼에 담아 빵을 곁들여요')]},
{id:'v-cospir-aulait',cat:'var',m:'vdrip',name:'코스피어 카페오레',by:'정형용 바리스타 (코스피어·2019 KBrC 챔피언)',url:'https://youtu.be/6zsY7g_Iyq0',yt:'핸드드립으로 라떼를 맛있게 내리고 싶다면 코스피어 정형용',c:1,water:225,temp:'물 95 · 우유 60~65',grind:'원두 21g 아주 곱게(에스프레소에 가깝게), 원액 약 1:3 + 우유 2.5배',
 ing:[['원두 (아주 곱게)',21,'g'],['추출용 물 95℃',110,'g'],['커피 원액 (완성)',63,'g'],['우유',160,'ml']],kit:['dripAny','grinder','kettle','spoon','milkpan','mug'],
 note:'안스타 영상(코스피어 정형용 바리스타)에서 나온 숫자로 만들었어요: 원두 20~21g, 에스프레소에 가까운 분쇄, 95℃, 처음에 저어 주기, 30초 간격으로 110g까지, 원두:원액 약 1:3, 약 2분 20초, 우유는 원액의 2.5배. 붓는 양의 중간 숫자(48g·80g)는 자막이 흐려서 맞춰 정한 값이에요.',
 steps:[milkHeat(60),T('뜸 · 48g 붓고 저어 주기',35,'brew','벽 말고 가루 위에 낮게 붓고, 스푼으로 가볍게 저어 고운 가루를 고루 적셔요'),T('2차 붓기 · 80g까지',30,'brew','가운데부터 작은 원을 그리며 천천히'),T('3차 붓기 · 110g까지',30,'brew','30초 간격 그대로. 물줄기는 가늘게'),T('다 빠질 때까지 기다리기',45,'brew','2분 20초 안팎이면 좋아요. 원액 약 63g (원두의 3배)',true),T('원액에 우유 붓기',12,'add','우유를 원액의 2.5배(약 160ml) 부어 섞어요. 진하게는 2배'),T('완성',5,'serve','진한 원액이라 우유에 묻히지 않고 단맛과 질감이 살아요')]},
{id:'v-cospir-iced',cat:'var',m:'vcold',name:'코스피어 아이스 카페오레',by:'정형용 바리스타 (코스피어)',url:'https://youtu.be/6zsY7g_Iyq0',yt:'핸드드립으로 라떼를 맛있게 내리고 싶다면 코스피어 정형용',c:1,water:225,temp:'물 95 · 찬 우유',grind:'코스피어 원액(21g → 약 63g) + 찬 우유 2.5배',
 ing:[['원두 (아주 곱게)',21,'g'],['추출용 물 95℃',110,'g'],['커피 원액 (완성)',63,'g'],['찬 우유',160,'ml'],['얼음 (선택)',0.5,'컵']],kit:['dripAny','grinder','kettle','spoon','glasscup'],
 note:'영상에서는 원액을 진하게(약 2배 농도) 뽑아 두면 얼음 없이도 맛있게 마실 수 있다고 했어요. 얼음은 취향대로 넣으세요.',
 steps:[T('뜸 · 48g 붓고 저어 주기',35,'brew','가루 위에 낮게 붓고 스푼으로 가볍게 저어요'),T('2차 붓기 · 80g까지',30,'brew'),T('3차 붓기 · 110g까지',30,'brew'),T('다 빠질 때까지 기다리기',45,'brew','원액 약 63g',true),T('찬 우유 붓기',10,'add','원액의 2.5배. 얼음은 넣어도 되고 안 넣어도 돼요'),T('저어 완성',8,'whisk')]},
{id:'v-aulait-cinnamon',cat:'var',m:'vdrip',name:'시나몬 카페오레',by:'카페오레 응용',url:'https://copenhagencoffeelab.com/en/blogs/inside-the-lab/cafe-au-lait',yt:'cinnamon cafe au lait',c:1,water:240,temp:'우유 60~65',grind:'카페오레 + 시나몬',
 ing:[['원두',10,'g'],['추출용 물',150,'g'],['우유',120,'ml'],['시나몬 스틱',1,'개'],['시나몬 가루',0.5,'g']],kit:['dripAny','grinder','kettle','milkpan','bowlcup'],
 steps:[T('진한 드립 커피 내리기',150,'brew','재료 표의 원두·물로 진하게',true),T('시나몬 스틱 넣고 우유 데우기',90,'heat','약불에서 천천히 향을 우려요. 끓이지 않아요',true),T('시나몬 스틱 건지기',5,'serve'),T('양손으로 동시에 붓기',10,'add'),T('시나몬 가루 뿌리기',5,'serve','아주 조금만 톡톡')]},
{id:'v-aulait-iced',cat:'var',m:'vdrip',name:'아이스 카페오레',by:'카페오레 응용',url:'https://copenhagencoffeelab.com/en/blogs/inside-the-lab/cafe-au-lait',yt:'iced cafe au lait',c:1,water:260,temp:'찬 우유',grind:'진한 드립 커피 + 찬 우유',
 ing:[['원두',12,'g'],['추출용 물',120,'g'],['얼음',1,'컵'],['찬 우유',120,'ml']],kit:['dripAny','grinder','kettle','glasscup','ice'],
 steps:[T('컵에 얼음 채우기',10,'add','큰 컵에 얼음을 가득'),T('진한 커피 내리기',120,'brew','원두:물 1:10으로 아주 진하게',true),T('커피를 얼음 위로 붓기',10,'add','뜨거운 커피를 얼음 위로 바로 부어 급랭해요'),T('찬 우유 붓기',10,'add'),T('저어 섞기',10,'whisk')]},
{id:'v-latte',cat:'var',m:'vesp',name:'카페라떼',by:'에스프레소 + 스팀 우유',url:'https://www.americastestkitchen.com/cooksillustrated/how_tos/6454-frothing-extra-foamy-milk',yt:'latte at home without machine french press',c:1,water:220,temp:'우유 60~65',grind:'진한 커피 : 우유 약 1:4, 얇은 거품',
 ing:[['진한 커피',40,'ml'],['우유',180,'ml']],kit:['espbase','milkpan','frother','cthermo','mug'],
 steps:[espStep,milkHeat(50),froth(20),settle,T('우유 붓기',15,'add','잔을 기울이고 가운데로 천천히, 마지막에 거품을 얹어요'),T('완성',5,'serve')]},
{id:'v-cappuccino',cat:'var',m:'vesp',name:'카푸치노',by:'에스프레소 + 거품 많이',url:'https://www.americastestkitchen.com/cooksillustrated/how_tos/6454-frothing-extra-foamy-milk',yt:'cappuccino at home without machine',c:1,water:180,temp:'우유 60~65',grind:'커피·우유·거품 1:1:1 느낌',
 ing:[['진한 커피',40,'ml'],['우유',120,'ml'],['시나몬·코코아 가루',0.5,'g']],kit:['espbase','milkpan','frother','mug'],
 steps:[espStep,milkHeat(45),froth(30,'라떼보다 오래 펌핑해 거품을 넉넉히'),settle,T('우유 붓고 거품 얹기',15,'add','스푼으로 거품을 잡았다가 위에 두툼하게 얹어요'),T('가루 뿌리기 (선택)',5,'serve','시나몬이나 코코아 가루')]},
{id:'v-flatwhite',cat:'var',m:'vesp',name:'플랫화이트',by:'진한 커피 + 얇은 거품',url:'https://completehomebarista.com/guides/cafe-au-lait-how-to/',yt:'flat white at home',c:1,water:160,temp:'우유 60~65',grind:'커피 : 우유 약 1:3, 거품 아주 얇게',
 ing:[['진한 커피',40,'ml'],['우유',120,'ml']],kit:['espbase','milkpan','frother','mug'],
 steps:[espStep,milkHeat(40),froth(10,'아주 짧게. 거품보다 매끈한 우유가 목표예요'),settle,T('우유 붓기',12,'add','낮은 높이에서 빠르게 부어 얇은 막만 남겨요'),T('완성',5,'serve')]},
{id:'v-vanilla',cat:'var',m:'vesp',name:'바닐라 라떼',by:'카페라떼 응용',url:'https://www.americastestkitchen.com/cooksillustrated/how_tos/6454-frothing-extra-foamy-milk',yt:'vanilla latte at home',c:1,water:235,temp:'우유 60~65',grind:'라떼 + 바닐라 시럽',
 ing:[['바닐라 시럽',15,'ml'],['진한 커피',40,'ml'],['우유',180,'ml']],kit:['espbase','milkpan','frother','mug'],
 steps:[espStep,T('잔에 시럽과 커피 섞기',10,'whisk','시럽을 먼저 넣고 커피를 부어 저어요'),milkHeat(50),froth(20),settle,T('우유 붓기',15,'add'),T('완성',5,'serve')]},
{id:'v-caramel',cat:'var',m:'vesp',name:'카라멜 마키아토',by:'우유 위에 커피를 얹는 방식',url:'https://www.americastestkitchen.com/cooksillustrated/how_tos/6454-frothing-extra-foamy-milk',yt:'caramel macchiato at home',c:1,water:240,temp:'우유 60~65',grind:'바닐라 우유 위에 커피, 카라멜 소스',
 ing:[['바닐라 시럽',15,'ml'],['우유',180,'ml'],['진한 커피',40,'ml'],['카라멜 소스',10,'g']],kit:['espbase','milkpan','frother','glasscup'],
 steps:[T('잔에 바닐라 시럽',5,'add'),milkHeat(50),froth(25),T('우유와 거품 붓기',12,'add','시럽 위로 우유를 붓고 거품을 얹어요'),espStep,T('커피를 위로 천천히 붓기',12,'add','가운데 한 점에 천천히 부어 층을 만들어요 (마키아토 = 얼룩)'),T('카라멜 소스 격자 뿌리기',10,'serve','가로세로로 가늘게')]},
{id:'v-mocha',cat:'var',m:'vesp',name:'카페모카',by:'초콜릿 + 라떼',url:'https://www.americastestkitchen.com/cooksillustrated/how_tos/6454-frothing-extra-foamy-milk',yt:'cafe mocha at home',c:1,water:225,temp:'우유 60~65',grind:'초콜릿 소스 + 진한 커피 + 우유',
 ing:[['초콜릿 소스',25,'g'],['진한 커피',40,'ml'],['우유',160,'ml'],['휘핑크림 (선택)',20,'g']],kit:['espbase','milkpan','frother','spoon','mug'],
 steps:[espStep,T('초콜릿 소스와 커피 섞기',15,'whisk','뜨거운 커피에 소스를 넣고 완전히 녹여요'),milkHeat(50),froth(20),T('우유 붓기',15,'add'),T('휘핑크림·코코아 (선택)',10,'serve')]},
{id:'v-dolce',cat:'var',m:'vesp',name:'연유 라떼 (돌체 라떼)',by:'연유로 단맛',url:'https://en.wikipedia.org/wiki/Milk_coffee',yt:'condensed milk latte at home',c:1,water:230,temp:'우유 60~65',grind:'연유 + 진한 커피 + 우유',
 ing:[['연유',30,'ml'],['진한 커피',40,'ml'],['우유',160,'ml']],kit:['espbase','milkpan','frother','spoon','mug'],
 steps:[espStep,T('연유와 커피 섞기',10,'whisk','잔 바닥에 연유를 넣고 커피를 부어 잘 저어요'),milkHeat(50),froth(15),T('우유 붓기',15,'add'),T('완성',5,'serve')]},
{id:'v-iced-latte',cat:'var',m:'vcold',name:'아이스 라떼',by:'층이 지는 아이스 라떼',url:'https://www.americastestkitchen.com/cooksillustrated/how_tos/6454-frothing-extra-foamy-milk',yt:'iced latte at home',c:1,water:220,temp:'찬 우유',grind:'얼음 + 찬 우유 + 진한 커피',
 ing:[['얼음',1,'컵'],['찬 우유',180,'ml'],['진한 커피',40,'ml']],kit:['espbase','glasscup','ice'],
 steps:[T('컵에 얼음 채우기',10,'add'),T('찬 우유 붓기',10,'add','컵의 2/3쯤'),espStep,T('커피를 얼음 위로 천천히',12,'add','얼음에 부딪히게 천천히 부으면 층이 생겨요'),T('완성',5,'serve','마실 때 저어요')]},
{id:'v-einspanner',cat:'var',m:'vcold',name:'아인슈페너',by:'블랙커피 + 휘핑크림',url:'https://en.wikipedia.org/wiki/Viennese_coffee',yt:'einspänner coffee at home',c:1,water:200,temp:'뜨거운 물',grind:'진한 아메리카노 위에 꾸덕한 크림',
 ing:[['생크림',60,'ml'],['설탕',6,'g'],['진한 커피',40,'ml'],['뜨거운 물',100,'ml']],kit:['espbase','handwhisk','glasscup'],
 steps:[T('생크림 휘핑',75,'whisk','설탕을 넣고 흐를 듯 말 듯 꾸덕해질 때까지 (전동 거품기면 1분쯤)',true),espStep,T('뜨거운 물과 섞기',8,'add','잔에 커피와 뜨거운 물을 부어요'),T('크림 얹기',10,'serve','스푼 뒤로 받쳐 위에 두툼하게. 섞지 말고 크림 사이로 마셔요')]},
{id:'v-dalgona',cat:'var',m:'vcold',name:'달고나 커피',by:'인스턴트 커피 1:1:1',url:'https://www.10000recipe.com/recipe/6962803',yt:'달고나 커피 만들기',c:1,water:200,temp:'뜨거운 물',grind:'인스턴트 커피·설탕·뜨거운 물 1:1:1',
 ing:[['인스턴트 블랙커피',1,'큰술'],['설탕',1,'큰술'],['뜨거운 물',1,'큰술'],['얼음',0.5,'컵'],['우유',150,'ml']],kit:['handwhisk','glasscup','ice'],
 steps:[T('볼에 커피·설탕·물 넣기',10,'add','믹스커피 말고 블랙 인스턴트 커피. 물은 같거나 조금 적게'),T('거품 내기',180,'whisk','전동 거품기로 3~5분, 손으로는 약 400번. 볼을 기울여도 흐르지 않으면 완성',true),T('컵에 얼음과 우유',10,'add'),T('달고나 크림 얹기',10,'serve','스푼으로 떠서 우유 위에. 저어 마셔요')]}
  ]},
 /* 바리에이션 도구 */
 gear:WG=>({
  dripAny:{n:'드리퍼 세트',h:'',r:'드리퍼·필터·서버. 진하게 내린 드립 커피가 카페오레의 바탕이에요',a:'프렌치프레스로 진하게 우려도 돼요',g:WG('<path d="M8 12h32L28 30h-8z"/><path d="M14 34h20l-2 8H16z"/>')},
  espbase:{n:'진한 커피 도구',h:'',r:'에스프레소 머신, 모카포트, 에어로프레스 중 하나',a:'드리퍼에 원두를 평소의 두 배 넣고 물을 반만 부어 아주 진하게',g:WG('<path d="M16 6h16l-3 12h-10z"/><path d="M14 18h20l-3 22H17z"/><path d="M34 24h6"/>')},
  milkpan:{n:'우유 데우기',h:'',r:'작은 냄비(약불) 또는 전자레인지용 내열 컵',a:'전자레인지에 45~60초, 중간에 한 번 저어요',g:WG('<path d="M8 20h24v12a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z"/><path d="M32 24h10"/><path d="M14 14q2-4 0-8M20 14q2-4 0-8M26 14q2-4 0-8"/>')},
  frother:{n:'우유 거품기',h:'',r:'프렌치프레스 또는 전동 거품기로 데운 우유에 거품을 내요',a:'손 거품기로 빠르게 휘저어요 (거품이 조금 거칠어요)',g:WG('<rect x="14" y="12" width="20" height="28" rx="2"/><path d="M24 4v22M16 26h16"/><path d="M18 34h12" stroke-dasharray="2 3"/>')},
  bowlcup:{n:'카페오레 볼',h:'',r:'프랑스에선 큰 볼에 담아 빵을 적셔 먹어요',a:'큰 머그잔',g:WG('<path d="M6 18q2 18 18 18t18-18z"/><path d="M18 40h12"/>')},
  glasscup:{n:'유리컵',h:'',r:'층이 보이는 투명한 컵',a:'아무 컵이나 괜찮아요',g:WG('<path d="M14 8h20l-2 32H16z"/><path d="M16 24h16"/>')},
  handwhisk:{n:'거품기',h:'',r:'크림이나 달고나를 휘핑해요. 전동 거품기면 훨씬 빨라요',a:'뚜껑 있는 통에 넣고 세게 흔들어요(크림)',g:WG('<path d="M24 4v14"/><path d="M24 18q-10 6-6 20q6 6 12 0q4-14-6-20z"/><path d="M24 18v22"/>')}
 })
};
