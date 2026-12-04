/* ──────────────────────────────────────────────────────────
   젬젬 비서실 · 데이터 + 화면
   내용을 고칠 때는 아래 DATA만 수정하면 됩니다.
   개인정보(이름·연락처·주소·카드 금액)는 절대 넣지 마세요.
   ────────────────────────────────────────────────────────── */
const DATA = {
  updated: "2026.12.05",

  // 오피스 구역 — start/end 는 한국 시간(HH:MM)
  rooms: [
    { id:"studio",  emoji:"🎬", name:"콘텐츠 스튜디오", desc:"유튜브 쇼츠 4편 제작",    start:"04:10", end:"06:59" },
    { id:"brief",   emoji:"🌅", name:"브리핑 룸",       desc:"오늘의 아침 브리핑 준비",  start:"07:00", end:"07:59" },
    { id:"publish", emoji:"📮", name:"발행 데스크",     desc:"블로그·인스타·쇼츠 발행",   start:"08:00", end:"10:14" },
    { id:"event",   emoji:"🎁", name:"이벤트 데스크",   desc:"경품 · 퀴즈 응모",         start:"10:15", end:"10:59" },
    { id:"travel",  emoji:"✈️", name:"여행 레이더",     desc:"발리 특가 확인",           start:"11:00", end:"12:59" },
    { id:"desk",    emoji:"🗂️", name:"서재",            desc:"메일 · 할 일 점검",        start:"13:00", end:"19:59" },
    { id:"money",   emoji:"💰", name:"가계 데스크",     desc:"하루 정리 · 주간 돈 관리", start:"20:00", end:"20:59" },
    { id:"rest",    emoji:"🌙", name:"휴게실",          desc:"충전 중",                  start:"21:00", end:"04:09" }
  ],

  // 하루 자동 루틴
  routine: [
    { time:"04:10", title:"유튜브 쇼츠 4편 제작", desc:"미스터리 · 생활상식 · 연예 · 과학·지대넓얕" },
    { time:"07:00", title:"아침 브리핑",         desc:"날씨 · 뉴스 · 증시를 한 장으로" },
    { time:"08:00", title:"블로그 · 인스타 · 쇼츠 발행", desc:"네이버 블로그 2편 + 인스타 2건 + 쇼츠 4편" },
    { time:"10:15", title:"경품·퀴즈 응모",       desc:"비용 없는 공공기관 · 지자체 이벤트" },
    { time:"11:00", title:"발리 특가 확인",       desc:"2027년 9월 이후 4인 항공권 최저가" },
    { time:"13:00", title:"메일 · 할 일 점검",    desc:"새 소식 확인, 밀린 일 정리" },
    { time:"20:00", title:"하루 정리",            desc:"일요일은 한 주 돈 관리까지" }
  ],

  // 오늘의 발행
  publish: [
    { kind:"유튜브 쇼츠", emoji:"🎬", items:[
      { title:"1518년 한 여성이 춤을 추자, 한 달 만에 400명이 미쳐 춤췄다 (실화)", meta:"0:26 · 조회 0", url:"https://youtube.com/shorts/GaBGZOIXhHc" },
      { title:"비행기 창문이 둥근 진짜 이유…1954년 56명이 죽었다 (상식 3가지)", meta:"0:29 · 조회 1,227", url:"https://youtube.com/shorts/wQ-4OJWx4xk" },
      { title:"러블리즈 진 결혼 발표, 6일 전 유지애가 한 약속이 그대로 (연예)", meta:"0:26 · 조회 1,031", url:"https://youtube.com/shorts/5EXqbXG0nhw" },
      { title:"돈 97%는 존재하지 않는다…당신을 설명하는 숫자 3개 (교양)", meta:"0:29 · 조회 348", url:"https://youtube.com/shorts/duSSlWYFEYo" }
    ]},
    { kind:"네이버 블로그", emoji:"✍️", items:[
      { title:"[12월 5일 오늘의 이슈] \\\"단호히 반대\\\" 법원장 46명까지 나섰다…코스피 -5% 폭락한 하루 10가지", meta:"원고 전달 · 네이버 로그인 차단으로 발행 보류", url:"https://blog.naver.com/ejoymom" },
      { title:"[12월 5일 연예 핫이슈] \\\"평생 함께\\\" 러블리즈 진도 결혼…결혼 릴레이에 전도연 새 기록까지, 오늘 연예계 10가지", meta:"원고 전달 · 네이버 로그인 차단으로 발행 보류", url:"https://blog.naver.com/ejoymom" }
    ]},
    { kind:"인스타그램", emoji:"📸", items:[
      { title:"윤석열 2심 징역 23년 · 법원장 46명 반발 · 코스피 -5% · 주말 폭우 외 1건", meta:"07:52 게시", url:"https://www.instagram.com/p/Dgi0iX7iG8X/" },
      { title:"달은 매년 3.8cm씩 멀어지고 있다 (과학·지대넓얕 첫 편)", meta:"07:55 게시", url:"https://www.instagram.com/p/Dgi05TOiDZo/" }
    ]}
  ],

  // 쇼츠 성과 (유튜브 공개 화면 기준)
  shorts: {
    channel:"@joytube2026",
    asOf:"2026.12.05 08:20",
    items:[
      { id:"5QWKvwZ4y9o", title:"김우빈이 아내 신민아를 '나비에'라 부른다…재혼 황후 3일 만에 세운 기록", views:2709, likes:22, day:"12/2", cat:"연예" },
      { id:"BAigWaDdBq0", title:"10년 열애인데 공식은 6년…하정우·차정원 청첩장 반전", views:2751, likes:10, day:"12/3", cat:"연예" },
      { id:"SIaXijRiNtk", title:"세븐·이다해, 결혼 3년 만에 첫 딸…'공식 딸 바보' 됐다", views:4322, likes:20, day:"12/4", cat:"연예" },
      { id:"lDBmVfU7QlI", title:"알카트라즈 탈옥 51년 뒤 도착한 편지…셋 다 살아 있었다? (실화)", views:2190, likes:8, day:"11/29", cat:"미스터리" },
      { id:"PcN0pmGc1RM", title:"심해에서 잡힌 '괴물'의 소리, 8년 뒤 밝혀진 정체 (실화)", views:1690, likes:7, day:"11/28", cat:"미스터리" },
      { id:"Y34UOaA0I1c", title:"사하라 사막 밑에서 고래 400구…지구 상식 3가지", views:1655, likes:7, day:"12/3", cat:"생활상식" },
      { id:"V-vuSd9xzeE", title:"갓세븐 마크 깜짝 결혼 발표…신부는 공개되지 않았다", views:1647, likes:9, day:"12/1", cat:"연예" },
      { id:"onRniLkiHic", title:"달은 매년 3.8cm 멀어진다…상어·금까지 지구 상식 3가지", views:1447, likes:3, day:"12/4", cat:"생활상식" },
      { id:"94kipK34dLk", title:"선원 10명이 사라진 유령선, 12년 뒤 드러난 정체 (실화)", views:1399, likes:4, day:"12/1", cat:"미스터리" },
      { id:"aOBv81LMX30", title:"우주에서 온 1.337초 신호, '작은 초록 인간'의 정체 (실화)", views:1348, likes:8, day:"11/29", cat:"미스터리" },
      { id:"hp4H5CBlc5k", title:"배 밑창이 빨간 이유부터 크라카토아의 소리까지, 상식 3가지", views:1292, likes:5, day:"11/30", cat:"생활상식" },
      { id:"yEOADA5TsWo", title:"16년 쫓은 여성 연쇄살인범, 정체는 면봉 공장 직원 (실화)", views:1276, likes:3, day:"12/2", cat:"미스터리" },
      { id:"5eQe8wp4JwM", title:"전자레인지에 포도 두 알, 진짜 불이 붙습니다 (상식 3가지)", views:1257, likes:7, day:"12/2", cat:"생활상식" },
      { id:"wQ-4OJWx4xk", title:"비행기 창문이 둥근 진짜 이유…1954년 56명이 죽었다 (상식 3가지)", views:1227, likes:4, day:"12/5", cat:"생활상식" },
      { id:"N-jpRbVNiRE", title:"금붕어 3초 기억력·혀 맛 지도·번개, 전부 거짓이었습니다", views:1212, likes:2, day:"12/1", cat:"생활상식" },
      { id:"cRvi6CwvQBU", title:"영국이 41년 믿은 '인류의 조상', 정체는 오랑우탄 (실화)", views:1199, likes:4, day:"12/4", cat:"미스터리" },
      { id:"RCXauMFzDEA", title:"1948년 해변에 죽은 남자, 74년 만에 밝혀진 정체 (실화)", views:1155, likes:8, day:"11/30", cat:"미스터리" },
      { id:"5EXqbXG0nhw", title:"러블리즈 진 결혼 발표, 6일 전 유지애가 한 약속이 그대로 (연예)", views:1031, likes:0, day:"12/5", cat:"연예" },
      { id:"Atq8vlyq4aY", title:"바나나는 나무가 아니다? 알고 보면 놀라운 상식 3가지", views:841, likes:9, day:"11/29", cat:"생활상식" },
      { id:"duSSlWYFEYo", title:"돈 97%는 존재하지 않는다…당신을 설명하는 숫자 3개 (교양)", views:348, likes:0, day:"12/5", cat:"지대넓얕" },
      { id:"T4CfjB4RMBQ", title:"러블리즈 '아츄'가 울린 결혼식…곽시양·유지애 비하인드", views:243, likes:1, day:"11/30", cat:"연예" },
      { id:"x-io6C6yfzs", title:"세 번의 DNA 검사, 전부 '엄마가 아니다'…반전은 그녀 몸속에 (실화)", views:137, likes:0, day:"12/3", cat:"미스터리" },
      { id:"GaBGZOIXhHc", title:"1518년 한 여성이 춤을 추자, 한 달 만에 400명이 미쳐 춤췄다 (실화)", views:0, likes:0, day:"12/5", cat:"미스터리" }
    ]
  },

  // 오늘 블로그 2편 요약
  blogToday: [
    { no:"1", title:"12월 5일 오늘의 이슈 10", meta:"원고·썸네일 전달 완료 · 네이버 로그인 차단으로 발행 보류",
      points:["윤석열 '평양 무인기' 2심 징역 23년 · 1심 30년에서 7년 감형 (김용현 23년)", "전국 법원장 46명 \"부당한 탄핵에 단호히 반대\" 공동 입장", "코스피 -5.01% 5,241.55 마감 · 매도 사이드카 · 주말 전국 폭우 최대 120㎜"],
      url:"https://blog.naver.com/ejoymom" },
    { no:"2", title:"12월 5일 연예 핫이슈 10", meta:"원고·썸네일 전달 완료 · 네이버 로그인 차단으로 발행 보류",
      points:["러블리즈 진, 손편지로 깜짝 결혼 발표 · 예비 신랑은 비연예인", "전도연, 한국 배우 최초 크리틱스 초이스 여우주연상 후보", "하정우·차정원 12/13 신라호텔 결혼 · 축가 성시경·잔나비"],
      url:"https://blog.naver.com/ejoymom" }
  ],

  // 경품·퀴즈 응모
  entries: {
    today: 0,
    total: 66,
    samples: [
      { name:"경기도 뉴스레터 '나의 경기도 핫' 3주차 초성 퀴즈", prize:"네이버페이 5천 원 매주 50명 · 12/8 새 회차" },
      { name:"인천국제공항공사 2027 사회공헌 설문", prize:"기프티콘 1만 원 300명 · 12/9 마감" },
      { name:"국립현대미술관 뮤클리 설문", prize:"아티제 1만 원 63명 · 12/10 마감" },
      { name:"한국에너지정보문화재단 홍보 이벤트", prize:"맥북 네오·에어팟 프로3 등 313명 · 12/17 마감" },
      { name:"통영시 명품 수산물 설문", prize:"스타벅스 5천 원 100명 · 12/10 마감" }
    ]
  },

  // 경품 당첨 발표 달력
  giveaway: {
    calendarMonth:"2026-12",
    pending: 48,
    dated: [
      { date:"2026-12-06", kind:"close", label:"서산·부천·행안부·대구교통공사·인천교통공사 등 마감", prize:"네이버페이·커피·상품권 등 · 10건" },
      { date:"2026-12-07", kind:"win",   label:"개인정보 보호 유형 테스트 당첨 발표", prize:"커피 교환권 · 1,000명" },
      { date:"2026-12-07", kind:"close", label:"서울온·용인시·경기도 뉴스레터 2주차 마감", prize:"커피·양우산·네이버페이 · 18:00·23:30" },
      { date:"2026-12-08", kind:"close", label:"강서구 SNS·aT 경영전략·안양시 소식지 마감", prize:"커피·기프티콘 · 22:00·23:30" },
      { date:"2026-12-09", kind:"win",   label:"인천교통공사·지역문화진흥원·경기관광공사 발표", prize:"스타벅스·커피·여기어때 5만 원" },
      { date:"2026-12-09", kind:"close", label:"질병관리청·경기아트센터·인천공항 등 마감", prize:"커피·치킨·기프티콘 · 4건" },
      { date:"2026-12-10", kind:"close", label:"통영시 수산물·국립현대미술관 뮤클리 마감", prize:"스타벅스 5천·아티제 1만 원" },
      { date:"2026-12-11", kind:"win",   label:"어르신 지원 정책·강서구 SNS 조사 발표", prize:"백화점·편의점·커피 교환권" },
      { date:"2026-12-13", kind:"use",   label:"로봇랜드 자유이용권 2매 사용 마감", prize:"자유이용권 2매 · 500명" },
      { date:"2026-12-14", kind:"win",   label:"국립현대미술관 뮤클리 설문 발표", prize:"아티제 1만 원 · 63명" },
      { date:"2026-12-14", kind:"close", label:"식품안전정보원 식품이력 퀴즈 마감", prize:"아이스아메리카노 · 100명" },
      { date:"2026-12-17", kind:"close", label:"한국에너지정보문화재단 이벤트 마감", prize:"맥북 네오·에어팟 프로3 등 313명" },
      { date:"2026-12-18", kind:"win",   label:"식품안전정보원 퀴즈 당첨 발표", prize:"아이스아메리카노 · 100명" },
      { date:"2026-12-21", kind:"win",   label:"인천공항·온라인행정심판 설문 발표", prize:"기프티콘 1만 원 · 각 100~300명" },
      { date:"2026-12-23", kind:"win",   label:"통영시 수산물 설문 발표", prize:"스타벅스 5천 원 · 100명" },
      { date:"2026-12-25", kind:"close", label:"국민연금 OX 퀴즈 응모 마감", prize:"편의점 기프티콘 · 15명" },
      { date:"2026-12-30", kind:"win",   label:"경기도 뉴스레터 초성 퀴즈 발표", prize:"네이버페이 5천 원 · 매주 50명" },
      { date:"2026-12-31", kind:"close", label:"국회예산정책처 12월 재정 퀴즈 마감", prize:"12월 재정 퀴즈 · 제출 완료" }
    ]
  },

  // 발리 4박 5일
  bali: {
    target:"직항 320만 원 이하 · 당일 도착 경유 200만 원 이하",
    asOf:"12/04 확인",
    direct:"3,424,600원",
    lowest:"1,750,400원"
  },

  // 치앙마이 한 달 살기
  chiangmai: {
    departure:"2027-01-08",
    weather:{ now:"19°", cond:"구름 많음", feels:"체감 20°", high:"30°", low:"19°", rain:"0%", uv:"자외선 7" },
    fx:{ krw:"39.05원", per100:"100 THB ≈ 3,905원", base:"시장 환율 12/04 39.05원", cash:"현찰 환전은 은행 우대율 확인", asOf:"2026.12.05" },
    checklist:[
      "항공권 발권 · 좌석 지정 확인",
      "한 달 숙소 예약 확정",
      "여행자 보험 가입",
      "아이들 데이케어 · 수업 준비",
      "바트 환전 · 해외결제 카드 점검",
      "eSIM · 유심, 상비약 · 모기 기피제"
    ]
  },

  // 두 아이 맞춤 정보 (연령대만 표기 · 개인정보 금지)
  kids: {
    asOf:"2026.12.05",
    weekendNote:"12/5(토) 오전 10시부터 비, 오후 1~3시 시간당 강한 비(강수확률 100%) · 12/6(일)도 약한 비 95% — 주말 내내 비라 실내 위주로 골랐어요.",
    weekend:[
      { day:"12/5 (토)", title:"루돌프와 산타클로스", place:"광명극장 (하안동)",
        time:"14:00 · 16:00 · 18:30", fee:"전석 40,000원", note:"55분 · 24개월 이상부터 관람 · 네이버N예약·예스24",
        url:"https://www.kopis.or.kr/por/db/pblprfr/pblprfrView.do?mt20Id=PF301347" },
      { day:"12/5 (토)", title:"판타지 가족오페라 〈물의 아이〉", place:"광명시민회관 대공연장",
        time:"14:00", fee:"전석 20,000원", note:"80분 · 광명문화재단 주관",
        url:"https://www.culture.go.kr/localperform/amateur/perform/view.do?menuNo=400013&pblprfrSn=4327" },
      { day:"12/5~6", title:"국립과천과학관 (비 오는 날 실내 코스)", place:"과천과학관 · 4호선 대공원역",
        time:"09:30~17:30 (발권 16:30)", fee:"어른 4,000원 · 어린이 2,000원 · 7세 미만 무료", note:"월요일 휴관 · 상설전시+유아체험관, 다자녀카드 단체요금",
        url:"https://www.sciencecenter.go.kr/" },
      { day:"12/5~6", title:"소하어린이도서관 (집 근처 실내)", place:"소하어린이도서관",
        time:"토·일 09:00~17:00", fee:"무료", note:"금요일 휴관 · 그림책 읽고 오전에 다녀오기 좋아요",
        url:"https://gmlib.gm.go.kr/" },
      { day:"12/1~12/31", title:"하안도서관 〈작은 독자, 커다란 이야기〉", place:"하안도서관 1층 커뮤니티 공간",
        time:"토·일 07:00~17:00", fee:"무료", note:"아동문학 월간 작가전 · 전시 도서는 안내데스크에서 대출도 돼요",
        url:"https://www.cznews.kr/news/articleView.html?idxno=518047" },
      { day:"주말 상시", title:"기획전 《비닐 리;뷰》", place:"광명업사이클아트센터",
        time:"화~일 10:00~18:00", fee:"무료", note:"해설 11·14·15·16시 · 월요일·공휴일 휴관",
        url:"https://upcycle.gm.go.kr/exhbtn/info.do?exhbtnSn=2611060001&key=2401110034" }
    ],
    next:[
      { day:"접수 중 ~12/17", title:"빛마루도서관 개관 기념 가족뮤지컬 「빨간 모자」", place:"빛마루도서관 6층 강당",
        time:"12/20(일) 15:00 공연 · 접수 12/4~12/17 18:00", fee:"무료 · 선착순 120명(대기 100명)", note:"유아·초등 저학년 권장 · 광명시도서관 문화행사신청에서 접수",
        url:"https://sugang.gm.go.kr/ilms/learning/learningList.do" },
      { day:"12/7 (월)~", title:"광명도서관 AI 창작 작품 전시", place:"광명도서관 로비",
        time:"12/7~12/27 · 도서관 운영시간", fee:"무료", note:"태블릿 자동 순환 전시 · 시나 그림 20점",
        url:"http://www.gmilbo.co.kr/news/articleView.html?idxno=29944" },
      { day:"12/9 (수)", title:"부모삶공감콘서트 · 조선미 교수 특강", place:"광명시평생학습원",
        time:"14:00~16:00", fee:"무료 · 대기 접수 중", note:"「아이의 마음을 이해하는 부모의 지혜」",
        url:"https://sugang.gm.go.kr/" },
      { day:"12/12 (토)", title:"청소년연희단 우리랑 10주년 정기공연", place:"광명극장",
        time:"15:00 · 350석", fee:"무료 · 사전 신청", note:"대취타·사물놀이·판굿·국악태권도",
        url:"https://naver.me/5Hyw2xAi" },
      { day:"12/12 (토)~", title:"가족뮤지컬 「스크루지: 크리스마스의 기적」", place:"소나무예술극장",
        time:"12/12~2027.1.10", fee:"전석 17,000원", note:"고집불통 스크루지의 과거·현재·미래 시간여행",
        url:"https://mwohaji.com/%EA%B4%91%EB%AA%85/" },
      { day:"12/19 (토)", title:"광명시립소년소녀합창단 정기연주회 〈회전목마의 꿈〉", place:"광명시민회관 대공연장",
        time:"공연 시간 안내 참조", fee:"광명문화재단 안내", note:"합창음악극 · 아이와 함께 보기 좋은 무대",
        url:"http://www.gmcf.or.kr/" },
      { day:"12/24 (목)", title:"카리나 네뷸라 크리스마스 재즈 콘서트", place:"광명시민회관 대공연장",
        time:"19:30", fee:"전석 20,000원", note:"8세 이상 · 광명시민 20%·어린이·청소년 30%·다자녀 50% 할인",
        url:"http://www.newsstep.co.kr/news/view/1065595514346402" }
    ],
    health:[
      { who:"만 4세", t:"영유아 건강검진 7차 (생후 54~60개월)",
        d:"이번 달부터 대상 · 12/7(월) 10:00 알림 걸어 둠 · 올해 안에 마치면 좋아요. 구강검진은 54~65개월. 문진표·발달선별검사(K-DST)는 건강in 또는 The건강보험 앱에서 미리 작성" },
      { who:"만 4세", t:"4~6세 추가접종 3종 확인",
        d:"DTaP 5차 · 폴리오 4차 · MMR 2차 (일본뇌염 불활성화 4차는 만 6세)" },
      { who:"초등 저학년", t:"학생 구강검진",
        d:"구강검진은 초등 전 학년 대상 · 학교가 안내한 기간·기관에서 (일반 건강검진은 초1·4학년)" },
      { who:"두 아이", t:"인플루엔자 무료접종",
        d:"생후 6개월~14세 · 2027년 4월 30일까지 무료 · 유행 전 12월 접종 권장" }
    ],
    events:[
      { name:"경기도 뉴스레터 초성 퀴즈 3주차", prize:"12/8(화) 새 회차 · 네이버페이 5천 원 50명" },
      { name:"빛마루도서관 가족뮤지컬 '빨간 모자'", prize:"접수 중 ~12/17 18:00 · 선착순 120명" },
      { name:"로봇랜드 자유이용권 2매", prize:"사용 기한 12/13까지" }
    ]
  },

  // 아침 브리핑 (증시 · 날씨)
  morning: {
    asOf:"12.05 08:00",
    marketDate:"2026-12-04",
    marketDesc:"S&P 500 -1.47% · 나스닥 -2.37% — AI·반도체 차익 실현 매물에 하락",
    market: [
      { name:"S&P 500", value:"7,297.07", chg:-1.47 },
      { name:"나스닥",   value:"24,186.78", chg:-2.37 }
    ],
    weather: {
      place:"광명 오늘 날씨",
      now:"6°", cond:"흐림", feels:"체감 5°", high:"10°", low:"4°",
      wind:"동 7km/h", rain:"오전 10시부터 비 · 오후 강한 비 (강수확률 90%↑)",
      pm10:{ v:39, g:"보통" }, pm25:{ v:26, g:"보통" }, station:"소하동 측정소 · 08:00"
    }
  },

  // 열린 할 일
  todos: [
    { t:"둘째 7차 영유아검진", d:"12/07(월) 10:00 알림 예약 · 무예약으로 갈 수 있는 병원 확인이 남음" },
    { t:"푸라닭 기프티콘 환불", d:"카톡 '스마트콘 고객센터' 채팅으로 문의해야 해요 (바코드 번호 필요)" },
    { t:"구몬 해지", d:"앱에서 직접 해지하거나 고객센터 안내가 필요해요" },
    { t:"체험단 발표 확인", d:"링블·스타일씨·레뷰 발표 12/5·12/7~11 — 미니앱 '체험단 당첨 관리'에서 확인" },
    { t:"주민자치회 회식 준비", d:"12/16(수) 18:00 · 식당과 인원이 정해지면 예약" },
    { t:"블로그 자동 발행 로그인 대책", d:"네이버 원격 로그인이 막혀 아침 원고는 파일로 전달 중 · QR 로그인 재시도 필요" },
    { t:"치앙마이 한 달 살기 준비", d:"항공 도착·출발 시각과 데이케어 위치·하원 시간을 받으면 1/8·2/8 동선을 맞춰요" },
    { t:"갤럭시 S26 울트라 시세", d:"42만 원 이하로 내려오면 바로 알려드려요" }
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
document.getElementById("pubStamp").textContent = DATA.updated + " 완료";

renderDdays();
tick();
setInterval(tick, 1000);
