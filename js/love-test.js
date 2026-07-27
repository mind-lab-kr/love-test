/* ==========================================================
   나의 연애 스타일 테스트 로직
   (기본결과+광고 → 심층결과 2단계 결과 공개 구조)
   ========================================================== */

// ---------- 결과 공유 링크의 기준 주소 ----------
// 어떤 주소로 접속했든, 공유 링크는 항상 이 고정 주소를 기준으로 생성됩니다.
const SHARE_BASE_URL = "https://mind-lab-kr.github.io/love-test/";

// ---------- 쿠팡 파트너스 링크 (순차 순환용) ----------
// 화면에는 순환 관련 표시를 하지 않고, 내부적으로만 1→2→3→1 순서로 사용합니다.
const COUPANG_LINKS = [
  "https://link.coupang.com/a/fJq2DcObUy",
  "https://link.coupang.com/a/fJq3CJM15E",
  "https://link.coupang.com/a/fJq4TR1VKK"
];

// ---------- 결과 유형 데이터 ----------
const RESULT_TYPES = {
  direct: {
    key: "direct",
    emoji: "🚀",
    tag: "스트레이트형",
    title: "고민 없이 돌진하는 직진형 연애",
    basicDesc: [
      "당신은 마음이 가면 주저 없이 표현하는 '직진형' 연인이에요.",
      "좋아하는 감정을 숨기지 않고, 확신이 서면 곧바로 행동으로 옮기는 스타일이죠."
    ],
    stats: { 표현력: 95, 배려심: 55, 밀당력: 15, 로맨틱함: 50, 자유로움: 40, 애틋함: 60 },
    coupang: {
      itemEmoji: "💐",
      itemDesc: "확실한 마음을 전하고 싶은 당신을 위한 표현 아이템"
    },
    deep: {
      personality: [
        "당신은 감정을 숨기지 않고 솔직하게 드러내는 사람입니다. '좋으면 좋다, 싫으면 싫다'가 명확해서 상대방이 당신의 마음을 헷갈릴 일이 거의 없어요.",
        "망설임보다 행동이 앞서는 타입이라, 연애 초반 진행 속도가 빠른 편입니다."
      ],
      strengths: ["솔직하고 확실한 애정 표현", "빠른 관계 발전과 추진력", "상대를 궁금하게 만들지 않는 명확함"],
      weaknesses: ["너무 빠른 속도에 상대가 부담을 느낄 수 있음", "밀당 없는 관계에 상대가 심심함을 느낄 수 있음", "거절을 두려워하지 않아 성급해 보일 때도 있음"],
      idealPartner: "당신의 직진을 부담스러워하지 않고 편안하게 받아주는 '순정형'과 특히 잘 맞아요.",
      bestMatch: "순정형과 만나면 서로의 확실한 마음이 통해 안정적이고 깊은 관계로 이어집니다.",
      advice: "속도만큼 상대의 타이밍도 살펴보세요. 가끔은 한 발 물러나 기다려주는 여유도 매력이 됩니다."
    }
  },
  pushpull: {
    key: "pushpull",
    emoji: "🎣",
    tag: "전략가형",
    title: "애태우는 매력의 밀당형 연애",
    basicDesc: [
      "당신은 마음을 다 보여주지 않고 적당한 긴장감을 유지하는 '밀당형' 연인이에요.",
      "너무 쉽게 다가가기보단, 상대가 궁금해할 여지를 남겨두는 연애 고수 스타일입니다."
    ],
    stats: { 표현력: 40, 배려심: 55, 밀당력: 95, 로맨틱함: 50, 자유로움: 60, 애틋함: 45 },
    coupang: {
      itemEmoji: "🎯",
      itemDesc: "밀고 당기는 연애 고수를 위한 센스있는 데이트 아이템"
    },
    deep: {
      personality: [
        "당신은 감정을 다 드러내기보다 적절히 조절하며 관계의 온도를 스스로 컨트롤합니다.",
        "상대의 마음을 살피는 눈치가 빠르고, 관계의 주도권을 은근히 쥐고 가는 스타일이에요."
      ],
      strengths: ["관계에 긴장감과 설렘을 유지하는 능력", "감정에 휘둘리지 않는 여유", "상황을 읽는 빠른 눈치"],
      weaknesses: ["상대가 진심을 오해하고 지칠 수 있음", "너무 계산적으로 보일 때가 있음", "진심을 표현할 타이밍을 놓치기도 함"],
      idealPartner: "당신의 밀당을 여유롭게 받아주는 '자유형'과 특히 잘 맞아요.",
      bestMatch: "직진형과 만나면 상대의 솔직함이 당신의 밀당을 부드럽게 풀어주는 좋은 조합이 됩니다.",
      advice: "가끔은 밀당을 내려놓고 진심을 그대로 보여주는 것도 관계를 더 깊게 만든다는 걸 기억하세요."
    }
  },
  tsundere: {
    key: "tsundere",
    emoji: "😤",
    tag: "반전매력형",
    title: "무심한 듯 다정한 츤데레형 연애",
    basicDesc: [
      "당신은 겉으로는 무심하고 새침해 보이지만, 속으로는 누구보다 다정한 '츤데레형' 연인이에요.",
      "챙겨주고 싶으면서도 괜히 툴툴대는, 반전 매력이 넘치는 스타일입니다."
    ],
    stats: { 표현력: 30, 배려심: 80, 밀당력: 65, 로맨틱함: 40, 자유로움: 50, 애틋함: 85 },
    coupang: {
      itemEmoji: "🐹",
      itemDesc: "겉바속촉 매력 넘치는 당신을 위한 귀여운 아이템"
    },
    deep: {
      personality: [
        "당신은 좋아하는 마음을 직접 말하기 쑥스러워 장난이나 무뚝뚝한 말투로 감춥니다.",
        "하지만 상대가 힘들어할 때는 누구보다 먼저 나서서 챙기는 다정한 면을 갖고 있어요."
      ],
      strengths: ["예상치 못한 순간의 다정함으로 주는 반전 매력", "속은 따뜻하고 배려심이 깊음", "쉽게 마음을 주지 않는 신중함"],
      weaknesses: ["마음을 오해받기 쉬움", "솔직한 표현에 서툴러 다툼이 생기기도 함", "자존심 때문에 먼저 사과하기 어려워함"],
      idealPartner: "당신의 진심을 먼저 알아채고 다가와주는 '순정형'과 특히 잘 맞아요.",
      bestMatch: "순정형과 만나면 당신의 무심함도 다정하게 받아주는 편안한 관계가 됩니다.",
      advice: "가끔은 솔직하게 '고마워', '좋아해'라고 말해보세요. 생각보다 관계가 훨씬 편해질 거예요."
    }
  },
  devoted: {
    key: "devoted",
    emoji: "💌",
    tag: "헌신형",
    title: "한 사람만 바라보는 순정형 연애",
    basicDesc: [
      "당신은 한 번 마음을 주면 끝까지 진심으로 아끼는 '순정형' 연인이에요.",
      "표현이 많지 않아도, 꾸준하고 변함없는 사랑으로 상대에게 믿음을 주는 스타일입니다."
    ],
    stats: { 표현력: 55, 배려심: 95, 밀당력: 20, 로맨틱함: 65, 자유로움: 35, 애틋함: 90 },
    coupang: {
      itemEmoji: "💞",
      itemDesc: "변함없는 진심을 전하고 싶은 당신을 위한 커플 아이템"
    },
    deep: {
      personality: [
        "당신은 한번 좋아하게 되면 쉽게 마음이 변하지 않고, 상대를 향한 애정을 꾸준히 지켜갑니다.",
        "화려한 이벤트보다 일상의 작은 배려로 사랑을 표현하는 걸 더 좋아해요."
      ],
      strengths: ["변함없는 믿음과 신뢰", "상대를 세심하게 챙기는 배려심", "관계를 안정적으로 이끄는 힘"],
      weaknesses: ["자신의 마음을 참고 희생하는 경우가 많음", "상대에게 지나치게 맞춰주다 지칠 수 있음", "관계가 익숙해지면 표현이 줄어들 수 있음"],
      idealPartner: "당신의 진심을 알아주고 표현으로 되돌려주는 '직진형'과 특히 잘 맞아요.",
      bestMatch: "직진형과 만나면 서로의 확실한 마음이 통해 안정적이고 깊은 관계로 이어집니다.",
      advice: "상대만 챙기다 보면 정작 자신의 마음은 놓치기 쉬워요. 나의 감정도 솔직하게 표현하는 연습을 해보세요."
    }
  },
  free: {
    key: "free",
    emoji: "🦋",
    tag: "자유로운형",
    title: "얽매이지 않는 자유형 연애",
    basicDesc: [
      "당신은 서로의 공간과 자유를 존중하는 '자유형' 연인이에요.",
      "연애 중에도 나만의 시간과 취향을 지키며, 부담 없는 편안한 관계를 추구하는 스타일입니다."
    ],
    stats: { 표현력: 50, 배려심: 55, 밀당력: 45, 로맨틱함: 35, 자유로움: 95, 애틋함: 50 },
    coupang: {
      itemEmoji: "🧳",
      itemDesc: "자유로운 당신에게 어울리는 가벼운 데이트 아이템"
    },
    deep: {
      personality: [
        "당신은 연애를 하면서도 자기만의 삶의 리듬을 잃지 않으려 합니다.",
        "집착이나 구속보다는 신뢰를 바탕으로 한 여유로운 관계를 선호해요."
      ],
      strengths: ["서로에게 숨 쉴 틈을 주는 성숙한 연애관", "불필요한 다툼이 적음", "독립적이고 안정된 정서"],
      weaknesses: ["상대가 무심하다고 느낄 수 있음", "애정 표현이 부족해 오해를 살 수 있음", "관계에 소홀해 보일 때가 있음"],
      idealPartner: "당신의 자유를 존중해주면서도 가끔 다정하게 다가와주는 '밀당형'과 특히 잘 맞아요.",
      bestMatch: "밀당형과 만나면 서로 적당한 거리감 속에서도 편안한 균형을 이루는 관계가 됩니다.",
      advice: "자유도 좋지만, 가끔은 먼저 다가가 애정을 표현하는 것도 관계를 더 단단하게 만들어줘요."
    }
  },
  romantic: {
    key: "romantic",
    emoji: "🌹",
    tag: "이벤트형",
    title: "매일이 설레는 로맨티스트형 연애",
    basicDesc: [
      "당신은 사랑을 특별하게 만드는 '로맨티스트형' 연인이에요.",
      "기념일과 이벤트를 세심하게 준비하며, 연애 자체를 설레는 이야기로 만들어가는 스타일입니다."
    ],
    stats: { 표현력: 80, 배려심: 70, 밀당력: 30, 로맨틱함: 95, 자유로움: 45, 애틋함: 75 },
    coupang: {
      itemEmoji: "🎁",
      itemDesc: "특별한 순간을 만들고 싶은 당신을 위한 이벤트 아이템"
    },
    deep: {
      personality: [
        "당신은 사랑을 표현하는 데 있어 정성과 디테일을 중요하게 생각합니다.",
        "작은 기념일도 그냥 넘기지 않고, 특별한 순간으로 만들어내는 감성이 풍부한 사람이에요."
      ],
      strengths: ["세심하고 감성적인 애정 표현", "관계에 활력과 설렘을 더하는 능력", "상대를 향한 진심 담긴 정성"],
      weaknesses: ["기대만큼 반응이 없으면 서운함이 클 수 있음", "이벤트에 대한 부담이 클 수 있음", "일상보다 특별함에 집중해 소소한 순간을 놓칠 수 있음"],
      idealPartner: "당신의 정성을 알아주고 함께 즐기는 '순정형'과 특히 잘 맞아요.",
      bestMatch: "순정형과 만나면 당신의 이벤트와 그의 꾸준함이 만나 오래도록 설레는 관계가 됩니다.",
      advice: "특별한 이벤트만큼, 평범한 하루도 사랑으로 채워보세요. 그 속에 진짜 로맨스가 있어요."
    }
  }
};

// ---------- 질문 데이터 ----------
// value: RESULT_TYPES의 key
const QUESTIONS = [
  {
    q: "짝사랑 상대가 생기면 당신은?",
    options: [
      { text: "고민 없이 바로 마음을 표현한다", value: "direct" },
      { text: "관심 있는 듯 없는 듯 티를 낸다", value: "pushpull" },
      { text: "괜히 더 무심하게 행동해버린다", value: "tsundere" },
      { text: "상대가 좋아하는 게 뭔지부터 조용히 알아본다", value: "devoted" }
    ]
  },
  {
    q: "썸 타는 상대와의 연락 스타일은?",
    options: [
      { text: "답장 타이밍을 은근히 조절한다", value: "pushpull" },
      { text: "보고 싶어도 먼저 연락은 잘 안 한다", value: "tsundere" },
      { text: "매일 안부를 묻고 챙긴다", value: "devoted" },
      { text: "생각날 때만 편하게 연락한다", value: "free" }
    ]
  },
  {
    q: "데이트 장소를 정할 때 당신은?",
    options: [
      { text: "아무데나 좋다면서 은근히 원하는 곳으로 유도한다", value: "tsundere" },
      { text: "상대가 좋아할 만한 곳으로 맞춰준다", value: "devoted" },
      { text: "즉흥적으로 발길 닿는 대로 정한다", value: "free" },
      { text: "분위기 좋은 곳을 미리 예약해둔다", value: "romantic" }
    ]
  },
  {
    q: "연인이 바쁘다며 연락이 뜸해지면?",
    options: [
      { text: "무슨 일 있는지 걱정하며 먼저 연락한다", value: "devoted" },
      { text: "그럴 수도 있지 하며 크게 신경쓰지 않는다", value: "free" },
      { text: "서운한 마음을 편지나 메시지로 표현한다", value: "romantic" },
      { text: "왜 연락이 없냐고 솔직하게 물어본다", value: "direct" }
    ]
  },
  {
    q: "기념일에 대한 당신의 생각은?",
    options: [
      { text: "그날그날 자연스럽게 보내면 그걸로 충분하다", value: "free" },
      { text: "정성스러운 이벤트와 선물을 준비한다", value: "romantic" },
      { text: "미리 원하는 걸 확실하게 말해준다", value: "direct" },
      { text: "알아서 챙겨주길 바라며 슬쩍 힌트만 준다", value: "pushpull" }
    ]
  },
  {
    q: "연인과 다투고 난 뒤 당신은?",
    options: [
      { text: "손편지나 메시지로 마음을 정리해 전한다", value: "romantic" },
      { text: "바로 대화로 풀자고 먼저 다가간다", value: "direct" },
      { text: "먼저 연락은 안 하지만 은근히 신호를 준다", value: "pushpull" },
      { text: "먼저 사과 못 하고 괜히 삐진 척을 한다", value: "tsundere" }
    ]
  },
  {
    q: "좋아하는 마음을 표현하는 방법은?",
    options: [
      { text: "직접 '좋아해'라고 솔직하게 말한다", value: "direct" },
      { text: "잘해주다가 갑자기 무심해지기도 한다", value: "pushpull" },
      { text: "장난치고 놀리면서 표현한다", value: "tsundere" },
      { text: "말보다 행동으로 꾸준히 챙겨준다", value: "devoted" }
    ]
  },
  {
    q: "이상적인 연애 스타일은?",
    options: [
      { text: "서로 적당히 애태우는 밀당이 있는 연애", value: "pushpull" },
      { text: "겉으론 무심해도 속은 애틋한 연애", value: "tsundere" },
      { text: "오래된 친구처럼 편안하고 깊은 연애", value: "devoted" },
      { text: "서로의 자유와 공간을 존중하는 연애", value: "free" }
    ]
  },
  {
    q: "연인에게 서운한 일이 생기면?",
    options: [
      { text: "'괜찮아' 하면서 속으로 삭힌다", value: "tsundere" },
      { text: "솔직하게 서운한 마음을 이야기한다", value: "devoted" },
      { text: "혼자 생각을 정리할 시간을 갖는다", value: "free" },
      { text: "섭섭함을 편지나 메시지로 감성적으로 전한다", value: "romantic" }
    ]
  },
  {
    q: "연인에게 가장 바라는 점은?",
    options: [
      { text: "나만큼 나를 아껴주고 사랑해주는 것", value: "devoted" },
      { text: "서로의 자유를 존중해주는 것", value: "free" },
      { text: "매일이 설레는 이벤트 같은 순간들", value: "romantic" },
      { text: "솔직하고 화끈한 소통과 표현", value: "direct" }
    ]
  }
];

// ---------- 상태 ----------
const state = {
  current: 0,
  answers: new Array(QUESTIONS.length).fill(null),
  scores: {},
  coupangLinkIndex: 0 // 현재 열려있는(또는 다음에 열릴) 쿠팡 링크 인덱스
};

// 심층 결과보기를 누르면 쿠팡 링크를 새 창으로 열고, 그 창이 닫히면(혹은 다시 이 창으로
// 돌아오면) 자동으로 심층 결과 화면을 보여준다.
// 팝업이 차단되었거나 링크가 열리지 않는 경우를 대비해 순서대로 다음 링크를 사용한다.
function openDeepResultFlow() {
  const link = COUPANG_LINKS[state.coupangLinkIndex % COUPANG_LINKS.length];
  state.coupangLinkIndex++;

  const popup = window.open(link, "_blank", "noopener");

  let revealed = false;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    window.removeEventListener("focus", onFocusBack);
    clearInterval(pollTimer);
    showStage(3);
  };

  // 새 창이 닫히는 걸 감지 (팝업이 성공적으로 열렸을 때)
  let pollTimer = null;
  if (popup) {
    pollTimer = setInterval(() => {
      if (popup.closed) reveal();
    }, 500);
  }

  // 팝업이 차단되어 열리지 않았거나, 사용자가 이 창으로 다시 돌아온 경우를 대비한 보조 감지
  const onFocusBack = () => reveal();
  window.addEventListener("focus", onFocusBack);

  // 혹시 아무 이벤트도 감지되지 않을 경우를 대비한 안전장치(최대 대기 시간 후 자동 진행)
  setTimeout(reveal, 15000);
}

function calcResultKey() {
  const scores = {};
  Object.keys(RESULT_TYPES).forEach(k => scores[k] = 0);
  state.answers.forEach(a => { if (a) scores[a] = (scores[a] || 0) + 1; });
  let best = Object.keys(RESULT_TYPES)[0];
  Object.keys(scores).forEach(k => { if (scores[k] > scores[best]) best = k; });
  state.scores = scores;
  return best;
}

// ---------- 렌더링 ----------
function renderQuestions() {
  const wrap = document.getElementById("questionsWrap");
  wrap.innerHTML = QUESTIONS.map((item, qi) => `
    <div class="question-block ${qi === 0 ? 'active' : ''}" data-index="${qi}">
      <div class="question-title"><span class="question-number">Q${qi + 1}.</span>${item.q}</div>
      <div class="options-list">
        ${item.options.map((opt, oi) => `
          <button type="button" class="option-btn" data-qi="${qi}" data-oi="${oi}" data-value="${opt.value}">
            ${opt.text}
          </button>
        `).join("")}
      </div>
    </div>
  `).join("");

  wrap.querySelectorAll(".option-btn").forEach(btn => {
    btn.addEventListener("click", onSelectOption);
  });

  updateProgress();
}

function onSelectOption(e) {
  const btn = e.currentTarget;
  const qi = parseInt(btn.dataset.qi, 10);
  const value = btn.dataset.value;

  state.answers[qi] = value;

  const block = btn.closest(".question-block");
  block.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");

  setTimeout(() => {
    if (qi < QUESTIONS.length - 1) {
      goToQuestion(qi + 1);
    } else {
      showResult();
    }
  }, 220);
}

function goToQuestion(index) {
  state.current = index;
  document.querySelectorAll(".question-block").forEach(b => {
    b.classList.toggle("active", parseInt(b.dataset.index, 10) === index);
  });
  updateProgress();
}

function updateProgress() {
  const answered = state.answers.filter(a => a !== null).length;
  const pct = Math.round((answered / QUESTIONS.length) * 100);
  document.getElementById("progressFill").style.width = pct + "%";
  document.getElementById("progressLabel").textContent = `${answered} / ${QUESTIONS.length}`;
}

function startQuiz() {
  document.getElementById("introPanel").style.display = "none";
  document.getElementById("quizPanel").style.display = "block";
  document.getElementById("resultArea").style.display = "none";
  state.current = 0;
  state.answers = new Array(QUESTIONS.length).fill(null);
  goToQuestion(0);
}

function showResult() {
  const key = calcResultKey();
  renderResultStages(key);
  document.getElementById("quizPanel").style.display = "none";
  document.getElementById("resultArea").style.display = "block";
  updateShareUrl(key);
  showStage(1);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateShareUrl(key) {
  // 실제 주소창 URL은 현재 접속 도메인 그대로 유지 (히스토리 관리용)
  const currentUrl = new URL(window.location.href);
  currentUrl.searchParams.set("result", key);
  history.replaceState(null, "", currentUrl.toString());
}

function getShareUrl(key) {
  // 공유용 링크는 항상 고정된 GitHub Pages 주소를 기준으로 생성
  const shareUrl = new URL(SHARE_BASE_URL);
  shareUrl.searchParams.set("result", key);
  return shareUrl.toString();
}

function shareResultLink(key) {
  const url = getShareUrl(key);
  const btn = document.getElementById("shareBtn2");
  const showDone = () => {
    if (!btn) return;
    const old = btn.textContent;
    btn.textContent = "복사완료!";
    setTimeout(() => { btn.textContent = old; }, 1500);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(showDone).catch(() => fallbackCopy(url, showDone));
  } else {
    fallbackCopy(url, showDone);
  }
}

function fallbackCopy(text, done) {
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.style.position = "fixed";
  temp.style.opacity = "0";
  document.body.appendChild(temp);
  temp.select();
  try { document.execCommand("copy"); } catch (e) { /* ignore */ }
  document.body.removeChild(temp);
  if (done) done();
}

function renderResultStages(key) {
  const r = RESULT_TYPES[key];

  // Stage 1: 기본 결과 + 심층 결과 진입 (쿠팡 링크 클릭 → 광고 안내 → 창 닫으면 심층 결과)
  document.getElementById("stage1").innerHTML = `
    <div class="result-emoji">${r.emoji}</div>
    <div class="result-tag">${r.tag}</div>
    <h2 class="result-title">${r.title}</h2>
    <div class="result-desc">
      ${r.basicDesc.map(p => `<p>${p}</p>`).join("")}
    </div>
    <p class="result-lock-hint">더 깊은 분석이 궁금하다면? 아래 버튼을 눌러주세요.</p>
    <div class="action-row">
      <button class="btn ghost" id="retryBtn1">테스트 다시하기</button>
    </div>

    <div class="coupang-panel">
      <span class="ad-badge">📢 광고</span>
      <h3>쿠팡 링크 클릭하기</h3>
      <p>버튼을 누르면 광고(쿠팡 상품) 페이지가 새 창으로 열립니다.<br>그 창을 닫으시면 이어서 심층 결과가 나타납니다.</p>
      <div class="coupang-item-card">
        <div class="item-emoji">${r.coupang.itemEmoji}</div>
        <div class="item-info">
          <span>${r.coupang.itemDesc}</span>
        </div>
      </div>
      <button type="button" class="btn coupang-btn" id="coupangOpenBtn">🛒 쿠팡 링크 클릭하기</button>
      <p class="coupang-disclaimer">이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p>
    </div>
  `;
  document.getElementById("retryBtn1").addEventListener("click", startQuiz);
  state.coupangLinkIndex = 0;
  document.getElementById("coupangOpenBtn").addEventListener("click", openDeepResultFlow);

  // Stage 3: 심층 결과
  const statOrder = Object.keys(r.stats);
  const statsHtml = statOrder.map(k => `
    <div class="stat-row">
      <div class="stat-label"><span>${k}</span><span>${r.stats[k]}%</span></div>
      <div class="stat-bar-bg"><div class="stat-bar-fill" style="width:${r.stats[k]}%"></div></div>
    </div>
  `).join("");

  document.getElementById("stage3").innerHTML = `
    <div class="result-emoji">${r.emoji}</div>
    <div class="result-tag">심층 분석 리포트</div>
    <h2 class="result-title">${r.title}</h2>

    <div class="stat-bars">${statsHtml}</div>

    <div class="deep-result-box">
      <h4>🧠 성격 분석</h4>
      ${r.deep.personality.map(p => `<p>${p}</p>`).join("")}

      <h4>💪 강점</h4>
      <ul>${r.deep.strengths.map(s => `<li>${s}</li>`).join("")}</ul>

      <h4>⚠️ 약점</h4>
      <ul>${r.deep.weaknesses.map(s => `<li>${s}</li>`).join("")}</ul>

      <h4>💘 어울리는 이상형</h4>
      <p>${r.deep.idealPartner}</p>

      <h4>❤️ 잘 맞는 유형</h4>
      <p>${r.deep.bestMatch}</p>

      <h4>🌱 한마디 조언</h4>
      <p>${r.deep.advice}</p>
    </div>

    <div class="action-row">
      <button class="btn secondary" id="backToStage1FromDeepBtn">← 이전으로</button>
      <button class="btn ghost" id="retryBtn2">테스트 다시하기</button>
      <button class="btn ghost" id="shareBtn2">🔗 링크 공유하기</button>
      <a class="btn ghost" href="index.html">처음으로</a>
    </div>
  `;
  document.getElementById("backToStage1FromDeepBtn").addEventListener("click", () => showStage(1));
  document.getElementById("retryBtn2").addEventListener("click", startQuiz);
  document.getElementById("shareBtn2").addEventListener("click", () => shareResultLink(key));
  updateShareUrl(key);
}

function showStage(n) {
  [1, 2, 3].forEach(i => {
    document.getElementById("stage" + i).classList.toggle("active", i === n);
  });
  window.scrollTo({ top: document.getElementById("resultArea").offsetTop - 20, behavior: "smooth" });
}

// ---------- 초기화 ----------
document.addEventListener("DOMContentLoaded", () => {
  renderQuestions();
  document.getElementById("startBtn").addEventListener("click", startQuiz);

  // URL에 result 파라미터가 있으면 결과 화면으로 바로 진입 (공유 링크로 들어온 경우)
  const params = new URLSearchParams(window.location.search);
  const sharedResult = params.get("result");
  if (sharedResult && RESULT_TYPES[sharedResult]) {
    document.getElementById("introPanel").style.display = "none";
    document.getElementById("quizPanel").style.display = "none";
    renderResultStages(sharedResult);
    document.getElementById("resultArea").style.display = "block";
    showStage(1);
  }
});
