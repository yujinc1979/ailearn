// 나만의 AI 학습 사이트 — 공통 샘플 데이터와 복습 로직
// 실제 사이트에서는 기록 1개 = 파일 1개(Markdown/JSON)로 저장하고,
// 요약·개념·퀴즈는 Claude Code로 미리 만들어 넣습니다.

window.AREAS = [
  { id: "book",    name: "독서",         color: "#8250df", icon: "책" },
  { id: "content", name: "콘텐츠",       color: "#0969da", icon: "영상" },
  { id: "lang",    name: "외국어",       color: "#1a7f37", icon: "Aa" },
  { id: "code",    name: "코딩·IT",      color: "#bf3989", icon: "</>" },
  { id: "cert",    name: "자격증·시험",  color: "#bc4c00", icon: "시험" },
  { id: "hobby",   name: "취미·생활기술", color: "#9a6700", icon: "취미" }
];

window.ITEMS = [
  {
    id: "atomic-habits", area: "book", title: "아주 작은 습관의 힘", by: "제임스 클리어",
    status: "완료", rating: 5, date: "2026-12-14", tags: ["습관", "자기계발", "시스템"],
    memo: "목표보다 시스템. 1%씩 나아지면 1년 뒤 37배. 습관은 '정체성'에서 시작한다는 말이 가장 와닿았다.",
    summary: ["목표가 아니라 매일 반복하는 시스템이 결과를 만든다.", "좋은 습관은 분명하게·매력적으로·쉽게·만족스럽게 설계한다.", "'나는 ~하는 사람이다'라는 정체성이 습관을 오래 가게 한다."],
    concepts: ["1% 법칙", "습관 쌓기", "정체성 기반 습관", "2분 규칙"],
    apply: "아침 커피를 내린 뒤 바로 단어 5개 복습하기(습관 쌓기).",
    quiz: [
      { q: "새 습관을 시작할 때 '2분 안에 끝낼 수 있을 만큼' 작게 만들라는 원칙은?", choices: ["1% 법칙", "2분 규칙", "습관 쌓기", "환경 설계"], answer: 1, explain: "시작의 문턱을 낮추는 것이 핵심이에요." },
      { q: "이 책이 습관 변화의 가장 깊은 층위로 꼽은 것은?", choices: ["결과", "과정", "정체성", "보상"], answer: 2, explain: "결과·과정보다 '어떤 사람이 되고 싶은가'가 가장 깊은 층위예요." }
    ]
  },
  {
    id: "sapiens", area: "book", title: "사피엔스", by: "유발 하라리",
    status: "읽는 중", rating: 4, date: "2026-12-18", tags: ["역사", "인류", "협력"],
    memo: "인간이 대규모로 협력할 수 있었던 이유는 '허구를 함께 믿는 능력'. 돈·국가·회사도 공통의 이야기.",
    summary: ["인지혁명으로 사피엔스는 허구를 말하고 믿게 되었다.", "공통의 이야기 덕분에 낯선 사람 수천 명과도 협력할 수 있다.", "농업혁명은 개인의 삶을 꼭 행복하게 만들지는 않았다."],
    concepts: ["인지혁명", "상상의 질서", "농업혁명"],
    apply: "회사·돈처럼 당연하게 여기는 것을 '공통의 이야기'로 다시 보기.",
    quiz: [
      { q: "저자가 말한 사피엔스 대규모 협력의 비결은?", choices: ["큰 뇌", "불의 사용", "허구를 함께 믿는 능력", "농업"], answer: 2, explain: "신화·국가·돈 같은 공통의 허구가 협력을 가능하게 했어요." }
    ]
  },
  {
    id: "ai-agents-talk", area: "content", title: "AI 에이전트는 어떻게 일하는가", by: "유튜브 강연 · 42분",
    status: "완료", rating: 4, date: "2026-12-16", tags: ["AI", "에이전트", "자동화"],
    memo: "에이전트 = 모델 + 도구 + 반복 루프. 작업을 쪼개고 결과를 스스로 확인하는 게 중요.",
    summary: ["에이전트는 모델이 도구를 쓰며 목표를 향해 반복 실행하는 구조다.", "큰 일을 작은 단계로 쪼개고, 각 단계의 결과를 검증한다.", "사람은 목표 설정과 최종 확인에 집중하게 된다."],
    concepts: ["도구 사용", "작업 분해", "자기 검증"],
    apply: "내 학습 사이트의 요약·퀴즈 만들기를 Claude Code 작업으로 정리해 두기.",
    quiz: [
      { q: "강연에서 말한 에이전트의 세 요소가 아닌 것은?", choices: ["모델", "도구", "반복 루프", "데이터센터"], answer: 3, explain: "모델 + 도구 + 반복 루프가 기본 구조예요." }
    ]
  },
  {
    id: "eng-phrasal", area: "lang", title: "영어 구동사 20개", by: "단어장 · 영어",
    status: "진행 중", rating: 0, date: "2026-12-19", tags: ["영어", "구동사", "회화"],
    memo: "회의에서 자주 쓰는 구동사 위주로. figure out, follow up, carry on…",
    summary: ["figure out — 알아내다, 이해하다", "follow up — 후속 조치하다", "put off — 미루다"],
    concepts: ["figure out", "follow up", "put off", "come up with"],
    apply: "오늘 업무 메일 하나에 follow up을 써 보기.",
    examples: ["Let me figure out why the page is broken.", "I'll follow up with you tomorrow.", "Don't put off your review until Friday."],
    quiz: [
      { q: "'미루다'에 해당하는 구동사는?", choices: ["put off", "put on", "take off", "carry on"], answer: 0, explain: "put off = postpone." },
      { q: "'좋은 아이디어를 생각해 내다'는?", choices: ["come across", "come up with", "come down", "come over"], answer: 1, explain: "come up with an idea." }
    ]
  },
  {
    id: "js-async", area: "code", title: "자바스크립트 async / await", by: "개념 노트 · 실습",
    status: "완료", rating: 4, date: "2026-12-12", tags: ["JavaScript", "비동기", "웹"],
    memo: "fetch는 Promise를 돌려준다. await는 async 함수 안에서만. 에러는 try/catch로.",
    summary: ["async 함수는 항상 Promise를 반환한다.", "await는 Promise가 끝날 때까지 그 함수 안에서만 기다린다.", "실패는 try/catch로 잡아 사용자에게 안내한다."],
    concepts: ["Promise", "async", "await", "try/catch"],
    apply: "학습 사이트에서 JSON 기록 파일을 fetch로 불러오기.",
    code: "async function loadNotes() {\n  try {\n    const res = await fetch('notes.json');\n    return await res.json();\n  } catch (e) {\n    console.error('불러오기 실패', e);\n  }\n}",
    quiz: [
      { q: "async 함수가 항상 반환하는 것은?", choices: ["undefined", "Promise", "배열", "문자열"], answer: 1, explain: "return 값이 무엇이든 Promise로 감싸져 반환돼요." }
    ]
  },
  {
    id: "info-cert-db", area: "cert", title: "정보처리기사 · 데이터베이스", by: "필기 3과목",
    status: "진행 중", rating: 0, date: "2026-12-20", tags: ["정보처리기사", "DB", "정규화"],
    memo: "정규화 1NF~BCNF 헷갈림. 오답: 이행적 함수 종속 제거는 3NF.", dday: "2027-03-07",
    summary: ["1NF: 모든 값이 원자값", "2NF: 부분 함수 종속 제거", "3NF: 이행적 함수 종속 제거"],
    concepts: ["정규화", "함수 종속", "트랜잭션 ACID"],
    apply: "매일 저녁 오답 노트 3문제 다시 풀기.",
    quiz: [
      { q: "이행적 함수 종속을 제거하는 정규형은?", choices: ["1NF", "2NF", "3NF", "BCNF"], answer: 2, explain: "A→B, B→C일 때 A→C를 없애는 단계가 3NF예요." },
      { q: "트랜잭션 ACID의 'I'는?", choices: ["Integrity", "Isolation", "Index", "Identity"], answer: 1, explain: "Isolation(고립성)." }
    ]
  },
  {
    id: "guitar-chords", area: "hobby", title: "통기타 기본 코드 C·G·Am·F", by: "연습 계획 · 4주",
    status: "진행 중", rating: 0, date: "2026-12-17", tags: ["기타", "음악", "연습"],
    memo: "F코드 바레가 아직 소리가 안 남. 하루 15분, 코드 전환 연습 위주.",
    summary: ["1주: C·G 전환 1분에 30회", "2주: Am 추가, 스트로크 패턴 1개", "3~4주: F 코드와 간단한 곡 한 곡 완주"],
    concepts: ["코드 전환", "스트로크", "바레 코드"],
    apply: "메트로놈 60bpm으로 C→G 전환 매일 5분.",
    checklist: [{ t: "C·G 전환 30회/분", done: true }, { t: "Am 코드 깨끗한 소리", done: true }, { t: "F 코드 바레", done: false }, { t: "곡 한 곡 완주", done: false }],
    quiz: [
      { q: "검지로 여러 줄을 한꺼번에 누르는 코드 주법은?", choices: ["아르페지오", "바레", "해머링", "슬라이드"], answer: 1, explain: "F 코드가 대표적인 바레 코드예요." }
    ]
  },
  {
    id: "money-podcast", area: "content", title: "사회초년생 돈 공부 팟캐스트", by: "팟캐스트 · 3화",
    status: "완료", rating: 3, date: "2026-12-10", tags: ["재테크", "경제", "팟캐스트"],
    memo: "비상금 먼저, 그다음 자동이체. 복리는 시간이 무기.",
    summary: ["생활비 3~6개월치 비상금을 먼저 만든다.", "월급날 자동이체로 저축을 먼저 뗀다.", "복리 효과는 일찍 시작할수록 커진다."],
    concepts: ["비상금", "선저축 후지출", "복리"],
    apply: "월급날 다음날로 자동이체 날짜 옮기기.",
    quiz: [
      { q: "팟캐스트에서 가장 먼저 하라고 한 것은?", choices: ["주식 투자", "비상금 마련", "대출 상환", "보험 가입"], answer: 1, explain: "생활비 3~6개월치 비상금이 먼저예요." }
    ]
  }
];

window.GOALS = [
  { area: "cert", title: "정보처리기사 필기 합격", due: "2027-03-07", weeks: [
    { w: "1–2주", t: "데이터베이스 정규화·SQL", done: true },
    { w: "3–4주", t: "소프트웨어 설계·개발", done: false },
    { w: "5–6주", t: "프로그래밍 언어 활용", done: false },
    { w: "7–8주", t: "기출 5회분 + 오답 정리", done: false }] },
  { area: "lang", title: "영어 회의에서 3분 말하기", due: "2027-02-28", weeks: [
    { w: "1주", t: "구동사 20개 익히기", done: true },
    { w: "2주", t: "회의 표현 30개 + 예문", done: true },
    { w: "3주", t: "AI 첨삭으로 자기소개 쓰기", done: false },
    { w: "4주", t: "녹음해서 3분 말하기", done: false }] },
  { area: "book", title: "올해 책 12권 읽기", due: "2026-12-31", weeks: [
    { w: "1–9월", t: "9권 완독", done: true },
    { w: "10–11월", t: "2권 완독", done: true },
    { w: "12월", t: "사피엔스 완독", done: false }] }
];

// 최근 35일 학습 기록(분). 샘플용으로 일정하게 만들어 둡니다.
window.STUDY_LOG = (function () {
  var out = [], base = new Date("2026-12-21");
  var pattern = [30, 45, 0, 20, 60, 15, 40, 35, 0, 25, 50, 30, 10, 45, 0, 30, 55, 20, 40, 0, 35, 25, 60, 30, 15, 0, 45, 50, 20, 35, 40, 0, 30, 45, 25];
  var areas = ["book", "lang", "code", "cert", "content", "hobby"];
  for (var i = 34; i >= 0; i--) {
    var d = new Date(base); d.setDate(base.getDate() - i);
    var m = pattern[34 - i];
    out.push({ date: d.toISOString().slice(0, 10), minutes: m, area: areas[i % areas.length] });
  }
  return out;
})();

// ===== 공통 도우미 =====
window.LEARN = (function () {
  var KEY = "ailearn-review-v1";
  var INTERVALS = [1, 3, 7]; // 맞히면 1일 → 3일 → 7일 뒤 다시
  var TODAY = new Date().toISOString().slice(0, 10);

  function area(id) { return AREAS.find(function (a) { return a.id === id; }); }
  function item(id) { return ITEMS.find(function (x) { return x.id === id; }); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function addDays(n) { var d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }

  // 모든 퀴즈를 카드로 펼친 목록
  function allCards() {
    var cards = [];
    ITEMS.forEach(function (it) {
      it.quiz.forEach(function (q, i) { cards.push(Object.assign({ cid: it.id + "#" + i, item: it }, q)); });
    });
    return cards;
  }
  function dueCards(areaId) {
    var s = load();
    return allCards().filter(function (c) {
      if (areaId && c.item.area !== areaId) return false;
      var st = s[c.cid];
      return !st || st.due <= TODAY;
    });
  }
  // 정답이면 다음 간격으로, 오답이면 내일 다시
  function grade(cid, correct) {
    var s = load(), st = s[cid] || { step: -1 };
    if (correct) { st.step = Math.min(st.step + 1, INTERVALS.length - 1); st.due = addDays(INTERVALS[st.step]); }
    else { st.step = -1; st.due = addDays(1); }
    st.last = correct; s[cid] = st; save(s);
    return st;
  }
  function reset() { localStorage.removeItem(KEY); }
  function streak() {
    var n = 0;
    for (var i = STUDY_LOG.length - 1; i >= 0; i--) { if (STUDY_LOG[i].minutes > 0) n++; else break; }
    return n;
  }
  function goalPct(g) { return Math.round(g.weeks.filter(function (w) { return w.done; }).length / g.weeks.length * 100); }
  function ddays(dateStr) { return Math.ceil((new Date(dateStr) - new Date(TODAY)) / 86400000); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function minutesByArea() {
    var m = {}; AREAS.forEach(function (a) { m[a.id] = 0; });
    STUDY_LOG.forEach(function (l) { m[l.area] += l.minutes; });
    return m;
  }

  return { area: area, item: item, allCards: allCards, dueCards: dueCards, grade: grade, reset: reset,
    streak: streak, goalPct: goalPct, ddays: ddays, esc: esc, minutesByArea: minutesByArea, INTERVALS: INTERVALS };
})();
