/* ──────────────────────────────────────────────────────────
   젬젬 비서실 · 데이터 + 화면
   내용을 고칠 때는 아래 DATA만 수정하면 됩니다.
   개인정보(이름·연락처·주소·카드 금액)는 절대 넣지 마세요.
   ────────────────────────────────────────────────────────── */
const DATA = {
  updated: "2026.12.14",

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
      { title:"텐트가 안쪽에서 칼로 찢겨 있었다…9명은 맨발로 눈밭을 뛰었다 (실화)", meta:"0:32 · 08:30 예약 공개 · 맞춤 썸네일·태그 5개·제휴 링크", url:"https://youtube.com/shorts/LGIYqW9CA28" },
      { title:"청첩장에 'AI 아님, 사기 아님' 11개…개그우먼 심정은 결혼 (연예)", meta:"0:32 · 13:00 예약 공개 · 맞춤 썸네일·태그 5개·제휴 링크", url:"https://youtube.com/shorts/ULPu45PkhZg" },
      { title:"어제 공개한 2편은 2,153회 · 1,990회", meta:"프랭클린 원정대·아이유 인스타 — 48시간 판정 둘 다 유지", url:"https://youtube.com/shorts/Qr2cXlgoMtQ" }
    ]},
    { kind:"네이버 블로그", emoji:"✍️", items:[
      { title:"[독감 유행] \"7주 연속 증가\"…입원 환자 1,738명, 아이 등원 전에 확인할 3가지", meta:"정보 원고(2,516자)·사진 1장 전달 · 직접 발행 — 오늘부터 4편 체제", url:"https://blog.naver.com/ejoymom" },
      { title:"[다비치 원더우먼 개사] \"남자들아 기죽지 마라\"…하루 만에 원곡으로 돌아간 이유", meta:"연예 원고(1,895자)·사진 1장 전달 · 직접 발행", url:"https://blog.naver.com/ejoymom" },
      { title:"[디즈니 스타라이트 빌리지] \"입장 무료\"…성수서 1월 31일까지, 주말엔 예약부터", meta:"이벤트 원고(1,952자)·사진 1장 전달 · 직접 발행", url:"https://blog.naver.com/ejoymom" },
      { title:"[겨울방학 아이와 실내] \"1월 1일은 다 문 닫아요\"…무료 4곳, 예약 오픈 요일 총정리", meta:"키즈 원고(2,982자)·사진 1장 전달 · 직접 발행 · 새 코너", url:"https://blog.naver.com/ejoymom" },
      { title:"어제(12/13) 발행분 2편 — 풀무원 유출 공감 5·댓글 2 / 한강 사우나 공감 3", meta:"하정우·차정원 결혼 원고는 발행되지 않았어요", url:"https://blog.naver.com/ejoymom" }
    ]},
    { kind:"인스타그램", emoji:"📸", items:[
      { title:"오늘(월) 19:00 릴스 「겨울 장염, 어린이집 88.5%는 사람 간 전파」 예약 완료", meta:"28.1초 · 실사 100% · 캡션 792자 · 3:4 안전 여백 · 유한락스 제휴 링크", url:"https://www.instagram.com/ejoymom/" },
      { title:"12/13 릴스·12/11 캐러셀은 게시되지 않았어요", meta:"승인 답이 없어 그대로 — 오늘부터는 매일 1편으로 새로 시작", url:"https://www.instagram.com/ejoymom/" }
    ]}
  ],

  // 쇼츠 성과 (유튜브 공개 화면 기준)
  shorts: {
    channel:"@joytube2026",
    asOf:"2026.12.14 08:31",
    items:[
      { id:"LGIYqW9CA28", title:"텐트가 안쪽에서 칼로 찢겨 있었다…9명은 맨발로 눈밭을 뛰었다 (실화)", views:0, likes:0, day:"12/14", cat:"실화" },
      { id:"SIaXijRiNtk", title:"세븐·이다해, 결혼 3년 만에 첫 딸…'공식 딸 바보' 됐다", views:5807, likes:28, day:"12/4", cat:"연예" },
      { id:"BAigWaDdBq0", title:"10년 열애인데 공식은 6년…하정우·차정원 청첩장 반전", views:3238, likes:11, day:"12/3", cat:"연예" },
      { id:"5QWKvwZ4y9o", title:"김우빈이 아내 신민아를 '나비에'라 부른다…재혼 황후 3일 만에 세운 기록", views:2791, likes:23, day:"12/2", cat:"연예" },
      { id:"3SQXusajkl4", title:"10만 석 매진 AAA 2026, 에이티즈 2년 연속 대상·고윤정 3관왕 (연예)", views:2265, likes:3, day:"12/6", cat:"연예" },
      { id:"lDBmVfU7QlI", title:"알카트라즈 탈옥 51년 뒤 도착한 편지…셋 다 살아 있었다? (실화)", views:2195, likes:8, day:"11/29", cat:"미스터리" },
      { id:"Qr2cXlgoMtQ", title:"129명이 떠난 배 두 척, 169년 만에 바다 밑에서 발견됐다 (실화)", views:2153, likes:5, day:"12/12", cat:"실화" },
      { id:"X3-OMvEHq5E", title:"아이유 인스타가 0개가 됐다…6년 만의 정규앨범 신호 (연예)", views:1990, likes:18, day:"12/12", cat:"연예" },
      { id:"Y34UOaA0I1c", title:"사하라 사막 밑에서 고래 400구…지구 상식 3가지", views:1715, likes:8, day:"12/3", cat:"생활상식" },
      { id:"PcN0pmGc1RM", title:"심해에서 잡힌 '괴물'의 소리, 8년 뒤 밝혀진 정체 (실화)", views:1695, likes:7, day:"11/28", cat:"미스터리" },
      { id:"wQ-4OJWx4xk", title:"비행기 창문이 둥근 진짜 이유…1954년 56명이 죽었다 (상식 3가지)", views:1693, likes:4, day:"12/5", cat:"생활상식" },
      { id:"V-vuSd9xzeE", title:"갓세븐 마크 깜짝 결혼 발표…신부는 공개되지 않았다", views:1677, likes:9, day:"12/1", cat:"연예" },
      { id:"onRniLkiHic", title:"달은 매년 3.8cm 멀어진다…상어·금까지 지구 상식 3가지", views:1552, likes:3, day:"12/4", cat:"생활상식" },
      { id:"DDSkZEgUDEE", title:"3만 명이 죽은 날, 살아남은 사람은 감옥에 갇힌 죄수였다 (실화)", views:1480, likes:0, day:"12/8", cat:"실화" },
      { id:"94kipK34dLk", title:"선원 10명이 사라진 유령선, 12년 뒤 드러난 정체 (실화)", views:1401, likes:4, day:"12/1", cat:"미스터리" },
      { id:"aOBv81LMX30", title:"우주에서 온 1.337초 신호, '작은 초록 인간'의 정체 (실화)", views:1350, likes:8, day:"11/29", cat:"미스터리" },
      { id:"hp4H5CBlc5k", title:"배 밑창이 빨간 이유부터 크라카토아의 소리까지, 상식 3가지", views:1292, likes:5, day:"11/30", cat:"생활상식" },
      { id:"yEOADA5TsWo", title:"16년 쫓은 여성 연쇄살인범, 정체는 면봉 공장 직원 (실화)", views:1278, likes:3, day:"12/2", cat:"미스터리" },
      { id:"5eQe8wp4JwM", title:"전자레인지에 포도 두 알, 진짜 불이 붙습니다 (상식 3가지)", views:1260, likes:7, day:"12/2", cat:"생활상식" },
      { id:"cRvi6CwvQBU", title:"영국이 41년 믿은 '인류의 조상', 정체는 오랑우탄 (실화)", views:1254, likes:4, day:"12/4", cat:"미스터리" },
      { id:"N-jpRbVNiRE", title:"금붕어 3초 기억력·혀 맛 지도·번개, 전부 거짓이었습니다", views:1213, likes:2, day:"12/1", cat:"생활상식" },
      { id:"RCXauMFzDEA", title:"1948년 해변에 죽은 남자, 74년 만에 밝혀진 정체 (실화)", views:1157, likes:8, day:"11/30", cat:"미스터리" },
      { id:"RRrQeqH1u6U", title:"1917년 시계공장 여성들의 턱뼈가 무너졌다, 회사는 알고 있었다 (실화)", views:1123, likes:0, day:"12/6", cat:"미스터리" },
      { id:"5EXqbXG0nhw", title:"러블리즈 진 결혼 발표, 6일 전 유지애가 한 약속이 그대로 (연예)", views:1110, likes:0, day:"12/5", cat:"연예" },
      { id:"duSSlWYFEYo", title:"돈 97%는 존재하지 않는다…당신을 설명하는 숫자 3개 (교양)", views:1017, likes:0, day:"12/5", cat:"지대넓얕" },
      { id:"GS26ulfcCdc", title:"난방비 30%는 벽이 아니라 창문으로 샜습니다｜문풍지 하나로 2~3도", views:1012, likes:4, day:"12/5", cat:"생활상식" },
      { id:"Atq8vlyq4aY", title:"바나나는 나무가 아니다? 알고 보면 놀라운 상식 3가지", views:841, likes:9, day:"11/29", cat:"생활상식" },
      { id:"v1-B676Lfzk", title:"눈이 소리를 먹는다…10cm면 중·고음 90% 흡수 (상식)", views:705, likes:1, day:"12/7", cat:"생활상식" },
      { id:"ad4bo32r1ng", title:"AI로 지우려 했지만 실패…'시그널2' 조진웅, 통편집 없이 나왔다 (연예)", views:331, likes:0, day:"12/8", cat:"연예" },
      { id:"T4CfjB4RMBQ", title:"러블리즈 '아츄'가 울린 결혼식…곽시양·유지애 비하인드", views:249, likes:1, day:"11/30", cat:"연예" },
      { id:"wb6BPxjH2Pk", title:"1kg은 이제 쇳덩이가 아닙니다…2019년 5월 20일의 반전 (교양)", views:165, likes:0, day:"12/7", cat:"교양" },
      { id:"x-io6C6yfzs", title:"세 번의 DNA 검사, 전부 '엄마가 아니다'…반전은 그녀 몸속에 (실화)", views:137, likes:0, day:"12/3", cat:"미스터리" },
      { id:"GaBGZOIXhHc", title:"1518년 한 여성이 춤을 추자, 한 달 만에 400명이 미쳐 춤췄다 (실화)", views:4, likes:0, day:"12/5", cat:"미스터리" }
    ]
  },

  // 오늘 블로그 원고
  blogToday: [
    { no:"1", title:"12월 14일 정보 — 독감 7주 연속 증가, 입원 1,738명",
      meta:"정보 원고(2,516자)·사진 1장 전달 · 직접 발행",
      points:["49주차(11/29~12/5) 의심환자가 외래 1,000명당 54.1명으로 7주 연속 늘고, 병원급 입원은 1,738명으로 2020년 1월 이후 가장 많아요", "7~12세가 125.9명으로 가장 많고, 등원 중지는 해열제 없이 정상체온 24시간(해열제를 먹였다면 마지막 투약부터 48시간)이에요", "무료 예방접종은 생후 6개월~14세·임신부·65세 이상이 2027년 4월 30일까지 맞을 수 있어요 (어린이 접종률 65.6%)"],
      url:"https://blog.naver.com/ejoymom" },
    { no:"2", title:"12월 14일 연예 — 다비치, 하루 만에 원곡으로 돌아간 이유",
      meta:"연예 원고(1,895자)·사진 1장 전달 · 직접 발행",
      points:["12/12 콘서트에서 '원더우먼' 2절을 '남자들아 기죽지 마라'로 바꿔 부르고 전광판에도 띄운 것이 확산됐어요", "13일 공연은 원곡 가사 그대로였고, 14일 새벽 강민경이 감사 인사를 올렸지만 논란 언급은 없었어요", "소속사·다비치의 공식 입장이나 사과는 14일 오전까지 나오지 않았어요"],
      url:"https://blog.naver.com/ejoymom" },
    { no:"3", title:"12월 14일 이벤트 — 디즈니 스타라이트 빌리지, 입장 무료",
      meta:"이벤트 원고(1,952자)·사진 1장 전달 · 직접 발행",
      points:["12/8~2027-01-31 성수 에스팩토리 D동에서 열리고 입장·사전예약 모두 무료예요 (굿즈·티셔츠 체험만 유료)", "월~목은 현장 입장, 금·토·일·공휴일은 네이버 사전예약자 우선이라 주말은 예약부터 챙기세요", "매일 17:30 점등식에 '나 홀로 집에' 케빈의 집·닥터 둠 포토존이 있고, 14세 미만은 보호자 1명당 2명까지 들어갈 수 있어요"],
      url:"https://blog.naver.com/ejoymom" },
    { no:"4", title:"12월 14일 키즈 — 겨울방학 실내, 1월 1일은 다 쉬어요",
      meta:"키즈 원고(2,982자)·사진 1장 전달 · 직접 발행 · 새 코너",
      points:["무료 4곳(서울공예박물관 어린이박물관·국립민속박물관·전쟁기념관·내친구서울관)과 서울상상나라 4,000원을 골랐어요", "서울공예박물관은 매주 화요일 오후 2시에 다음 주 예약이 열리고, 전쟁기념관은 관람일 14일 전 오전 10시예요", "1월 1일은 확인한 곳 모두 휴관이고 12/25는 모두 개관 — 오늘(월)은 공예박물관·상상나라·전쟁기념관이 쉬어요"],
      url:"https://blog.naver.com/ejoymom" }
  ],

  // 경품·퀴즈 응모
  entries: {
    today: 0,
    total: 143,
    samples: [
      { name:"2026 새마을운동중앙회 공식 SNS 만족도 설문", prize:"투썸·올리브영 상품권 · 12/14 마감" },
      { name:"계양구 관광 설문 + 퀴즈 6문항", prize:"네이버페이 1만 원 100명 · 12/16 마감" },
      { name:"한국에너지정보문화재단 E2U 홍보 이벤트", prize:"맥북 네오·에어팟 프로3 등 313명 · 12/17 마감" },
      { name:"양평군 군정홍보 선호도 조사", prize:"모바일 편의점 1만 원 200명 · 12/18 마감 · 12/23 발표" },
      { name:"국민연금공단 <내 곁에 국민연금> OX 퀴즈", prize:"편의점 기프티콘 15명 · 12/25 마감" },
      { name:"부산관광공사 '올 겨울 부산처방' 이벤트", prize:"부산 온기 꾸러미 150명 · 2027-01-04 마감" }
    ]
  },

  // 경품 당첨 발표 달력
  giveaway: {
    calendarMonth:"2026-12",
    pending: 116,
    dated:[
      { date:"2026-12-14", kind:"win", label:"국립현대미술관·국가가뭄정보포털·포천시·대구오페라하우스·국립중앙도서관·한국환경산업기술원 발표", prize:"아티제 1만·스타벅스·CU 1만·배민 1만·샴푸 세트" },
      { date:"2026-12-14", kind:"win", label:"서울역사편찬원 '최애 도서 찾기' 투표 발표", prize:"고양이 샤쉐 · 50명" },
      { date:"2026-12-14", kind:"close", label:"새마을운동중앙회 SNS·식품안전정보원·국립경국대·2026 10대 과학기술 뉴스·화물차 최고속도제한 인식도 마감", prize:"투썸·올리브영·아이스아메리카노·아이패드·스위치2·커피" },
      { date:"2026-12-15", kind:"win", label:"국무총리실·광산구·종로문화재단·공정거래위원회 소비자24 발표", prize:"네이버페이 1만·배달앱·모바일 쿠폰·투썸 커피" },
      { date:"2026-12-15", kind:"close", label:"문화누리 12월호 시민참여마당 마감", prize:"커피 · 5명" },
      { date:"2026-12-16", kind:"win", label:"사이언스올 하반기 만족도 발표", prize:"네이버페이 2만 원·5천 원" },
      { date:"2026-12-16", kind:"close", label:"계양구 관광 설문·지역N문화 만족도 마감", prize:"네이버페이 1만·투썸·이디야" },
      { date:"2026-12-17", kind:"win", label:"한국쌀산업연합회 '쌀력고사'·GS건설 자이 매거진 발표", prize:"네이버페이 5천 원 1,000명 · 스탠바이미2·GS25 5천" },
      { date:"2026-12-17", kind:"close", label:"한국에너지정보문화재단 이벤트 마감", prize:"맥북 네오·에어팟 프로3 등 313명" },
      { date:"2026-12-18", kind:"win", label:"식품안전정보원·'모두의 카드'·울산문화관광재단·지역N문화·광주교통공사 발표", prize:"아이스아메리카노·상품권·커피" },
      { date:"2026-12-18", kind:"win", label:"행정안전부 풍수해보험 OX 퀴즈·사학연금 설문 발표", prize:"편의점 5,000원 1,000명 · 커피 300명" },
      { date:"2026-12-18", kind:"close", label:"서초구 통계 퀴즈·KINAC 뉴스레터·하나자산운용 ETF·보훈복지의료공단 초성 퀴즈·양평군 군정홍보 마감", prize:"커피·BHC 3만 원·교보문고 2만 원·메가커피·편의점 1만" },
      { date:"2026-12-20", kind:"close", label:"중구 소식지·국립박물관문화재단·서울교통공사·한국어촌어항공단·성평등가족부 누리집 만족도 마감", prize:"이디야·투썸·올리브영 5천·커피" },
      { date:"2026-12-21", kind:"win", label:"인천공항·온라인행정심판·계양구·서초구·AI디지털배움터·소방청 SNS 발표", prize:"기프티콘 1만 원·커피·네이버페이 3만·올리브영" },
      { date:"2026-12-22", kind:"win", label:"한국문학번역원 만족도 발표", prize:"배달의민족 1만 원 · 50명" },
      { date:"2026-12-23", kind:"win", label:"통영시 수산물 설문·정부 디지털 소통 평가 발표·지급", prize:"스타벅스 5천·온누리상품권 3만" },
      { date:"2026-12-23", kind:"win", label:"양평군 군정홍보 선호도 발표", prize:"모바일 편의점 1만 원 · 200명" },
      { date:"2026-12-24", kind:"win", label:"성평등가족부 대표 누리집 이용만족도 발표", prize:"커피·제과상품권 1만 원 · 300명" },
      { date:"2026-12-25", kind:"close", label:"국민연금 OX 퀴즈·웹진 초성 퀴즈 응모 마감", prize:"편의점 기프티콘 15명 · 커피 15명" },
      { date:"2026-12-27", kind:"close", label:"교육부 청년 공익캠페인 응모 마감", prize:"투썸 아메리카노 · 100명" },
      { date:"2026-12-28", kind:"win", label:"타임폴리오 연금 에이전트 이벤트 발표", prize:"투썸 아메리카노 · 200명" },
      { date:"2026-12-30", kind:"win", label:"경기도 뉴스레터 초성 퀴즈·서울교통공사·국가해양환경 온라인 교육센터 발표", prize:"네이버페이 5천 원·올리브영 5천·커피 90명" },
      { date:"2026-12-31", kind:"win", label:"교육부 청년 공익캠페인·국민연금 웹진 초성 퀴즈 발표", prize:"투썸 아메리카노 100명 · 커피 15명" },
      { date:"2026-12-31", kind:"close", label:"국회예산정책처 12월 재정 퀴즈·인사혁신처 국민추천제 마감", prize:"12월 재정 퀴즈·커피 165명" },
      { date:"2027-01-04", kind:"close", label:"부산관광공사 '올 겨울 부산처방' 마감", prize:"부산 온기 꾸러미 · 150명" },
      { date:"2027-01-05", kind:"win", label:"한국교통안전공단 TS 매거진 안전수칙 퀴즈 발표", prize:"TS 여행용 파우치 · 메일 안내" },
      { date:"2027-01-07", kind:"win", label:"부산관광공사 당첨 발표", prize:"부산 온기 꾸러미 · 150명" }
    ]
  },

  // 발리 4박 5일
  bali: {
    target:"직항 320만 원 이하 · 당일 도착 경유 200만 원 이하",
    asOf:"12/13 확인",
    direct:"3,424,600원",
    lowest:"1,747,200원"
  },

  // 치앙마이 한 달 살기
  chiangmai: {
    departure:"2027-01-08",
    weather:{ now:"18°", cond:"맑음", feels:"체감 17°", high:"30°", low:"18°", rain:"0%", uv:"자외선 7" },
    fx:{ krw:"38.74원", per100:"100 THB ≈ 3,874원", base:"한국수출입은행 12/11 고시(12/14 고시는 11:00 발표)", cash:"현찰 살 때 41.33원 · 송금 받을 때 38.62원(KB 12/12 06:24)", asOf:"2026.12.11" },
    checklist:[
      "항공권 발권 완료(6인) · 사전 좌석 확인",
      "한 달 숙소 확정 · 영문 주소 확인",
      "태국 입국신고서(TDAC) — 1/6 09:00 접수 예약",
      "여행자 보험 가입",
      "아이들 데이케어 · 수업 준비",
      "바트 환전 · 해외결제 카드 점검",
      "eSIM · 유심, 상비약 · 모기 기피제"
    ]
  },

  // 두 아이 맞춤 정보 (연령대만 표기 · 개인정보 금지)
  kids: {
    asOf:"2026.12.14",
    weekendNote:"오늘(12/14 월)은 흐리고 최고 8도·아침 5도에 낮부터 약한 빗방울이 올 수 있어요(강수확률 55%). 월요일이라 서울공예박물관·서울상상나라·전쟁기념관 어린이박물관은 모두 쉬고, 국립민속박물관은 12/22에 1관을 다시 열어요. 이번 주는 12/17 전쟁기념관 어린이박물관 재개관, 12/18 전통예술단 '백야'·서울광장 스케이트장 개장, 12/19 충현도서관 공연과 소년소녀합창단, 12/20 빛마루도서관 '빨간 모자'까지 이어져요. '백야'는 예매가 12/15 14:00에 마감되고 만 5세 이상만 들어갈 수 있어 만 4세 아들은 함께 못 가요.",
    weekend:[
      { day:"12/17 (목)", title:"전쟁기념관 어린이박물관 재개관", place:"전쟁기념관 어린이박물관",
        time:"12/17(목) 재개관 · 10:00~17:50 8회차 50분", fee:"무료 · 4~10세 · 온라인 100명+현장 20명",
        note:"관람일 14일 전 오전 10시에 예약이 열려요 · 본관은 내진공사 중(11/16~12/28)",
        url:"https://www.warmemo.or.kr/" },
      { day:"12/18 (금)", title:"광명시립전통예술단 제20회 정기공연 「백야」", place:"광명시민회관 공연장",
        time:"12/18(금) 19:30", fee:"전석 무료 · 1인 2매 · 예매 12/15 14:00 마감",
        note:"만 5세 이상 관람 — 만 4세 아들은 함께 못 들어가요 · 표는 당일 18:00~19:20 수령",
        url:"http://www.gmcf.or.kr/" },
      { day:"12/18 (금)~", title:"서울광장 스케이트장 개장 (서울윈터페스티벌)", place:"서울광장",
        time:"12/18 개장 · 축제는 12/11~2027.1.31", fee:"서울시 공지 확인",
        note:"아이와 겨울 놀이로 · 이용 시간·요금은 서울시 안내를 확인하세요",
        url:"https://www.seoul.go.kr/" },
      { day:"12/19 (토)", title:"충현도서관 연말 가족문화공연 「크리스마스 선물이 사라졌다」", place:"충현도서관 4층 커뮤니티실",
        time:"12/19(토) 15:00 · 약 50분 (안내문에 17시로 적힌 곳도 있어 확인 필요)",
        fee:"무료 · 도서관 정회원 · 80명 선착순 (12/8 10:00 접수 시작)",
        note:"4세 이상~초등 학년 · 신청자 포함 최대 4명",
        url:"https://gmlib.gm.go.kr/" },
      { day:"12/19 (토)", title:"광명시립소년소녀합창단 제55회 정기연주회 〈회전목마의 꿈〉", place:"광명시민회관 대공연장",
        time:"12/19(토) 17:00 · 약 80분", fee:"전석 무료 · 1인 2매 · 예매 12/7~12/18",
        note:"합창 음악극 + 마술사 유진권 특별공연 · 전체 관람가 · 잔여석은 당일 현장 배부",
        url:"https://ggzine.com/18044" },
      { day:"12/20 (일)", title:"빛마루도서관 개관 기념 가족뮤지컬 「빨간 모자」", place:"빛마루도서관 6층 강당",
        time:"12/20(일) 15:00~16:00 · 광명시민 120명",
        fee:"무료 · 온라인 선착순 (12/4 10:00~12/17 18:00)",
        note:"유아·초등 저학년 권장 · 가족 동반 관람",
        url:"https://sugang.gm.go.kr/ilms/learning/learningList.do" }
    ],
    next:[
      { day:"상시 (실내)", title:"어린이박물관 「나무의 비밀」 (서울공예박물관)", place:"서울공예박물관 어린이박물관",
        time:"화~일 4회차(10:00·13:10·14:50·16:30) · 80분 · 월 휴관", fee:"무료 · 연나이 3~9세",
        note:"매주 화요일 오후 2시에 다음 주 예약이 열려요 · 1아이디 4명(보호자 포함)",
        url:"https://craftmuseum.seoul.go.kr/main" },
      { day:"12/22 (화)", title:"국립민속박물관 상설전시관 1 재개관", place:"국립민속박물관",
        time:"12/22 재개관 · 1/1·설·추석만 휴관", fee:"무료",
        note:"어린이박물관도 함께 다시 열려요 · 12/28은 휴관",
        url:"https://www.nfm.go.kr/" },
      { day:"상시 (실내)", title:"기획전 「비닐 리;뷰」 (광명업사이클아트센터)", place:"광명업사이클아트센터",
        time:"11/7~2027.2.28 · 관람해설 11:00·14:00·15:00·16:00", fee:"무료", note:"단체관람은 홈페이지 신청 필수 · 분리배출·재활용 이야기라 아이와 보기 좋아요",
        url:"https://upcycle.gm.go.kr/exhbtn/info.do?exhbtnSn=2611060001&key=2401110034" },
      { day:"~12/27 (일)", title:"광명도서관 AI 창작 작품 전시", place:"광명도서관 로비",
        time:"12/7~12/27 · 주말 09:00~17:00 (금요일 휴관)", fee:"무료", note:"태블릿 자동 순환 전시, 시나 그림 20점 · 소하어린이도서관은 주말 09:00~17:00",
        url:"http://www.gmilbo.co.kr/news/articleView.html?idxno=29944" },
      { day:"수도권 (저녁)", title:"서울빛초롱축제 · 서울라이트 광화문", place:"청계천 · 광화문광장",
        time:"12/11~2027.1.31 · 매일 18:00~23:00", fee:"무료(공식 안내 확인)",
        note:"해 진 뒤라 방한 필수 · 주말 저녁은 사람이 많아 평일이 편해요",
        url:"https://www.seoul.go.kr/" },
      { day:"12/24~31", title:"서울윈터페스티벌 '한강 나이트 사우나'", place:"뚝섬한강공원 청담대교 아래",
        time:"12/24(목)~31(목) · 매일 16:00~22:00", fee:"전 회차 예약 마감 · 취소분만 추가 공지",
        note:"만 14세 이상 입장 — 아이와 함께는 어려워요",
        url:"https://winterfestival.co.kr/event-news" }
    ],
    health:[
      { who:"만 4세", t:"영유아 건강검진 7차 — 12/7 알림 · 병원 미정",
        d:"생후 54~60개월 대상 · 12월 안에 예약하면 되고, 문진표·발달선별검사(K-DST)는 건강in 앱에서 미리 작성해 두면 빨라요. 구강검진은 54~65개월" },
      { who:"만 4세", t:"4~6세 추가접종 3종 확인",
        d:"DTaP 5차 · 폴리오 4차 · MMR 2차 (일본뇌염 불활성화 4차는 만 6세)" },
      { who:"초등 저학년", t:"학생 구강검진",
        d:"구강검진은 초등 전 학년 대상 · 학교가 안내한 기간·기관에서 (일반 건강검진은 초1·4학년)" },
      { who:"두 아이", t:"인플루엔자 무료접종 — 유행 7주 연속",
        d:"생후 6개월~14세 · 2027년 4월 30일까지 무료 · 입원 환자가 1,738명으로 늘어 지금 맞추는 게 좋아요(어린이 접종률 65.6%)" }
    ],
    events:[
      { name:"전쟁기념관 어린이박물관 재개관", prize:"12/17 · 무료 · 4~10세 · 14일 전 10시 예약" },
      { name:"전통예술단 「백야」", prize:"12/18 19:30 · 예매 12/15 14:00 마감 · 만 5세 이상" },
      { name:"충현도서관 가족뮤지컬", prize:"12/19 15:00 · 정회원 80명 선착순" },
      { name:"빛마루도서관 「빨간 모자」", prize:"12/20 15:00 · 120명 · 접수 12/17 18:00까지" }
    ]
  },

  // 아침 브리핑 (증시 · 날씨)
  morning: {
    asOf:"12.14 08:15",
    marketDate:"2026-12-11",
    marketDesc:"S&P 500 +0.28% · 나스닥 +1.09% · 다우 -0.31% — 뉴욕 12/11(금) 종가, 주말 휴장이라 다음 개장은 12/14 밤(한국시간)",
    market: [
      { name:"S&P 500", value:"7,066.17", chg:0.28 },
      { name:"나스닥",   value:"23,587.96", chg:1.09 }
    ],
    weather: {
      place:"광명 오늘 날씨",
      now:"5°", cond:"흐림", feels:"체감 1°", high:"8°", low:"3°",
      wind:"북동 15km/h", rain:"낮 흐림 · 강수확률 55%(약한 빗방울 가능) · 밤에는 4도까지",
      pm10:{ v:12, g:"좋음" }, pm25:{ v:3, g:"좋음" }, station:"광명시 측정소 · 08:00"
    }
  },

  // 열린 할 일
  todos: [
    { t:"오늘 쇼츠 2편 공개", d:"'디아틀로프 고개'(08:30)·'심정은 결혼'(13:00) 예약 완료 — 공개 뒤 고정 댓글은 따로 걸어 둘게요" },
    { t:"블로그 원고 4편 직접 발행", d:"독감 유행·다비치 개사·디즈니 스타라이트 빌리지·겨울방학 실내 — 오늘부터 4편 체제, 원고 파일로 전달" },
    { t:"공모전 마감", d:"국가시범도시 12/14(오늘 18:00) · 단종문화제 12/17 — 초안 준비됨, 제출은 젬마님 승인 필요" },
    { t:"주민자치회 회식 준비", d:"12/16(수) 18:00 · 식당과 인원이 정해지면 예약" },
    { t:"둘째 7차 영유아검진", d:"12/7 알림 · 예약할 병원 미정 — 12월 안에 예약하고 문진표·K-DST 미리 작성" },
    { t:"치앙마이 한 달 살기 준비", d:"TDAC 1/6 09:00 접수 예약 · 학교(5일째)·공항 픽업(이튿날) 회신 대기, 데이케어 위치·하원 시간 남음" },
    { t:"자동차보험 만기 비교", d:"2027-01-06 만기 — 치앙마이 출국(1/8) 이틀 전이라 그 전에 갱신 견적 비교가 필요해요" },
    { t:"속초 겨울 여행", d:"체스터톤스 속초로 정했고 차로 8~14분 동선까지 봤어요 — 몇 박·며칠인지 알려 주시면 예약을 진행할게요" },
    { t:"갤럭시 S26 울트라 시세", d:"12/13 41만 원(SKT 기기변경, 30일 최저 37만 원) — 금천 성지 방문·개통 여부는 젬마님 결정" },
    { t:"체험단 발표 확인", d:"링블·스타일씨 10건 발표 기간(12/8~11)이 지났어요 — 미니앱 '체험단 당첨 관리'에서 확인" },
    { t:"경기지역화폐 약관 개정", d:"2027-01-01 시행 · 거부 의사는 12/31까지 고객센터(1899-7997) 접수" },
    { t:"설문 패널 정리 마무리", d:"라쿠텐 인사이트 고객센터 문의·한국갤럽 비밀번호, 탈퇴한 곳의 로그인 삭제가 남았어요" },
    { t:"12/5 쇼츠 '1518 춤' 4회", d:"노출이 0에 가까워요 — 재업로드할지 내릴지 정해 주세요" },
    { t:"네이버페이 후기 사진 4건", d:"사진·영상 붙이면 750원 더 — '내가 작성한 리뷰 → 수정'에 직접 올려 주셔야 해요" },
    { t:"카드 앱 재연결", d:"롯데·현대카드 앱 재연결([카드 다시 연결])과 라이프플래닛 보험 2건 결제일 확인 — 다음 돈 관리 보고는 12/20 20:00" }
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
