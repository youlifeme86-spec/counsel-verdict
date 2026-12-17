/* =========================================================
   상담실의 판결 (새 버전) — 코치 4명 + EP.01 데이터
   기획서: 상담실의 판결 리뉴얼 기획 (1~5단계) 5단계 그대로
   수치: trust 신뢰 · emo 감정 · und 이해 · coop 협력 · quit 휴회 의사
   ========================================================= */
window.V2 = window.V2 || {};

/* 코치 4명. tag가 맞는 선택지에 보너스, pitfall은 흔한 실수 */
V2.COACHES = {
  daon: {
    name: '다온', type: '공감형', color: '#e07a5f',
    desc: '학부모 마음을 먼저 듣는 코치',
    bonus: '공감하는 말을 고르면 감정 +5',
    pitfall: '공감만 세 번 이어지면 "그래서 어떻게 하실 건데요?"가 나와요',
    bonusTag: 'emp', bonusFx: { emo: 5 }
  },
  hangyeol: {
    name: '한결', type: '분석형', color: '#3d5a80',
    desc: '자료와 숫자로 원인을 짚는 코치',
    bonus: '자료를 보여 주는 말을 고르면 이해 +5',
    pitfall: '1막에서 자료부터 꺼내면 감정이 더 떨어져요 (−5)',
    bonusTag: 'data', bonusFx: { und: 5 }
  },
  saebom: {
    name: '새봄', type: '관계형', color: '#81b29a',
    desc: '학부모와 함께 할 일을 만드는 코치',
    bonus: '학부모와 함께하는 말을 고르면 협력 +5',
    pitfall: '미루거나 맡겨 두는 말을 고르면 신뢰가 더 떨어져요 (−5)',
    bonusTag: 'coop', bonusFx: { coop: 5 }
  },
  dohyun: {
    name: '도현', type: '전략형', color: '#b5838d',
    desc: '구체적인 계획으로 설득하는 코치',
    bonus: '계획을 말하는 선택지를 고르면 신뢰 +5',
    pitfall: '원인을 찾기 전에 계획부터 말하면 "원인도 모르는데요?"가 나와요',
    bonusTag: 'plan', bonusFx: { trust: 5 }
  }
};

/* 결말 목록 (24개 중 1화에 나오는 10개). 번호는 기획서 4단계 번호 */
V2.ENDINGS = {
  '01': { title: '다시 믿고 맡기다', result: '계속', tone: 'good' },
  '03': { title: '4주만 지켜볼게요', result: '조건부 계속', tone: 'mid' },
  '04': { title: '계속하지만 앙금이 남음', result: '계속 (관계 상처)', tone: 'mid' },
  '08': { title: '완벽한 상담', result: '계속 + 소개', tone: 'best', hidden: true },
  '09': { title: '기대를 함께 조절하다', result: '계속', tone: 'good' },
  '10': { title: '아이가 상담에 합류', result: '계속', tone: 'best', hidden: true },
  '11': { title: '무리한 약속', result: '계속 → 4주 후 신뢰 하락', tone: 'bad' },
  '16': { title: '기간을 정한 휴회', result: '휴회 (복귀 예정)', tone: 'mid' },
  '17': { title: '좋게 마무리한 휴회', result: '휴회', tone: 'mid' },
  '23': { title: '아이와 먼저 이야기하기로', result: '계속', tone: 'good' }
};

V2.EP01 = {
  no: 1,
  title: '선생님만 믿었는데 40점이라니요',
  lesson: '알리지 못한 공백은 먼저 사과하고, 막힌 지점을 자료로 함께 확인한 뒤 작은 약속과 정기 연락으로 다시 시작하면 신뢰가 돌아온다.',
  start: { trust: 50, emo: 40, und: 30, coop: 30, quit: 50 },
  parent: { name: '최 어머님', call: '어머님', art: 'parent_choi_mom' },
  student: { name: '지우', art: 'student_f_bad' },
  request: '선생님, 지우 기말 성적 때문에 상담 요청드려요. 오늘 저녁 8시에 통화 가능하실까요?',
  profile: [
    ['학생', '최지우 · 중3 · 공부 싫음 · 숙제 달성률 38% (미루는 형)'],
    ['성적', '72점 → 40점 · 하위권 하락 · 진단 F (관리·소통이 먼저 무너짐)'],
    ['학부모', '최 어머님 · 맞벌이 · 무관심 · 선생님 의존형'],
    ['상황', '숙제 6주 중 절반도 못 해 옴. 3주째 새 단원에서 막힘. 시험지를 가방에 숨김.'],
    ['상담 목표', '먼저 알리지 못한 걸 사과 → 막힌 단원 하나 → 하루 2문제 + 매번 한 줄 문자']
  ],
  /* 상담 전 조사: 6개 중 4개만 열어 볼 수 있음 */
  pickMax: 4,
  docs: [
    { id: 'exam', name: '시험지', icon: 'icon_exam', see: '40점. 틀린 문제 9개.', clue: '9개 중 7개가 새 단원 문제예요.' },
    { id: 'print', name: '학교 프린트', icon: 'icon_print', see: '새 단원 유형 정리 프린트.', clue: '시험에 나온 유형이 프린트와 같아요. (시험지와 함께 보면 콤보)' },
    { id: 'planner', name: '공부 플래너', icon: 'icon_planner', see: '최근 6주 숙제 달성률 38%.', clue: '3주 차부터 빈칸이 눈에 띄게 늘었어요.' },
    { id: 'wrong', name: '오답노트', icon: 'icon_wrong_note', see: '앞 단원은 꼼꼼하게 적혀 있어요.', clue: '새 단원 쪽에 "새 단원 몰라서 그냥 넘김"이라고 적혀 있어요.' },
    { id: 'msg', name: '주고받은 문자', icon: 'icon_msg', see: '1~2주 차에 숙제 안내 문자 2번.', clue: '3주 차부터는 보낸 문자가 없어요.' },
    { id: 'report', name: '수업 리포트', icon: 'icon_report', see: '"천천히 따라오는 중"이라고 적었어요.', clue: '지우가 엄마에게 "선생님이 괜찮대"라고 한 말이 여기서 나왔을 수 있어요.' }
  ],
  /* 진단 미션: 맞힌 개수만큼 상담 중 힌트 */
  diag: [
    { q: '성적이 떨어진 가장 큰 이유는?', a: 1, opts: ['시험 당일 컨디션', '새 단원에서 막힌 뒤 숙제를 넘김', '학교 수업 태도'] },
    { q: '선생님 쪽 공백은?', a: 2, opts: ['수업 시간이 부족했다', '숙제가 너무 많았다', '3주 차부터 학부모에게 알리지 않았다'] },
    { q: '진단 유형은?', a: 3, opts: ['A 잘하고 있음', 'C 습관이 흔들림', 'D 방법이 맞지 않음', 'F 관리·소통이 먼저 무너짐'] }
  ],
  strategies: [
    { id: 'sorry', name: '사과 먼저', desc: '마음을 듣고 공백부터 인정해요', fx: '1막 감정 +5' },
    { id: 'data', name: '자료 먼저', desc: '원인을 바로 보여 줘요', fx: '3막 이해 +5 · 1막 감정 −5' },
    { id: 'plan', name: '계획 먼저', desc: '방학 계획부터 내밀어요', fx: '4막 협력 +5 · 2막 신뢰 −5' }
  ],

  /* 장면. act는 되감기 구간, best는 힌트가 가리키는 선택지 */
  scenes: {
    A1: {
      act: 1, face: 'angry',
      line: '선생님, 애가 시험지를 가방 맨 밑에 숨겨 놨더라고요. 40점이요… 저는 진짜 몰랐어요.',
      best: '1A',
      choices: [
        { id: '1A', label: '공감하기', tag: 'emp', icon: 'icon_empathy',
          say: '어머님, 시험지를 그렇게 발견하시고 많이 놀라셨겠어요. 점수도 점수지만, 지우가 왜 숨겼을지 마음에 걸리셨겠어요.',
          reply: ['normal', '그래도 그렇지, 엄마한테 숨길 것까지는 없잖아요.'], fx: { emo: 15, trust: 5 }, next: 'A1b' },
        { id: '1B', label: '자료부터 보여 드리기', tag: 'data', icon: 'icon_exam',
          say: '어머님, 40점이 나온 원인을 자료로 먼저 보여 드릴게요.',
          reply: ['angry', '지금 자료 보자는 게 아니라요…'], fx: { emo: -10 }, next: 'A2' },
        { id: '1C', label: '괜찮다고 위로하기', tag: 'emp', icon: 'icon_memo',
          say: '중학생 때는 다들 한 번씩 그래요. 너무 걱정 마세요.',
          reply: ['angry', '다들 그런다고요? 40점인데요?'], fx: { trust: -10 }, trap: '막연한 위로', next: 'A2' }
      ]
    },
    A1b: {
      act: 1, face: 'normal', line: null, best: 'a',
      choices: [
        { id: 'a', label: '지우 마음 대신 말하기', tag: 'emp', icon: 'icon_empathy',
          say: '그렇죠. 지우도 어떻게 말씀드려야 할지 막막했을 수 있어요. 언제부터 공부가 어려워졌는지 같이 살펴볼까요?',
          reply: ['relief', '네. 저는 수업만 잘 다니면 괜찮은 줄 알았거든요.'], fx: { und: 10 }, next: 'A2' },
        { id: 'b', label: '맞장구치기', tag: '', icon: 'icon_memo',
          say: '맞아요, 숨긴 건 지우가 잘못했죠.',
          reply: ['normal', '그러니까요. 애가 요즘 왜 그러는지.'], fx: { emo: 5, und: -5 }, trap: '아이 탓', next: 'A2' }
      ]
    },
    A2: {
      act: 2, face: 'normal',
      line: '선생님, 지우가 숙제는 잘 해 오나요?',
      best: '2A',
      choices: [
        { id: '2A', label: '사과하고 숫자로 말하기', tag: 'data', icon: 'icon_rate', need: ['planner'],
          say: '죄송합니다. 최근 6주 동안 지우가 해 온 숙제는 전체의 38%예요. 제가 더 일찍 말씀드렸어야 했어요.',
          reply: ['angry', '38%요? 절반도 안 된다는 거예요?'], fx: { trust: 10, coop: 5 }, flag: 'gap3', next: 'A2b' },
        { id: '2B', label: '좋게 돌려 말하기', tag: 'delay', icon: 'icon_memo',
          say: '조금씩 밀리긴 했는데 열심히 하고 있어요.',
          reply: ['normal', '아, 그래요?'], fx: { trust: -10 }, flag: 'hid', trap: '기록 숨기기', next: 'X2' },
        { id: '2C', label: '지우 탓으로 말하기', tag: '', icon: 'icon_memo',
          say: '솔직히 지우가 숙제를 잘 안 했어요.',
          reply: ['angry', '그럼 그걸 왜 이제야 말씀하세요?'], fx: { emo: -10, und: -5 }, trap: '아이 탓', next: 'X' }
      ]
    },
    A2b: {
      act: 2, face: 'relief', auto: true,
      say: '네. 3주 차부터 빈칸이 눈에 띄게 늘었어요. 그때 바로 알려 드렸어야 했어요.',
      line: '그때 알았으면 저도 지우한테 한번 물어봤을 텐데요.', fx: { trust: 5 }, next: 'X'
    },
    X2: {
      act: 2, face: 'angry', auto: true,
      line: '근데 문자 보니까 3주째부터는 아무 연락이 없으셨던데요?', fx: { quit: 15 }, next: 'X'
    },
    X: {
      act: 3, face: 'angry', event: '돌발 사건',
      line: '근데 지우가 저한테는 \'선생님이 괜찮대\'라고 했거든요. 선생님이 괜찮다고 하셨어요?',
      best: 'X1',
      choices: [
        { id: 'X1', label: '솔직하게 인정하기', tag: 'emp', icon: 'icon_report',
          say: '솔직하게 말씀드리겠습니다. 제가 \'천천히 하자\'고 한 적은 있어요. 그 말이 괜찮다는 뜻으로 전해진 것 같아요. 제 설명이 부족했습니다.',
          reply: ['normal', '아… 그렇게 된 거군요.'], fx: { trust: 10, emo: 5 }, flag: 'okay', next: 'R' },
        { id: 'X2', label: '그런 말 한 적 없다고 하기', tag: '', icon: 'icon_memo',
          say: '저는 그런 말 한 적 없어요.',
          reply: ['angry', '그럼 애가 거짓말을 했다는 거예요?'], fx: { emo: -10, quit: 20 }, trap: '아이 탓', next: 'R' },
        { id: 'X3', label: '나중에 이야기하기', tag: 'delay', icon: 'icon_memo',
          say: '그 얘기는 나중에 하고요, 일단…',
          reply: ['angry', '…네.'], fx: { trust: -5 }, next: 'R' }
      ]
    },
    /* R: 감정 30 미만이면 회복 한 번 */
    REC: {
      act: 3, face: 'angry', event: '회복 기회 (한 번)',
      line: '……',
      best: 'R1',
      choices: [
        { id: 'R1', label: '가장 큰 잘못을 사과하기', tag: 'emp', icon: 'icon_empathy',
          say: '어머님, 제가 먼저 알려 드리지 못한 게 가장 큰 잘못입니다. 죄송합니다.',
          reply: ['normal', '…알겠어요. 그럼 이제 어떻게 하면 되는데요?'], fx: { emo: 15, trust: 5 }, flag: 'rec', next: 'A3' },
        { id: 'R2', label: '그냥 넘어가기', tag: 'delay', icon: 'icon_memo',
          say: '그럼 다음 얘기로 넘어갈게요.',
          reply: ['angry', '……'], fx: {}, next: 'A3' }
      ]
    },
    A3: {
      act: 4, face: 'normal',
      line: '숙제가 너무 어렵다는 말을 몇 번 했어요…',
      best: '3A',
      choices: [
        { id: '3A', label: '오답노트 보여 드리기', tag: 'data', icon: 'icon_wrong_note', need: ['wrong'],
          say: '지우가 오답노트에 이렇게 적어 놨어요. \'새 단원 몰라서 그냥 넘김.\' 하기 싫어서가 아니라 막혀서 멈춘 거예요.',
          reply: ['normal', '몰라서요? 저한테는 귀찮다고만 했는데.'], fx: { und: 15 }, flag: 'note', next: 'A3a' },
        { id: '3B', label: '습관 문제라고 말하기', tag: '', icon: 'icon_memo',
          say: '어려운 게 아니라 습관 문제예요.',
          reply: ['angry', '그럼 습관은 누가 잡아 줘요?'], fx: { und: -10 }, trap: '아이 탓', next: 'A3b' },
        { id: '3C', label: '어머님께 되물어 보기', tag: 'coop', icon: 'icon_ask',
          say: '어머님, 지우가 \'어렵다\'고 한 게 언제쯤이었는지 기억나세요?',
          reply: ['normal', '한 달 전쯤…? 새 단원 시작했다고 할 때요.'], fx: { und: 5 }, next: 'A3b' }
      ]
    },
    A3a: {
      act: 4, face: 'relief', auto: true,
      say: '네, 새 단원 들어간 주부터예요. 그 단원 첫 문제부터 다시 잡으면 됩니다.',
      line: '하기 싫어서 그런 줄 알고 혼만 냈는데.', fx: {}, next: 'A3b'
    },
    A3b: {
      act: 4, face: 'normal',
      line: '시험에서도 그 단원 문제를 많이 틀렸나요?',
      best: '3D',
      choices: [
        { id: '3D', label: '시험지 + 학교 프린트 콤보', tag: 'data', icon: 'icon_print', need: ['exam', 'print'],
          say: '틀린 9문제 중 7문제가 그 단원이에요. 학교 프린트에 나온 유형 그대로였고요.',
          reply: ['relief', '앞 단원은 잘 따라갔군요. 그럼 방학에는 어디부터 시작하면 좋을까요?'], fx: { und: 10, trust: 5 }, flag: 'combo', next: 'A4' },
        { id: '3E', label: '시험지만 보여 드리기', tag: 'data', icon: 'icon_exam', need: ['exam'],
          say: '새 단원에서 많이 틀렸어요.',
          reply: ['normal', '많이요? 몇 개나요?'], fx: { und: 3 }, next: 'A4' },
        { id: '3F', label: '뭉뚱그려 말하기', tag: '', icon: 'icon_memo',
          say: '전체적으로 실수가 많았어요.',
          reply: ['angry', '실수로 40점이 나와요?'], fx: { trust: -5 }, trap: '뭉뚱그리기', next: 'A4' }
      ]
    },
    A4: {
      act: 5, face: 'normal',
      line: '알아서 해 주세요. 저는 선생님만 믿을게요.',
      best: '4A',
      choices: [
        { id: '4A', label: '계획 말씀드리기', tag: 'plan', icon: 'icon_plan',
          say: '어머님, 이렇게 말씀드리겠습니다. 방학 동안 막힌 단원 하나만 다시 잡고, 하루 두 문제씩 풀게 하겠습니다. 매 수업 끝나면 한 줄 문자로 알려 드릴게요.',
          reply: ['normal', '…제가 집에서 도와줄 수 있을지 모르겠네요.'], fx: { coop: 10, trust: 10 }, flag: 'plan', next: 'A4b' },
        { id: '4B', label: '맡겨 달라고 하기', tag: 'delay', icon: 'icon_memo',
          say: '네, 맡겨 주세요. 잘해 보겠습니다.',
          reply: ['normal', '네… 잘 부탁드려요.'], fx: { coop: -10 }, trap: '또 맡겨 두기', next: 'A4b' },
        { id: '4C', label: '원하는 것 물어보기', tag: 'coop', icon: 'icon_ask',
          say: '어머님은 방학 동안 지우가 어떻게 됐으면 좋겠어요?',
          reply: ['normal', '그냥… 숨기지만 않았으면 좋겠어요.'], fx: { coop: 5, und: 5 }, next: 'A4b' }
      ]
    },
    A4b: {
      act: 5, face: 'normal',
      line: '그럼 방학 끝나면 몇 점까지 될까요?',
      best: '4D',
      choices: [
        { id: '4D', label: '지표로 답하기', tag: 'plan', icon: 'icon_rate',
          say: '점수를 약속드리긴 어려워요. 대신 4주 뒤에 숙제 달성률 60%, 막힌 단원 정답률 70%를 목표로 할게요.',
          reply: ['normal', '숫자로 보여 주시니까 오히려 낫네요.'], fx: { trust: 5 }, flag: 'expect', next: 'A4c' },
        { id: '4E', label: '점수 약속하기', tag: '', icon: 'icon_memo',
          say: '70점까지는 올려 놓겠습니다.',
          reply: ['relief', '정말요? 그럼 믿을게요.'], fx: { trust: 5 }, flag: 'promise', trap: '무리한 약속', next: 'A4c' }
      ]
    },
    A4c: {
      act: 5, face: 'normal',
      line: '근데 저는 공부를 봐 줄 수가 없어요…',
      best: '4F',
      choices: [
        { id: '4F', label: '작은 역할 하나 부탁하기', tag: 'coop', icon: 'icon_ask',
          say: '공부를 봐 주실 필요는 없어요. 저녁에 식탁 한쪽에서 \'오늘도 두 문제 풀었네\' 한마디만 해 주세요.',
          reply: ['relief', '…시험지를 왜 숨겼냐고 따지기 전에 얘기부터 들어 봐야겠네요.'], fx: { coop: 15 }, flag: 'talk', next: 'H' },
        { id: '4G', label: '숙제 검사 부탁하기', tag: '', icon: 'icon_memo',
          say: '매일 숙제 검사를 해 주셔야 해요.',
          reply: ['angry', '제가 그럴 시간이 있으면 과외를 왜 하겠어요.'], fx: { coop: -10, emo: -5, quit: 10 }, trap: '부담 떠넘기기', next: 'H' },
        { id: '4H', label: '제가 다 챙긴다고 하기', tag: 'delay', icon: 'icon_memo',
          say: '괜찮아요, 제가 다 챙길게요.',
          reply: ['normal', '네, 그럼요.'], fx: { coop: -5 }, next: 'H' }
      ]
    },
    /* H: 휴회 의사 70 이상일 때만 */
    QUIT: {
      act: 6, face: 'normal', event: '휴회 이야기',
      line: '선생님, 솔직히 이번 달까지만 하고 휴회할까 생각 중이에요.',
      best: 'H2',
      choices: [
        { id: 'H1', label: '한 번만 더 기회 달라고 하기', tag: 'emp', icon: 'icon_memo',
          say: '한 번만 더 기회를 주세요.',
          reply: ['normal', '…생각해 볼게요.'], fx: { quit: -5 }, flag: 'H1', next: 'END' },
        { id: 'H2', label: '4주 조건 제안하기', tag: 'plan', icon: 'icon_plan',
          say: '어머님 마음 이해합니다. 4주만 지켜봐 주세요. 그때 숙제 달성률이 60%를 못 넘으면 제가 먼저 휴회를 말씀드리겠습니다.',
          reply: ['normal', '…그래요. 4주만 볼게요.'], fx: { quit: -30, trust: 5 }, flag: 'H2', next: 'END' },
        { id: 'H3', label: '받아들이고 자료 정리해 드리기', tag: 'coop', icon: 'icon_report',
          say: '네, 지금까지 자료랑 막힌 단원을 정리해서 보내 드릴게요.',
          reply: ['relief', '그렇게 해 주시면 고맙죠.'], fx: { emo: 5 }, flag: 'H3', next: 'H3b' }
      ]
    },
    H3b: {
      act: 6, face: 'normal',
      line: '(어머님이 잠깐 말이 없으세요.)',
      best: 'H3y',
      choices: [
        { id: 'H3y', label: '복귀 시점 약속하기', tag: 'plan', icon: 'icon_plan',
          say: '기말 끝나고 지우 상태 한번 같이 보시고, 그때 다시 이야기 나눠요.',
          reply: ['normal', '네, 기말 끝나고 다시 연락드릴게요.'], fx: {}, flag: 'back', next: 'END' },
        { id: 'H3n', label: '그대로 마무리하기', tag: '', icon: 'icon_memo',
          say: '그동안 감사했습니다.',
          reply: ['normal', '네, 선생님도 고생 많으셨어요.'], fx: {}, next: 'END' }
      ]
    }
  },

  /* 결말 마지막 대사 */
  endLine: {
    '08': ['relief', '선생님, 지우 친구 엄마한테도 말해 줄게요.'],
    '10': ['relief', '한 번 더 믿어 볼게요. 지우한테도 오늘 얘기 전해 줄게요.'],
    '17': ['relief', '정리해 주신 거 잘 볼게요. 감사했어요.'],
    '16': ['normal', '기말 끝나고 다시 연락드릴게요.'],
    '11': ['relief', '70점이요. 믿고 있을게요.'],
    '04': ['normal', '…일단 해 보죠.'],
    '03': ['normal', '4주 뒤에 다시 얘기해요.'],
    '23': ['relief', '오늘은 혼내지 않고 얘기부터 들어 볼게요.'],
    '09': ['relief', '점수보다 숙제부터 보면 되겠네요.'],
    '01': ['relief', '한 번 더 믿어 볼게요, 선생님.']
  },
  inner: [
    ['어머님', '나도 바빠서 못 챙긴 게 제일 미안했다. 선생님이 먼저 사과하니까 나도 내 탓을 말할 수 있었다.'],
    ['지우', '선생님이 천천히 하자고 해서 괜찮은 줄 알았다. 엄마가 화낼까 봐 시험지를 숨겼다.']
  ],
  mentor: [
    ['선배', '오늘 어머님이 제일 듣고 싶었던 말이 뭐였을 것 같아?'],
    ['나', '점수를 올려 드리겠다는 말이요?'],
    ['선배', '아니. \'제가 먼저 알려 드렸어야 했어요\'야. 알리지 못한 공백은 먼저 사과하고, 막힌 지점을 자료로 함께 확인한 뒤 작은 약속과 정기 연락으로 다시 시작하면 신뢰가 돌아와.']
  ],
  plan4w: [
    ['1주', '막힌 단원 첫 개념 다시, 하루 2문제', '"오늘도 두 문제 풀었네" 한마디', '매 수업 한 줄 문자'],
    ['2주', '같은 단원 프린트 유형', '같음', '같음'],
    ['3주', '시험지 틀린 7문제 다시 풀기', '같음', '주말 짧은 통화 1번'],
    ['4주', '숙제 달성률·정답률 확인', '결과 같이 보기', '4주 리포트']
  ],
  sms: '어머님, 오늘 지우 새 단원 2문제 모두 풀었어요. 내일은 프린트 3번 유형 들어갑니다.'
};
