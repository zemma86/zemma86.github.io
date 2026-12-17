/* ──────────────────────────────────────────────────────────
   젬젬 비서실 · 데이터 + 화면
   내용을 고칠 때는 아래 DATA만 수정하면 됩니다.
   개인정보(이름·연락처·주소·카드 금액)는 절대 넣지 마세요.
   ────────────────────────────────────────────────────────── */
const DATA = {
  updated: "2026.12.18",

  // 오피스 구역 — start/end 는 한국 시간(HH:MM)
  rooms: [
    { id:"studio",  emoji:"🎬", name:"콘텐츠 스튜디오", desc:"유튜브 쇼츠 2편 제작",    start:"04:10", end:"06:59" },
    { id:"brief",   emoji:"🌅", name:"브리핑 룸",       desc:"오늘의 아침 브리핑 준비",  start:"07:00", end:"07:59" },
    { id:"publish", emoji:"📮", name:"발행 데스크",     desc:"블로그 원고·쇼츠 발행",    start:"08:00", end:"10:14" },
    { id:"event",   emoji:"🎁", name:"이벤트 데스크",   desc:"경품 · 퀴즈 응모",         start:"10:15", end:"10:59" },
    { id:"travel",  emoji:"✈️", name:"여행 레이더",     desc:"발리 특가 확인",           start:"11:00", end:"12:59" },
    { id:"desk",    emoji:"🗂️", name:"서재",            desc:"메일 · 할 일 점검",        start:"13:00", end:"19:59" },
    { id:"money",   emoji:"💰", name:"가계 데스크",     desc:"하루 정리 · 주간 돈 관리", start:"20:00", end:"20:59" },
    { id:"rest",    emoji:"🌙", name:"휴게실",          desc:"충전 중",                  start:"21:00", end:"04:09" }
  ],

  // 하루 자동 루틴
  routine: [
    { time:"04:10", title:"유튜브 쇼츠 2편 제작", desc:"실화·연예·상식·교양 — 대본·이미지·편집" },
    { time:"07:00", title:"아침 브리핑",         desc:"날씨 · 뉴스 · 증시를 한 장으로" },
    { time:"08:00", title:"블로그 · 쇼츠 · 인스타 발행", desc:"블로그 원고 4편(정보·연예·이벤트·키즈) + 쇼츠 2편(08:30·13:00) + 인스타 매일 1편(19:00)" },
    { time:"10:15", title:"경품·퀴즈 응모",       desc:"비용 없는 공공기관 · 지자체 이벤트" },
    { time:"11:00", title:"발리 특가 확인",       desc:"2027년 9월 이후 4인 항공권 최저가" },
    { time:"13:00", title:"메일 · 할 일 점검",    desc:"새 소식 확인, 밀린 일 정리" },
    { time:"20:00", title:"하루 정리",            desc:"일요일은 한 주 돈 관리까지" }
  ],

  // 오늘의 발행
  publish: [
    { kind:"유튜브 쇼츠", emoji:"🎬", items:[
      { title:"얼음은 물보다 9% 큽니다…겨울 수도관이 터지는 이유 (살림)", meta:"0:26 · 08:30 예약 승인 대기 · 맞춤 썸네일·태그 5개·제휴 링크", url:"https://www.youtube.com/@joytube2026" },
      { title:"26일 결혼식인데 이미 혼인신고…서인영의 반반 결혼 (연예)", meta:"0:25 · 13:00 예약 승인 대기 · 맞춤 썸네일·태그 5개·제휴 링크", url:"https://www.youtube.com/@joytube2026" },
      { title:"어제(12/17) 공개한 2편은 4회 · 1,403회", meta:"싱크대 트랩 24시간 4회(노출 정지 의심) · 힌터카이펙 19시간 1,403회 — 정식 판정은 12/19. 12/16 두 편 48시간 판정은 701회·1,004회로 둘 다 '첫 3초 수정'", url:"https://youtube.com/shorts/VVH0uCLCxg8" }
    ]},
    { kind:"네이버 블로그", emoji:"✍️", items:[
      { title:"[조희대 탄핵심판] \"29일 첫 기일·답변서 21일\"…대법원장 직무정지 8일째, 지금 어디까지 왔나", meta:"정보 원고·사진 1장 전달 · 직접 발행 — 오늘 오전 발행 추천", url:"https://blog.naver.com/ejoymom" },
      { title:"[핑클 컴퍼니] \"1월 15일 밤 8시 30분 KBS2\"…22년 만 완전체 컴백, 4부작 예능 제목 공개", meta:"연예 원고·사진 1장 전달 · 직접 발행", url:"https://blog.naver.com/ejoymom" },
      { title:"[이번 주말 새 전시] \"오늘 개막, 마리 앙투아네트부터 블루 록까지\"…서울 전시 4곳 가격·예매 정리", meta:"이벤트 원고·사진 1장 전달 · 오늘 발행 권장", url:"https://blog.naver.com/ejoymom" },
      { title:"[겨울방학 시작] \"오늘 개장·오늘 오후 2시 접수\"…아이랑 겨울나들이 4곳, 스케이트 1,000원부터", meta:"키즈 원고·사진 1장 전달 · 오늘 14시 접수 전 발행 권장", url:"https://blog.naver.com/ejoymom" },
      { title:"[겨울 살림템] \"아이 방 습도 40~60%\"…가습기 고를 때 꼭 보는 5가지, 틀기 전에 세척부터", meta:"추천템 원고(화·금 첫 편)·사진 1장 전달 · 쿠팡파트너스 링크 포함", url:"https://blog.naver.com/ejoymom" },
      { title:"어제(12/17) 원고 4편은 모두 발행됐고, 12/14 원고 4편은 아직 안 올라갔어요", meta:"오늘 5편까지 9편이 기다려요 — 독감·디즈니 팝업은 시간이 지나면 낡아요", url:"https://blog.naver.com/ejoymom" }
    ]},
    { kind:"인스타그램", emoji:"📸", items:[
      { title:"오늘(금) 19:00 릴스 「연휴 밤 아이가 열나면, 응급실 말고 달빛어린이병원」 예약 승인 대기", meta:"25초 · 실사 100% · 3:4 안전 여백 · 구급함 제휴 링크", url:"https://www.instagram.com/ejoymom/" },
      { title:"12/17 '크리스마스 선물 배송 마감표' 릴스는 12시간 조회 114로 반등, 12/15 편은 14에 멈춤", meta:"팔로워 0%·비팔로워 100% — 좋아요·댓글·저장 0, 12/16 편은 미게시", url:"https://www.instagram.com/ejoymom/" }
    ]}
  ],

  // 쇼츠 성과 (유튜브 공개 화면 기준)
  shorts: {
    channel:"@joytube2026",
    asOf:"2026.12.18 08:20",
    items:[
      { id:"SIaXijRiNtk", title:"세븐·이다해, 결혼 3년 만에 첫 딸…'공식 딸 바보' 됐다", views:5898, likes:29, day:"12/4", cat:"연예" },
      { id:"BAigWaDdBq0", title:"10년 열애인데 공식은 6년…하정우·차정원 청첩장 반전", views:3249, likes:11, day:"12/3", cat:"연예" },
      { id:"5QWKvwZ4y9o", title:"김우빈이 아내 신민아를 '나비에'라 부른다…재혼 황후 3일 만에 세운 기록", views:2791, likes:23, day:"12/2", cat:"연예" },
      { id:"3SQXusajkl4", title:"10만 석 매진 AAA 2026, 에이티즈 2년 연속 대상·고윤정 3관왕 (연예)", views:2277, likes:3, day:"12/6", cat:"연예" },
      { id:"lDBmVfU7QlI", title:"알카트라즈 탈옥 51년 뒤 도착한 편지…셋 다 살아 있었다? (실화)", views:2195, likes:8, day:"11/29", cat:"실화" },
      { id:"Qr2cXlgoMtQ", title:"129명이 떠난 배 두 척, 169년 만에 바다 밑에서 발견됐다 (실화)", views:2192, likes:5, day:"12/12", cat:"실화" },
      { id:"X3-OMvEHq5E", title:"아이유 인스타가 0개가 됐다…6년 만의 정규앨범 신호 (연예)", views:2174, likes:21, day:"12/12", cat:"연예" },
      { id:"Y34UOaA0I1c", title:"사하라 사막 밑에서 고래 400구…지구 상식 3가지", views:1715, likes:8, day:"12/3", cat:"생활상식" },
      { id:"PcN0pmGc1RM", title:"심해에서 잡힌 '괴물'의 소리, 8년 뒤 밝혀진 정체 (실화)", views:1697, likes:7, day:"11/28", cat:"실화" },
      { id:"wQ-4OJWx4xk", title:"비행기 창문이 둥근 진짜 이유…1954년 56명이 죽었다 (상식 3가지)", views:1693, likes:4, day:"12/5", cat:"생활상식" },
      { id:"V-vuSd9xzeE", title:"갓세븐 마크 깜짝 결혼 발표…신부는 공개되지 않았다", views:1679, likes:9, day:"12/1", cat:"연예" },
      { id:"onRniLkiHic", title:"달은 매년 3.8cm 멀어진다…상어·금까지 지구 상식 3가지", views:1552, likes:3, day:"12/4", cat:"생활상식" },
      { id:"DDSkZEgUDEE", title:"3만 명이 죽은 날, 살아남은 사람은 감옥에 갇힌 죄수였다 (실화)", views:1482, likes:0, day:"12/8", cat:"실화" },
      { id:"fU4Kel4t8Ws", title:"6명이 숨진 농가, 범인은 그 집에서 사흘을 더 살았다 (실화)", views:1403, likes:2, day:"12/17", cat:"실화" },
      { id:"94kipK34dLk", title:"선원 10명이 사라진 유령선, 12년 뒤 드러난 정체 (실화)", views:1401, likes:4, day:"12/1", cat:"실화" },
      { id:"aOBv81LMX30", title:"우주에서 온 1.337초 신호, '작은 초록 인간'의 정체 (실화)", views:1350, likes:8, day:"11/29", cat:"실화" },
      { id:"hp4H5CBlc5k", title:"배 밑창이 빨간 이유부터 크라카토아의 소리까지, 상식 3가지", views:1292, likes:5, day:"11/30", cat:"생활상식" },
      { id:"yEOADA5TsWo", title:"16년 쫓은 여성 연쇄살인범, 정체는 면봉 공장 직원 (실화)", views:1278, likes:3, day:"12/2", cat:"실화" },
      { id:"Cua0NknAXt8", title:"아무도 안 고르는 가격표 옵션, 매출을 43% 올렸습니다 (교양)", views:1271, likes:1, day:"12/13", cat:"교양" },
      { id:"5eQe8wp4JwM", title:"전자레인지에 포도 두 알, 진짜 불이 붙습니다 (상식 3가지)", views:1260, likes:7, day:"12/2", cat:"생활상식" },
      { id:"cRvi6CwvQBU", title:"영국이 41년 믿은 '인류의 조상', 정체는 오랑우탄 (실화)", views:1254, likes:4, day:"12/4", cat:"실화" },
      { id:"N-jpRbVNiRE", title:"금붕어 3초 기억력·혀 맛 지도·번개, 전부 거짓이었습니다", views:1214, likes:2, day:"12/1", cat:"생활상식" },
      { id:"ULPu45PkhZg", title:"청첩장에 'AI 아님, 사기 아님' 11개…개그우먼 심정은 결혼 (연예)", views:1214, likes:0, day:"12/14", cat:"연예" },
      { id:"nJEk-i7qJ8M", title:"매일 100%까지 충전하시죠? 배터리가 3배 빨리 늙습니다 (상식)", views:1157, likes:1, day:"12/13", cat:"생활상식" },
      { id:"RCXauMFzDEA", title:"1948년 해변에 죽은 남자, 74년 만에 밝혀진 정체 (실화)", views:1157, likes:8, day:"11/30", cat:"실화" },
      { id:"RRrQeqH1u6U", title:"1917년 시계공장 여성들의 턱뼈가 무너졌다, 회사는 알고 있었다 (실화)", views:1124, likes:0, day:"12/6", cat:"실화" },
      { id:"5EXqbXG0nhw", title:"러블리즈 진 결혼 발표, 6일 전 유지애가 한 약속이 그대로 (연예)", views:1112, likes:0, day:"12/5", cat:"연예" },
      { id:"duSSlWYFEYo", title:"돈 97%는 존재하지 않는다…당신을 설명하는 숫자 3개 (교양)", views:1017, likes:0, day:"12/5", cat:"교양" },
      { id:"GS26ulfcCdc", title:"난방비 30%는 벽이 아니라 창문으로 샜습니다｜문풍지 하나로 2~3도", views:1012, likes:4, day:"12/5", cat:"생활상식" },
      { id:"F_ed6Aw6wCk", title:"잠옷이 똑같다는 글 하나로…김종현·이현주 열애 인정 (연예)", views:981, likes:1, day:"12/16", cat:"연예" },
      { id:"cglZVZPbBNE", title:"영하 9도에선 소금이 멈춥니다…녹이는 얼음이 7분의 1 (상식)", views:892, likes:1, day:"12/15", cat:"생활상식" },
      { id:"Atq8vlyq4aY", title:"바나나는 나무가 아니다? 알고 보면 놀라운 상식 3가지", views:841, likes:9, day:"11/29", cat:"생활상식" },
      { id:"v1-B676Lfzk", title:"눈이 소리를 먹는다…10cm면 중·고음 90% 흡수 (상식)", views:705, likes:1, day:"12/7", cat:"생활상식" },
      { id:"MHjgbJQ9HHA", title:"창문 물방울, 그냥 두면 곰팡이 시작입니다 (살림)", views:689, likes:1, day:"12/16", cat:"살림" },
      { id:"el4fliesrVQ", title:"1752년 9월 3일~13일은 없었다…영국이 지운 11일 (교양)", views:595, likes:2, day:"12/15", cat:"교양" },
      { id:"ad4bo32r1ng", title:"AI로 지우려 했지만 실패…'시그널2' 조진웅, 통편집 없이 나왔다 (연예)", views:336, likes:0, day:"12/8", cat:"연예" },
      { id:"T4CfjB4RMBQ", title:"러블리즈 '아츄'가 울린 결혼식…곽시양·유지애 비하인드", views:251, likes:1, day:"11/30", cat:"연예" },
      { id:"wb6BPxjH2Pk", title:"1kg은 이제 쇳덩이가 아닙니다…2019년 5월 20일의 반전 (교양)", views:165, likes:0, day:"12/7", cat:"교양" },
      { id:"x-io6C6yfzs", title:"세 번의 DNA 검사, 전부 '엄마가 아니다'…반전은 그녀 몸속에 (실화)", views:137, likes:0, day:"12/3", cat:"실화" },
      { id:"LGIYqW9CA28", title:"텐트가 안쪽에서 칼로 찢겨 있었다…9명은 맨발로 눈밭을 뛰었다 (실화)", views:81, likes:1, day:"12/14", cat:"실화" },
      { id:"GaBGZOIXhHc", title:"1518년 한 여성이 춤을 추자, 한 달 만에 400명이 미쳐 춤췄다 (실화)", views:4, likes:0, day:"12/5", cat:"실화" },
      { id:"VVH0uCLCxg8", title:"싱크대 냄새, 원인은 트랩입니다…물 한 컵이면 끝 (살림)", views:4, likes:0, day:"12/17", cat:"살림" }
    ]
  },

  // 오늘 블로그 원고
  blogToday: [
    { no:"1", title:"12월 18일 정보 — 조희대 대법원장 탄핵심판, 29일 첫 변론준비기일·답변서 21일",
      meta:"정보 원고·사진 1장 전달 · 직접 발행 · 오늘 오전 발행 추천",
      points:["12월 10일 국회 가결과 오후 7시 9분 의결서 송달로 직무가 정지됐고, 지금은 천대엽 대법관이 대법원장 권한대행을 맡고 있어요","첫 변론준비기일은 12월 29일 오후 3시 — 답변서 21일, 증거목록 22일, 다음 평의는 21일 오후 3시예요. 심판 기한은 내년 6월 8일, 정년은 6월 5일이에요","재판관 9명 중 6명 이상이 찬성하면 즉시 파면되고, 기각되면 직무에 복귀해요"],
      url:"https://blog.naver.com/ejoymom" },
    { no:"2", title:"12월 18일 연예 — 핑클 컴퍼니, 1월 15일 밤 8시 30분 KBS2…22년 만 완전체 예능",
      meta:"연예 원고·사진 1장 전달 · 직접 발행",
      points:["2027년 1월 15일(금) 밤 8시 30분 KBS2 첫 방송이에요. 1월 15일~2월 5일 매주 금요일, 4부작이에요","이효리·옥주현·성유리·이진 네 멤버 완전체로, 콘서트 준비 과정과 과거 활동을 돌아보는 내용이에요","2028년 데뷔 30주년까지 약 2년 프로젝트로 다큐·예능·전시·MD를 단계적으로 선보여요. 콘서트 일정·신곡 발매일은 아직 미공개예요"],
      url:"https://blog.naver.com/ejoymom" },
    { no:"3", title:"12월 18일 이벤트 — 오늘 개막한 마리 앙투아네트부터 블루 록까지, 서울 전시 4곳",
      meta:"이벤트 원고·사진 1장 전달 · 직접 발행 · 오늘 발행 권장",
      points:["국립중앙박물관 《마리 앙투아네트 스타일》이 오늘 개막해 2027년 3월 31일까지 — 성인 8,000원·어린이 4,000원, 4~6세·65세 이상은 무료예요","그라운드시소 이스트 《블루 록》·《룩백》도 오늘 개막해 1인권 22,000원, 36개월 미만 무료예요. 내일은 디뮤지엄 《취향가옥 3》이 열려요(12세 미만 무료)","서울역사박물관 《사대부본색 정원용》과 서울시립미술관 《관조―추상》은 무료예요. 마리 앙투아네트 1월 1~15일 입장권은 오늘 10시에 열려요"],
      url:"https://blog.naver.com/ejoymom" },
    { no:"4", title:"12월 18일 키즈 — 오늘 개장 서울광장 스케이트장·오늘 14시 접수 광화문 역사탐험대",
      meta:"키즈 원고·사진 1장 전달 · 직접 발행 · 14시 접수 전 발행 권장",
      points:["서울광장 스케이트장 '서울 온 아이스'가 오늘 개장해 2027년 2월 9일까지 54일간 열려요. 1회 1시간 1,000원이고 개장일 오늘 17:30부터 전 회차 무료예요","광화문 역사탐험대는 오늘 14시부터 서울시 공공서비스예약에서 선착순 50명·무료 접수예요(12/26~2/27 매주 토, 초등학생·보호자 동반)","서울시립 사진미술관 '윈터나잇'(오늘 16~20시·무료)과 고덕수변 겨울철새 탐조(12/20·오늘 자정까지 접수), 암사생태공원 '새들의 여행'(12/21~23·27~29)이 있어요"],
      url:"https://blog.naver.com/ejoymom" },
    { no:"5", title:"12월 18일 추천템 — 아이 방 습도 40~60%, 가습기 고르는 5가지와 세척 루틴",
      meta:"추천템 원고(화·금 첫 편)·사진 1장 전달 · 직접 발행 · 쿠팡파트너스 링크·대가성 문구 포함",
      points:["겨울 적정 실내 습도는 40~60%예요 — 질병관리청은 겨울철 40~50%, 소비자원·EPA는 50~60%를 넘기지 않게 권해요","초음파식은 가습량이 많고 조용하지만 세척이 가장 중요하고, 가열식은 위생적이지만 뜨거운 증기 화상에 주의해야 해요","통세척 구조가 관리하기 쉽고, 매일 물을 갈고 이틀에 한 번 닦는 습관이 더 중요해요. 살균제·아로마 오일은 넣지 마세요"],
      url:"https://blog.naver.com/ejoymom" }
  ],

  // 경품·퀴즈 응모
  entries: {
    today: 0,
    total: 178,
    samples: [
      { name:"한국교통안전공단 자동차주행거리통계 설문", prize:"네이버페이 5천 원 100명 · 오늘(12/18) 마감 · 발표 12/24" },
      { name:"한국여성정책연구원 12월 성인지통계 퀴즈", prize:"문화상품권 30명 · 12/31 마감 · 발표 2027-01-14" },
      { name:"산업통상부 월간 통상 12월호 퀴즈 · 소니코리아 Eco Quiz", prize:"커피 기프티콘 10명 · 네이버포인트 1만 원 10명 · 12/25~31 마감" },
      { name:"기획예산처 정책 MVP 심사 · 국민연금 OX 퀴즈 · KTX매거진 설문", prize:"2만 원 기프티콘 100명 · 편의점 15명 · 낙산비치 숙박권 2명 · 12/24~25 마감" },
      { name:"대구시 금주의 퀴즈 제383회 · 방송통계 OX 퀴즈", prize:"모바일 상품권 5천 원 10명 · 커피 200명 · 12/20~21 마감" },
      { name:"국회예산정책처 12월 재정 퀴즈 · ACE 미국AI TOP6 Plus 초성 퀴즈", prize:"12월 재정 퀴즈 · 투썸 세트 50명 · 12/31 마감" },
      { name:"서초구 12월 통계 퀴즈 · KINAC 뉴스레터 · 경기도의회 홈페이지 만족도", prize:"커피·BHC 3만 원·교보문고 2만 원 · 오늘(12/18) 마감" }
    ]
  },

  // 경품 당첨 발표 달력
  giveaway: {
    calendarMonth:"2026-12",
    pending: 150,
    dated:[
      { date:"2026-12-18", kind:"win", label:"식품안전정보원·'모두의 카드'·울산문화관광재단·지역N문화·광주교통공사 발표", prize:"아이스아메리카노·상품권·커피" },
      { date:"2026-12-18", kind:"win", label:"행정안전부 풍수해보험 OX 퀴즈·사학연금 설문 발표", prize:"편의점 5,000원 1,000명 · 커피 300명" },
      { date:"2026-12-18", kind:"close", label:"서초구 통계 퀴즈·KINAC 뉴스레터·하나자산운용 ETF·보훈복지의료공단 초성 퀴즈·양평군 군정홍보 마감", prize:"커피·BHC 3만 원·교보문고 2만 원·메가커피·편의점 1만" },
      { date:"2026-12-18", kind:"close", label:"무역구제제도 만족도·경기도의회 홈페이지 만족도 마감", prize:"모바일 상품권 1만 원 150명 · 커피 100명" },
      { date:"2026-12-20", kind:"close", label:"중구 소식지·국립박물관문화재단·서울교통공사·한국어촌어항공단·성평등가족부 누리집 만족도 마감", prize:"이디야·투썸·올리브영 5천·커피" },
      { date:"2026-12-20", kind:"close", label:"한국잡월드 누리집 만족도·공공디자인 파일럿 캠페인 마감", prize:"올리브영 2만 원 30명 · 편의점 5천 150명" },
      { date:"2026-12-21", kind:"win", label:"인천공항·온라인행정심판·계양구·서초구·AI디지털배움터·소방청 SNS 발표", prize:"기프티콘 1만 원·커피·네이버페이 3만·올리브영" },
      { date:"2026-12-22", kind:"win", label:"한국문학번역원 만족도 발표", prize:"배달의민족 1만 원 · 50명" },
      { date:"2026-12-23", kind:"win", label:"통영시 수산물 설문·정부 디지털 소통 평가 발표·지급", prize:"스타벅스 5천·온누리상품권 3만" },
      { date:"2026-12-23", kind:"win", label:"양평군 군정홍보 선호도 발표", prize:"모바일 편의점 1만 원 · 200명" },
      { date:"2026-12-23", kind:"win", label:"한국잡월드 누리집 만족도 발표", prize:"올리브영 모바일상품권 2만 원 · 30명" },
      { date:"2026-12-24", kind:"win", label:"성평등가족부 대표 누리집 이용만족도 발표", prize:"커피·제과상품권 1만 원 · 300명" },
      { date:"2026-12-24", kind:"win", label:"공공디자인 파일럿 캠페인 발표(우수 의견)", prize:"편의점 5천 150명 · 올리브영 5만 10명" },
      { date:"2026-12-24", kind:"win", label:"한국교통안전공단 자동차주행거리통계 설문 발표", prize:"네이버페이 5천 원 · 100명" },
      { date:"2026-12-25", kind:"close", label:"국민연금 OX 퀴즈·웹진 초성 퀴즈 응모 마감", prize:"편의점 기프티콘 15명 · 커피 15명" },
      { date:"2026-12-27", kind:"close", label:"교육부 청년 공익캠페인 응모 마감", prize:"투썸 아메리카노 · 100명" },
      { date:"2026-12-28", kind:"win", label:"타임폴리오 연금 에이전트 이벤트 발표", prize:"투썸 아메리카노 · 200명" },
      { date:"2026-12-30", kind:"win", label:"경기도 뉴스레터 초성 퀴즈·서울교통공사·국가해양환경 온라인 교육센터 발표", prize:"네이버페이 5천 원·올리브영 5천·커피 90명" },
      { date:"2026-12-30", kind:"win", label:"경기도의회 홈페이지 만족도 당첨자 게시", prize:"커피 기프티콘 · 100명" },
      { date:"2026-12-30", kind:"win", label:"기획예산처 정책 MVP 심사 발표(12/30~31 문자)", prize:"2만 원 상당 기프티콘 · 100명" },
      { date:"2026-12-31", kind:"win", label:"교육부 청년 공익캠페인·국민연금 웹진 초성 퀴즈 발표", prize:"투썸 아메리카노 100명 · 커피 15명" },
      { date:"2026-12-31", kind:"win", label:"소니코리아 에코매거진 Eco Quiz 발표(12월 말)", prize:"네이버포인트 1만 원 · 10명" },
      { date:"2026-12-31", kind:"close", label:"국회예산정책처 12월 재정 퀴즈·인사혁신처 국민추천제 마감", prize:"12월 재정 퀴즈·커피 165명" },
      { date:"2027-01-04", kind:"close", label:"부산관광공사 '올 겨울 부산처방' 마감", prize:"부산 온기 꾸러미 · 150명" },
      { date:"2027-01-05", kind:"win", label:"한국교통안전공단 TS 매거진 안전수칙 퀴즈 발표", prize:"TS 여행용 파우치 · 메일 안내" },
      { date:"2027-01-07", kind:"win", label:"부산관광공사 당첨 발표", prize:"부산 온기 꾸러미 · 150명" },
      { date:"2027-01-08", kind:"win", label:"산업통상부 월간 통상 12월호 퀴즈 발표", prize:"커피 기프티콘 · 10명" },
      { date:"2027-01-14", kind:"win", label:"한국여성정책연구원 성인지통계 퀴즈 발표", prize:"모바일 문화상품권 · 30명" }
    ]
  },

  // 발리 4박 5일
  bali: {
    target:"직항 320만 원 이하 · 당일 도착 경유 200만 원 이하",
    asOf:"12/17 확인",
    direct:"3,425,400원",
    lowest:"1,739,800원"
  },

  // 치앙마이 한 달 살기
  chiangmai: {
    departure:"2027-01-08",
    weather:{ now:"19°", cond:"구름 조금", feels:"체감 20°", high:"31°", low:"19°", rain:"0%", uv:"자외선 7" },
    fx:{ krw:"39.72원", per100:"100 THB ≈ 3,972원", base:"한국수출입은행 매매기준율 12/17 고시(오늘 12/18 고시는 11:00 발표)", cash:"현찰 살 때 42.10원(우대 없음) · 송금 받을 때 39.32원", asOf:"2026.12.18" },
    checklist:[
      "항공권 발권 완료(6인) · 사전 좌석 확인",
      "한 달 숙소 확정 · 그린힐 플레이스 영문 주소",
      "태국 입국신고서(TDAC) — 1/6 09:00 접수 예약",
      "여행자 보험 가입 · 자동차보험(1/6 만기) 갱신 비교",
      "아이들 데이케어 · 학교 회신 기다리는 중",
      "바트 환전 · 해외결제 카드 점검",
      "eSIM · 유심, 상비약 · 모기 기피제"
    ]
  },

  // 두 아이 맞춤 정보 (연령대만 표기 · 개인정보 금지)
  kids: {
    asOf:"2026.12.18",
    weekendNote:"오늘(12/18 금)은 아침 -1°·낮 최고 5°로 어제보다 덜 춥지만 아침 체감은 -5°예요(강수확률 0%, 미세먼지 보통). 주말은 다시 추워져 12/19 낮 1°·아침 -5°, 12/20 낮 2°·아침 -6°예요. 오늘 저녁 5시 30분 서울광장 스케이트장 '서울 온 아이스'가 문을 열고(개장일 전 회차 무료), 한강플플 캔디케인과 한강 눈썰매장도 오늘 개장해요. 오늘 오후 2시에는 광화문 역사탐험대 접수가 열리고 16~20시에는 서울시립 사진미술관 무료 야간 행사 '윈터나잇'이 있어요. 내일(12/19)은 남산골·운현궁 동지와 과천과학관 '동지 팥티'가 열려요. 국립어린이청소년도서관 접수는 오늘 16시, 고덕수변 겨울철새 탐조 접수는 오늘 자정에 닫혀요. 빛마루도서관 '빨간 모자' 접수는 어제 마감됐어요.",
    weekend:[
      { day:"12/18 (금)~2/9", title:"서울광장 스케이트장 「서울 온 아이스」 오늘 개장", place:"서울광장 (시청역 5번 출구)",
        time:"12/18~2027.2.9 · 일~목 10:00~21:30 · 금·토 10:00~다음 날 00:30 (12/24·31은 01:00까지)", fee:"1회 1시간 1,000원(장비 대여 포함) · 개장일 오늘 17:30부터 무료",
        note:"2020년생 및 이전 출생자부터 · 스케이트화 180mm부터 · 회차당 600명(온라인 300·현장 300) · 오늘은 현장 발권만 · 날씨·대기질에 따라 운영이 멈출 수 있어요",
        url:"https://mediahub.seoul.go.kr/archives/2020384" },
      { day:"12/18 (금)", title:"한강 뚝섬·여의도 눈썰매장 개장", place:"뚝섬한강공원 · 여의도한강공원 수영장",
        time:"12/18 개장~2027.2.14 · 09:00~17:00 (12:00~12:45 정비)", fee:"1인 6,000원 · 36개월 미만 무료(탑승 불가)",
        note:"예약 없이 현장에서 타요 · 미세먼지 비상저감조치가 내려지면 운영이 멈춰요 · 올해 잠원은 미운영",
        url:"https://hangang.seoul.go.kr/www/contents/757.do?mid=50" },
      { day:"12/18 (금)", title:"한강플플 크리스마스 캔디케인", place:"뚝섬한강공원 한강플플 1·3층 (자양역 3번 출구)",
        time:"12/18~27 · 실내 · 12/21(월) 휴관 · 캐럴 공연 19~20일 14·15·16시", fee:"무료 · 현장 참여",
        note:"소품 만들기(무드등·펠트 트리 등)는 회차마다 16명, 20분 전 현장 접수 · 산타·캔디케인 이벤트도 있어요",
        url:"https://news.seoul.go.kr/env/archives/571822" },
      { day:"12/18 (금)", title:"서울시립 사진미술관 「윈터나잇 〈한겨울 밤의 꿈〉」", place:"서울시립 사진미술관 전층 (도봉구 마들로13길 68)",
        time:"12/18(금) 16:00~20:00 · 재즈 라운지 16~18시 · 기획자 해설 17~18시", fee:"무료 · 사전 신청 없음",
        note:"포토존·꽝 없는 럭키드로우(선착순 500명)·따뜻한 커피·뱅쇼(선착순 500명) · 《기계적 시선》은 12/20까지 · 사진·영상 촬영이 있을 수 있어요",
        url:"https://sema.seoul.go.kr/" },
      { day:"12/19 (토)", title:"남산골한옥마을 「2026 세시절기 동지」", place:"남산골한옥마을 (중구 퇴계로34길 28)",
        time:"12/19(토) 11:00~16:00 · 한옥콘서트 14:00~14:40", fee:"세시체험·나눔 무료 · 한옥콘서트 5,000원(6세 이상)",
        note:"팥난로·팥복 거북이 키링·동지 부적 체험 무료(선착순) · 동지팥죽 15~16시, 동지책력 12~13시 · 콘서트 표는 당일 13시부터 현장 판매 · 12월 말까지 야간개방 21시",
        url:"https://hanokmaeul.co.kr/event-now/?bmode=view&idx=176959784" },
      { day:"12/19 (토)", title:"과천과학관 「동지 팥티」·챌린지앤고", place:"국립과천과학관 중앙홀·천체투영관",
        time:"12/19(토)~20(일)·22(화) · 챌린지앤고 11:00·14:00 (30분)", fee:"무료 · 현장참여 (일부 유료)",
        note:"팥죽 2,000개 시식·황감제·청참 레코드·그림자 찾기 · 챌린지앤고는 회차마다 30팀(2인 1팀), 시작 10분 전까지",
        url:"https://www.sciencecenter.go.kr/gnsm/intro/notice/d/4271" },
      { day:"12/19 (토)", title:"운현궁 「작은 설 동지」", place:"운현궁 (종로구 삼일대로 460)",
        time:"12/19(토) 11:00~16:00", fee:"무료 · 일부 체험은 유료일 수 있어요",
        note:"팥죽을 11:30부터 300인분 나눠요(각자 줄서기) · 전통놀이·2027년 달력 꾸미기·버선 키링",
        url:"https://www.unhyeongung.or.kr/" },
      { day:"12/19 (토)", title:"국립어린이청소년도서관 「메타버스 크리스마스」", place:"국립어린이청소년도서관 (온라인 접수)",
        time:"12/19(토) 10:00~12:00 · 신드바드 15:00 (4~7세) · 12/26 동화구연 15·16시", fee:"무료 · 온라인 접수",
        note:"메타버스 접수는 오늘(12/18) 16시, 신드바드는 12/19 11시, 12/26 동화구연은 12/19 9시에 열려요",
        url:"https://www.nlcy.go.kr/" }
    ],
    next:[
      { day:"오늘 14:00 접수", title:"광화문 역사탐험대 — 미션지 들고 광화문광장 역사 퀴즈", place:"광화문광장 프리덤홀 안내데스크 (감사의 정원 지하 1층)",
        time:"12/26~2027.2.27 매주 토 10회 · 하루 6회차 10:00~16:00 (40~60분)", fee:"무료 · 온라인 선착순 50명 (오늘 14:00 접수)",
        note:"초등학생 연령대 보호자 동반 · 1회에 아이 1명만 예약(보호자는 별도 예약 없음) · 클리커 기념품 · 현장은 노쇼분만 · 스마트폰 필요",
        url:"https://yeyak.seoul.go.kr/" },
      { day:"오늘 자정까지 접수", title:"고덕수변생태공원 「깃털달린 한강 친구들을 찾아라」", place:"고덕수변생태공원 (이케아 강동점 하차, 전용 주차장 없음)",
        time:"12/20(일) 10:00~11:30 · 14:00~15:30 · 12/26 같은 시간 탐조교실", fee:"무료 · 회차당 20명 (오늘 자정 접수 마감)",
        note:"한 번에 2~4명 신청 · 단감·사과·귤 가운데 1~2개 지참 · 방한복·장갑 필수 · 12/26분은 별도 접수",
        url:"https://yeyak.seoul.go.kr/" },
      { day:"12/21 (월)~29 (화)", title:"암사생태공원 「새들의 여행」", place:"암사생태공원 (서울시 공공서비스예약)",
        time:"12/21~23 · 12/27~29 · 오전 10:00 · 오후 14:00 (회차 20명)", fee:"무료 · 만 3세 이상 · 전날 17:00까지 접수",
        note:"보호자 포함 2~5명 신청 · 5명 이하 신청 시 취소될 수 있어요 · 철새·텃새·보호종 배우고 생태 놀이",
        url:"https://yeyak.seoul.go.kr/" },
      { day:"12/19 (토)", title:"충현도서관 연말 가족문화공연 「크리스마스 선물이 사라졌다」", place:"충현도서관 4층 커뮤니티실",
        time:"12/19(토) 15:00 · 약 50분", fee:"무료 · 도서관 정회원 · 80명 선착순",
        note:"4세 이상~초등 학년 · 신청자 포함 최대 4명 · 안내문에 17시로 적힌 곳도 있어 확인이 필요해요",
        url:"https://gmlib.gm.go.kr/" },
      { day:"12/19 (토)", title:"광명시립소년소녀합창단 제55회 정기연주회 〈회전목마의 꿈〉", place:"광명시민회관 대공연장",
        time:"12/19(토) 17:00 · 약 80분", fee:"전석 무료 · 1인 2매 · 예매 12/7~12/18",
        note:"합창 음악극 + 마술사 유진권 특별공연 · 전체 관람가 · 잔여석은 당일 현장 배부 · 예매는 오늘까지",
        url:"https://ggzine.com/18044" },
      { day:"12/22 (화)", title:"국립민속박물관 상설전시관 1 재개관", place:"국립민속박물관",
        time:"12/22 재개관 · 1/1·설·추석만 휴관", fee:"무료",
        note:"어린이박물관도 함께 다시 열려요 · 12/28은 휴관",
        url:"https://www.nfm.go.kr/" },
      { day:"12/23 (수)", title:"노원 화랑대 철도공원 눈썰매장", place:"화랑대 철도공원",
        time:"12/23~2027.1.31 · 10:00~17:00 · 월 휴무", fee:"노원구민 무료 · 타 지역 2,000원",
        note:"올해는 눈 대신 90m 아이스 슬라이드예요 · 7세 미만은 보호자와 함께 · 장소가 지난해와 달라졌어요",
        url:"https://www.nowon.kr/" },
      { day:"상시 (실외)", title:"서초 양재천 겨울눈놀이터 (이미 운영 중)", place:"양재천 수영장 자리",
        time:"12/12~2027.2.21 · 10:00~17:00 (45분 타고 15분 쉼, 13~14시 정비)", fee:"서초구민 6,000원 · 타 지역 8,000원",
        note:"매주 월요일 휴무(2027.2.8은 운영) · 12/24~27·1/1~3은 17:30~20:00 야간 연장 · 다둥이 1,000원 할인",
        url:"https://www.seocho.go.kr/" },
      { day:"12월 넷째 주~", title:"어린이회관 눈썰매장", place:"광진구 어린이회관 (서울레저파크)",
        time:"12월 넷째 주 개장 예정~2027.3.1 · 10:00~17:00", fee:"지난 시즌 1인 15,000원 · 36개월 미만 무료",
        note:"개장일이 12/19 예고에서 12/24 안내로 바뀌었어요 · 올 시즌 요금은 공지 전이라 방문 전 확인",
        url:"https://www.seoul.go.kr/" },
      { day:"상시 (실내)", title:"기획전 「비닐 리;뷰」 (광명업사이클아트센터)", place:"광명업사이클아트센터",
        time:"11/7~2027.2.28 · 관람해설 11:00·14:00·15:00·16:00", fee:"무료", note:"단체관람은 홈페이지 신청 필수 · 분리배출·재활용 이야기라 아이와 보기 좋아요",
        url:"https://upcycle.gm.go.kr/exhbtn/info.do?exhbtnSn=2611060001&key=2401110034" },
      { day:"~12/27 (일)", title:"광명도서관 AI 창작 작품 전시", place:"광명도서관 로비",
        time:"12/7~12/27 · 주말 09:00~17:00 (금요일 휴관)", fee:"무료", note:"태블릿 자동 순환 전시, 시나 그림 20점 · 소하어린이도서관은 주말 09:00~17:00",
        url:"http://www.gmilbo.co.kr/news/articleView.html?idxno=29944" },
      { day:"수도권 (저녁)", title:"서울빛초롱축제 · 서울라이트 광화문", place:"청계천 · 광화문광장",
        time:"12/11~2027.1.31 · 매일 18:00~23:00", fee:"무료(공식 안내 확인)",
        note:"해 진 뒤라 방한 필수 · 주말 저녁은 사람이 많아 평일이 편해요",
        url:"https://www.seoul.go.kr/" }
    ],
    health:[
      { who:"만 4세", t:"영유아 건강검진 7차 — 12월 중 · 병원 미정",
        d:"생후 54~60개월 대상 · 12월 안에 예약하면 되고, 문진표·발달선별검사(K-DST)는 건강in 앱에서 미리 작성해 두면 빨라요. 구강검진은 54~65개월" },
      { who:"만 4세", t:"4~6세 추가접종 3종 확인",
        d:"DTaP 5차 · 폴리오 4차 · MMR 2차 (일본뇌염 불활성화 4차는 만 6세)" },
      { who:"초등 저학년", t:"학생 구강검진",
        d:"구강검진은 초등 전 학년 대상 · 학교가 안내한 기간·기관에서 (일반 건강검진은 초1·4학년)" },
      { who:"두 아이", t:"인플루엔자 무료접종 — 유행 계속",
        d:"생후 6개월~14세 · 2027년 4월 30일까지 무료 · 방학 전에 맞추면 겨울 유행을 넘기기 좋아요" }
    ],
    events:[
      { name:"서울광장 스케이트장 「서울 온 아이스」", prize:"오늘 개장~2027.2.9 · 1회 1,000원 · 개장일 17:30부터 무료" },
      { name:"서울시립 사진미술관 「윈터나잇」", prize:"오늘 16~20시 · 무료 · 사전 신청 없음" },
      { name:"광화문 역사탐험대", prize:"오늘 14:00 접수 · 무료 · 12/26~2/27 매주 토" },
      { name:"고덕수변 겨울철새 탐조", prize:"12/20 · 무료 · 오늘 자정까지 접수" },
      { name:"남산골·운현궁 동지 · 과천과학관 「동지 팥티」", prize:"12/19~22 · 무료 · 팥죽 나눔" }
    ]
  },

  // 아침 브리핑 (증시 · 날씨)
  morning: {
    asOf:"12.18 08:20",
    marketDate:"2026-12-17",
    marketDesc:"S&P 500 +3.19% · 나스닥 +4.14% — 뉴욕 12/17(목) 종가. 다우도 +2.21%(+1,057.37p)로 48,973.79까지 올라 이틀 연속 상승했고 기술주가 랠리를 이끌었어요(S&P 500은 사상 최고 7,818.93보다 7.96% 아래, 올해 두 번째로 큰 하루 상승)",
    market: [
      { name:"S&P 500", value:"7,196.60", chg:3.19 },
      { name:"나스닥",   value:"24,420.18", chg:4.14 }
    ],
    weather: {
      place:"광명 오늘 날씨",
      now:"-1°", cond:"흐림", feels:"체감 -5°", high:"5°", low:"-2°",
      wind:"북서 13km/h", rain:"강수확률 0% · 주말(12/19~20)은 더 추워져 낮 1~2°·아침 -5~-6°",
      pm10:{ v:42, g:"보통" }, pm25:{ v:29, g:"보통" }, station:"소하동 측정소 · 07:00"
    }
  },

  // 열린 할 일
  todos: [
    { t:"오늘 쇼츠 2편 승인", d:"08:00 승인 카드 대기 — '얼음은 물보다 9%'(08:30)·'서인영의 반반 결혼'(13:00). 지금 승인하면 08:30은 즉시 공개로 돌리고 고정 댓글까지 걸어요" },
    { t:"인스타 릴스 19:00 예약", d:"'달빛어린이병원' 승인 카드 대기 — 승인하면 19:00으로 예약해요" },
    { t:"블로그 원고 9편 발행", d:"오늘 5편(조희대 탄핵·핑클·새 전시·겨울나들이·가습기 추천템) + 12/14 4편이 안 올라가 9편이 쌓였어요. 12/17 4편은 모두 발행됐어요" },
    { t:"한수원 AI 포스터", d:"12/20 마감(12/19 접수 불가) — PASS 본인인증만 같이 해 주시면 바로 제출해요" },
    { t:"둘째 7차 영유아검진", d:"12월 안에 예약 · 문진표·K-DST는 건강in에서 미리 작성해 두면 빨라요" },
    { t:"치앙마이 한 달 살기 준비", d:"TDAC 1/6 09:00 접수 예약 · 학교·공항 픽업 회신 대기(12일·9일째), 데이케어 위치·하원 시간 남음" },
    { t:"속초 겨울 여행", d:"체스터톤스 속초로 정했고 차로 8~14분 동선까지 봤어요 — 몇 박·며칠인지 알려 주시면 예약을 진행할게요" },
    { t:"자동차보험 만기 비교", d:"2027-01-06 만기 — 치앙마이 출국(1/8) 이틀 전이라 그 전에 갱신 견적 비교가 필요해요" },
    { t:"갤럭시 S26 울트라 시세", d:"12/16 48만 원까지 올랐어요(42만 원 알림 기준 위) — 금천 성지 방문·개통 여부는 젬마님 결정" },
    { t:"공모전 발표 대기", d:"단종문화제 12/24 1차 발표 · 세종사이버대 'AI 불씨' 12/26 본선 발표(최종 2027-01-23, 그 전엔 비공개)" },
    { t:"쇼츠 노출 이상 3편", d:"12/5 '1518 춤' 4회 · 12/14 '디아틀로프' 81회 · 어제 '싱크대 트랩' 24시간 4회 — 13일째 그대로예요. 재업로드할지 내릴지 정해 주세요" },
    { t:"체험단 결과 확인", d:"링블·스타일씨 10건 발표가 지났는데 결과를 못 봤어요 · 네이처커넥트 로보킬 리뷰는 사진 10장과 발행만 남았어요" },
    { t:"경기지역화폐 약관 개정", d:"2027-01-01 시행 · 거부 의사는 12/31까지 고객센터 접수" },
    { t:"설문 패널 정리 마무리", d:"라쿠텐 인사이트 고객센터 문의·한국갤럽 비밀번호, 탈퇴한 곳의 로그인 삭제가 남았어요" },
    { t:"네이버페이 후기 사진 4건", d:"사진·영상 붙이면 750원 더 — '내가 작성한 리뷰 → 수정'에 직접 올려 주셔야 해요" },
    { t:"카드 앱 재연결 · 보험", d:"카드사 앱 재연결과 보험 2건 결제일 확인, 메리츠 안내문·KB 자동차보험(1/6 만기) 확인이 남았어요 — 다음 돈 관리 보고는 12/20 20:00" }
  ]
};



/* ── 한국 시간 계산 ─────────────────────────────────────── */
const KST = "Asia/Seoul";
const WD = ["일","월","화","수","목","금","토"];

function kstParts(d = new Date()){
  const p = new Intl.DateTimeFormat("ko-KR", {
    timeZone: KST, hour12:false,
    year:"numeric", month:"numeric", day:"numeric", weekday:"short",
    hour:"2-digit", minute:"2-digit", second:"2-digit"
  }).formatToParts(d).reduce((a, x) => (a[x.type] = x.value, a), {});
  return {
    y:+p.year, mo:+p.month, d:+p.day, wd:p.weekday,
    hh:+p.hour % 24, mm:+p.minute, ss:+p.second
  };
}
const toMin = (hhmm) => { const [h,m] = hhmm.split(":").map(Number); return h*60+m; };
const pad = (n) => String(n).padStart(2,"0");
const num = (n) => n.toLocaleString("ko-KR");

// 오늘(KST) 자정의 UTC 밀리초
function kstMidnightUTC(d = new Date()){
  const t = kstParts(d);
  return Date.UTC(t.y, t.mo-1, t.d);
}
// ISO 날짜(YYYY-MM-DD)까지 남은 일수 — 오늘이면 0, 지났으면 음수
function daysUntil(iso, d = new Date()){
  const [y,m,dd] = iso.split("-").map(Number);
  return Math.round((Date.UTC(y, m-1, dd) - kstMidnightUTC(d)) / 86400000);
}
function ddayLabel(iso){
  const n = daysUntil(iso);
  if (n === 0) return "D-DAY";
  return n > 0 ? "D-" + n : "D+" + (-n);
}
function ddayClass(iso){
  const n = daysUntil(iso);
  return n === 0 ? "is-today" : (n > 0 ? "is-future" : "is-past");
}
function dateKo(iso){
  const [y,m,d] = iso.split("-").map(Number);
  const wd = WD[new Date(Date.UTC(y, m-1, d)).getUTCDay()];
  return m + "." + pad(d) + " (" + wd + ")";
}
// "12/4(금)" 꼴 — 증시 마감일 표기에 사용
function mdKo(iso){
  const [y,m,d] = iso.split("-").map(Number);
  const wd = WD[new Date(Date.UTC(y, m-1, d)).getUTCDay()];
  return m + "/" + d + "(" + wd + ")";
}

// 구역 판정(자정을 넘는 구간 포함)
function roomAt(min){
  return DATA.rooms.find(r => {
    const s = toMin(r.start), e = toMin(r.end);
    return s <= e ? (min >= s && min <= e) : (min >= s || min <= e);
  }) || DATA.rooms[DATA.rooms.length-1];
}

/* ── 오피스 맵 ─────────────────────────────────────────── */
const roomsEl = document.getElementById("rooms");
const liveBadge = document.getElementById("liveBadge");
const nowLine = document.getElementById("nowLine");
const heroDesc = document.getElementById("heroDesc");
const heroTitle = document.getElementById("heroTitle");
const clockEl = document.getElementById("clock");
const todayEl = document.getElementById("today");

// 방 그리기
DATA.rooms.forEach(room => {
  const el = document.createElement("div");
  el.className = "room" + (room.id === "rest" ? " resting" : "");
  el.dataset.id = room.id;
  el.innerHTML =
    '<span class="room-emoji">' + room.emoji + '</span>' +
    '<span class="room-slot"></span>' +
    '<span class="room-name"></span>' +
    '<span class="room-desc"></span>';
  el.querySelector(".room-name").textContent = room.name;
  el.querySelector(".room-desc").textContent = room.desc;
  roomsEl.appendChild(el);
});

// 캐릭터
const avatar = document.createElement("div");
avatar.className = "avatar";
avatar.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#gem"/></svg>';

let currentRoomId = null;
function placeAvatar(room){
  if (currentRoomId === room.id) return;
  currentRoomId = room.id;
  document.querySelectorAll(".room").forEach(el => {
    el.classList.toggle("active", el.dataset.id === room.id);
  });
  const slot = roomsEl.querySelector('.room[data-id="' + room.id + '"] .room-slot');
  slot.innerHTML = "";
  avatar.classList.toggle("sleeping", room.id === "rest");
  slot.appendChild(avatar);
  if (room.id === "rest"){
    const z = document.createElement("span");
    z.className = "zzz"; z.textContent = "z z";
    slot.appendChild(z);
  }
}

/* ── 시계 · 상태 ───────────────────────────────────────── */
function nextRoutine(nowMin){
  const sorted = DATA.routine.map(r => ({...r, m: toMin(r.time)})).sort((a,b) => a.m-b.m);
  const upcoming = sorted.find(r => r.m > nowMin);
  const first = upcoming || sorted[0];
  const diff = upcoming ? upcoming.m - nowMin : (24*60 - nowMin) + first.m;
  const h = Math.floor(diff/60), m = diff % 60;
  return { item: first, diff: diff, label: (h ? h + "시간 " : "") + m + "분 뒤" };
}

let renderedDay = "";
function tick(){
  const t = kstParts(new Date());
  const nowMin = t.hh*60 + t.mm;

  clockEl.textContent = pad(t.hh) + ":" + pad(t.mm) + ":" + pad(t.ss);
  todayEl.textContent = t.y + ". " + t.mo + ". " + t.d + " (" + t.wd + ")";

  const room = roomAt(nowMin);
  placeAvatar(room);

  const resting = room.id === "rest";
  liveBadge.innerHTML = resting
    ? '<i class="dot dot-blue"></i><span>충전 중</span>'
    : '<i class="dot"></i><span>근무 중</span>';
  liveBadge.className = "badge " + (resting ? "badge-watch" : "badge-live");
  if (resting) liveBadge.querySelector(".dot").classList.add("dot-blue");

  nowLine.textContent = "지금은 " + pad(t.hh) + ":" + pad(t.mm) + " · 젬젬은 " +
    room.name + "에서 " + room.desc + (resting ? "" : " 중") + "이에요.";

  const nx = nextRoutine(nowMin);
  heroTitle.textContent = resting ? "휴게실에서 충전 중" : room.name;
  heroDesc.textContent = resting
    ? "다음 일은 " + nx.item.time + " " + nx.item.title + " · " + nx.label
    : room.desc + " · 다음은 " + nx.item.time + " " + nx.item.title + " (" + nx.label + ")";

  // 루틴 상태 표시
  document.querySelectorAll(".tl").forEach(el => {
    const m = +el.dataset.m;
    el.classList.toggle("is-done", m < nowMin - 1);
    el.classList.toggle("is-now", Math.abs(m - nowMin) <= 45 && m < nowMin + 1);
  });

  // 날짜가 바뀌면 D-day·달력 다시 계산
  const dayKey = t.y + "-" + t.mo + "-" + t.d;
  if (dayKey !== renderedDay){
    renderedDay = dayKey;
    renderDdays();
  }
}

/* ── 정적 콘텐츠 ───────────────────────────────────────── */
function el(tag, cls, text){ const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

// 오늘의 발행
const pubEl = document.getElementById("publish");
DATA.publish.forEach(g => {
  const box = el("div", "group");
  const head = el("div", "group-head");
  head.innerHTML = '<span>' + g.emoji + "</span><span>" + g.kind + '</span><span class="n">' + g.items.length + "</span>";
  box.appendChild(head);
  g.items.forEach((it, i) => {
    const a = el("a", "item");
    a.href = it.url; a.target = "_blank"; a.rel = "noopener";
    a.appendChild(el("span", "item-idx", String(i+1)));
    const mid = el("div");
    mid.appendChild(el("div", "item-title", it.title));
    mid.appendChild(el("div", "item-meta", it.meta));
    a.appendChild(mid);
    a.appendChild(el("span", "item-go", "↗"));
    box.appendChild(a);
  });
  pubEl.appendChild(box);
});

// 루틴
const rEl = document.getElementById("routine");
DATA.routine.forEach(r => {
  const li = el("li", "tl");
  li.dataset.m = toMin(r.time);
  li.appendChild(el("span", "tl-time", r.time));
  const body = el("div", "tl-body");
  body.appendChild(el("div", "tl-title", r.title));
  body.appendChild(el("div", "tl-desc", r.desc));
  li.appendChild(body);
  rEl.appendChild(li);
});

// 응모
document.getElementById("entryTotal").textContent = DATA.entries.total;
document.getElementById("entryLead").textContent =
  (DATA.entries.today > 0 ? "오늘 " + DATA.entries.today + "건 접수 완료" : "오늘은 10:15부터 응모") +
  " · 누적 " + DATA.entries.total + "건 · 비용 없는 공공기관·지자체 이벤트만 골라 응모합니다.";
const eEl = document.getElementById("entryList");
DATA.entries.samples.forEach(s => {
  const li = el("li");
  li.appendChild(el("span", "bar"));
  const d = el("div");
  d.appendChild(el("span", "prize", s.name));
  d.appendChild(document.createTextNode(" · "));
  d.appendChild(el("span", "who", s.prize));
  li.appendChild(d);
  eEl.appendChild(li);
});

// 발리
document.querySelectorAll(".route-value")[0].innerHTML =
  "2027년 9월 이후 · 4인 기준" + (DATA.bali.asOf ? " · " + DATA.bali.asOf : "") + "<em>" + DATA.bali.target + "</em>";
document.querySelectorAll(".route-value")[1].innerHTML =
  "직항 <b>" + DATA.bali.direct + "</b><em>전체 최저 " + DATA.bali.lowest + " (익일 도착)</em>";

// 할 일
const tEl = document.getElementById("todos");
DATA.todos.forEach((t, i) => {
  const li = el("li");
  li.appendChild(el("span", "todo-ico", String(i+1)));
  const d = el("div");
  d.appendChild(el("div", "todo-t", t.t));
  d.appendChild(el("div", "todo-d", t.d));
  li.appendChild(d);
  tEl.appendChild(li);
});

/* ── 아침 브리핑: 증시 ─────────────────────────────────── */
const marketList = document.getElementById("marketList");
DATA.morning.market.forEach(m => {
  const li = el("li");
  li.appendChild(el("span", "idx-name", m.name));
  const right = el("span", "idx-right");
  right.appendChild(el("span", "idx-val", m.value));
  const up = m.chg >= 0;
  right.appendChild(el("span", "idx-chg " + (up ? "up" : "down"),
    (up ? "▲ +" : "▼ ") + Math.abs(m.chg).toFixed(2) + "%"));
  li.appendChild(right);
  marketList.appendChild(li);
});
// 마감일 요일은 날짜에서 계산한다 (수기 표기 오류 방지)
document.getElementById("marketNote").textContent =
  (DATA.morning.marketDate ? mdKo(DATA.morning.marketDate) : "") +
  (DATA.morning.marketDesc ? " " + DATA.morning.marketDesc : DATA.morning.marketNote || "");
document.getElementById("briefStamp").textContent = DATA.morning.asOf;

/* ── 아침 브리핑: 날씨 ─────────────────────────────────── */
const mw = DATA.morning.weather;
document.getElementById("wxPlace").textContent = mw.place;
document.getElementById("wxTemp").textContent = mw.now;
document.getElementById("wxCond").innerHTML =
  mw.cond + '<br><em>최고 ' + mw.high + " · 최저 " + mw.low + "</em>";
const wxFacts = document.getElementById("wxFacts");
[
  mw.feels, mw.wind, mw.rain,
  "미세먼지 " + mw.pm10.g + " " + mw.pm10.v,
  "초미세먼지 " + mw.pm25.g + " " + mw.pm25.v,
  mw.station
].forEach(txt => wxFacts.appendChild(el("li", null, txt)));

/* ── 성과판 ────────────────────────────────────────────── */
const shorts = DATA.shorts.items.slice().sort((a,b) => b.views - a.views);
const totalViews = shorts.reduce((s, x) => s + x.views, 0);
const bestViews = shorts.length ? shorts[0].views : 0;
document.getElementById("kpiViews").textContent = num(totalViews);
document.getElementById("kpiAvg").textContent = num(Math.round(totalViews / shorts.length));
document.getElementById("kpiBest").textContent = num(bestViews);
document.getElementById("perfStamp").textContent = shorts.length + "편 누적";

const rankEl = document.getElementById("rankList");
shorts.forEach((v, i) => {
  const li = el("li");
  li.appendChild(el("span", "rank-no" + (i < 3 ? " top" : ""), String(i + 1)));
  const mid = el("div", "rank-mid");
  const a = el("a", "rank-title", v.title);
  a.href = "https://youtube.com/shorts/" + v.id;
  a.target = "_blank"; a.rel = "noopener";
  mid.appendChild(a);
  const bar = el("span", "rank-bar");
  const fill = el("i");
  fill.style.width = Math.max(6, Math.round(v.views / bestViews * 100)) + "%";
  bar.appendChild(fill);
  mid.appendChild(bar);
  const meta = el("span", "rank-meta", v.day + " · " + v.cat + " · ♥ " + v.likes);
  mid.appendChild(meta);
  li.appendChild(mid);
  const right = el("span", "rank-views");
  right.innerHTML = "<b>" + num(v.views) + "</b><em>조회</em>";
  li.appendChild(right);
  rankEl.appendChild(li);
});
document.getElementById("shortCredit").textContent =
  "유튜브 " + DATA.shorts.channel + " 공개 화면 기준 · 집계 " + DATA.shorts.asOf;

// 오늘 블로그
const blogEl = document.getElementById("blogToday");
DATA.blogToday.forEach(b => {
  const a = el("a", "blog-item");
  a.href = b.url; a.target = "_blank"; a.rel = "noopener";
  const head = el("div", "blog-head");
  head.appendChild(el("span", "blog-no", b.no));
  head.appendChild(el("span", "blog-title", b.title));
  head.appendChild(el("span", "blog-go", "↗"));
  a.appendChild(head);
  a.appendChild(el("div", "blog-meta", b.meta));
  const ul = el("ul", "blog-points");
  b.points.forEach(p => ul.appendChild(el("li", null, p)));
  a.appendChild(ul);
  blogEl.appendChild(a);
});

/* ── 경품 발표 달력 ────────────────────────────────────── */
document.getElementById("calTotal").textContent = DATA.entries.total;

// 다음 일정 (오늘 이후 가장 가까운 날짜)
const dated = DATA.giveaway.dated.slice().sort((a,b) => a.date < b.date ? -1 : 1);
// "다음 일정"은 당첨 발표를 우선, 없으면 가장 가까운 일정
const nextWin = dated.find(x => x.kind === "win" && daysUntil(x.date) >= 0);
const next = nextWin || dated.find(x => daysUntil(x.date) >= 0) || dated[dated.length - 1];
document.getElementById("calNextName").textContent = next.label;
document.getElementById("calNextDate").textContent = dateKo(next.date) + " · " + next.prize;
document.getElementById("calNextD").textContent = ddayLabel(next.date);
document.getElementById("calNextD").className = "cal-next-d " + ddayClass(next.date);

// 달력 그리드
function buildCalendar(){
  const grid = document.getElementById("calGrid");
  grid.innerHTML = "";
  const [y, m] = DATA.giveaway.calendarMonth.split("-").map(Number);
  WD.forEach(w => grid.appendChild(el("span", "cal-wd", w)));
  const firstDow = new Date(Date.UTC(y, m-1, 1)).getUTCDay();
  const lastDay = new Date(Date.UTC(y, m, 0)).getUTCDate();
  for (let i = 0; i < firstDow; i++) grid.appendChild(el("span", "cal-d empty"));
  const t = kstParts();
  for (let d = 1; d <= lastDay; d++){
    const iso = y + "-" + pad(m) + "-" + pad(d);
    const hit = DATA.giveaway.dated.some(x => x.date === iso);
    const cell = el("span", "cal-d" + (hit ? " has" : ""), String(d));
    if (t.y === y && t.mo === m && t.d === d) cell.classList.add("today");
    if (hit) cell.appendChild(el("i", "dotm"));
    grid.appendChild(cell);
  }
}
buildCalendar();

// 일정 리스트
const calList = document.getElementById("calList");
dated.forEach(x => {
  const li = el("li", "cal-item " + x.kind);
  const left = el("div", "cal-item-l");
  left.appendChild(el("span", "cal-date", dateKo(x.date)));
  left.appendChild(el("span", "cal-label", x.label));
  left.appendChild(el("span", "cal-prize", x.prize));
  li.appendChild(left);
  const dd = el("span", "cal-dday " + ddayClass(x.date), ddayLabel(x.date));
  li.appendChild(dd);
  calList.appendChild(li);
});
const calWins = dated.filter(x => x.kind === "win").length;
document.getElementById("calNote").textContent =
  "응모 완료 " + DATA.entries.total + "건 중 당첨 발표일이 공지된 " + calWins + "건과 응모 마감·사용 기한 " +
  (dated.length - calWins) + "건입니다. 나머지 " +
  DATA.giveaway.pending + "건은 발표 공지가 나오는 대로 이 달력에 채웁니다.";

/* ── 치앙마이 ──────────────────────────────────────────── */
const cm = DATA.chiangmai;
document.getElementById("cmTemp").textContent = cm.weather.now;
document.getElementById("cmCond").innerHTML =
  cm.weather.cond + '<br><em>최고 ' + cm.weather.high + " · 최저 " + cm.weather.low + "</em>";
const cmFacts = document.getElementById("cmFacts");
[cm.weather.feels, "강수 " + cm.weather.rain, cm.weather.uv].forEach(txt => cmFacts.appendChild(el("li", null, txt)));

document.getElementById("fxKrw").textContent = cm.fx.krw;
document.getElementById("fxSub").textContent = cm.fx.per100 + " · " + cm.fx.base;
document.getElementById("fxCash").textContent = cm.fx.cash + " · " + cm.fx.asOf + " 기준";

const cmCheck = document.getElementById("cmCheck");
cm.checklist.forEach(txt => {
  const li = el("li");
  li.appendChild(el("span", "cbox"));
  li.appendChild(el("span", "txt", txt));
  cmCheck.appendChild(li);
});

function renderDdays(){
  const n = daysUntil(cm.departure);
  const dEl = document.getElementById("cmDday");
  const sEl = document.getElementById("cmDdaySub");
  const wEl = document.getElementById("cmDdayWeeks");
  if (n > 0){
    dEl.textContent = "D-" + n;
    sEl.textContent = "2027년 1월 8일 출발까지 " + num(n) + "일";
    const wk = Math.floor(n / 7), rest = n % 7;
    wEl.textContent = (wk ? wk + "주 " : "") + (rest ? rest + "일 " : "") + "남음";
  } else if (n === 0){
    dEl.textContent = "D-DAY";
    sEl.textContent = "오늘 출발하는 날이에요";
    wEl.textContent = "";
  } else {
    dEl.textContent = "D+" + (-n);
    sEl.textContent = "2027년 1월 8일 출발 · " + num(-n) + "일 지남";
    wEl.textContent = "";
  }
  // 발표 달력 D-day도 함께 갱신
  const nd = document.getElementById("calNextD");
  if (nd){
    nd.textContent = ddayLabel(next.date);
    nd.className = "cal-next-d " + ddayClass(next.date);
  }
  document.querySelectorAll(".cal-item").forEach((li, i) => {
    const x = dated[i];
    if (!x) return;
    const badge = li.querySelector(".cal-dday");
    if (badge){
      badge.textContent = ddayLabel(x.date);
      badge.className = "cal-dday " + ddayClass(x.date);
    }
  });
}

/* ── 두 아이 맞춤 정보 ───────────────────────────────── */
function kidCard(k){
  const a = el("a", "kid-item");
  a.href = k.url; a.target = "_blank"; a.rel = "noopener";
  const top = el("div", "kid-top");
  top.appendChild(el("span", "kid-day", k.day));
  top.appendChild(el("span", "kid-fee" + (k.fee.indexOf("무료") === 0 ? " free" : ""), k.fee));
  a.appendChild(top);
  a.appendChild(el("div", "kid-title", k.title));
  a.appendChild(el("div", "kid-meta", k.place + " · " + k.time));
  a.appendChild(el("div", "kid-note", k.note));
  return a;
}
const kwEl = document.getElementById("kidsWeekend");
DATA.kids.weekend.forEach(k => kwEl.appendChild(kidCard(k)));
if (DATA.kids.weekendNote){
  document.getElementById("kidsWeekendNote").textContent = DATA.kids.weekendNote;
}
const knEl = document.getElementById("kidsNext");
DATA.kids.next.forEach(k => knEl.appendChild(kidCard(k)));

const khEl = document.getElementById("kidsHealth");
DATA.kids.health.forEach(h => {
  const li = el("li");
  li.appendChild(el("span", "who", h.who));
  const body = el("div", "health-body");
  body.appendChild(el("div", "health-t", h.t));
  body.appendChild(el("div", "health-d", h.d));
  li.appendChild(body);
  khEl.appendChild(li);
});

const keEl = document.getElementById("kidsEvents");
DATA.kids.events.forEach(e => {
  const li = el("li");
  li.appendChild(el("span", "bar"));
  const d = el("div");
  d.appendChild(el("span", "prize", e.name));
  d.appendChild(document.createTextNode(" · "));
  d.appendChild(el("span", "who", e.prize));
  li.appendChild(d);
  keEl.appendChild(li);
});

/* ── 히어로 칩 ─────────────────────────────────────────── */
const chipDefs = [
  ["쇼츠", shorts.length + "편"],
  ["조회", num(totalViews)],
  ["블로그", (DATA.publish.find(g => g.kind === "네이버 블로그") || {items:[]}).items.length],
  ["인스타", (DATA.publish.find(g => g.kind === "인스타그램") || {items:[]}).items.length],
  ["응모", DATA.entries.total]
];
const chipsEl = document.getElementById("todayChips");
chipDefs.forEach(([k, v]) => {
  const c = el("span", "chip");
  c.innerHTML = k + " <b>" + v + "</b>";
  chipsEl.appendChild(c);
});

// 날짜
document.getElementById("stamp").textContent = DATA.updated;
document.getElementById("pubStamp").textContent = DATA.updated + " 기준";

renderDdays();
tick();
setInterval(tick, 1000);
