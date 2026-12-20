/* ──────────────────────────────────────────────────────────
   젬젬 비서실 · 데이터 + 화면
   내용을 고칠 때는 아래 DATA만 수정하면 됩니다.
   개인정보(이름·연락처·주소·카드 금액)는 절대 넣지 마세요.
   ────────────────────────────────────────────────────────── */
const DATA = {
  updated: "2026.12.21",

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
      { title:"니트 보풀, 손으로 뽑으면 커집니다…보풀제거기 쓰는 법 (살림)", meta:"0:32 · 오늘 08:30 공개 예정 · 승인 대기 · 맞춤 썸네일·태그 5개·제휴 링크", url:"https://www.youtube.com/@joytube2026" },
      { title:"45.52캐럿 다이아몬드가 우편으로 왔다…우표값은 2달러 44센트 (실화)", meta:"0:34 · 오늘 13:00 예약 예정 · 승인 대기 · 맞춤 썸네일·태그 5개·제휴 링크", url:"https://www.youtube.com/@joytube2026" },
      { title:"12/19 3편 48시간 판정 — 앞유리 성에 1,014회(계속 시청 13.9%)·모나리자 도난 1,231회(25.5%) 모두 '첫 3초 수정' · 립 슬리핑 마스크 905회", meta:"12/20은 승인 답이 없어 미게시 · 립 슬리핑 마스크 48시간 판정은 12/22 회차 · 노출 이상 3편은 16일째", url:"https://youtube.com/shorts/zlZfHzKWXn4" }
    ]},
    { kind:"네이버 블로그", emoji:"✍️", items:[
      { title:"[비대면 진료 24일 시행] \"초진은 같은 시도·7일 처방\"…달라지는 것 5가지", meta:"정보 원고·사진 1장 전달 · 직접 발행 — 크리스마스 이브 시행, 오늘 발행 추천", url:"https://blog.naver.com/ejoymom" },
      { title:"[백지영·정석원 결혼 비화] \"애가 생겼다\"…9살 연하와 혼전임신·유산 고백", meta:"연예 원고·사진 1장 전달 · 직접 발행 — 오늘 아침 새 기사로 검색 유리", url:"https://blog.naver.com/ejoymom" },
      { title:"[12월 22일 개막 무직타이거] \"뚱랑이 뜨개공방·죠죠·쿵야\"…크리스마스 주간 홍대 새 팝업 4곳", meta:"이벤트 원고·사진 1장 전달 · 직접 발행 — 내일 개막 전 발행 권장", url:"https://blog.naver.com/ejoymom" },
      { title:"[한성백제박물관 재개관] \"12월 22일 오후 4시부터 무료\"…겨울방학 아이랑 갈 곳 4곳", meta:"키즈 원고·사진 1장 전달 · 직접 발행 — 내일 재개관·12/23 서울식물원 접수", url:"https://blog.naver.com/ejoymom" },
      { title:"12/20 쇼핑 커넥트·12/19·12/18·12/14 원고 14편은 아직 안 올라갔어요", meta:"오늘 4편까지 18편이 기다려요 — 어제(12/20) 원고 4편은 낮에 발행됐어요. 12/19 봄ON한강·12/18 겨울나들이 편은 날짜가 지나면 낡아요", url:"https://blog.naver.com/ejoymom" }
    ]},
    { kind:"인스타그램", emoji:"📸", items:[
      { title:"오늘(월) 19:00 릴스 「전기장판 켜고 잤다면 — 44도에서도 화상, 겨울 저온화상 5가지」 준비 완료 · 승인 대기", meta:"29초 · 실사 100% · 3:4 안전 여백 · 타이머 콘센트 제휴 링크 · AI 라벨 OFF", url:"https://www.instagram.com/ejoymom/" },
      { title:"12/19 '입장료 0원 서울 빛축제 5곳' 릴스 게시 확인 — 36.7시간 조회 109회", meta:"12/20 릴스는 미게시 · 조회한 사람 105, 반응 0 · 새 댓글 0건 — 12/17 편은 60시간 114회로 멈춤", url:"https://www.instagram.com/ejoymom/" }
    ]}
  ],

  // 쇼츠 성과 (유튜브 공개 화면 기준)
  shorts: {
    channel:"@joytube2026",
    asOf:"2026.12.21 08:20",
    items:[
      { id:"SIaXijRiNtk", title:"세븐·이다해, 결혼 3년 만에 첫 딸…'공식 딸 바보' 됐다", views:5914, likes:29, day:"12/4", cat:"연예" },
      { id:"BAigWaDdBq0", title:"10년 열애인데 공식은 6년…하정우·차정원 청첩장 반전", views:3249, likes:11, day:"12/3", cat:"연예" },
      { id:"5QWKvwZ4y9o", title:"김우빈이 아내 신민아를 '나비에'라 부른다…재혼 황후 3일 만에 세운 기록", views:2791, likes:23, day:"12/2", cat:"연예" },
      { id:"3SQXusajkl4", title:"10만 석 매진 AAA 2026, 에이티즈 2년 연속 대상·고윤정 3관왕 (연예)", views:2282, likes:3, day:"12/6", cat:"연예" },
      { id:"lDBmVfU7QlI", title:"알카트라즈 탈옥 51년 뒤 도착한 편지…셋 다 살아 있었다? (실화)", views:2195, likes:8, day:"11/29", cat:"실화" },
      { id:"Qr2cXlgoMtQ", title:"129명이 떠난 배 두 척, 169년 만에 바다 밑에서 발견됐다 (실화)", views:2192, likes:5, day:"12/12", cat:"실화" },
      { id:"X3-OMvEHq5E", title:"아이유 인스타가 0개가 됐다…6년 만의 정규앨범 신호 (연예)", views:2174, likes:21, day:"12/12", cat:"연예" },
      { id:"Y34UOaA0I1c", title:"사하라 사막 밑에서 고래 400구…지구 상식 3가지", views:1715, likes:8, day:"12/3", cat:"생활상식" },
      { id:"PcN0pmGc1RM", title:"심해에서 잡힌 '괴물'의 소리, 8년 뒤 밝혀진 정체 (실화)", views:1698, likes:7, day:"11/28", cat:"실화" },
      { id:"wQ-4OJWx4xk", title:"비행기 창문이 둥근 진짜 이유…1954년 56명이 죽었다 (상식 3가지)", views:1693, likes:4, day:"12/5", cat:"생활상식" },
      { id:"V-vuSd9xzeE", title:"갓세븐 마크 깜짝 결혼 발표…신부는 공개되지 않았다", views:1684, likes:9, day:"12/1", cat:"연예" },
      { id:"onRniLkiHic", title:"달은 매년 3.8cm 멀어진다…상어·금까지 지구 상식 3가지", views:1552, likes:3, day:"12/4", cat:"생활상식" },
      { id:"DDSkZEgUDEE", title:"3만 명이 죽은 날, 살아남은 사람은 감옥에 갇힌 죄수였다 (실화)", views:1482, likes:0, day:"12/8", cat:"실화" },
      { id:"fU4Kel4t8Ws", title:"6명이 숨진 농가, 범인은 그 집에서 사흘을 더 살았다 (실화)", views:1437, likes:2, day:"12/17", cat:"실화" },
      { id:"94kipK34dLk", title:"선원 10명이 사라진 유령선, 12년 뒤 드러난 정체 (실화)", views:1401, likes:4, day:"12/1", cat:"실화" },
      { id:"aOBv81LMX30", title:"우주에서 온 1.337초 신호, '작은 초록 인간'의 정체 (실화)", views:1352, likes:8, day:"11/29", cat:"실화" },
      { id:"hp4H5CBlc5k", title:"배 밑창이 빨간 이유부터 크라카토아의 소리까지, 상식 3가지", views:1292, likes:5, day:"11/30", cat:"생활상식" },
      { id:"yEOADA5TsWo", title:"16년 쫓은 여성 연쇄살인범, 정체는 면봉 공장 직원 (실화)", views:1278, likes:3, day:"12/2", cat:"실화" },
      { id:"Cua0NknAXt8", title:"아무도 안 고르는 가격표 옵션, 매출을 43% 올렸습니다 (교양)", views:1273, likes:1, day:"12/13", cat:"교양" },
      { id:"ULPu45PkhZg", title:"청첩장에 'AI 아님, 사기 아님' 11개…개그우먼 심정은 결혼 (연예)", views:1267, likes:1, day:"12/14", cat:"연예" },
      { id:"5eQe8wp4JwM", title:"전자레인지에 포도 두 알, 진짜 불이 붙습니다 (상식 3가지)", views:1260, likes:7, day:"12/2", cat:"생활상식" },
      { id:"cRvi6CwvQBU", title:"영국이 41년 믿은 '인류의 조상', 정체는 오랑우탄 (실화)", views:1254, likes:4, day:"12/4", cat:"실화" },
      { id:"N-jpRbVNiRE", title:"금붕어 3초 기억력·혀 맛 지도·번개, 전부 거짓이었습니다", views:1216, likes:2, day:"12/1", cat:"생활상식" },
      { id:"zlZfHzKWXn4", title:"모나리자를 훔친 건 루브르 직원…도난 덕에 더 유명해졌다 (실화)", views:1208, likes:1, day:"12/19", cat:"실화" },
      { id:"nJEk-i7qJ8M", title:"매일 100%까지 충전하시죠? 배터리가 3배 빨리 늙습니다 (상식)", views:1160, likes:1, day:"12/13", cat:"생활상식" },
      { id:"RCXauMFzDEA", title:"1948년 해변에 죽은 남자, 74년 만에 밝혀진 정체 (실화)", views:1157, likes:8, day:"11/30", cat:"실화" },
      { id:"RRrQeqH1u6U", title:"1917년 시계공장 여성들의 턱뼈가 무너졌다, 회사는 알고 있었다 (실화)", views:1125, likes:0, day:"12/6", cat:"실화" },
      { id:"5EXqbXG0nhw", title:"러블리즈 진 결혼 발표, 6일 전 유지애가 한 약속이 그대로 (연예)", views:1113, likes:0, day:"12/5", cat:"연예" },
      { id:"duSSlWYFEYo", title:"돈 97%는 존재하지 않는다…당신을 설명하는 숫자 3개 (교양)", views:1018, likes:0, day:"12/5", cat:"교양" },
      { id:"GS26ulfcCdc", title:"난방비 30%는 벽이 아니라 창문으로 샜습니다｜문풍지 하나로 2~3도", views:1012, likes:4, day:"12/5", cat:"생활상식" },
      { id:"q5qh09gUlF8", title:"뜨거운 물 금지…앞유리 성에 2분에 녹이는 법 (살림)", views:1003, likes:3, day:"12/19", cat:"살림" },
      { id:"F_ed6Aw6wCk", title:"잠옷이 똑같다는 글 하나로…김종현·이현주 열애 인정 (연예)", views:993, likes:1, day:"12/16", cat:"연예" },
      { id:"NjbDxWbe8iM", title:"청담샵 메이크업 전 바르는 '그것'…입술 각질 하룻밤에 부드럽게 (뷰티)", views:898, likes:3, day:"12/19", cat:"뷰티" },
      { id:"cglZVZPbBNE", title:"영하 9도에선 소금이 멈춥니다…녹이는 얼음이 7분의 1 (상식)", views:896, likes:1, day:"12/15", cat:"생활상식" },
      { id:"Atq8vlyq4aY", title:"바나나는 나무가 아니다? 알고 보면 놀라운 상식 3가지", views:841, likes:9, day:"11/29", cat:"생활상식" },
      { id:"v1-B676Lfzk", title:"눈이 소리를 먹는다…10cm면 중·고음 90% 흡수 (상식)", views:705, likes:1, day:"12/7", cat:"생활상식" },
      { id:"MHjgbJQ9HHA", title:"창문 물방울, 그냥 두면 곰팡이 시작입니다 (살림)", views:687, likes:1, day:"12/16", cat:"살림" },
      { id:"el4fliesrVQ", title:"1752년 9월 3일~13일은 없었다…영국이 지운 11일 (교양)", views:596, likes:2, day:"12/15", cat:"교양" },
      { id:"ad4bo32r1ng", title:"AI로 지우려 했지만 실패…'시그널2' 조진웅, 통편집 없이 나왔다 (연예)", views:336, likes:0, day:"12/8", cat:"연예" },
      { id:"T4CfjB4RMBQ", title:"러블리즈 '아츄'가 울린 결혼식…곽시양·유지애 비하인드", views:251, likes:1, day:"11/30", cat:"연예" },
      { id:"wb6BPxjH2Pk", title:"1kg은 이제 쇳덩이가 아닙니다…2019년 5월 20일의 반전 (교양)", views:165, likes:0, day:"12/7", cat:"교양" },
      { id:"x-io6C6yfzs", title:"세 번의 DNA 검사, 전부 '엄마가 아니다'…반전은 그녀 몸속에 (실화)", views:137, likes:0, day:"12/3", cat:"실화" },
      { id:"LGIYqW9CA28", title:"텐트가 안쪽에서 칼로 찢겨 있었다…9명은 맨발로 눈밭을 뛰었다 (실화)", views:82, likes:1, day:"12/14", cat:"실화" },
      { id:"GaBGZOIXhHc", title:"1518년 한 여성이 춤을 추자, 한 달 만에 400명이 미쳐 춤췄다 (실화)", views:4, likes:0, day:"12/5", cat:"실화" },
      { id:"VVH0uCLCxg8", title:"싱크대 냄새, 원인은 트랩입니다…물 한 컵이면 끝 (살림)", views:3, likes:0, day:"12/17", cat:"살림" }
    ]
  },

  // 오늘 블로그 원고
  blogToday: [
    { no:"1", title:"12월 21일 정보 — 비대면 진료 12월 24일 정식 시행, 초진은 같은 시도·7일 처방",
      meta:"정보 원고·사진 1장 전달 · 직접 발행 · 크리스마스 이브 시행, 오늘 발행 추천",
      points:["12월 24일(목)부터 개정 의료법 시행으로 비대면 진료가 6년 만에 정식 제도로 편입돼요 — 초진은 주민등록상 주소지·실거주지와 같은 시도 안 의원에서만 받아요","초진 처방은 7일 이내가 원칙이고, 진료·처방 이력 확인과 지속 치료가 필요하면 연 1회 30일분까지예요 — 재진은 6개월 안에 같은 의원·같은 증상이면 횟수 제한이 없어요","13세 미만은 화상 진료만 가능하고, 같은 의원 건보 적용은 월 2회까지예요 — 시행 초기 6개월은 계도기간이에요"],
      url:"https://blog.naver.com/ejoymom" },
    { no:"2", title:"12월 21일 연예 — 백지영·정석원 결혼 비화, 9살 연하와 혼전임신·유산 고백",
      meta:"연예 원고·사진 1장 전달 · 직접 발행",
      points:["12월 20일 공개된 유튜브 '프로듀썰 윤일상 iLSang TV' 영상에서 윤일상과 결혼 비화를 털어놨어요 — 스타일리스트 소개로 만났고 백지영 35세·정석원 26세였어요","윤일상이 '청혼은 네가 했냐'고 묻자 \"애가 생겼다\"고 답했고, 임신 확인 후 프러포즈하고 서둘러 결혼했어요","\"그 아이가 유산이 됐다\"고 담담하게 고백했고 3년 뒤 딸을 얻었어요 — 결혼을 결심한 이유는 '임자를 만났다'는 한마디였어요"],
      url:"https://blog.naver.com/ejoymom" },
    { no:"3", title:"12월 21일 이벤트 — 12월 22일 개막 무직타이거부터 지구마불·죠죠·쿵야까지, 홍대 새 팝업 4곳",
      meta:"이벤트 원고·사진 1장 전달 · 직접 발행 · 내일 개막 전 발행 권장",
      points:["12월 22일(화) KT&G 상상마당 디자인스퀘어 1층에 무직타이거 '뚱랑이의 사랑 뜨개공방'이 열려요 — 2027년 1월 24일까지, 11~21시, 무료·예약 없이 입장해요","24일에는 ENA 지구마불 사진전(12/24~27)과 죠죠의 기묘한 모험 팝업(12/24~1/17)이, 25일에는 박살! 쿵야 레스토랑즈 팝업(12/25~1/7)이 홍대에 문을 열어요","을지로 페이지메일에서는 무료 전시 '하루 더 크리스마스 파리'(12/23~31)가 열려요 — 12/25·31은 13~17시, 작품 수익 전액 기부예요"],
      url:"https://blog.naver.com/ejoymom" },
    { no:"4", title:"12월 21일 키즈 — 한성백제박물관 12월 22일 재개관, 12월 23일 서울식물원 접수까지 아이랑 갈 곳 4곳",
      meta:"키즈 원고·사진 1장 전달 · 직접 발행 · 내일 재개관·12/23 17시 접수",
      points:["한성백제박물관이 12월 22일(화) 오후 4시부터 다시 열려요 — 14년 만에 상설전시실을 전면 개편했고 무료예요 (기념식 13:50~16시라 그 전엔 입장 불가)","재개관 기념 기획전 《다시, 한성》이 2027년 2월 21일까지 열려요 — 익산 입점리 금동관모와 보물 나주 정촌고분 금동신발을 실물로 볼 수 있어요","서울식물원 1월 어린이 자율감상은 12월 23일 17시 접수, 서대문자연사박물관 겨울학기 박물관교실은 지금 접수 중, 국립과천과학관 겨울방학 특별교육은 1월 12·13일 접수예요"],
      url:"https://blog.naver.com/ejoymom" }
  ],

  // 경품·퀴즈 응모
  entries: {
    today: 0,
    total: 201,
    samples: [
      { name:"올림픽스포츠센터 2026년도 하반기 홍보효과성 설문조사", prize:"배달의민족 1만 원 40명 · 12/21 마감" },
      { name:"2026년 에어코리아 고객만족도 조사", prize:"GS25 5천 원 200명 · 12/31 마감" },
      { name:"국가정상화 프로젝트 캠페인 만족도 조사", prize:"장보기 1만·문화상품권 5천·편의점 2천 200명 · 12/31 마감" },
      { name:"2026 정부24 개선의견 이벤트", prize:"네이버페이 1만 원 400명 · 12/30 마감 · 발표 2027년 1월 3주차" },
      { name:"대전교통공사 홈페이지 AI 챗봇 시범운영 만족도 조사", prize:"커피쿠폰 50명 · 12/23 마감" },
      { name:"국민체육진흥공단 경륜·경정 브랜드 공감도 조사", prize:"네이버페이 5,000원 200명 · 12/24 마감 · 발표 12/30" },
      { name:"제주관광공사 12월 제주 관광 데이터 한 판 설문", prize:"네이버페이 1만 원 50명 · 12/27 마감 · 발표 12/28" }
    ]
  },

  // 경품 당첨 발표 달력
  giveaway: {
    calendarMonth:"2026-12",
    pending: 163,
    dated:[
      { date:"2026-12-21", kind:"win", label:"인천공항·온라인행정심판·계양구·서초구·AI디지털배움터·소방청 SNS 발표", prize:"기프티콘 1만 원·커피·네이버페이 3만·올리브영" },
      { date:"2026-12-21", kind:"win", label:"한국건강가정진흥원 가족친화경영 우수사례 콘텐츠 만족도 발표", prize:"CU 모바일 상품권 5천 · 100명" },
      { date:"2026-12-21", kind:"close", label:"경기도 뉴스레터 '나의 경기도 핫' 4주차 초성 퀴즈 마감", prize:"네이버페이 5천 원 · 50명 · 발표 12/30" },
      { date:"2026-12-21", kind:"close", label:"한국건강가정진흥원 온라인 홍보 채널·한국산업인력공단 소통 만족도·코리안메모리·온나루 만족도 마감(12:00)", prize:"컴포즈커피 5천 60명 · 스타벅스 아메리카노 · 커피 100명" },
      { date:"2026-12-22", kind:"win", label:"한국문학번역원 만족도 발표", prize:"배달의민족 1만 원 · 50명" },
      { date:"2026-12-22", kind:"win", label:"충북인터넷방송 2026년 만족도 설문 발표", prize:"모바일 상품권 1만 원 · 200명" },
      { date:"2026-12-22", kind:"close", label:"KNCAP 자동차안전도평가 설문(기아 EV5·BMW iX2·i5) 마감", prize:"배달의민족 1만 원 · 50명" },
      { date:"2026-12-22", kind:"close", label:"행정안전부 2026 지진안전 누리집 12월 퀴즈 마감", prize:"모바일 상품권 5천 원 · 30명" },
      { date:"2026-12-23", kind:"win", label:"통영시 수산물 설문·정부 디지털 소통 평가 발표·지급", prize:"스타벅스 5천·온누리상품권 3만" },
      { date:"2026-12-23", kind:"win", label:"양평군 군정홍보 선호도 발표", prize:"모바일 편의점 1만 원 · 200명" },
      { date:"2026-12-23", kind:"win", label:"한국잡월드 누리집 만족도 발표", prize:"올리브영 모바일상품권 2만 원 · 30명" },
      { date:"2026-12-23", kind:"win", label:"정원문화힐링센터 누리집 둘러보기 인증 이벤트 발표", prize:"네이버페이 5천 원 · 50명" },
      { date:"2026-12-24", kind:"win", label:"성평등가족부 대표 누리집 이용만족도 발표", prize:"커피·제과상품권 1만 원 · 300명" },
      { date:"2026-12-24", kind:"win", label:"공공디자인 파일럿 캠페인 발표(우수 의견)", prize:"편의점 5천 150명 · 올리브영 5만 10명" },
      { date:"2026-12-24", kind:"win", label:"한국교통안전공단 자동차주행거리통계 설문 발표", prize:"네이버페이 5천 원 · 100명" },
      { date:"2026-12-24", kind:"win", label:"다음×서울시 2026 서울시 10대 뉴스 발표(11시)", prize:"치킨 기프티콘 50명 · 커피 300명" },
      { date:"2026-12-24", kind:"win", label:"행정안전부 2026 지진안전 누리집 12월 퀴즈 발표", prize:"모바일 상품권 5천 원 · 30명" },
      { date:"2026-12-24", kind:"close", label:"국민체육진흥공단 경륜·경정 브랜드 공감도 조사 마감", prize:"네이버페이 5천 원 · 200명" },
      { date:"2026-12-25", kind:"close", label:"국민연금 OX 퀴즈·웹진 초성 퀴즈·동학농민혁명기념재단 12월 퀴즈 마감", prize:"편의점 기프티콘 15명 · 커피 15명 · 네이버페이 1만 원" },
      { date:"2026-12-27", kind:"close", label:"교육부 청년 공익캠페인·제주관광공사 관광 데이터 설문·원-윈도우 만족도 마감", prize:"투썸 아메리카노 100명 · 네이버페이 1만 원 50명 · 모바일 상품권 100명" },
      { date:"2026-12-28", kind:"win", label:"타임폴리오 연금 에이전트 이벤트 발표", prize:"투썸 아메리카노 · 200명" },
      { date:"2026-12-28", kind:"win", label:"제주관광공사 12월 제주 관광 데이터 한 판 설문 발표", prize:"네이버페이 1만 원 · 50명" },
      { date:"2026-12-29", kind:"win", label:"국립중앙도서관 코리안메모리·온나루 만족도 조사 발표", prize:"커피 상품권 · 100명" },
      { date:"2026-12-30", kind:"win", label:"경기도 뉴스레터 초성 퀴즈·서울교통공사·국가해양환경 온라인 교육센터 발표", prize:"네이버페이 5천 원·올리브영 5천·커피 90명" },
      { date:"2026-12-30", kind:"win", label:"경기도의회 홈페이지 만족도 당첨자 게시", prize:"커피 기프티콘 · 100명" },
      { date:"2026-12-30", kind:"win", label:"기획예산처 정책 MVP 심사 발표(12/30~31 문자)", prize:"2만 원 상당 기프티콘 · 100명" },
      { date:"2026-12-30", kind:"win", label:"국민체육진흥공단 경륜·경정 브랜드 공감도 조사 발표", prize:"네이버페이 5천 원 · 200명" },
      { date:"2026-12-31", kind:"win", label:"교육부 청년 공익캠페인·국민연금 웹진 초성 퀴즈 발표", prize:"투썸 아메리카노 100명 · 커피 15명" },
      { date:"2026-12-31", kind:"win", label:"소니코리아 에코매거진 Eco Quiz 발표(12월 말)", prize:"네이버포인트 1만 원 · 10명" },
      { date:"2026-12-31", kind:"close", label:"국회예산정책처 12월 재정 퀴즈·인사혁신처 국민추천제·NH농협카드 광고 온에어·SK브로드밴드 B월드 이벤트 마감", prize:"12월 재정 퀴즈·커피 165명·아이폰 DUO 등 23명·맥북 에어 M5 등" },
      { date:"2027-01-01", kind:"close", label:"재정경제부 양극화 완화 정책제안 공모 마감", prize:"문화상품권 2만 원 상당 · 200명" },
      { date:"2027-01-04", kind:"close", label:"부산관광공사 '올 겨울 부산처방' 마감", prize:"부산 온기 꾸러미 · 150명" },
      { date:"2027-01-05", kind:"win", label:"한국교통안전공단 TS 매거진 안전수칙 퀴즈 발표", prize:"TS 여행용 파우치 · 메일 안내" },
      { date:"2027-01-07", kind:"win", label:"부산관광공사 당첨 발표", prize:"부산 온기 꾸러미 · 150명" },
      { date:"2027-01-08", kind:"win", label:"산업통상부 월간 통상 12월호 퀴즈 발표", prize:"커피 기프티콘 · 10명" },
      { date:"2027-01-08", kind:"win", label:"하나자산운용 1Q 200커버드콜 ETF·혁신 ETF 퀴즈 발표", prize:"이디야 딸기주스 100명 · 커피 200명" },
      { date:"2027-01-08", kind:"win", label:"NH농협카드 NH pay X 박지훈 광고 온에어 이벤트 발표", prize:"아이폰 DUO·스탠바이미2 MAX·스위치2·스피커 23명" },
      { date:"2027-01-14", kind:"win", label:"한국여성정책연구원 성인지통계 퀴즈 발표", prize:"모바일 문화상품권 · 30명" }
    ]
  },

  // 발리 4박 5일
  bali: {
    target:"직항 320만 원 이하 · 당일 도착 경유 200만 원 이하",
    asOf:"12/20 확인",
    direct:"3,425,400원",
    lowest:"1,745,400원"
  },

  // 치앙마이 한 달 살기
  chiangmai: {
    departure:"2027-01-08",
    weather:{ now:"20°", cond:"대체로 흐림", feels:"체감 22°", high:"26°", low:"20°", rain:"강수확률 66% · 낮까지 약한 비 39%", uv:"자외선 5" },
    fx:{ krw:"39.63원", per100:"100 THB ≈ 3,963원", base:"한국수출입은행 매매기준율 12/18 고시 — 오늘 12/21 11:00 고시 예정", cash:"현찰 살 때 42.01원(우대 없음) · 송금 받을 때 39.23원", asOf:"2026.12.21" },
    checklist:[
      "항공권 발권 완료(6인) · 사전 좌석 확인",
      "한 달 숙소 확정 · 그린힐 플레이스 영문 주소",
      "태국 입국신고서(TDAC) — 1/6 09:00 접수 예약",
      "여행자 보험 가입 · 자동차보험(12/23·1/6 만기) 갱신 비교",
      "아이들 데이케어 · 학교·픽업 회신 기다리는 중",
      "바트 환전 · 해외결제 카드 점검",
      "eSIM · 유심, 상비약 · 모기 기피제"
    ]
  },

  // 두 아이 맞춤 정보 (연령대만 표기 · 개인정보 금지)
  kids: {
    asOf:"2026.12.21",
    weekendNote:"춥고 눈이 잦은 성탄 주간이에요. 오늘(12/21 월) 아침 -6°·낮 3°에 흐리고 오후 늦게 눈발 가능성 48%, 미세먼지·초미세먼지 모두 보통이에요. 내일(12/22 화)은 흐림 -1~6°, 수요일은 흐림 1~8°, 목요일은 대체로 흐림 1~6°, 성탄절(12/25 금)은 눈발 -9~3° 49%, 12/26(토)은 맑음 -12~-6°로 가장 춥고 12/27(일)은 눈발 -11~-2°예요. 12/22(화) 오후 4시 한성백제박물관 재개관(무료)과 12/22 개막 무직타이거 팝업(~1/24 무료)이 이번 주 새 코스예요. 12/24~25 광명시영유아과학체험센터 '크리스마스, 빛으로 놀다!'는 소하동이라 눈길에 가깝고 사전예약 우선이에요. 한파·눈이 있는 날은 실내인 몬치치 해피 윈터(12/25~)·타임스퀘어 크리스마스 마을(~1/3)·서울시청 산타마을(~12/31)이 좋아요.",
    weekend:[
      { day:"12/22 (화) 16:00~", title:"한성백제박물관 재개관 · 기획전 《다시, 한성》 (실내)", place:"한성백제박물관 (송파구 위례성대로 71)",
        time:"12/22(화) 오후 4시부터 일반 관람 · 09:00~18:00 (월·1/1 휴관)", fee:"상설전시실 무료 (기획전 관람료는 방문 전 확인)",
        note:"14년 만에 상설전시실 전면 개편 · 금동관모·금동신발 실물과 홀로그램 영상 · 기념식 13:50~16시 · 02-2152-5800",
        url:"https://www.seoul.go.kr/news/news_report.do?nttNo=472452" },
      { day:"12/22 (화)~2027.1.24", title:"무직타이거 팝업 「뚱랑이의 사랑 뜨개공방」 (실내)", place:"KT&G 상상마당 홍대 디자인스퀘어 1층",
        time:"12/22~2027.1.24 · 11:00~21:00", fee:"무료 · 예약 없이 현장 입장",
        note:"신년 한정 굿즈 · 2층 디자인 챌린지 팝업(~1/24) · 상수역 도보 6분",
        url:"https://sangsangmadang.com/display/detail/3228" },
      { day:"12/24 (목)~25 (금)", title:"광명시영유아과학체험센터 「크리스마스, 빛으로 놀다!」", place:"광명시육아종합지원센터 영유아과학체험센터 (소하동)",
        time:"12/24(목) 야광 별빛 방 · 12/25(금) 별빛 방 + 미니 마법 스노우볼 공방", fee:"당일 방문 영유아·보호자 · 사전예약 우선 입장",
        note:"드레스코드 화이트 — 야광 별빛 방에서 빛이 더 반짝여요 · 문의 02-2613-0163",
        url:"https://gmscc.or.kr/care/community/board_view.asp?BoardID=0017&Cate=&SearchString=&page=1&search=&sn=2567" },
      { day:"12/24~27", title:"서울식물원 야간개장 — 18:30~20:30", place:"서울식물원 (마곡역)",
        time:"12/24~27 · 18:30~20:30 · 16:30 영화·19:00 음악 공연", fee:"5,000원 · 36개월 미만 무료",
        note:"예약은 12/1부터 서울시 공공서비스예약에서 시작 — 마감됐는지 확인해 주세요 · 전시온실 겨울전시는 1/31까지",
        url:"https://yeyak.seoul.go.kr/" },
      { day:"12/24~27", title:"로맨틱 한강 크리스마스 마켓 · 한강플플 크리스마스 캔디케인", place:"뚝섬한강공원 한강플플(자벌레)·이벤트광장",
        time:"마켓 12/24~27 13:00~21:00 · 캔디케인 화~목 10~19시·금·토 10~22시·일 10~20시", fee:"무료 · 현장 참여",
        note:"만들기 체험 회차당 16명 20분 전 현장 접수 · 12/24 16:30 트리 점등식 · 마켓·푸드트럭은 구매 별도",
        url:"https://modufest.com/festivals/f953/program" },
      { day:"12/24 (목)", title:"카리나 네뷸라 「크리스마스 재즈 콘서트」", place:"광명시민회관 공연장",
        time:"12/24(목) 19:30 · 약 90분", fee:"전석 2만 원 · 8세 이상 (광명시민 20%·어린이·청소년 30%·다자녀 50%)",
        note:"여성 4인조 재즈 보컬 그룹 — 캐럴과 재즈 명곡 · 수험생 40% 할인",
        url:"http://www.ilganhankook.com/news/articleView.html?idxno=259855" },
      { day:"12/25 (금)~2027.1.17", title:"몬치치 팝업 「해피 윈터」 (실내)", place:"성수 에스팩토리 D동 1층",
        time:"12/25~2027.1.17 · 10:30~19:30", fee:"무료 · 현장 선착순",
        note:"보딩 패스·스티커 한정 수량 · 서울일러스트레이션페어(12/24~27 코엑스·성인 15,000원·7세 이하 무료)와 동선 연결",
        url:"https://www.seoul.go.kr/" },
      { day:"12/25 (금)", title:"서울시청 서울갤러리 「산타마을」 — 산타와 사진 찍기 (실내)", place:"서울시청 지하 1·2층 내 친구 서울 서울갤러리",
        time:"12/25~26 12:30~16:30 산타와 사진 찍기 · 12/1~31 전시", fee:"무료",
        note:"모바일 미션 투어 약 20~30분 · 해치 굿즈 한정 수량 · 따뜻한 실내 코스",
        url:"https://mediahub.seoul.go.kr/archives/2020248" },
      { day:"12/26 (토)", title:"광명청소년교향악단 제40회 정기연주회 (실내)", place:"광명시민회관 공연장",
        time:"12/26(토) · 100분 · 전 연령", fee:"무료 (시간·예매는 광명문화재단 누리집 확인)",
        note:"멘델스존 교향곡 4번 이탈리안과 합창 · 문의 02-2680-6867",
        url:"https://local.runmore.dev/gwangmyeong/events" },
      { day:"12/19~27", title:"한강페스티벌 겨울 「봄ON한강」", place:"여의도한강공원 이벤트광장 (여의나루역)",
        time:"12/19~27 · 13:00~20:00 · 찹쌀떡 만들기 25~27일 15~17시", fee:"무료 · 예약 없이 입장",
        note:"단청 돔·루돌프 요트·8개 떡 디저트 팝업 마켓 · 우천 5mm·한파·대설 시 취소",
        url:"https://mediahub.seoul.go.kr/archives/2020324" },
      { day:"12/21~30", title:"듀오링고 국내 첫 팝업 「듀오마트 서울」 (실내)", place:"롯데월드몰 지하 1층 (잠실역)",
        time:"12/21~30 · 10:30~22:00 (입장 마감 21:30)", fee:"무료 · 당일 레슨 1개 완료 조건",
        note:"네이버 예약(ID당 2인)·현장 입장 · 서울 한정 굿즈 · 듀오의 비밀 · 럭키드로우 3회",
        url:"https://duomart.duolingo.com/seoul" },
      { day:"12/11~2027.1.31", title:"서울라이트 광화문 · 광화문 마켓 · 빛초롱축제 · DDP", place:"광화문광장 · 청계천 · 동대문디자인플라자",
        time:"매일 18:00~23:00 · 12/24~25는 DDP 23:00까지 연장", fee:"무료",
        note:"미디어파사드·15m 트리·스탬프 투어 회전목마 무료 · 한지 등·포켓몬·카카오프렌즈 빛 조형물",
        url:"https://news.seoul.go.kr/culture/archives/535691" },
      { day:"10/31~2027.1.3", title:"타임스퀘어 크리스마스 마을 (실내)", place:"영등포 타임스퀘어 1층 아트리움 (영등포역)",
        time:"10:30~22:00 · 12/25 캐럴 퍼레이드 · 리스 워크숍 주말·공휴일 13~19시(12/25까지)", fee:"무료",
        note:"대형 트리·포토존·주말마다 참여 브랜드가 바뀌는 마켓 · 실내라 한파에 좋아요",
        url:"https://seouldo.com/" },
      { day:"12/12~2027.1.10", title:"뮤지컬 「스크루지: 크리스마스의 기적」 (실내)", place:"소나무예술극장 (하안동 조일프라자 2층)",
        time:"토·일·공휴일 13:00 · 50분", fee:"전석 17,000원 · 전체 관람가",
        note:"디킨스 원작을 어린이 눈높이로 옮긴 뮤지컬",
        url:"https://thisweekend.events/districts/gyeonggi/%EA%B4%91%EB%AA%85%EC%8B%9C" },
      { day:"~12/27 (일)", title:"광명도서관 AI 창작 작품 전시 (실내)", place:"광명도서관 로비",
        time:"12/7~12/27 · 주말 09:00~17:00 (금요일 휴관)", fee:"무료",
        note:"태블릿 자동 순환 전시, 시나 그림 20점 · 소하어린이도서관은 주말 09:00~17:00",
        url:"http://www.gmilbo.co.kr/news/articleView.html?idxno=29944" }
    ],
    next:[
      { day:"오늘(12/21) 14:00 접수", title:"청계천박물관 「뚝딱뚝딱! 청계천 판잣집」", place:"청계천박물관 (서울시 공공서비스예약)",
        time:"12/21 14:00~2027.1.20 접수 · 1/12~21 화·수·목 10~12시·14~16시", fee:"무료 · 예비 초2~4학년 가족 · 회당 12가족",
        note:"대상 학년+보호자만 수업 참여 · 교구 1세트 · 주차 5분 150원 · 02-2286-3452",
        url:"https://yeyak.seoul.go.kr/" },
      { day:"12/22 (화) 10:00 접수", title:"서울역사박물관 「우리 가족 박물관 여행」", place:"서울역사박물관 (서울시 공공서비스예약)",
        time:"12/22 10:00~12/27 17:00 접수 · 1/5~8 1~8회차 · 오전 4~6학년·오후 1~3학년", fee:"무료 · 회당 15가족",
        note:"미취학(2027년 입학 예정 포함)·중고생 동반 불가 · 1가족 1회 · 02-724-0203",
        url:"https://yeyak.seoul.go.kr/" },
      { day:"12/22 (화)", title:"국립민속박물관 상설전시관 1·어린이박물관 재개관 (실내)", place:"국립민속박물관",
        time:"12/22 재개관 · 1/1·설·추석만 휴관 (12/28은 휴관)", fee:"무료",
        note:"어린이박물관도 함께 다시 열려요",
        url:"https://www.nfm.go.kr/" },
      { day:"12/24 (목)~2027.1.17", title:"죠죠의 기묘한 모험 팝업 (실내)", place:"0% SEOUL (마포구 월드컵북로2길 29)",
        time:"12/24~1/17 · 11:00~21:00", fee:"입장료·예약 방식 미공지 — 방문 전 공식 확인",
        note:"홍대 팝업 투어 코스 — 무직타이거(12/22~)·지구마불(12/24~27)·쿵야(12/25~1/7)",
        url:"https://blog.naver.com/ejoymom" },
      { day:"12/23 (수) 16:00까지", title:"한양도성박물관·동대문역사관 겨울방학 교육 5개", place:"한양도성박물관 · 동대문역사관",
        time:"1/6~2/4 · 수업 5개 · 회당 8~9팀", fee:"무료 · 예비 초2~6 · 보호자 포함 최대 4명",
        note:"모집 방법은 예약 화면에서 확인 · 서울시 문화뉴스 공지 참고",
        url:"https://news.seoul.go.kr/culture/archives/535636" },
      { day:"12/23 (수) 17:00 접수", title:"서울식물원 1월 어린이 자율감상 「마주 봄, 서로 봄」", place:"서울식물원 (서울시 공공서비스예약)",
        time:"12/23 17:00~2027.1.30 접수 · 2027.1.2~31 화~일 · 워크북 10:30~12:00·14:00~15:30", fee:"프로그램 무료 (온실·주제원 입장권 별도)",
        note:"초등 어린이 동반 가족 · 회차별 어린이 10명 · 하루 전 자정 마감 · 02-2104-9886",
        url:"https://yeyak.seoul.go.kr/" },
      { day:"12/28 (월) 10:00 접수 예정", title:"하안도서관 겨울방학 코딩 특강 3개", place:"광명시 하안도서관",
        time:"12/28 10:00 접수 예정 · 언플러그드 초1~2(1/11~14)·VR 초4~6(1/18~21)·엔트리 초3~5(2/1~4)", fee:"무료",
        note:"집계 사이트 기준이라 도서관 공지에서 일정·대상을 확인해 주세요",
        url:"https://gmlib.gm.go.kr/" },
      { day:"12/29 (화) 10:00 접수", title:"서울하수도과학관 2027 겨울방학 무료 교육", place:"서울하수도과학관 (서울시 공공서비스예약)",
        time:"12/29 10:00 접수 · 모두 안녕하수? 1/12~2/4 화·목 · 초등 2개 1/13~2/5 수·금", fee:"무료 · 2021년 이전 출생 유아 동반 / 초1~6",
        note:"'모두 안녕하수?'는 2021년 이전 출생만 대상(2022년생 제외) · 노쇼 시 60일 예약 제한 · 02-2211-2556",
        url:"https://sssmuseum.seoul.go.kr/portal/bbs/detailBBSArticle.do?nttId=972&bbsId=1000000046&goMenuNo=1100000491" },
      { day:"12/30 (수) 10:00 접수", title:"서울하수도과학관 추가 접수 — 미생물·물방울·주말 유아", place:"서울하수도과학관 (서울시 공공서비스예약)",
        time:"12/30 10:00 접수 · 내 손 안의 미생물 초3~6 · 물방울의 변신 초1~6 · 주말 모두 안녕하수? 1/23~3/27 토", fee:"무료",
        note:"회차·대상은 공지에서 확인 · 관람 09~17시 무료, 월·1/1 휴관",
        url:"https://sssmuseum.seoul.go.kr/" },
      { day:"2027.1.12·13 접수", title:"국립과천과학관 2027 겨울방학 특별교육", place:"국립과천과학관 교육관",
        time:"1기 1/19~22 · 2기 1/26~29 · 3기 2/2~4 · 오전 10~12시·오후 14~16시", fee:"1·2기 12만 원 · 3기 9만 원 (연간 20%·다자녀 10% 할인)",
        note:"예비 초2~3(2018~19년생)은 1·2기 신청 가능 · 연간회원 1/12 10시, 일반 1/13 10시 접수 · 02-3677-1367",
        url:"https://www.sciencecenter.go.kr/" },
      { day:"접수 중", title:"서대문자연사박물관 겨울학기 박물관교실", place:"서대문자연사박물관",
        time:"2027.1.16~2.21 · 90분 10:00·13:00·15:00", fee:"1인 16,000원 (연간 13,000원·서대문구민 연간 11,000원)",
        note:"유치부 2020년생·초1~6 · 12/15부터 수강일 이틀 전까지 접수 · 48시간 내 결제 · 02-330-8868",
        url:"https://namu.sdm.go.kr/web/main/main" },
      { day:"접수 중", title:"서울시립과학관 「내 손 안의 과학, 겨울을 담다」", place:"서울시립과학관",
        time:"12/19~2027.1.22 · 10:00~11:40 · 14:00~15:40", fee:"1인 10,000원 · 예비 초2 이상 · 가족 2인 이상",
        note:"회당 20명 · 12/11부터 선착순 접수 중 · 02-970-4581",
        url:"https://yeyak.seoul.go.kr/" },
      { day:"접수 중", title:"서울생활사박물관 어린이체험실 「옴팡」 — 5세 동생도 함께", place:"서울생활사박물관 (서울시 공공서비스예약)",
        time:"화~일 · 1회 09:40~11:40 · 2회 13:00~15:00 · 3회 15:30~17:30", fee:"무료 · 36개월 이상 유아~초등",
        note:"관람일 14일 전 9시~전날 23시 사전예약 · ID당 2~5명 · 현장 30명 · 02-3399-2900",
        url:"https://yeyak.seoul.go.kr/" },
      { day:"12/15~2027.2.26", title:"북서울미술관 「배낭 탐험가!」 — 5세 동생도 함께", place:"북서울미술관 (서울시립미술관)",
        time:"평일 10:30~12:30 · 13:30~16:30 (주말·공휴일 미운영)", fee:"무료 · 만 3세~초등 · 현장 접수",
        note:"보호자 신분증 지참 · 《권병준: 내 마음속에 너는》 연계 · 02-2124-5291",
        url:"https://sema.seoul.go.kr/" },
      { day:"12/18~2027.2.9", title:"서울광장 스케이트장 「서울 온 아이스」", place:"서울광장 (시청역 5번 출구)",
        time:"12/18~2027.2.9 · 일~목 10:00~21:30 · 금·토 10:00~다음 날 00:30 (12/24·31은 01:00까지)", fee:"1회 1시간 1,000원(장비 대여 포함)",
        note:"2020년생 및 이전 출생자부터 · 스케이트화 180mm부터 · 회차당 600명(온라인 300·현장 300)",
        url:"https://mediahub.seoul.go.kr/archives/2020384" },
      { day:"12/18~2027.2.14", title:"한강 뚝섬·여의도 눈썰매장", place:"뚝섬한강공원 · 여의도한강공원 수영장",
        time:"09:00~17:00 (12:00~12:45 정비)", fee:"1인 6,000원 · 36개월 미만 무료(탑승 불가)",
        note:"예약 없이 현장에서 타요 · 미세먼지 비상저감조치 시 운영 멈춤 · 올해 잠원은 미운영",
        url:"https://hangang.seoul.go.kr/www/contents/757.do?mid=50" },
      { day:"12/23 (수)~2027.1.31", title:"노원 화랑대 철도공원 눈썰매장", place:"화랑대 철도공원",
        time:"10:00~17:00 · 월 휴무", fee:"노원구민 무료 · 타 지역 2,000원",
        note:"올해는 눈 대신 90m 아이스 슬라이드예요 · 7세 미만은 보호자와 함께",
        url:"https://www.nowon.kr/" },
      { day:"12/12~2027.2.21", title:"서초 양재천 겨울눈놀이터", place:"양재천 수영장 자리",
        time:"10:00~17:00 (45분 타고 15분 쉼, 13~14시 정비)", fee:"서초구민 6,000원 · 타 지역 8,000원",
        note:"매주 월요일 휴무 · 12/24~27·1/1~3은 17:30~20:00 야간 연장 · 다둥이 1,000원 할인",
        url:"https://www.seocho.go.kr/" },
      { day:"12/24~27", title:"서울일러스트레이션페어 V.22 (동반 7세 이하 무료)", place:"코엑스 C홀",
        time:"12/24~27 · 10:00~18:00 (입장 마감 17:00)", fee:"성인 15,000원 · 청소년 9,000원 · 7세 이하 무료",
        note:"950여 작가·브랜드 · 평일·토·일 권종이 다르니 날짜 확인",
        url:"https://www.seoul.go.kr/" },
      { day:"12/24 (목)", title:"지구마불 사진전 · 12/25 쿵야 레스토랑즈 팝업", place:"홍대 스튜디오앱트 2층 · AK플라자 홍대 1층",
        time:"지구마불 12/24~27 11~22시 · 쿵야 12/25~1/7 (월~금 11~20시·주말 10:30~20시)", fee:"지구마불 1인 1음료 5,500원(선착순 100명 무료 음료) · 쿵야 입장료 미공지",
        note:"홍대 팝업 투어 — 무직타이거(12/22~)·죠죠(12/24~)·지구마불·쿵야",
        url:"https://www.seoul.go.kr/" },
      { day:"11/7~2027.2.28", title:"기획전 「비닐 리;뷰」 (광명업사이클아트센터)", place:"광명업사이클아트센터",
        time:"관람해설 11:00·14:00·15:00·16:00", fee:"무료",
        note:"단체관람은 홈페이지 신청 필수 · 분리배출·재활용 이야기라 아이와 보기 좋아요",
        url:"https://upcycle.gm.go.kr/exhbtn/info.do?exhbtnSn=2611060001&key=2401110034" }
    ],
    health:[
      { who:"만 4세", t:"영유아 건강검진 7차 — 12월 중 · 병원 미정",
        d:"생후 54~60개월 대상 · 12월이 10일 남았어요 — 문진표·발달선별검사(K-DST)는 건강in 앱에서 미리 작성해 두면 빨라요. 구강검진은 54~65개월" },
      { who:"만 4세", t:"4~6세 추가접종 3종 확인",
        d:"DTaP 5차 · 폴리오 4차 · MMR 2차 (일본뇌염 불활성화 4차는 만 6세)" },
      { who:"초등 저학년", t:"학생 구강검진",
        d:"구강검진은 초등 전 학년 대상 · 학교가 안내한 기간·기관에서 (일반 건강검진은 초1·4학년)" },
      { who:"두 아이", t:"인플루엔자 무료접종 — 유행 계속",
        d:"생후 6개월~14세 · 2027년 4월 30일까지 무료 · 방학 전에 맞추면 겨울 유행을 넘기기 좋아요" }
    ],
    events:[
      { name:"한성백제박물관 재개관 · 《다시, 한성》", prize:"12/22 16시~ · 송파구 · 상설전시실 무료 · 월·1/1 휴관" },
      { name:"무직타이거 팝업 「뚱랑이의 사랑 뜨개공방」", prize:"12/22~1/24 · 상상마당 홍대 · 무료 · 예약 없이" },
      { name:"광명시영유아과학체험센터 「크리스마스, 빛으로 놀다!」", prize:"12/24~25 · 소하동 · 사전예약 우선 · 드레스코드 화이트" },
      { name:"서울식물원 야간개장", prize:"12/24~27 18:30~20:30 · 5,000원 · 36개월 미만 무료" },
      { name:"로맨틱 한강 크리스마스 마켓 · 한강플플 캔디케인", prize:"12/18~27 · 무료 · 마켓 12/24~27 13~21시" },
      { name:"서울광장 스케이트장 · 한강 뚝섬·여의도 눈썰매장", prize:"스케이트 1,000원(~2/9) · 눈썰매 6,000원(~2/14)" },
      { name:"몬치치 해피 윈터 (성수)", prize:"12/25~1/17 · 무료 · 현장 선착순" },
      { name:"타임스퀘어 크리스마스 마을 · 서울시청 산타마을", prize:"~1/3 · ~12/31 · 무료 실내" },
      { name:"서울라이트 광화문 · 청계천 빛초롱축제 · DDP", prize:"12/11~1/31 · 무료 · 매일 18시부터" },
      { name:"서울식물원 1월 어린이 자율감상 접수", prize:"12/23 17:00 · 무료 · 초등 동반 가족" },
      { name:"국립과천과학관 겨울방학 특별교육 접수", prize:"1/12 연간회원·1/13 일반 10:00 · 예비 초2~3 대상" }
    ]
  },

  // 아침 브리핑 (증시 · 날씨)
  morning: {
    asOf:"12.21 08:20",
    marketDate:"2026-12-18",
    marketDesc:"S&P 500 +1.46% · 나스닥 +1.92% — 뉴욕 12/18(금) 종가(주말 휴장, 12/21(월) 개장 전). 다우도 +1.23%(+600.84p) 49,574.63으로 3거래일 연속 올랐고 S&P 500은 7,301.33으로 3일간 5.9% 올라 2025년 4월 말 이후 가장 큰 3일 상승폭이었어요. 오늘 밤 뉴욕 개장 전까지는 이 종가가 기준이에요",
    market: [
      { name:"S&P 500", value:"7,301.33", chg:1.46 },
      { name:"나스닥",   value:"24,888.18", chg:1.92 }
    ],
    weather: {
      place:"광명 오늘 날씨",
      now:"-6°", cond:"흐림", feels:"체감 -6°", high:"3°", low:"-8°",
      wind:"남 5km/h", rain:"강수확률 48% · 오후 4시경 눈발 35% · 내일(12/22)은 흐림 0%, -1~6°",
      pm10:{ v:44, g:"보통" }, pm25:{ v:23, g:"보통" }, station:"소하동 측정소 · 08:00"
    }
  },

  // 열린 할 일
  todos: [
    { t:"오늘 쇼츠 2편·인스타 릴스 발행", d:"쇼츠 '니트 보풀' 08:30·'호프 다이아몬드' 13:00, 인스타 '겨울 저온화상 5가지' 19:00 모두 승인 대기 중이에요 — 승인해 주시면 예약 업로드할게요" },
    { t:"블로그 원고 18편 발행", d:"오늘 4편(비대면 진료·백지영/정석원·홍대 새 팝업 4곳·한성백제박물관 재개관) + 12/20 쇼핑 커넥트 1편 + 12/19 4편 + 12/18 5편 + 12/14 4편이 안 올라가 18편이 쌓였어요. 어제(12/20) 원고 4편은 낮에 발행됐어요" },
    { t:"미게시 콘텐츠 정리", d:"12/20 쇼츠 2편과 12/18 쇼츠 2편, 12/16·12/18·12/20 인스타 릴스는 승인 답이 없어 올라가지 않았어요 — 늦게라도 올릴지 알려 주세요" },
    { t:"둘째 7차 영유아검진", d:"12월 중 예약 — 12월이 10일 남았어요. 문진표·K-DST는 건강in에서 미리 작성해 두면 빨라요. 검진할 병원만 알려 주세요" },
    { t:"치앙마이 한 달 살기 준비", d:"TDAC 1/6 09:00 접수 예약 · 학교 등록 회신 15일째·트래블로그 공항 픽업 회신 12일째 대기, 데이케어 위치·하원 시간 남음" },
    { t:"속초 겨울 여행", d:"체스터톤스 속초로 정했고 차로 8~14분 동선까지 봤어요 — 몇 박·며칠인지 알려 주시면 예약을 진행할게요" },
    { t:"자동차보험 만기 확인", d:"12/23(수) 단기 자동차보험과 1/6 KB 자동차보험 만기가 다가와요 — 치앙마이 출국(1/8) 전에 갱신 견적 비교가 필요해요" },
    { t:"갤럭시 S26 울트라 시세", d:"12/20 SKT 기기변경 42만 원 알림으로 기준선(42만 원 이하)에 닿았고 바른마켓은 550,000원이에요 — 방문·개통 여부는 젬마님 결정" },
    { t:"공모전 발표 대기", d:"단종문화제 12/24 1차 발표 · 세종사이버대 'AI 불씨' 12/26 본선 발표(최종 2027-01-23, 그 전엔 비공개)" },
    { t:"쇼츠 노출 이상 3편", d:"12/5 '1518 춤' 4회 · 12/14 '디아틀로프' 82회 · 12/17 '싱크대 트랩' 3회 — 16일째 그대로예요. 재업로드할지 내릴지 정해 주세요" },
    { t:"체험단 결과 확인", d:"링블·스타일씨 10건 발표가 지났는데 결과를 못 봤어요 · 네이처커넥트 로보킬 리뷰는 사진 10장과 발행만 남았어요 (닥터크롬셀 후기는 12/19 발행)" },
    { t:"경기지역화폐 약관 개정", d:"2027-01-01 시행 · 거부 의사는 12/31까지 고객센터 접수" },
    { t:"설문 패널 정리 마무리", d:"라쿠텐 인사이트 고객센터 문의·한국갤럽 비밀번호, 탈퇴한 곳의 로그인 삭제가 남았어요" },
    { t:"네이버 로그인 차단", d:"경품 4건(정원문화힐링센터 12/21·밀양시 12/22·문체부 12/23·신한 SOL 12/25)은 폰에서 직접 응모해 주셔야 해요 — 정원문화힐링센터는 오늘까지예요. 블로그 임시저장 계획도 네이버 로그인이 풀려야 해요" },
    { t:"네이버페이 후기 사진 4건 · 올리브영 한달사용리뷰", d:"네이버페이 후기 사진·영상 4건(750원)과 올리브영 듀댑 팩클렌저 한달사용리뷰 1건(500P)은 한 줄 소감·사진을 주시면 바로 등록할게요" },
    { t:"보험 안내 확인", d:"메리츠화재 계약관리 안내문(PDF 잠금)과 KB 자동차보험 만기(1/6) 안내를 열어 볼지 알려 주세요" }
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
