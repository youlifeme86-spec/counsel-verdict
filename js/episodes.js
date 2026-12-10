/* =========================================================
   상담실의 판결 — 공통 데이터 + 에피소드 대본
   새 에피소드는 EPISODES에 같은 구조로 추가하면 케이스 선택표에 자동으로 열립니다.

   대본 안에서 쓰는 치환 표시
   {S}        학생 이름 (구어형: 민준 → 민준이, 지우 → 지우)  예) "{S}가", "{S}는"
   {grade}    새 학년 (예비 초5~6, 예비 고1 등)
   {adv}      학년별 선행 과목 (공통수학1 등)
   {subjects} 학생 수준별 과목 수 (2~4과목 등)
   {style}    학생 성향 이름 (MBTI 키워드: EP형·IJ형·ST형·NF형)
   {plan}     성향에 맞는 계획 방식 (예비일을 넣은 주간 계획 등)
   {title}    학부모 호칭 (어머님 / 아버님)
   ========================================================= */

window.COMMON = {
  coaches: {
    m: { name: '한결', full: '강한결', desc: '열정은 넘치지만 기말 상담은 처음인 3개월 차 코치' },
    f: { name: '다온', full: '서다온', desc: '꼼꼼하지만 말이 빨라지는 게 고민인 3개월 차 코치' }
  },
  mentor: { name: '윤서진', desc: '느긋하지만 핵심을 짚는 10년 차 선배 코치' },

  parents: {
    A: { name: '정우 아버님', title: '아버님', type: '자율형', img: 'parent_A' },
    B: { name: '박정란 어머님', title: '어머님', type: '확인형', img: 'parent_B' },
    C: { name: '최수아 어머님', title: '어머님', type: '무관심형', img: 'parent_C' },
    D: { name: '강태호 아버님', title: '아버님', type: '결과형', img: 'parent_D' }
  },
  parentWrong: {
    A: '음… 그 자료가 지금 얘기와 어떻게 이어지는지 잘 모르겠어요.',
    B: '그 자료가 이 얘기랑 무슨 관계죠?',
    C: '(휴대폰을 보며) …네? 그게 왜요?',
    D: '그게 지금 무슨 상관입니까?'
  },
  parentNoPress: {
    A: '말씀드린 그대로예요.',
    B: '제가 아까 말씀드렸잖아요.',
    C: '그냥 그렇다고요.',
    D: '더 할 말 없습니다.'
  },

  results: { Good: '성적 상승', 'So-so': '성적 정체', Bad: '성적 하락' },

  levels: {
    top: { label: '상위권', subjects: '4~6과목' },
    mid: { label: '중위권', subjects: '2~4과목' },
    low: { label: '하위권', subjects: '1과목 집중' }
  },
  styles: {
    EP: { label: 'EP형', plan: '하루 단위 짧은 마감', axis: '외향·즉흥', desc: '어울릴 때 힘이 나고, 그날그날 해치우는 아이' },
    IJ: { label: 'IJ형', plan: '예비일을 넣은 주간 계획', axis: '내향·계획', desc: '혼자 조용히 집중하고, 계획대로 움직이는 아이' },
    ST: { label: 'ST형', plan: '대표 유형부터 단계별 체크리스트', axis: '감각·사고', desc: '사실과 순서를 좋아하고, 납득돼야 움직이는 아이' },
    NF: { label: 'NF형', plan: '목표를 먼저 함께 정하는 계획', axis: '직관·감정', desc: '의미를 먼저 보고, 칭찬과 관계에서 힘을 얻는 아이' }
  },
  grades: {
    e34: { label: '예비 초3~4', adv: '다음 학년 수학', elem: true },
    e56: { label: '예비 초5~6', adv: '다음 학년 수학', elem: true },
    m1: { label: '예비 중1', adv: '중1 수학' },
    m23: { label: '예비 중2~3', adv: '다음 학년 수학' },
    h1: { label: '예비 고1', adv: '공통수학1' },
    h23: { label: '예비 고2~3', adv: '선택과목 수학' }
  },
  difficulties: {
    casual: { label: '캐주얼', start: 5, penalty: 0.5, hints: 99, events: 0, blind: false },
    normal: { label: '노멀', start: 4, penalty: 1, hints: 2, events: 1, blind: false },
    hard: { label: '하드', start: 3, penalty: 2, hints: 0, events: 2, blind: true }
  },

  evidence: {
    exam: { name: '기말 시험지 + 오답 5분류표', short: '오답 분류표' },
    trend: { name: '1년 성적 추이표', short: '성적 추이표' },
    homework: { name: '숙제 이행 기록', short: '숙제 기록' },
    log: { name: '수업·보강 일지', short: '수업 일지' },
    photo: { name: '공부 흔적 사진', short: '공부 흔적' },
    diag: { name: '학습성향 진단 결과', short: '성향 진단' },
    roadmap: { name: '겨울방학 8주 로드맵 초안', short: '로드맵 초안' },
    msg: { name: '학부모 문자 기록', short: '문자 기록' }
  },
  prepPool: ['exam', 'trend', 'homework', 'log', 'photo', 'diag'],
  alwaysPacked: ['roadmap', 'msg'],
  prepLimit: 4,

  /* 하드 난이도에서 두 번째로 끼어드는 공통 돌발 이벤트 */
  hardEvent: {
    speaker: 'parent',
    line: '(시계를 보며) 제가 5분밖에 없어요.',
    expr: 'doubt',
    choices: [
      { text: '핵심 세 가지만 말씀드리고, 로드맵은 오늘 안에 문서로 보내드리겠습니다.', trust: 1, best: true, reply: '…그렇게 해 주시면 좋겠네요.', expr: 'normal' },
      { text: '최대한 빨리 말씀드리겠습니다.', trust: 0, reply: '네, 빨리요.', expr: 'doubt' },
      { text: '그럼 다음에 다시 뵙겠습니다.', trust: -1, ng: '상담 미루기', reply: '…다음이 있을지 모르겠네요.', expr: 'angry' }
    ]
  }
};

window.EPISODES = {
  /* -------------------------------------------------- Bad × D 결과형 */
  'Bad-D': {
    id: 'B-D',
    no: 3,
    title: '18점의 행방',
    result: 'Bad',
    parent: 'D',
    banner: '상담 시간 15분. 결론은 오늘 안에.',
    summary: '{grade} {S}. 수학 81점 → 63점. 결과형 아버님이 "선생님 교체"를 고민 중이다.',
    evidenceDetail: {
      exam: '기본 유형 12문항 중 11개 정답. 응용·서술형에서 대량 실점.',
      trend: '1학기 중간 74 → 1학기 기말 79 → 2학기 중간 81 → 2학기 기말 63',
      homework: '평소 숙제 이행률 90% 안팎 → 시험 전 2주는 60%',
      log: '예정 수업 16회 중 16회 진행, 보강 1회',
      photo: '시험 기간 플래너. 마지막 2주는 빈칸이 많다.',
      diag: '{style} 성향. 계획 세우기 점수는 높은데 최근 동기 점수가 떨어졌다.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '11월 말 아버님 문자: "요즘 애가 좀 조용하네요."'
    },
    quiz: [
      { q: '시험 전 2주 동안 숙제 이행률이 떨어졌다.', a: true, memo: '시험 전 2주 숙제 이행률 60%. 내가 더 빨리 잡았어야 했다.' },
      { q: '{S}는 기본 유형에서 크게 틀렸다.', a: false, memo: '기본 유형은 12문항 중 11개를 맞혔다.' },
      { q: '예정된 수업을 빠뜨린 적이 있다.', a: false, memo: '예정 수업 16회는 모두 했다.' }
    ],
    opening: {
      line: '점수가 이게 뭡니까. 선생님을 바꿔야 하나 고민 중입니다.',
      expr: 'angry',
      choices: [
        { text: '많이 놀라고 속상하셨을 것 같습니다. 그 마음부터 듣고 싶습니다.', trust: 1, best: true, reply: '…들어 보시죠. 할 말이 많습니다.', expr: 'normal' },
        { text: '이번 방학 계획부터 말씀드리겠습니다.', trust: 0, reply: '계획이요? 지금 계획 얘기할 때입니까.', expr: 'doubt' },
        { text: '이번 시험이 유독 어렵게 나왔습니다.', trust: -1, ng: '변명', reply: '시험 탓을 하시는 겁니까?', expr: 'angry' }
      ]
    },
    testimony: {
      title: '수업이 효과 없는 이유',
      lines: [
        {
          id: 't1',
          text: '81점에서 63점. 18점이 떨어졌습니다.',
          hint: '이건 사실이야. 반박할 문장이 아니야.',
          press: { reply: '숫자가 다 말해 주는 거 아닙니까.', expr: 'angry', keywords: ['18점 하락'] },
          neutral: { trend: '네, 그 표에도 그렇게 나와 있죠.' }
        },
        {
          id: 't2',
          text: '수업은 매주 빠짐없이 했다고 들었는데요.',
          hint: '수업 횟수는 문제가 아니었어.',
          press: { reply: '그건 인정합니다. 빠진 날은 없었죠.', expr: 'normal' },
          neutral: { log: '네, 그건 알고 있습니다.' }
        },
        {
          id: 't3',
          text: '그런데 기본도 안 된 거 아닙니까? 하나도 안 늘었어요.',
          hint: '정말 "하나도" 안 늘었을까? 시험지를 다시 봐.',
          press: { reply: '기본이 안 되니까 이 점수가 나온 거겠죠.', expr: 'angry' },
          present: {
            exam: {
              trust: 2, solve: true,
              coach: '시험 대비 때 약속한 기본 유형은 12문항 중 11개를 맞혔습니다. 무너진 건 응용과 서술형입니다.',
              reply: '…기본은 맞았다고요? 그건 몰랐습니다.', expr: 'surprise',
              keywords: ['기본 유형 11/12', '응용·서술형']
            }
          }
        },
        {
          id: 't4',
          text: '애는 숙제도 꼬박꼬박 했다던데요.',
          hint: '요즘 {S}가 집에서 어떤지 먼저 여쭤 보면 어때? 숙제 기록은 쓰임이 중요해.',
          press: {
            question: '혹시 최근 {S}가 집에서 공부하는 모습은 어떠셨어요?',
            reply: '…요즘 방에서 잘 안 나오긴 하더군요. 공부하는 줄 알았는데.', expr: 'doubt',
            keywords: ['방에서 안 나오는 아이']
          },
          present: {
            homework: {
              followUp: [
                { text: '시험 전 2주 이행률이 60%로 떨어졌는데, 제가 그걸 더 빨리 잡지 못했습니다.', trust: 2, solve: true, reply: '…선생님이 그렇게 말씀하시니 할 말이 없군요.', expr: 'surprise', keywords: ['시험 전 2주 60%'] },
                { text: '사실 {S}가 숙제를 안 해 왔습니다.', trust: -2, ng: '책임 전가', reply: '지금 애 탓을 하시는 겁니까?', expr: 'angry', mentor: '아버님 표정 봤어? 자료는 맞는데 쓰임이 틀렸어.' }
              ]
            },
            photo: {
              trust: 1,
              coach: '시험 전 마지막 2주 플래너가 많이 비어 있습니다.',
              reply: '…그래요? 그건 몰랐습니다.', expr: 'surprise',
              keywords: ['비어 있는 플래너']
            }
          }
        },
        {
          id: 't5',
          text: '이러면 다음 시험도 뻔한 거 아닙니까.',
          hint: '걱정이 섞인 말이야. 남은 문장부터 풀어 보자.',
          press: { reply: '…솔직히 저도 뭘 어떻게 해야 할지 모르겠습니다.', expr: 'sincere' },
          present: {
            roadmap: { trust: -1, ng: '너무 이른 계획 제시', coach: '방학 계획을 보시면…', reply: '계획은 나중에 듣겠습니다. 먼저 제 말에 답해 주시죠.', expr: 'angry' }
          }
        }
      ]
    },
    required: ['t3', 't4'],
    event: {
      speaker: 'parent',
      line: '(휴대폰을 내밀며) ○○학원은 주 3회에 이 가격이라던데요.',
      expr: 'doubt',
      choices: [
        { text: '가격보다 지금 {S}에게 필요한 처방이 다릅니다. 응용 단원 복구가 먼저입니다.', trust: 1, best: true, reply: '…처방이라.', expr: 'normal' },
        { text: '학원이 더 싸네요. 고민되시겠어요.', trust: 0, reply: '그러니까 말입니다.', expr: 'doubt' },
        { text: '거기는 애들 관리 안 해 줍니다.', trust: -1, ng: '다른 기관 비방', reply: '남의 얘기는 됐습니다.', expr: 'angry' }
      ]
    },
    final: {
      prompt: '아버님이 정말 걱정하시는 건…',
      answer: '방에서 안 나오는 아이',
      reveal: '…사실 점수보다, 애가 요즘 말을 안 해서요. 포기한 건 아닌가 싶어서.',
      wrongReply: '…그것도 걱정이지만, 그게 다는 아닙니다.',
      missingHint: '아버님이 아직 다 말씀 안 하신 것 같아. 숙제 얘기가 나올 때 집에서 {S}가 어떤지 여쭤 봐.'
    },
    roadmap: {
      template: '1주차에는 [[b1]]를 {S}에게 다시 보여 주며 "약속한 건 해냈다"는 걸 확인시키겠습니다. 2~3주차에는 [[b2]]을 [[b3]]으로 다시 세우고, 선행은 [[b4]]만 갑니다. {S}는 [[b5]]이라 [[b6]]으로 가고, 아버님께는 [[b7]]를 드리겠습니다. [[b8]] 진단 테스트 결과로 판단해 주세요.',
      blanks: { b1: '기본 유형 11/12', b2: '응용·서술형', b3: '백지 복습', b4: '{adv} 1과목', b5: '{style}', b6: '{plan}', b7: '매주 숫자 리포트', b8: '4주 뒤' },
      distractors: ['주 5일 선행', '한 달짜리 계획표', '다음 시험 90점 보장', '문제집 5권 완주', '매일 전화 보고']
    },
    verdict: {
      success: '좋습니다. 4주 뒤에 숫자로 보여 주십시오. 이번 방학도 부탁드립니다.',
      hold: '아이랑 얘기해 보고 연락드리겠습니다.',
      fail: '이번 방학은 좀 쉬겠습니다.'
    },
    mentorEnd: '결과형 아버님은 "숫자로 확인할 날짜"를 받으면 기다려 주셔. 오늘 네가 드린 건 점수 약속이 아니라 4주 뒤 진단 테스트였어.'
  },

  /* -------------------------------------------------- Good × B 확인형 */
  'Good-B': {
    id: 'G-B',
    no: 1,
    title: '88점의 그림자',
    result: 'Good',
    parent: 'B',
    banner: '선행은 원하는 만큼. 구멍은 하나도 없이.',
    summary: '{grade} {S}. 수학 72점 → 88점. 확인형 어머님은 방학 선행 진도를 최대한 빼고 싶어 한다.',
    evidenceDetail: {
      exam: '88점. 확신 없이 맞힌 별표 문항 3개, 서술형 1문항 부분 감점.',
      trend: '1학기 중간 72 → 1학기 기말 79 → 2학기 중간 84 → 2학기 기말 88',
      homework: '숙제 이행률 평균 92%. 매일 어머님 확인 사인이 있다.',
      log: '예정 수업 16회 모두 진행',
      photo: '어머님이 매일 사인한 숙제 확인표',
      diag: '{style} 성향. 계획 점수는 높고 시험 분석 점수가 낮다.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '어머님 문자: "옆집 ○○이는 벌써 고등 수학 한대요ㅠ"'
    },
    quiz: [
      { q: '이번 시험에서 확신 없이 맞힌 문항이 있다.', a: true, memo: '별표 문항 3개. 지금 점수는 진짜 실력보다 조금 높다.' },
      { q: '숙제 이행률이 낮았다.', a: false, memo: '숙제는 평균 92%. 어머님이 매일 확인하셨다.' },
      { q: '선행 요청은 정면으로 거절하는 게 맞다.', a: false, memo: '선행은 받아들이고, 비율로 균형을 잡는다.' }
    ],
    opening: {
      line: '잘 나왔으니까 이번 방학엔 다음 학년 진도 쭉 빼 주세요.',
      expr: 'normal',
      choices: [
        { text: '어머님이 진도와 숙제를 꼼꼼히 챙겨 주신 덕분입니다.', trust: 1, best: true, reply: '호호, 제가 좀 챙기긴 했죠.', expr: 'normal' },
        { text: '네, 최대한 빨리 빼 보겠습니다.', trust: 0, reply: '좋아요. 얼마나 빨리요?', expr: 'doubt' },
        { text: '선행은 아직 이릅니다.', trust: -1, ng: '요구 정면 거절', reply: '네? 이렇게 잘 나왔는데요?', expr: 'angry' }
      ]
    },
    testimony: {
      title: '이번 방학엔 선행이 답인 이유',
      lines: [
        {
          id: 't1',
          text: '88점이면 이제 기본은 다 된 거잖아요.',
          hint: '정말 다 된 걸까? 맞힌 문제 중에도 수상한 게 있었지.',
          press: { reply: '88점이 어디예요. 기본은 됐죠.', expr: 'normal' },
          present: {
            exam: {
              trust: 2, solve: true,
              coach: '88점 중 확신 없이 맞힌 문항이 3개 있습니다. 이 3개를 빼면 실제 실력은 80점대 초반입니다.',
              reply: '…찍어서 맞힌 게 3개나요?', expr: 'surprise',
              keywords: ['별표 3문항']
            }
          }
        },
        {
          id: 't2',
          text: '숙제도 90% 넘게 해 갔고요.',
          hint: '숙제 확인을 누가 했는지 여쭤 봐.',
          press: {
            question: '숙제 확인은 어머님이 직접 하셨어요?',
            reply: '제가 매일 사인했으니까요. …사실 확인하느라 저도 좀 지쳐요.', expr: 'sincere',
            keywords: ['매일 확인에 지친 어머님']
          },
          neutral: { homework: '네, 그 표 저도 봤어요.', photo: '제 사인 맞아요.' }
        },
        {
          id: 't3',
          text: '옆집 애는 벌써 고등 수학 들어갔대요.',
          hint: '비교하는 말 뒤에는 보통 불안이 있어. 더 들어 봐.',
          press: {
            question: '옆집 얘기를 들으시면 마음이 어떠세요?',
            reply: '그 집 엄마가 단톡방에서 자랑을 하도 해서요. 우리 애만 늦는 것 같고…', expr: 'doubt',
            keywords: ['옆집과의 비교']
          }
        },
        {
          id: 't4',
          text: '그러니까 진도만 빨리 나가면 돼요.',
          hint: '선행 계획을 보여 드리되, 비율과 보고 방식까지 말해야 해.',
          press: { reply: '진도요, 진도.', expr: 'normal' },
          present: {
            roadmap: {
              followUp: [
                { text: '선행 7, 복습 3으로 잡고 매주 금요일에 진도와 성취를 표로 드리겠습니다.', trust: 2, solve: true, reply: '금요일마다 표로요? 그럼 제가 매일 안 봐도 되겠네요.', expr: 'surprise', keywords: ['선행 7 : 복습 3', '금요일 진도표'] },
                { text: '진도는 제가 알아서 하겠습니다.', trust: -1, ng: '추상적 약속', reply: '알아서요? 그게 제일 불안한데요.', expr: 'doubt' }
              ]
            }
          }
        },
        {
          id: 't5',
          text: '서술형은 학교 가면 알아서 늘겠죠.',
          hint: '서술형 감점, 시험지에 있었지?',
          press: { reply: '아닌가요?', expr: 'doubt' },
          present: {
            exam: {
              trust: 1,
              coach: '이번에도 서술형 1문항에서 부분 감점이 있었습니다. 풀이 쓰기는 지금 잡아야 합니다.',
              reply: '아, 그 감점이 서술형이었군요.', expr: 'surprise',
              keywords: ['서술형 부분 감점']
            }
          }
        }
      ]
    },
    required: ['t1', 't4'],
    event: {
      speaker: 'parent',
      line: '아, 그리고 1월 둘째 주에 가족 여행 가요.',
      expr: 'normal',
      choices: [
        { text: '그 주는 비우고, 앞뒤 주에 분량을 나눠 넣겠습니다.', trust: 1, best: true, reply: '어머, 그렇게 해 주시면 좋죠.', expr: 'normal' },
        { text: '그럼 숙제를 두 배로 내 드릴게요.', trust: 0, reply: '여행 가서요…?', expr: 'doubt' },
        { text: '여행 가시면 진도가 밀립니다.', trust: -1, ng: '일방 통보', reply: '가족 여행인데 어떡해요.', expr: 'angry' }
      ]
    },
    final: {
      prompt: '어머님이 정말 걱정하시는 건…',
      answer: '옆집과의 비교',
      reveal: '…솔직히 우리 애만 뒤처질까 봐 불안해요. 그래서 자꾸 확인하게 되고요.',
      wrongReply: '그것도 있긴 한데… 그게 다는 아니에요.',
      missingHint: '어머님이 왜 이렇게 선행에 마음이 급하신지 아직 못 들은 것 같아. 옆집 얘기가 나올 때 더 여쭤 봐.'
    },
    roadmap: {
      template: '1주차에는 [[b1]]부터 오답과 똑같이 다시 풀겠습니다. 선행은 6~7주차 대신 [[b2]]부터 당겨 [[b3]]으로 가고, 과목은 [[b4]] 체제로 잡습니다. {S}는 [[b5]]이라 [[b6]]으로 가고, 어머님께는 매일 확인 대신 [[b7]]로 보고드리겠습니다.',
      blanks: { b1: '별표 3문항', b2: '3주차', b3: '선행 7 : 복습 3', b4: '{subjects}', b5: '{style}', b6: '{plan}', b7: '금요일 진도표' },
      distractors: ['1주차', '선행 10 : 복습 0', '매일 전화 보고', '문제집 5권 완주']
    },
    verdict: {
      success: '금요일 표 기다릴게요. 이번 방학도 잘 부탁드려요.',
      hold: '애 아빠랑 상의해 볼게요.',
      fail: '선행 많이 해 주는 데로 알아볼게요.'
    },
    mentorEnd: '확인형 어머님은 "언제, 무엇을, 얼마나"가 보이면 매일 확인하던 손을 놓으셔. 금요일 진도표가 어머님의 불안을 덜어 드린 거야.'
  },

  /* -------------------------------------------------- So-so × D 결과형 (장기회원) */
  'So-so-D': {
    id: 'S-D',
    no: 2,
    title: '1년 반의 제자리',
    result: 'So-so',
    parent: 'D',
    banner: '익숙함을 깨라. 오늘이 마지막 기회다.',
    summary: '{grade} {S}, 수업 1년 6개월째. 영어 78 → 79 → 80점. 결과형 아버님이 학원을 알아보는 중이다.',
    evidenceDetail: {
      exam: '오답 중 개념 부족 40%, 실수 30%. 외부 지문 문항은 전부 오답.',
      trend: '1년 반 동안 78 → 79 → 80점',
      homework: '숙제 이행률 100%. 오답 원인 기록은 한 번도 없음.',
      log: '1년 반 동안 수업 구성 그대로 (단어 시험 → 독해 → 숙제 확인)',
      photo: '매번 똑같은 형식으로 채운 숙제 노트',
      diag: '{style} 성향. 최근 동기 점수가 떨어졌다.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '아버님 문자: "애가 수업이 맨날 똑같다네요."'
    },
    quiz: [
      { q: '숙제 이행률은 높았다.', a: true, memo: '숙제는 100%. 문제는 양이 아니라 질이다.' },
      { q: '1년 반 동안 수업 구성을 여러 번 바꿨다.', a: false, memo: '수업 구성은 1년 반 동안 그대로였다. 매너리즘일 수 있다.' },
      { q: '외부 지문 문항은 대부분 맞혔다.', a: false, memo: '외부 지문 문항은 전부 틀렸다.' }
    ],
    opening: {
      line: '오래 했는데 계속 이 점수네요. 학원도 좀 알아보고 있습니다.',
      expr: 'doubt',
      choices: [
        { text: '오래 믿어 주셨는데 점수가 움직이지 않아 저도 무거운 책임을 느낍니다.', trust: 1, best: true, reply: '…책임이라. 들어는 보겠습니다.', expr: 'normal' },
        { text: '원래 이 구간이 오래 걸립니다.', trust: -1, ng: '변명', reply: '1년 반이 "원래"입니까?', expr: 'angry' },
        { text: '학원 가면 관리가 안 됩니다.', trust: -1, ng: '다른 기관 비방', reply: '그건 제가 판단하겠습니다.', expr: 'angry' }
      ]
    },
    testimony: {
      title: '이제 그만둘 이유',
      lines: [
        {
          id: 't1',
          text: '1년 반 동안 78, 79, 80. 제자리입니다.',
          hint: '이건 사실이야. 인정하고 넘어가자.',
          press: { reply: '숫자는 거짓말 안 하죠.', expr: 'angry', keywords: ['1년 반 정체'] },
          neutral: { trend: '네, 그 표 그대로입니다.' }
        },
        {
          id: 't2',
          text: '숙제는 한 번도 안 빠졌다면서요.',
          hint: '숙제 기록을 보여 드리되, 양이 아니라 무엇이 문제였는지 말해야 해.',
          press: { reply: '다 했으면 된 거 아닙니까.', expr: 'doubt' },
          present: {
            homework: {
              followUp: [
                { text: '네, 100%입니다. 그래서 문제는 양이 아니라 질이었습니다. 오답 원인을 한 번도 기록하지 않았어요.', trust: 2, solve: true, reply: '…양이 아니라 질이라.', expr: 'surprise', keywords: ['오답 원인 기록'] },
                { text: '숙제를 대충 해서 그렇습니다.', trust: -2, ng: '아이 탓', reply: '다 했다면서 이제 와서 대충이라뇨?', expr: 'angry', mentor: '숙제를 100% 해 온 아이야. 그 말은 아이 탓이 돼.' }
              ]
            }
          }
        },
        {
          id: 't3',
          text: '그럼 결국 수업 방식이 문제 아닙니까.',
          hint: '인정할 건 인정하자. 수업 일지가 뭘 말해 주지? 그 전에 왜 그렇게 생각하시는지 여쭤 봐도 좋아.',
          press: {
            question: '혹시 {S}가 수업에 대해 뭐라고 하던가요?',
            reply: '…애가 수업이 지루하다고 하더군요.', expr: 'doubt',
            keywords: ['지루해진 수업']
          },
          present: {
            log: {
              followUp: [
                { text: '맞습니다. 1년 반 동안 수업 구성이 그대로였습니다. 이번 방학엔 방식을 바꾸겠습니다.', trust: 2, solve: true, reply: '…선생님이 먼저 인정하실 줄은 몰랐습니다.', expr: 'surprise', keywords: ['1년 반 같은 수업'] },
                { text: '수업 방식은 문제가 없습니다.', trust: -1, ng: '변명', reply: '그럼 뭐가 문제입니까?', expr: 'angry' }
              ]
            }
          }
        },
        {
          id: 't4',
          text: '학원은 외부 지문 대비반이 따로 있대요.',
          hint: '외부 지문 결과, 시험지에 있었어.',
          press: { reply: '설명회 다녀왔습니다. 애 친구들이 다 거기 간다고 해서.', expr: 'normal', keywords: ['친구들이 가는 학원'] },
          present: {
            exam: {
              trust: 2,
              coach: '이번 시험 외부 지문 문항은 전부 틀렸습니다. 방학 1주차에 그 원인부터 잡겠습니다.',
              reply: '전부요? 그건 몰랐네요.', expr: 'surprise',
              keywords: ['외부 지문 전부 오답']
            }
          }
        },
        {
          id: 't5',
          text: '이번엔 정말 달라지는 게 있어야 합니다.',
          hint: '달라질 걸 구체적으로, 개수까지 보여 드려.',
          press: { reply: '말로만 말고요.', expr: 'angry' },
          present: {
            roadmap: {
              followUp: [
                { text: '수업 첫 10분 백지 복습, 숙제는 오답 원인 기록, 보고는 주 1회 표로 바꾸겠습니다.', trust: 2, solve: true, reply: '세 가지라. 구체적이군요.', expr: 'surprise', keywords: ['수업 방식 3가지 변경', '주 1회 표'] },
                { text: '더 열심히 하겠습니다.', trust: -1, ng: '추상적 약속', reply: '1년 반 동안 열심히 안 하셨습니까?', expr: 'angry' }
              ]
            }
          }
        }
      ]
    },
    required: ['t2', 't3', 't5'],
    event: {
      speaker: 'student',
      line: '(방에서 나오며) 나 그냥 학원 갈래.',
      expr: 'doubt',
      choices: [
        { text: '{S}야, 학원에서 뭐가 좋아 보였는지 먼저 들어 볼게.', trust: 1, best: true, reply: '…친구들도 있고, 뭔가 새로워 보여서.', speaker: 'student' },
        { text: '아버님, {S} 말은 일단 넘어가고요.', trust: 0, reply: '(아버님이 미간을 찌푸린다)', speaker: 'narration' },
        { text: '학원 가면 더 힘들어.', trust: -1, ng: '위협', reply: '(문을 쾅 닫고 들어간다)', speaker: 'narration' }
      ]
    },
    final: {
      prompt: '아버님이 정말 걱정하시는 건…',
      answer: '지루해진 수업',
      reveal: '…사실 애가 "맨날 똑같다"고 해서요. 선생님이 싫은 게 아니라.',
      wrongReply: '그것도 있지만, 그게 핵심은 아닙니다.',
      missingHint: '아버님이 수업 방식 얘기를 꺼내신 이유가 있을 거야. 그 문장에서 {S}가 뭐라고 했는지 여쭤 봐.'
    },
    roadmap: {
      template: '1주차에는 [[b1]]의 원인부터 찾고, 4~5주차에는 숙제를 [[b2]]으로 바꾸겠습니다. 수업은 [[b3]]대로 새로 짜고, {S}는 [[b4]]이라 [[b5]]으로 가겠습니다. 아버님께는 [[b6]]로 보고드리고, [[b7]] 달라진 걸 숫자로 보여 드리겠습니다.',
      blanks: { b1: '외부 지문 전부 오답', b2: '오답 원인 기록', b3: '수업 방식 3가지 변경', b4: '{style}', b5: '{plan}', b6: '주 1회 표', b7: '4주 뒤' },
      distractors: ['단어 시험 두 배', '지금과 같은 수업', '매일 전화 보고', '다음 시험 90점 보장']
    },
    verdict: {
      success: '4주 뒤에 보겠습니다. 이번 방학도 맡기죠.',
      hold: '애 의견도 들어 보고 연락드리겠습니다.',
      fail: '학원으로 옮기겠습니다.'
    },
    mentorEnd: '장기 회원일수록 "익숙함"이 적이야. 네가 먼저 수업 방식을 인정하고 바꾸겠다고 한 게 아버님 마음을 돌렸어.'
  }
};

/* =========================================================
   나머지 9편 (제4화 ~ 제12화)
   ========================================================= */
Object.assign(window.EPISODES, {

  /* -------------------------------------------------- Good × A 자율형 */
  'Good-A': {
    id: 'G-A', no: 4, title: '혼자 하겠다는 아이', result: 'Good', parent: 'A',
    banner: '주인공은 아이. 뼈대는 코치.',
    summary: '{grade} {S}. 수학 70점 → 86점. 자율형 아버님이 "방학엔 아이가 혼자 해 보겠대요"라고 한다.',
    evidenceDetail: {
      exam: '86점. 확신 없이 맞힌 별표 문항 3개. 오답은 서술형 풀이 생략이 대부분.',
      trend: '1학기 중간 70 → 1학기 기말 76 → 2학기 중간 81 → 2학기 기말 86',
      homework: '숙제 이행률 85%. {S}가 스스로 계획한 주는 95%로 더 높았다.',
      log: '예정 수업 16회 모두 진행. 후반엔 {S}가 직접 짠 복습 순서로 수업.',
      photo: '{S}가 직접 만든 시험 대비 계획표',
      diag: '{style} 성향. 자기주도 점수가 가장 높고, 시험 분석 점수가 낮다.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '아버님 문자: "애가 요즘 스스로 하는 맛을 알았나 봐요."'
    },
    quiz: [
      { q: '{S}는 스스로 계획한 주에 숙제를 더 잘 해냈다.', a: true, memo: '스스로 계획한 주의 숙제 이행률은 95%.' },
      { q: '이번 점수는 전부 확실히 알고 맞힌 것이다.', a: false, memo: '확신 없이 맞힌 별표 문항이 3개 있다.' },
      { q: '자율형 부모에게는 교사가 계획을 정해 통보하는 게 좋다.', a: false, memo: '아이 의견을 먼저 묻고, 교사는 뼈대만 얹는다.' }
    ],
    opening: {
      line: '애가 이번에 자신감이 붙었는지, 방학엔 혼자 해 보겠대요.', expr: 'normal',
      choices: [
        { text: '이번 결과는 {S}가 스스로 해낸 거라 더 값집니다. 그 마음 꼭 살리고 싶어요.', trust: 1, best: true, reply: '그렇게 봐 주시니 고맙네요.', expr: 'normal' },
        { text: '그럼 방학 계획은 제가 짜 드리겠습니다.', trust: 0, reply: '아이 생각도 들어 봐야죠.', expr: 'doubt' },
        { text: '그래도 아직 혼자는 무리입니다.', trust: -1, ng: '아이 능력 부정', reply: '…애가 해 보겠다는데요.', expr: 'doubt' }
      ]
    },
    testimony: {
      title: '방학엔 혼자 해도 되는 이유',
      lines: [
        {
          id: 't1', text: '86점이면 이제 혼자서도 충분하지 않을까요?',
          hint: '86점 안에도 확실하지 않은 점수가 있었지.',
          press: { reply: '애가 그렇게 말하더라고요.', expr: 'normal' },
          present: { exam: { trust: 2, solve: true, coach: '86점 중 확신 없이 맞힌 문항이 3개 있습니다. 새 학년 첫 시험 전에 이 3개만큼은 같이 메워야 지금 점수가 진짜 실력이 됩니다.', reply: '…찍어서 맞힌 게 있었군요.', expr: 'surprise', keywords: ['별표 3문항'] } }
        },
        {
          id: 't2', text: '스스로 계획 세운 주에는 숙제도 더 잘했다면서요.',
          hint: '맞는 말이야. 숙제 기록으로 그걸 인정하고, 역할을 나눠 보자.',
          press: { question: '그 얘기는 {S}가 직접 하던가요?', reply: '네, 자기가 짜니까 재밌대요. 그래서 이번엔 제가 끼어들기가 조심스러워요.', expr: 'sincere', keywords: ['아이 결정을 존중하고 싶은 마음'] },
          present: {
            homework: {
              followUp: [
                { text: '맞습니다. 스스로 계획한 주는 95%였어요. 그래서 계획은 {S}가 짜고, 저는 점검만 맡겠습니다.', trust: 2, solve: true, reply: '아, 그런 방식이면 애도 좋아하겠네요.', expr: 'surprise', keywords: ['계획은 {S}가, 점검은 코치가'] },
                { text: '그래도 제가 짜야 빈틈이 없습니다.', trust: -1, ng: '주도권 빼앗기', reply: '그럼 애가 또 시키는 대로만 하겠죠.', expr: 'doubt' }
              ]
            }
          }
        },
        {
          id: 't3', text: '선생님이 옆에 있으면 아무래도 기대게 되잖아요.',
          hint: '이 말 뒤에 아버님의 진짜 바람이 있어. 더 여쭤 봐.',
          press: { question: '아버님은 {S}가 어떻게 크길 바라세요?', reply: '…저는 애가 남이 시켜서가 아니라 스스로 공부하는 사람이 됐으면 해요. 그게 제일 커요.', expr: 'sincere', keywords: ['스스로 공부하는 아이'] },
          present: { diag: { trust: 1, coach: '진단 결과도 자기주도 점수가 가장 높았어요. 그 힘을 키우는 쪽으로 가겠습니다.', reply: '역시 그렇군요.', expr: 'normal', keywords: ['자기주도 점수 최고'] } }
        },
        {
          id: 't4', text: '서술형은 문제 많이 풀면 되겠죠.',
          hint: '틀린 서술형이 왜 틀렸는지, 시험지에 있어.',
          press: { reply: '혼자서도 풀 수 있잖아요.', expr: 'normal' },
          present: { exam: { trust: 1, coach: '서술형 오답 대부분이 풀이를 생략한 경우였어요. 문제 수보다 풀이를 끝까지 쓰는 연습이 필요합니다.', reply: '아, 풀이를 안 쓴 거였군요.', expr: 'surprise', keywords: ['서술형 풀이 생략'] } }
        },
        {
          id: 't5', text: '방학 계획은 애가 알아서 짤 거예요.',
          hint: '좋은 말이야. 여기에 코치의 뼈대를 얹자.',
          press: { reply: '애가 제일 잘 알 테니까요.', expr: 'normal' },
          present: {
            roadmap: {
              followUp: [
                { text: '{S}가 먼저 짜고, 제가 8주 뼈대를 얹어 다음 주 화요일까지 조율안을 드리겠습니다.', trust: 2, solve: true, reply: '그거 좋네요. 애한테도 그렇게 말해 볼게요.', expr: 'normal', keywords: ['다음 주 화요일 조율안'] },
                { text: '제가 짠 계획표를 그대로 따르게 하겠습니다.', trust: -1, ng: '일방 통보', reply: '그럼 애가 싫어할 거예요.', expr: 'doubt' }
              ]
            }
          }
        }
      ]
    },
    required: ['t1', 't2', 't5'],
    event: {
      speaker: 'student', line: '(옆에서) 저 진짜 혼자 할 수 있는데요.', expr: 'normal',
      choices: [
        { text: '{S}야, 네가 짠 계획부터 보여 줄래? 거기에 내가 딱 두 가지만 얹을게.', trust: 1, best: true, reply: '…두 가지만이면 괜찮아요.', speaker: 'student' },
        { text: '지금은 어른들 얘기 중이야.', trust: -1, ng: '아이 배제', reply: '(아버님 표정이 굳는다)', speaker: 'narration' },
        { text: '혼자 하면 분명 밀릴 거야.', trust: -1, ng: '아이 능력 부정', reply: '(입을 꾹 다문다)', speaker: 'narration' }
      ]
    },
    final: {
      prompt: '아버님이 정말 바라시는 건…',
      answer: '스스로 공부하는 아이',
      reveal: '…맞아요. 점수보다, 애가 혼자서도 해낼 수 있다는 걸 스스로 믿었으면 해요.',
      wrongReply: '그것도 맞는데, 제일 바라는 건 그게 아니에요.',
      missingHint: '아버님이 왜 선생님한테 기대는 걸 걱정하시는지, 그 문장에서 더 여쭤 봐.'
    },
    roadmap: {
      template: '방학 계획은 [[b1]] 원칙으로 갑니다. 1주차에는 [[b2]]부터 다시 풀고, 2~3주차에는 [[b3]]을 잡는 풀이 쓰기 연습을 넣겠습니다. {S}는 [[b4]]이라 [[b5]]으로 가고, 제 뼈대를 얹은 조율안은 [[b6]]에 드리겠습니다.',
      blanks: { b1: '계획은 {S}가, 점검은 코치가', b2: '별표 3문항', b3: '서술형 풀이 생략', b4: '{style}', b5: '{plan}', b6: '다음 주 화요일' },
      distractors: ['코치가 짠 계획표 그대로', '문제집 5권 완주', '매일 전화 보고', '방학 내내 휴회']
    },
    verdict: {
      success: '애랑 같이 조율안 기다릴게요. 방학도 잘 부탁드립니다.',
      hold: '애한테 한번 물어보고 연락드릴게요.',
      fail: '이번 방학은 애가 혼자 해 보는 걸로 할게요.'
    },
    mentorEnd: '자율형 아버님은 "아이가 주인공"이라는 걸 확인하면 마음을 여셔. 계획은 {S}에게, 점검은 너에게 나눈 게 핵심이었어.'
  },

  /* -------------------------------------------------- Good × C 무관심형 */
  'Good-C': {
    id: 'G-C', no: 5, title: '알아서 해 주세요', result: 'Good', parent: 'C',
    banner: '"알아서"는 신뢰가 아니다.',
    summary: '{grade} {S}. 영어 74점 → 90점. 무관심형 어머님은 "선생님이 알아서 해 주세요"라고만 한다.',
    evidenceDetail: {
      exam: '90점. 확신 없이 맞힌 문항 2개, 듣기 1문항 실수.',
      trend: '1학기 중간 74 → 1학기 기말 80 → 2학기 중간 85 → 2학기 기말 90',
      homework: '숙제 이행률 88%. 어머님 확인 기록은 한 번도 없다.',
      log: '예정 수업 16회 모두 진행',
      photo: '{S} 책상 앞 포스트잇 벽. 시험 전날까지 하나씩 떼어 냈다.',
      diag: '{style} 성향. 동기 점수는 칭찬받은 주에 가장 높았다.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '최근 3개월 어머님 답장: "네", "네 알겠습니다", 이모티콘 하나'
    },
    quiz: [
      { q: '어머님은 지난 학기 숙제 확인을 자주 하셨다.', a: false, memo: '어머님 확인 기록은 한 번도 없다.' },
      { q: '{S}의 동기 점수는 칭찬받은 주에 높았다.', a: true, memo: '칭찬받은 주에 동기 점수가 가장 높았다.' },
      { q: '"알아서 해 주세요"는 나를 완전히 믿는다는 뜻이다.', a: false, memo: '관심의 보류일 수 있다. 이탈의 전조다.' }
    ],
    opening: {
      line: '(휴대폰을 보며) 잘 나왔네요. 선생님이 알아서 해 주세요.', expr: 'normal',
      choices: [
        { text: '믿어 주셔서 감사합니다. 딱 5분만, {S} 얘기를 들려드리고 싶어요.', trust: 1, best: true, reply: '(휴대폰을 내려놓으며) …5분이요? 네, 말씀하세요.', expr: 'normal' },
        { text: '네, 알아서 잘 하겠습니다.', trust: -1, ng: '관심의 보류 방치', reply: '네~ (다시 휴대폰을 본다)', expr: 'normal' },
        { text: '어머님도 좀 신경 써 주셔야 합니다.', trust: -1, ng: '부모에게 숙제 떠넘기기', reply: '제가 바빠서요.', expr: 'angry' }
      ]
    },
    testimony: {
      title: '신경 안 써도 되는 이유',
      lines: [
        {
          id: 't1', text: '90점이면 걱정할 거 없잖아요.',
          hint: '잘 나왔을 때 빠지기 쉬운 덫이 뭐였지? 시험지를 봐.',
          press: { reply: '잘했으면 된 거죠.', expr: 'normal' },
          present: { exam: { trust: 2, solve: true, coach: '90점 안에 확신 없이 맞힌 게 2개, 듣기 실수가 1개 있습니다. 잘 나왔을 때가 자만심에 빠지기 제일 쉬운 때예요.', reply: '…그런 게 있었어요?', expr: 'surprise', keywords: ['확신 없이 맞힌 2문항'] } }
        },
        {
          id: 't2', text: '애가 알아서 잘하던데요.',
          hint: '정말 알아서 했을까? 집에서 {S}가 어땠는지 여쭤 봐도 좋고, 보여 드릴 사진도 있어.',
          press: { question: '혹시 {S}가 시험 기간에 어떻게 지냈는지 보셨어요?', reply: '…솔직히 퇴근하면 애가 자고 있어서요. 잘 몰라요.', expr: 'sincere', keywords: ['퇴근 후 잠든 아이'] },
          present: { photo: { trust: 2, coach: '{S}가 책상 앞에 붙인 포스트잇이에요. 시험 전날까지 하나씩 떼어 내면서 버텼어요.', reply: '…이런 걸 하고 있었어요? 전혀 몰랐네.', expr: 'surprise', keywords: ['포스트잇 벽'] } }
        },
        {
          id: 't3', text: '선생님이 다 하시니까 저는 할 게 없죠.',
          hint: '어머님이 하실 수 있는 아주 작은 일 하나를 찾아 드려. 진단 결과에 단서가 있어.',
          press: { question: '어머님이 하루 중 {S}랑 이야기하는 시간은 언제쯤이세요?', reply: '아침에 차로 학교 데려다줄 때 10분 정도요.', expr: 'normal', keywords: ['아침 10분'] },
          present: {
            diag: {
              followUp: [
                { text: '{S}는 칭찬받은 주에 동기 점수가 제일 높았어요. 어머님의 "오늘도 했네" 한마디면 충분합니다.', trust: 2, solve: true, reply: '…그 정도면 저도 할 수 있겠네요.', expr: 'sincere', keywords: ['하루 한마디 격려'] },
                { text: '어머님이 매일 숙제 검사를 해 주셔야 합니다.', trust: -2, ng: '부모에게 숙제 떠넘기기', reply: '그건 제가 못 해요.', expr: 'angry', mentor: '무관심형 어머님께 큰 부탁은 문을 닫게 해. 아주 작게.' }
              ]
            }
          }
        },
        {
          id: 't4', text: '방학엔 학원 특강도 많던데요.',
          hint: '이건 흘려들어도 돼. 다른 문장을 먼저 풀자.',
          press: { reply: '회사 동료들이 다 보낸다길래요.', expr: 'doubt' }
        },
        {
          id: 't5', text: '보고는 굳이 안 하셔도 돼요.',
          hint: '짧게, 자주. 그게 이 어머님께 맞는 보고야.',
          press: { reply: '바빠서 다 못 봐요.', expr: 'normal' },
          present: {
            roadmap: {
              followUp: [
                { text: '매 수업 뒤에 세 줄만 문자로 보내드릴게요. 읽기만 하셔도 됩니다.', trust: 2, solve: true, reply: '세 줄이면… 읽을 수 있죠.', expr: 'normal', keywords: ['수업 후 3줄 문자'] },
                { text: '매주 30분씩 통화로 자세히 보고드리겠습니다.', trust: -1, ng: '긴 설명', reply: '그건 좀 부담스러운데요.', expr: 'doubt' }
              ]
            }
          }
        }
      ]
    },
    required: ['t1', 't3', 't5'],
    event: {
      speaker: 'parent', line: '(전화가 울린다) 아, 회사예요. 잠깐만요…', expr: 'doubt',
      choices: [
        { text: '괜찮습니다. 통화 끝나시면 딱 한 가지만 말씀드릴게요.', trust: 1, best: true, reply: '(통화를 마치고) 죄송해요. 한 가지 뭐예요?', expr: 'normal' },
        { text: '그럼 오늘은 여기까지 하죠.', trust: 0, reply: '아, 아니에요. 계속하세요.', expr: 'normal' },
        { text: '(통화하는 동안 계속 설명한다)', trust: -1, ng: '일방적 설명', reply: '…네? 뭐라고 하셨죠?', expr: 'doubt' }
      ]
    },
    final: {
      prompt: '어머님이 정말 마음에 걸리시는 건…',
      answer: '퇴근 후 잠든 아이',
      reveal: '…맞아요. 애가 뭘 하는지 몰라서, 그냥 "알아서 해 주세요"라고 했던 것 같아요.',
      wrongReply: '음… 그것보다는요.',
      missingHint: '어머님이 시험 기간에 {S}를 얼마나 보셨는지 여쭤 봐. "알아서 잘하던데요" 문장이야.'
    },
    roadmap: {
      template: '1주차에는 [[b1]]부터 다시 잡겠습니다. {S}는 [[b2]]이라 [[b3]]으로 가고, 매주 [[b4]] 사진도 보내드릴게요. 어머님은 [[b5]]에 [[b6]]만 해 주세요. 보고는 [[b7]]로 드리겠습니다.',
      blanks: { b1: '확신 없이 맞힌 2문항', b2: '{style}', b3: '{plan}', b4: '포스트잇 벽', b5: '아침 10분', b6: '하루 한마디 격려', b7: '수업 후 3줄 문자' },
      distractors: ['매일 숙제 검사', '주 1회 30분 통화', '방학 특강 3개', '다음 시험 100점']
    },
    verdict: {
      success: '세 줄 문자 기다릴게요. 아침에 애한테 말도 걸어 보고요.',
      hold: '생각해 보고 연락드릴게요.',
      fail: '방학엔 회사 동료들처럼 특강 보낼게요.'
    },
    mentorEnd: '무관심형 어머님이 무관심한 게 아니야. 볼 시간이 없었던 거지. "아침 10분, 한마디"처럼 아주 작게 부탁한 게 통했어.'
  },

  /* -------------------------------------------------- Good × D 결과형 */
  'Good-D': {
    id: 'G-D', no: 6, title: '다음에도 이 점수죠?', result: 'Good', parent: 'D',
    banner: '점수는 약속하지 않는다. 방법을 약속한다.',
    summary: '{grade} {S}. 과학 68점 → 89점. 결과형 아버님은 "다음 학년에도 이 점수 나오는 거죠?"라고 묻는다.',
    evidenceDetail: {
      exam: '89점. 오답은 서술형 2문항 부분 감점. 기본 개념 문항은 전부 정답.',
      trend: '1학기 중간 68 → 1학기 기말 74 → 2학기 중간 82 → 2학기 기말 89',
      homework: '시험 전 3주 숙제 이행률 100%',
      log: '시험 2주 전부터 백지 복습 6회 진행',
      photo: '백지 복습 노트 6장. 단원마다 빈칸이 줄어든다.',
      diag: '{style} 성향. 시험 분석 점수가 지난 학기보다 올랐다.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '아버님 문자: "이번엔 좀 했네요."'
    },
    quiz: [
      { q: '이번 점수에는 백지 복습이 효과가 있었다.', a: true, memo: '시험 2주 전 백지 복습 6회. 단원마다 빈칸이 줄었다.' },
      { q: '결과형 부모에게는 다음 점수를 약속하는 게 좋다.', a: false, memo: '점수 대신 재현할 방법과 확인 날짜를 약속한다.' },
      { q: '기본 개념 문항에서 실점이 많았다.', a: false, memo: '기본 개념은 전부 맞혔다. 실점은 서술형이다.' }
    ],
    opening: {
      line: '이번엔 좀 했네요. 다음 학년에도 이 점수 나오는 거죠?', expr: 'doubt',
      choices: [
        { text: '{S}가 정말 애썼습니다. 그 애쓴 방식을 그대로 이어 가는 게 제 목표입니다.', trust: 1, best: true, reply: '방식이라. 들어 봅시다.', expr: 'normal' },
        { text: '네, 다음에도 이 정도는 나옵니다.', trust: -1, ng: '점수 보장', reply: '…장담하시는 겁니까? 그 말 기억하겠습니다.', expr: 'doubt' },
        { text: '점수는 운도 따라야 해서요.', trust: -1, ng: '변명', reply: '운이요? 그럼 수업료는 왜 냅니까.', expr: 'angry' }
      ]
    },
    testimony: {
      title: '점수만 보면 되는 이유',
      lines: [
        {
          id: 't1', text: '68점에서 89점. 결과가 다 말해 주잖아요.',
          hint: '사실이야. 그 숫자를 만든 "방법"을 보여 줄 문장은 따로 있어.',
          press: { reply: '숫자가 제일 정직하죠.', expr: 'normal', keywords: ['21점 상승'] },
          neutral: { trend: '네, 그 표 그대로죠.' }
        },
        {
          id: 't2', text: '이번엔 애가 운이 좋았던 거 아닙니까?',
          hint: '운이 아니었다는 걸 보여 줄 기록이 있어.',
          press: { reply: '갑자기 오르면 의심부터 드는 게 사람 마음이죠.', expr: 'doubt' },
          present: {
            log: { trust: 2, solve: true, coach: '시험 2주 전부터 백지 복습을 6번 했습니다. 운이 아니라 방법이 통한 겁니다.', reply: '…6번이요? 그건 몰랐습니다.', expr: 'surprise', keywords: ['백지 복습 6회'] },
            photo: { trust: 2, solve: true, coach: '{S}의 백지 복습 노트입니다. 단원마다 빈칸이 줄어드는 게 보이시죠.', reply: '…이걸 애가 했다고요?', expr: 'surprise', keywords: ['백지 복습 6회'] }
          }
        },
        {
          id: 't3', text: '그럼 방학엔 진도만 더 빼면 되겠네요.',
          hint: '진도를 서두르시는 이유를 먼저 여쭤 봐. 그다음 시험지로 순서를 잡자.',
          press: { question: '진도를 서두르고 싶으신 이유가 있으세요?', reply: '…{grade}이니까요. 이번에 반짝하고 다시 떨어지면 애가 더 실망할 것 같아서.', expr: 'sincere', keywords: ['반짝 상승 후 추락'] },
          present: {
            exam: {
              followUp: [
                { text: '실점은 서술형 2문항이었습니다. 선행 전에 풀이 쓰기를 3주만 잡겠습니다.', trust: 2, solve: true, reply: '서술형이라. 구체적이군요.', expr: 'surprise', keywords: ['서술형 2문항'] },
                { text: '{S}가 서술형을 대충 씁니다.', trust: -2, ng: '아이 탓', reply: '잘한 애한테 대충이라뇨.', expr: 'angry' }
              ]
            }
          }
        },
        {
          id: 't4', text: '선생님이 다음에도 90점 만들어 주시겠죠?',
          hint: '점수는 약속하지 마. 대신 확인할 수 있는 날짜를 드려.',
          press: { reply: '그러라고 보내는 거니까요.', expr: 'normal' },
          present: {
            roadmap: {
              followUp: [
                { text: '점수는 약속드릴 수 없습니다. 대신 이번 방법을 새 학년 범위로 돌리고, 4주 뒤 진단 테스트로 보여드리겠습니다.', trust: 2, solve: true, reply: '…정직하시네요. 4주 뒤에 보죠.', expr: 'normal', keywords: ['4주 뒤 진단 테스트'] },
                { text: '네, 90점 만들어 드리겠습니다.', trust: -2, ng: '점수 보장', reply: '그 말 꼭 지키십시오.', expr: 'doubt', mentor: '점수 약속은 떨어지는 순간 교체 사유가 돼.' }
              ]
            }
          }
        },
        {
          id: 't5', text: '결과만 나오면 저는 뭐든 좋습니다.',
          hint: '이 문장은 그냥 들어 두자.',
          press: { reply: '과정은 선생님 몫이니까요.', expr: 'normal' }
        }
      ]
    },
    required: ['t2', 't3', 't4'],
    event: {
      speaker: 'parent', line: '그런데 옆 학원은 "다음 시험 95점 보장반"이 있다던데요.', expr: 'doubt',
      choices: [
        { text: '보장은 드릴 수 없습니다. 대신 {S}에게 통했던 방법은 제가 제일 잘 압니다.', trust: 1, best: true, reply: '…그건 그렇겠군요.', expr: 'normal' },
        { text: '저도 95점 보장해 드릴 수 있습니다.', trust: -1, ng: '점수 보장', reply: '그럼 계약서라도 쓰시겠습니까?', expr: 'doubt' },
        { text: '그런 데는 다 거짓말입니다.', trust: -1, ng: '다른 기관 비방', reply: '남의 얘기는 됐습니다.', expr: 'angry' }
      ]
    },
    final: {
      prompt: '아버님이 정말 걱정하시는 건…',
      answer: '반짝 상승 후 추락',
      reveal: '…맞습니다. 이번에 처음 칭찬받았는데, 또 떨어지면 애가 다시 포기할까 봐서요.',
      wrongReply: '그것보다 더 걱정되는 게 있습니다.',
      missingHint: '아버님이 왜 진도를 서두르시는지 아직 못 들었어. "진도만 더 빼면" 문장에서 여쭤 봐.'
    },
    roadmap: {
      template: '이번 점수를 만든 건 [[b1]]입니다. 1~3주차에는 [[b2]] 풀이 쓰기를 먼저 잡고, 선행은 [[b3]]부터 [[b4]] 순서로 갑니다. {S}는 [[b5]]이라 [[b6]]으로 가고, 결과는 [[b7]]로 확인해 드리겠습니다.',
      blanks: { b1: '백지 복습 6회', b2: '서술형 2문항', b3: '4주차', b4: '{adv}', b5: '{style}', b6: '{plan}', b7: '4주 뒤 진단 테스트' },
      distractors: ['95점 보장', '1주차', '주 5일 선행', '한 달짜리 계획표']
    },
    verdict: {
      success: '좋습니다. 4주 뒤 진단 테스트, 기다리겠습니다.',
      hold: '보장반이랑 비교해 보고 연락드리죠.',
      fail: '보장해 주는 데로 옮기겠습니다.'
    },
    mentorEnd: '결과형 아버님 앞에서 점수를 약속하면 떨어지는 날 끝이야. 네가 "재현할 방법과 확인 날짜"를 드린 게 정답이었어.'
  },

  /* -------------------------------------------------- So-so × A 자율형 */
  'So-so-A': {
    id: 'S-A', no: 7, title: '이 정도면 괜찮대요', result: 'So-so', parent: 'A',
    banner: '아이의 "괜찮아" 뒤를 들여다보라.',
    summary: '{grade} {S}. 국어 세 번 연속 81~83점. 자율형 아버님은 "본인이 만족하면 된 거 아닐까요"라고 한다.',
    evidenceDetail: {
      exam: '오답 중 문학 개념어 40%, 비문학 근거 찾기 실패 40%.',
      trend: '1학기 기말 82 → 2학기 중간 81 → 2학기 기말 83',
      homework: '숙제 이행률 90%. 비문학 숙제는 답만 적은 날이 많다.',
      log: '수업 16회 모두 진행. 문학 위주로 수업.',
      photo: '{S}의 수업 노트 구석 메모: "비문학 1등급 받아 보고 싶다"',
      diag: '{style} 성향. 목표 설정 점수가 낮다.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '아버님 문자: "애가 이 정도면 됐다네요ㅎㅎ"'
    },
    quiz: [
      { q: '{S}는 정말로 지금 점수에 만족하고 있다.', a: false, memo: '노트에 "비문학 1등급 받아 보고 싶다"고 적어 두었다.' },
      { q: '오답의 상당수가 비문학 근거 찾기 실패였다.', a: true, memo: '비문학 근거 찾기 실패가 오답의 40%.' },
      { q: '자율형 부모 앞에서는 "이 점수로는 안 된다"고 분명히 말해야 한다.', a: false, memo: '아이 목표를 아이 입으로 말하게 하는 게 먼저다.' }
    ],
    opening: {
      line: '애가 이 정도면 괜찮다고 하네요. 본인이 만족하면 된 거 아닐까 싶어서요.', expr: 'normal',
      choices: [
        { text: '{S}가 만족한다면 그 마음은 존중하고 싶어요. 다만 제가 본 {S} 이야기도 하나 들려드려도 될까요?', trust: 1, best: true, reply: '그럼요, 말씀해 보세요.', expr: 'normal' },
        { text: '네, 그럼 지금처럼 하겠습니다.', trust: 0, reply: '네, 그게 편하겠죠.', expr: 'normal' },
        { text: '이 점수로는 안 됩니다.', trust: -1, ng: '아이·부모 판단 부정', reply: '…애가 괜찮다는데요.', expr: 'doubt' }
      ]
    },
    testimony: {
      title: '이대로도 괜찮은 이유',
      lines: [
        {
          id: 't1', text: '세 번 다 80점대면 안정적인 거잖아요.',
          hint: '안정이 아니라 정체일 수도 있어. 다른 문장을 먼저 보자.',
          press: { reply: '떨어지지만 않으면 된 거죠.', expr: 'normal', keywords: ['세 번 연속 80점대'] },
          neutral: { trend: '네, 꾸준하죠.' }
        },
        {
          id: 't2', text: '애가 이 정도면 됐다고 했어요.',
          hint: '정말 됐다고 생각할까? {S}가 남긴 흔적이 있어. 그때 표정이 어땠는지 여쭤 봐도 좋아.',
          press: { question: '{S}가 "괜찮다"고 할 때 표정은 어땠어요?', reply: '…글쎄요. 실망하기 싫어서 그렇게 말하는 걸 수도 있겠네요.', expr: 'sincere', keywords: ['실망하기 싫은 아이'] },
          present: { photo: { trust: 2, solve: true, coach: '{S} 노트 구석에 이렇게 적혀 있었어요. "비문학 1등급 받아 보고 싶다."', reply: '…애가 이런 걸 썼어요? 저한텐 괜찮다고만 했는데.', expr: 'surprise', keywords: ['비문학 1등급'] } }
        },
        {
          id: 't3', text: '국어는 원래 감으로 푸는 과목 아닌가요?',
          hint: '감이 아니라 근거야. 시험지에 증거가 있어.',
          press: { reply: '책 많이 읽으면 되는 거 아닌가 했죠.', expr: 'normal' },
          present: { exam: { trust: 2, solve: true, coach: '오답의 40%가 비문학에서 근거를 못 찾은 문항이었습니다. 감이 아니라 근거 찾기 훈련으로 바뀌는 과목이에요.', reply: '아, 감으로 하면 안 되는 거군요.', expr: 'surprise', keywords: ['비문학 근거 찾기'] } }
        },
        {
          id: 't4', text: '숙제도 꼬박꼬박 했고요.',
          hint: '숙제는 했지. "어떻게" 했는지가 문제야.',
          press: { reply: '애가 성실하거든요.', expr: 'normal' },
          present: {
            homework: {
              followUp: [
                { text: '네, 90%입니다. 다만 비문학 숙제는 답만 적은 날이 많았어요. 숙제 방식을 바꾸겠습니다.', trust: 1, reply: '아, 답만 적었구나.', expr: 'surprise', keywords: ['답만 적은 숙제'] },
                { text: '{S}가 숙제를 대충 했습니다.', trust: -2, ng: '아이 탓', reply: '꼬박꼬박 했다니까요.', expr: 'angry' }
              ]
            }
          }
        },
        {
          id: 't5', text: '그래도 결국 애가 정하는 거죠.',
          hint: '맞아. 그러니 아이가 고를 수 있게 선택지를 드리자.',
          press: { reply: '저는 애 뜻을 따르는 편이라서요.', expr: 'normal' },
          present: {
            roadmap: {
              followUp: [
                { text: '맞습니다. 그래서 목표는 {S}가 정하고, 제가 방법 두 가지를 제안해서 {S}가 고르게 하겠습니다.', trust: 2, solve: true, reply: '그게 좋겠네요. 애도 그걸 좋아할 거예요.', expr: 'normal', keywords: ['방법 두 가지 중 선택'] },
                { text: '목표는 제가 정해 드리겠습니다.', trust: -1, ng: '주도권 빼앗기', reply: '그럼 애가 또 "괜찮다"고만 할걸요.', expr: 'doubt' }
              ]
            }
          }
        }
      ]
    },
    required: ['t2', 't3', 't5'],
    event: {
      speaker: 'student', line: '(문틈으로) 아빠, 나 진짜 괜찮다니까.', expr: 'normal',
      choices: [
        { text: '{S}야, 노트에 적어 둔 "비문학 1등급", 그거 진짜 해 볼 수 있어. 같이 해 볼래?', trust: 1, best: true, reply: '…그거 봤어요? 음… 해 보고 싶긴 해요.', speaker: 'student' },
        { text: '그래, 네가 괜찮으면 괜찮은 거지.', trust: 0, reply: '(아버님이 고개를 갸웃한다)', speaker: 'narration' },
        { text: '괜찮긴 뭐가 괜찮아.', trust: -1, ng: '아이 판단 부정', reply: '(문을 닫는다)', speaker: 'narration' }
      ]
    },
    final: {
      prompt: '{S}가 "괜찮다"고 한 진짜 이유는…',
      answer: '실망하기 싫은 아이',
      reveal: '…그랬구나. 애가 실망할까 봐 미리 괜찮다고 했던 거네요. 저도 그걸 그대로 믿었고요.',
      wrongReply: '음, 그건 아닌 것 같아요.',
      missingHint: '{S}가 "괜찮다"고 할 때 어땠는지 아버님께 여쭤 봐. "됐다고 했어요" 문장이야.'
    },
    roadmap: {
      template: '이번 방학 목표는 {S}가 노트에 적은 [[b1]]입니다. 1주차에는 [[b2]] 실패 문항부터 다시 보고, 숙제는 [[b3]] 대신 근거에 밑줄 긋기로 바꾸겠습니다. 방법은 [[b4]] 원칙으로 {S}가 고르고, {S}는 [[b5]]이라 [[b6]]으로 가겠습니다.',
      blanks: { b1: '비문학 1등급', b2: '비문학 근거 찾기', b3: '답만 적은 숙제', b4: '방법 두 가지 중 선택', b5: '{style}', b6: '{plan}' },
      distractors: ['문학 개념어 암기만', '지금과 같은 숙제', '코치가 정한 목표', '매일 전화 보고']
    },
    verdict: {
      success: '애랑 목표 같이 정해 볼게요. 방학도 부탁드립니다.',
      hold: '애한테 한번 물어볼게요.',
      fail: '애가 괜찮다니 이번 방학은 쉬어 볼게요.'
    },
    mentorEnd: '자율형 부모님 앞에선 교사가 목표를 정하지 마. {S}가 직접 쓴 메모 한 줄이 어떤 설득보다 강했어.'
  },

  /* -------------------------------------------------- So-so × B 확인형 */
  'So-so-B': {
    id: 'S-B', no: 8, title: '다 했는데 왜요?', result: 'So-so', parent: 'B',
    banner: '양이 아니라 질. 사인이 아니라 숫자.',
    summary: '{grade} {S}. 수학 77 → 76 → 78점. 확인형 어머님은 "숙제는 다 했는데 왜 그대로냐"고 묻는다.',
    evidenceDetail: {
      exam: '오답 중 연산 실수 35%, 같은 유형 반복 오답 45%.',
      trend: '1학기 기말 77 → 2학기 중간 76 → 2학기 기말 78',
      homework: '숙제 이행률 100%. 어머님 사인이 매일 있다.',
      log: '수업 16회 모두 진행. 오답 확인은 매번 5분 이내.',
      photo: '오답 노트 사진. 빨간 펜으로 정답만 베껴 적혀 있다.',
      diag: '{style} 성향. 시험 분석 점수가 가장 낮다.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '어머님 문자: "숙제 다 확인했어요! 오늘도 사인 완료"'
    },
    quiz: [
      { q: '숙제 이행률이 높았다.', a: true, memo: '숙제 100%. 문제는 양이 아니라 질이다.' },
      { q: '오답 노트에 틀린 이유까지 적혀 있다.', a: false, memo: '오답 노트는 정답만 베껴 적었다.' },
      { q: '같은 유형을 반복해서 틀린 비율이 높다.', a: true, memo: '같은 유형 반복 오답이 45%.' }
    ],
    opening: {
      line: '숙제는 매일 제가 확인했는데, 왜 점수가 그대로예요?', expr: 'doubt',
      choices: [
        { text: '매일 확인해 주신 덕분에 숙제는 100%였습니다. 그래서 더 정확히 원인을 찾아왔어요.', trust: 1, best: true, reply: '원인이요? 말씀해 보세요.', expr: 'normal' },
        { text: '원래 이 구간이 정체가 잘 옵니다.', trust: -1, ng: '변명', reply: '그럼 언제까지 기다려야 하죠?', expr: 'angry' },
        { text: '열심히 하고 있으니 조금만 기다려 주세요.', trust: -1, ng: '추상적 약속', reply: '얼마나요? 날짜로 말씀해 주세요.', expr: 'doubt' }
      ]
    },
    testimony: {
      title: '숙제만 하면 되는 이유',
      lines: [
        {
          id: 't1', text: '숙제는 하루도 안 빠지고 다 했어요.',
          hint: '숙제를 "했는지" 말고 "어떻게" 했는지 보여 줄 사진이 있어.',
          press: { reply: '제가 다 확인했으니까요.', expr: 'normal' },
          neutral: { homework: '네, 그 표는 저도 알아요.' },
          present: {
            photo: {
              followUp: [
                { text: '네, 100%입니다. 그런데 오답 노트를 보면 정답만 베껴 적었어요. 이제는 틀린 이유를 한 줄씩 쓰게 하겠습니다.', trust: 2, solve: true, reply: '…정답만 베꼈다고요? 저는 다 채워져 있길래…', expr: 'surprise', keywords: ['정답만 베낀 오답 노트'] },
                { text: '{S}가 오답 노트를 대충 썼습니다.', trust: -2, ng: '아이 탓', reply: '제가 매일 확인했는데 대충이라뇨?', expr: 'angry' }
              ]
            }
          }
        },
        {
          id: 't2', text: '실수만 줄이면 오를 거예요.',
          hint: '실수만일까? 오답 분류표를 다시 봐.',
          press: { reply: '애가 덤벙대서요.', expr: 'normal' },
          present: { exam: { trust: 2, solve: true, coach: '실수는 35%이고, 더 큰 건 같은 유형을 반복해서 틀린 45%입니다. 실수보다 반복 오답이 먼저예요.', reply: '반복 오답… 같은 걸 또 틀렸다는 거죠?', expr: 'surprise', keywords: ['반복 오답 45%'] } }
        },
        {
          id: 't3', text: '저는 매일 사인까지 해 줬어요.',
          hint: '매일 사인하시는 마음이 어떤지 여쭤 봐.',
          press: { question: '매일 확인하시는 게 힘드시진 않으세요?', reply: '…솔직히 지쳐요. 근데 제가 안 보면 애가 안 할까 봐서요.', expr: 'sincere', keywords: ['안 보면 안 할까 봐'] }
        },
        {
          id: 't4', text: '그럼 선생님 수업 시간을 늘리면 되나요?',
          hint: '시간이 아니라 쓰는 법이 문제였어. 수업 일지를 봐.',
          press: { reply: '시간이 부족한 건가 싶어서요.', expr: 'doubt' },
          present: {
            log: {
              followUp: [
                { text: '수업 시간보다 오답 확인 방식이 문제였습니다. 매번 5분이던 오답 확인을 15분으로 늘리고, 같은 유형을 다시 풀게 하겠습니다.', trust: 2, reply: '시간을 늘리는 게 아니라 쓰는 법을 바꾸는 거군요.', expr: 'normal', keywords: ['오답 확인 15분'] },
                { text: '네, 수업을 주 3회로 늘리시죠.', trust: -1, ng: '원인 없는 처방', reply: '…그럼 비용이 또 늘잖아요.', expr: 'doubt' }
              ]
            }
          }
        },
        {
          id: 't5', text: '이번 방학엔 꼭 올라야 해요.',
          hint: '확인형 어머님께는 날짜와 숫자가 보이는 보고 방식을 드려.',
          press: { reply: '꼭이요.', expr: 'doubt' },
          present: {
            roadmap: {
              followUp: [
                { text: '매주 금요일에 반복 오답이 몇 개에서 몇 개로 줄었는지 표로 드리겠습니다. 어머님은 매일 사인 대신 금요일 표만 보시면 됩니다.', trust: 2, solve: true, reply: '금요일 표요? …그럼 저도 좀 쉴 수 있겠네요.', expr: 'surprise', keywords: ['금요일 반복 오답 표'] },
                { text: '꼭 올리겠습니다. 믿어 주세요.', trust: -1, ng: '추상적 약속', reply: '믿는 것만으론 부족해요.', expr: 'doubt' }
              ]
            }
          }
        }
      ]
    },
    required: ['t1', 't2', 't5'],
    event: {
      speaker: 'parent', line: '다른 엄마들은 단톡방에 매일 숙제 인증 사진을 올리던데, 선생님도 매일 보내 주실 수 있어요?', expr: 'doubt',
      choices: [
        { text: '매일 사진 대신 금요일에 한 주를 묶어 보여드릴게요. 그래야 {S}도 스스로 하는 힘이 생겨요.', trust: 1, best: true, reply: '…그것도 일리가 있네요.', expr: 'normal' },
        { text: '네, 매일 보내드릴게요.', trust: 0, reply: '좋아요. 꼭이요.', expr: 'normal' },
        { text: '그런 건 좀 과하신 것 같아요.', trust: -1, ng: '부모 요구 무시', reply: '과하다니요?', expr: 'angry' }
      ]
    },
    final: {
      prompt: '어머님이 정말 걱정하시는 건…',
      answer: '안 보면 안 할까 봐',
      reveal: '…맞아요. 제가 손을 놓으면 애가 바로 안 할까 봐, 그래서 매일 붙잡고 있었어요.',
      wrongReply: '그것도 있지만…',
      missingHint: '어머님이 매일 사인하시는 게 어떤지 여쭤 봐. "사인까지 해 줬어요" 문장이야.'
    },
    roadmap: {
      template: '1주차에는 [[b1]]의 원인부터 분류하고, 숙제는 [[b2]] 대신 틀린 이유 한 줄 쓰기로 바꿉니다. 수업에서는 [[b3]]으로 같은 유형을 다시 풉니다. {S}는 [[b4]]이라 [[b5]]으로 가고, 어머님께는 매일 사인 대신 [[b6]]를 드리겠습니다.',
      blanks: { b1: '반복 오답 45%', b2: '정답만 베낀 오답 노트', b3: '오답 확인 15분', b4: '{style}', b5: '{plan}', b6: '금요일 반복 오답 표' },
      distractors: ['수업 주 3회', '매일 인증 사진', '연산 문제집 3권', '다음 시험 90점 보장']
    },
    verdict: {
      success: '금요일 표 기다릴게요. 저도 사인은 좀 쉬어 볼게요.',
      hold: '애 아빠랑 상의해 보고요.',
      fail: '다른 선생님도 한번 알아볼게요.'
    },
    mentorEnd: '확인형 어머님의 매일 사인은 불안의 다른 이름이야. 금요일 표가 그 불안을 숫자로 바꿔 드린 거지.'
  },

  /* -------------------------------------------------- So-so × C 무관심형 */
  'So-so-C': {
    id: 'S-C', no: 9, title: '뭐 그냥 그렇죠', result: 'So-so', parent: 'C',
    banner: '조용한 정체는 조용한 이탈로 이어진다.',
    summary: '{grade} {S}. 영어 1년째 70점대. 무관심형 어머님은 "계속 해 주세요"라는 말뿐이다.',
    evidenceDetail: {
      exam: '72점. 단어 문항 오답 50%. 서술형은 빈칸으로 냄.',
      trend: '1학기 기말 71 → 2학기 중간 73 → 2학기 기말 72',
      homework: '숙제 이행률 70%. 금요일 숙제가 자주 밀린다.',
      log: '수업 16회 모두 진행. 수업 방식은 1년째 그대로.',
      photo: '{S}의 단어장. 같은 단어에 별표가 세 번씩 쳐져 있다.',
      diag: '{style} 성향. 동기 점수가 계속 내려가는 중.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '최근 3개월 어머님 답장: 전부 "네"'
    },
    quiz: [
      { q: '금요일 숙제가 자주 밀렸다.', a: true, memo: '금요일 숙제가 자주 밀린다. 분량을 목요일로 당겨야 한다.' },
      { q: '수업 방식을 여러 번 바꿔 봤다.', a: false, memo: '수업 방식은 1년째 그대로다.' },
      { q: '무관심형 어머님께는 긴 설명이 효과적이다.', a: false, memo: '짧고 쉬운 부탁 하나가 효과적이다.' }
    ],
    opening: {
      line: '(시계를 보며) 뭐 그냥 그렇죠. 계속 해 주세요.', expr: 'normal',
      choices: [
        { text: '계속 맡겨 주셔서 감사합니다. 그런데 이대로면 방학이 그냥 지나갈 것 같아 딱 하나만 바꾸고 싶어요.', trust: 1, best: true, reply: '…하나만요? 뭔데요?', expr: 'normal' },
        { text: '네, 지금처럼 계속하겠습니다.', trust: -1, ng: '정체 방치', reply: '네~', expr: 'normal' },
        { text: '어머님, 솔직히 이 점수는 심각합니다.', trust: -1, ng: '불안 조장', reply: '…갑자기요?', expr: 'angry' }
      ]
    },
    testimony: {
      title: '그냥 계속하면 되는 이유',
      lines: [
        {
          id: 't1', text: '점수가 떨어진 건 아니잖아요.',
          hint: '사실이야. 문제는 "안 오른 것"이지.',
          press: { reply: '안 떨어졌으면 된 거죠.', expr: 'normal', keywords: ['1년째 70점대'] },
          neutral: { trend: '네, 비슷하죠.' }
        },
        {
          id: 't2', text: '선생님이 하시는 대로 하면 되겠죠.',
          hint: '1년째 같은 방식이었다는 기록이 있어. 먼저 인정하자.',
          press: { reply: '전 잘 모르니까요.', expr: 'normal' },
          present: {
            log: {
              followUp: [
                { text: '1년째 같은 방식이었습니다. 제가 먼저 바꾸겠습니다. 틀린 단어는 다음 수업 첫 5분에 다시 보고, 단어 시험은 수업 끝에 봅니다.', trust: 2, solve: true, reply: '…선생님이 먼저 바꾸신다니 좋네요.', expr: 'surprise', keywords: ['수업 방식 변경'] },
                { text: '제 방식은 문제가 없습니다.', trust: -1, ng: '변명', reply: '그럼 왜 그대로죠?', expr: 'doubt' }
              ]
            }
          }
        },
        {
          id: 't3', text: '애가 원래 영어를 별로 안 좋아해서요.',
          hint: '싫어하는 게 아니라 같은 단어에서 막히는 거야. 증거가 있어. 집에서 {S}가 무슨 말을 했는지 여쭤 보는 것도 좋아.',
          press: { question: '집에서 {S}가 영어 얘기를 한 적 있어요?', reply: '…"엄마는 내 성적 관심 없잖아" 그러더라고요. 좀 찔렸어요.', expr: 'sincere', keywords: ['엄마는 관심 없잖아'] },
          present: {
            exam: { trust: 2, solve: true, coach: '오답의 절반이 단어 문항이었습니다. 싫어서가 아니라 같은 단어에서 계속 막히는 거예요.', reply: '아, 단어 때문이었구나.', expr: 'surprise', keywords: ['단어 오답 50%'] },
            photo: { trust: 2, solve: true, coach: '단어장을 보면 같은 단어에 별표가 세 번씩 있어요. 외우려고 애쓴 흔적이에요.', reply: '…애가 애는 쓰고 있었네요.', expr: 'surprise', keywords: ['단어 오답 50%'] }
          }
        },
        {
          id: 't4', text: '금요일엔 애가 학원이 많아서 숙제가 밀려요.',
          hint: '숙제 기록에 요일별 패턴이 있어.',
          press: { reply: '요일 일정은 잘 몰라서요.', expr: 'normal' },
          present: { homework: { trust: 1, coach: '금요일 숙제만 자주 밀렸어요. 금요일 분량을 목요일로 당기겠습니다.', reply: '그렇게 하면 되겠네요.', expr: 'normal', keywords: ['금요일 분량 목요일로'] } }
        },
        {
          id: 't5', text: '저한테 따로 연락은 안 하셔도 돼요.',
          hint: '짧게, 눈에 보이게. 한 주에 사진 한 장이면 돼.',
          press: { reply: '바빠서요.', expr: 'normal' },
          present: {
            roadmap: {
              followUp: [
                { text: '일요일마다 {S} 단어장 사진 한 장만 보내드릴게요. 별표가 줄어드는 게 보이실 거예요.', trust: 2, solve: true, reply: '사진 한 장이면… 볼 수 있죠.', expr: 'normal', keywords: ['일요일 사진 한 장'] },
                { text: '매주 상담 전화를 30분씩 드리겠습니다.', trust: -1, ng: '긴 설명', reply: '그건 좀…', expr: 'doubt' }
              ]
            }
          }
        }
      ]
    },
    required: ['t2', 't3', 't5'],
    event: {
      speaker: 'parent', line: '(카톡 알림을 보며) 아, 동네 엄마들이 겨울 특강 같이 보내자는데요.', expr: 'normal',
      choices: [
        { text: '특강도 좋지만, {S}에게 지금 필요한 건 막힌 단어부터 푸는 거예요. 특강은 4주 뒤에 같이 판단하시죠.', trust: 1, best: true, reply: '4주 뒤요? 그래요.', expr: 'normal' },
        { text: '편하신 대로 하세요.', trust: 0, reply: '네, 생각해 볼게요.', expr: 'normal' },
        { text: '특강 가면 수업이랑 겹쳐서 안 됩니다.', trust: -1, ng: '일방 통보', reply: '안 된다고요?', expr: 'angry' }
      ]
    },
    final: {
      prompt: '어머님이 정말 마음에 걸리시는 건…',
      answer: '엄마는 관심 없잖아',
      reveal: '…애가 그렇게 말했을 때 아무 말도 못 했어요. 관심이 없는 게 아니라, 뭘 해야 할지 몰랐어요.',
      wrongReply: '그것보다는요…',
      missingHint: '{S}가 집에서 영어 얘기를 한 적 있는지 여쭤 봐. "영어를 별로 안 좋아해서요" 문장이야.'
    },
    roadmap: {
      template: '이번 방학엔 [[b1]]부터 합니다. 1~3주차에는 [[b2]] 문제를 잡고, 숙제는 [[b3]] 당기겠습니다. {S}는 [[b4]]이라 [[b5]]으로 가고, 어머님께는 [[b6]]만 보내드릴게요. 사진을 보시고 {S}에게 "애썼네" 한마디만 해 주세요.',
      blanks: { b1: '수업 방식 변경', b2: '단어 오답 50%', b3: '금요일 분량 목요일로', b4: '{style}', b5: '{plan}', b6: '일요일 사진 한 장' },
      distractors: ['겨울 특강 3개', '매주 30분 통화', '지금과 같은 수업', '단어장 2권 추가']
    },
    verdict: {
      success: '일요일 사진 기다릴게요. 애한테 한마디도 해 볼게요.',
      hold: '애 아빠랑 얘기해 볼게요.',
      fail: '동네 엄마들이랑 특강 보낼게요.'
    },
    mentorEnd: '무관심형 어머님도 마음은 있어. 방법을 몰랐던 거지. "사진 한 장, 한마디"가 어머님이 다시 들어올 문이었어.'
  },

  /* -------------------------------------------------- Bad × A 자율형 */
  'Bad-A': {
    id: 'B-A', no: 10, title: '혼자 해 보겠대요', result: 'Bad', parent: 'A',
    banner: '결정은 존중한다. 조건은 같이 정한다.',
    summary: '{grade} {S}. 사회 84점 → 66점. 자율형 아버님이 "애가 과외가 안 맞는다며 혼자 해 보겠대요"라고 한다.',
    evidenceDetail: {
      exam: '도표·자료 해석 문항 오답 60%. 암기 문항은 대부분 정답.',
      trend: '1학기 기말 80 → 2학기 중간 84 → 2학기 기말 66',
      homework: '시험 전 2주 숙제 이행률 50%',
      log: '수업 16회 진행. 자료 해석 연습은 2회뿐.',
      photo: '{S}가 혼자 만든 요약 노트. 암기 내용은 꼼꼼하다.',
      diag: '{style} 성향. 자기주도 점수는 높고 자료 해석 점수가 낮다.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '아버님 문자: "애가 요즘 많이 속상해해요."'
    },
    quiz: [
      { q: '암기 문항에서 많이 틀렸다.', a: false, memo: '암기 문항은 대부분 맞혔다. 무너진 건 자료 해석이다.' },
      { q: '수업에서 자료 해석 연습이 부족했다.', a: true, memo: '자료 해석 연습은 2회뿐이었다. 내 몫이다.' },
      { q: '"혼자 해 보겠다"는 말은 무조건 말려야 한다.', a: false, memo: '결정은 존중하고, 혼자 할 수 있는 조건을 같이 점검한다.' }
    ],
    opening: {
      line: '애가 과외가 안 맞는 것 같다고, 방학엔 혼자 해 보겠대요.', expr: 'doubt',
      choices: [
        { text: '{S}가 스스로 해 보겠다고 한 건 좋은 신호예요. 그 마음이 꺾이지 않게 하고 싶습니다.', trust: 1, best: true, reply: '…그렇게 말씀해 주시니 다행이네요.', expr: 'normal' },
        { text: '점수가 떨어져서 그런 거니 금방 괜찮아질 거예요.', trust: 0, reply: '그럴까요…', expr: 'doubt' },
        { text: '혼자 하면 더 떨어집니다.', trust: -1, ng: '위협', reply: '…그건 해 봐야 알죠.', expr: 'angry' }
      ]
    },
    testimony: {
      title: '혼자 해도 되는 이유',
      lines: [
        {
          id: 't1', text: '18점이나 떨어졌으니 방법을 바꿔야죠.',
          hint: '맞는 말이야. 무엇을 바꿔야 하는지 다른 문장에서 보여 드리자.',
          press: { reply: '애도 그렇게 생각하더라고요.', expr: 'normal', keywords: ['18점 하락'] },
          neutral: { trend: '네, 그래프 그대로예요.' }
        },
        {
          id: 't2', text: '과외 방식이 애한테 안 맞는 것 같아요.',
          hint: '인정할 부분이 있어. 수업 일지를 봐.',
          press: { reply: '애 말로는 그렇대요.', expr: 'doubt' },
          present: {
            log: {
              followUp: [
                { text: '맞는 말씀입니다. 이번 시험은 자료 해석이 많았는데 수업에서 2번밖에 연습하지 못했어요. 제 부족입니다.', trust: 2, solve: true, reply: '…선생님이 먼저 그렇게 말씀하시니 놀랍네요.', expr: 'surprise', keywords: ['자료 해석 연습 2회'] },
                { text: '제 수업 방식엔 문제가 없습니다.', trust: -1, ng: '변명', reply: '그럼 애가 문제라는 건가요?', expr: 'angry' }
              ]
            }
          }
        },
        {
          id: 't3', text: '애는 혼자서도 정리를 잘해요.',
          hint: '맞아, 그 힘을 인정해 드려. 그리고 요즘 {S}가 집에서 어떤지도 여쭤 봐.',
          press: { question: '요즘 {S}는 집에서 어때요?', reply: '…많이 속상해해요. 열심히 했는데 떨어졌다고. 저도 뭐라 말해 줘야 할지 모르겠어요.', expr: 'sincere', keywords: ['열심히 했는데 떨어진 아이'] },
          present: { photo: { trust: 1, coach: '맞아요. {S}가 혼자 만든 요약 노트를 보면 암기는 정말 꼼꼼해요. 혼자 할 힘은 충분합니다.', reply: '그렇죠? 애가 정리는 잘해요.', expr: 'normal', keywords: ['꼼꼼한 요약 노트'] } }
        },
        {
          id: 't4', text: '틀린 건 다 외울 거라고 하던데요.',
          hint: '외우는 게 문제였을까? 시험지를 봐.',
          press: { reply: '애가 암기는 자신 있대요.', expr: 'normal' },
          present: { exam: { trust: 2, solve: true, coach: '암기 문항은 대부분 맞혔어요. 틀린 건 도표와 자료 해석입니다. 더 외우는 게 아니라 해석하는 연습이 필요해요.', reply: '…외우는 문제가 아니었군요.', expr: 'surprise', keywords: ['도표·자료 해석'] } }
        },
        {
          id: 't5', text: '그래서 이번 방학은 애한테 맡겨 보려고요.',
          hint: '결정을 존중하되, 혼자 할 수 있는 조건을 같이 점검하자고 제안해.',
          press: { reply: '애가 원하니까요.', expr: 'normal' },
          present: {
            roadmap: {
              followUp: [
                { text: '좋습니다. 첫 4주는 {S}가 직접 계획을 짜고, 저는 자료 해석만 주 1회 점검하겠습니다. 4주 뒤 {S}랑 함께 다시 정하시죠.', trust: 2, solve: true, reply: '4주 동안 애가 해 보고, 같이 정한다… 그거 좋네요.', expr: 'normal', keywords: ['4주 공동 점검'] },
                { text: '그래도 방학엔 수업을 늘려야 합니다.', trust: -1, ng: '아이 결정 무시', reply: '애가 싫다는데요.', expr: 'doubt' }
              ]
            }
          }
        }
      ]
    },
    required: ['t2', 't4', 't5'],
    event: {
      speaker: 'student', line: '(방에서 나와) 아빠, 나 진짜 혼자 할 거야.', expr: 'normal',
      choices: [
        { text: '{S}야, 네 요약 노트 정말 꼼꼼하더라. 혼자 해 봐. 대신 도표 문제만 일주일에 한 번 같이 보자.', trust: 1, best: true, reply: '…일주일에 한 번이면 괜찮아요.', speaker: 'student' },
        { text: '혼자 하면 또 떨어질 거야.', trust: -1, ng: '위협', reply: '(방으로 들어가 버린다)', speaker: 'narration' },
        { text: '아버님, {S}는 잠깐 들어가 있으라고 해 주세요.', trust: -1, ng: '아이 배제', reply: '(아버님이 머뭇거린다)', speaker: 'narration' }
      ]
    },
    final: {
      prompt: '아버님이 정말 걱정하시는 건…',
      answer: '열심히 했는데 떨어진 아이',
      reveal: '…네. 점수보다 애가 "해도 안 된다"고 생각할까 봐 그게 제일 무서워요.',
      wrongReply: '그것도 있지만, 그게 다는 아니에요.',
      missingHint: '요즘 {S}가 집에서 어떤지 아직 못 여쭤 봤지? "정리를 잘해요" 문장에서 물어봐.'
    },
    roadmap: {
      template: '첫 4주는 [[b1]] 방식으로 갑니다. {S}가 직접 짠 계획에 [[b2]] 연습만 주 1회 얹고, 암기는 {S}의 [[b3]]를 그대로 씁니다. {S}는 [[b4]]이라 [[b5]]으로 가고, [[b6]]에 {S}와 함께 다음 단계를 정하겠습니다.',
      blanks: { b1: '4주 공동 점검', b2: '도표·자료 해석', b3: '꼼꼼한 요약 노트', b4: '{style}', b5: '{plan}', b6: '4주 뒤' },
      distractors: ['수업 주 3회', '틀린 것 전부 암기', '코치가 짠 계획표 그대로', '매일 전화 보고']
    },
    verdict: {
      success: '4주 동안 애를 믿어 볼게요. 점검은 꼭 부탁드려요.',
      hold: '애랑 한 번 더 얘기해 볼게요.',
      fail: '이번 방학은 애 혼자 해 보는 걸로 할게요.'
    },
    mentorEnd: '자율형 아버님은 "아이 결정을 존중한다"는 확신이 들면 선생님을 붙잡아 두셔. 혼자 할 조건을 같이 정한 게 핵심이었어.'
  },

  /* -------------------------------------------------- Bad × B 확인형 */
  'Bad-B': {
    id: 'B-B', no: 11, title: '진도는 다 나간 거죠?', result: 'Bad', parent: 'B',
    banner: '기록은 숨기지 않는다. 먼저 꺼낸다.',
    summary: '{grade} {S}. 수학 85점 → 67점. 확인형 어머님이 "진도는 다 나간 거 맞냐"며 수업 기록을 묻는다.',
    evidenceDetail: {
      exam: '함수 단원 응용 문항 오답 70%. 계산 문항은 대부분 정답.',
      trend: '1학기 기말 82 → 2학기 중간 85 → 2학기 기말 67',
      homework: '평소 숙제 이행률 95% → 시험 전 2주 55%',
      log: '예정 16회 중 14회 진행. 보강 2회 중 1회만 실시.',
      photo: '시험 전 2주 플래너. 학원 보강 일정이 겹쳐 빈칸이 많다.',
      diag: '{style} 성향. 최근 피로도 점수가 높다.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '어머님 문자(11월): "다음 주 학원 보강이 생겨서 과외 한 번 빠질게요"'
    },
    quiz: [
      { q: '예정된 보강을 모두 했다.', a: false, memo: '보강 2회 중 1회만 했다. 내 책임이다.' },
      { q: '시험 전 2주 숙제 이행률이 크게 떨어졌다.', a: true, memo: '95% → 55%. 학원 보강 일정이 겹친 시기다.' },
      { q: '확인형 어머님 앞에서는 불리한 기록을 숨기는 게 낫다.', a: false, memo: '기록을 그대로 보여 주고 부족한 점은 먼저 인정한다.' }
    ],
    opening: {
      line: '진도는 다 나간 거 맞아요? 숙제 확인은 제대로 하신 거죠?', expr: 'angry',
      choices: [
        { text: '걱정이 크셨을 것 같습니다. 이번 학기 수업 기록을 그대로 가져왔어요. 같이 보시죠.', trust: 1, best: true, reply: '…그래요, 보여 주세요.', expr: 'doubt' },
        { text: '네, 다 했습니다. 걱정 안 하셔도 됩니다.', trust: -1, ng: '추상적 약속', reply: '그럼 점수는 왜 이래요?', expr: 'angry' },
        { text: '{S}가 숙제를 안 해 와서 그렇습니다.', trust: -2, ng: '책임 전가', reply: '지금 애 탓을 하시는 거예요?', expr: 'angry' }
      ]
    },
    testimony: {
      title: '선생님 관리가 부족했던 이유',
      lines: [
        {
          id: 't1', text: '85점에서 67점이에요. 18점이요.',
          hint: '사실이야. 인정하고 다음으로.',
          press: { reply: '제가 매일 확인했는데도요.', expr: 'doubt', keywords: ['18점 하락'] },
          neutral: { trend: '네, 저도 그 숫자 알아요.' }
        },
        {
          id: 't2', text: '수업은 빠짐없이 한 거 맞죠?',
          hint: '불리한 기록이어도 그대로 보여 드려야 해.',
          press: { reply: '제 수첩에도 적어 뒀거든요.', expr: 'doubt' },
          present: {
            log: {
              followUp: [
                { text: '아닙니다. 예정 16회 중 14회를 했고, 보강도 2회 중 1회만 했습니다. 제가 더 챙겼어야 했습니다.', trust: 2, solve: true, reply: '…솔직하게 말씀해 주시니 오히려 믿음이 가네요.', expr: 'surprise', keywords: ['보강 1회'] },
                { text: '네, 빠짐없이 했습니다.', trust: -2, ng: '기록 숨기기', reply: '제 수첩엔 두 번 빠진 걸로 돼 있는데요?', expr: 'angry', mentor: '확인형 어머님은 다 적어 두셔. 기록은 숨기면 안 돼.' }
              ]
            }
          }
        },
        {
          id: 't3', text: '숙제도 매일 했다고 들었어요.',
          hint: '숙제 기록을 보여 드리되 아이 탓은 금지. 그 2주 동안 {S} 일정이 어땠는지 여쭤 보는 것도 중요해.',
          press: { question: '시험 전 2주 동안 {S} 일정은 어땠어요?', reply: '…학원 보강이 겹쳐서 밤 11시에 들어왔어요. 애가 너무 지쳐 보였는데, 제가 그냥 다 가라고 했어요.', expr: 'sincere', keywords: ['밤 11시에 들어온 아이'] },
          present: {
            homework: {
              followUp: [
                { text: '평소엔 95%였는데, 시험 전 2주는 55%로 떨어졌습니다. 그때 일정이 겹쳤는데 제가 분량을 조정하지 못했어요.', trust: 2, solve: true, reply: '…그 2주가 학원 보강 기간이었죠. 저도 몰랐네요.', expr: 'surprise', keywords: ['시험 전 2주 55%'] },
                { text: '숙제를 안 한 날이 많았습니다.', trust: -1, ng: '아이 탓', reply: '그걸 왜 이제 말씀하세요?', expr: 'angry' }
              ]
            }
          }
        },
        {
          id: 't4', text: '기본도 안 된 거 아니에요?',
          hint: '계산은 맞혔어. 무너진 곳이 어딘지 정확히 짚자.',
          press: { reply: '기본부터 다시 해야 하나 싶어서요.', expr: 'doubt' },
          present: { exam: { trust: 2, coach: '계산 문항은 대부분 맞혔습니다. 무너진 건 함수 단원 응용이에요. 기본이 아니라 응용입니다.', reply: '함수 응용… 그 단원만 집중하면 되는 거네요.', expr: 'surprise', keywords: ['함수 응용'] } }
        },
        {
          id: 't5', text: '방학엔 어떻게 관리하실 건데요?',
          hint: '확인형 어머님께는 보고 주기와 숫자를 드려.',
          press: { reply: '구체적으로요.', expr: 'doubt' },
          present: {
            roadmap: {
              followUp: [
                { text: '화요일과 금요일, 주 2번 진도와 숙제 이행률을 표로 보내드리고, 밀린 함수 단원은 3주차까지 복구하겠습니다.', trust: 2, solve: true, reply: '화요일, 금요일. 적어 둘게요.', expr: 'normal', keywords: ['화·금 주 2회 보고'] },
                { text: '이번엔 잘 관리하겠습니다.', trust: -1, ng: '추상적 약속', reply: '"잘"이 뭔데요?', expr: 'doubt' }
              ]
            }
          }
        }
      ]
    },
    required: ['t2', 't3', 't5'],
    event: {
      speaker: 'parent', line: '(수첩을 넘기며) 그리고 보강 빠진 1회, 그건 어떻게 하실 거예요?', expr: 'doubt',
      choices: [
        { text: '다음 주 안에 보강하겠습니다. 날짜는 오늘 같이 정하시죠.', trust: 1, best: true, reply: '좋아요. 수요일 어때요?', expr: 'normal' },
        { text: '방학 때 적당히 넣겠습니다.', trust: -1, ng: '추상적 약속', reply: '적당히요?', expr: 'angry' },
        { text: '그건 어머님이 빠지자고 하신 날이었는데요.', trust: -1, ng: '책임 전가', reply: '…그래서요?', expr: 'angry' }
      ]
    },
    final: {
      prompt: '어머님이 정말 마음에 걸리시는 건…',
      answer: '밤 11시에 들어온 아이',
      reveal: '…사실 제가 학원 보강까지 다 보내서 애가 지쳤던 거예요. 그걸 선생님 탓으로 돌리고 싶었나 봐요.',
      wrongReply: '그것도 맞는데… 그게 다는 아니에요.',
      missingHint: '시험 전 2주 동안 {S} 일정이 어땠는지 여쭤 봐. 숙제 문장이야.'
    },
    roadmap: {
      template: '1~3주차에는 [[b1]] 단원을 다시 세우고, 빠진 [[b2]]도 다음 주 수요일에 채우겠습니다. 일정이 겹치는 주에는 숙제 분량을 미리 줄여 [[b3]] 같은 일이 없게 하겠습니다. {S}는 [[b4]]이라 [[b5]]으로 가고, 어머님께는 [[b6]]를 드리겠습니다.',
      blanks: { b1: '함수 응용', b2: '보강 1회', b3: '시험 전 2주 55%', b4: '{style}', b5: '{plan}', b6: '화·금 주 2회 보고' },
      distractors: ['수업 주 4회', '방학 때 적당히 보강', '매일 인증 사진', '다음 시험 90점 보장']
    },
    verdict: {
      success: '화요일, 금요일 표 기다릴게요. 이번 방학도 부탁드려요.',
      hold: '다른 데도 좀 알아보고 연락드릴게요.',
      fail: '관리 잘해 주는 학원으로 옮길게요.'
    },
    mentorEnd: '확인형 어머님은 기록을 숨기면 끝이고, 먼저 꺼내면 신뢰가 생겨. 네가 빠진 보강까지 먼저 말한 게 판을 바꿨어.'
  },

  /* -------------------------------------------------- Bad × C 무관심형 */
  'Bad-C': {
    id: 'B-C', no: 12, title: '원래 그런 애예요', result: 'Bad', parent: 'C',
    banner: '"원래 그래요" 뒤에 숨은 마음을 찾아라.',
    summary: '{grade} {S}. 국어 79점 → 58점. 무관심형 어머님은 "애가 원래 공부를 안 좋아해서요"라고 한다.',
    evidenceDetail: {
      exam: '시험 범위 마지막 두 단원 문항은 전부 오답. 앞 단원은 80% 정답.',
      trend: '1학기 기말 75 → 2학기 중간 79 → 2학기 기말 58',
      homework: '시험 전 3주 숙제 이행률 40%',
      log: '수업 16회 진행. 마지막 두 단원은 시험 3일 전에 급히 나감.',
      photo: '시험 전날 밤 11시에 {S}가 보낸 카톡: "선생님 저 이거 다 못 볼 것 같아요"',
      diag: '{style} 성향. 최근 동기 점수가 가장 낮다.',
      roadmap: '5단계 틀만 잡아 둔 초안',
      msg: '어머님 답장: "애가 원래 그래요"'
    },
    quiz: [
      { q: '시험 범위 앞 단원도 많이 틀렸다.', a: false, memo: '앞 단원은 80% 맞혔다. 무너진 건 마지막 두 단원이다.' },
      { q: '마지막 두 단원을 급하게 나간 건 수업 진도 탓이 크다.', a: true, memo: '시험 3일 전에 급히 나갔다. 내 진도 관리 문제다.' },
      { q: '{S}는 시험 전날 포기하려는 신호를 보냈다.', a: true, memo: '전날 밤 "다 못 볼 것 같아요"라고 보냈다.' }
    ],
    opening: {
      line: '(시큰둥하게) 아 그래요? 애가 원래 공부를 별로 안 좋아해서요.', expr: 'normal',
      choices: [
        { text: '{S}가 겉으론 아무렇지 않아 보여도 속으로 많이 낙담해 있어요. 그 얘기를 꼭 드리고 싶었습니다.', trust: 1, best: true, reply: '…낙담이요? 애가요?', expr: 'surprise' },
        { text: '네, 그래도 방학 때 열심히 시키겠습니다.', trust: -1, ng: '부모를 상담에서 빼기', reply: '네~ 알아서 해 주세요.', expr: 'normal' },
        { text: '원래 공부 안 좋아하는 애는 없습니다.', trust: -1, ng: '부모 말 정면 반박', reply: '…저보다 애를 더 잘 아세요?', expr: 'angry' }
      ]
    },
    testimony: {
      title: '원래 그런 애인 이유',
      lines: [
        {
          id: 't1', text: '79점에서 58점이면, 뭐 그 정도죠.',
          hint: '사실이야. 어디서 떨어졌는지가 중요해.',
          press: { reply: '애가 원래 국어는 약했어요.', expr: 'normal', keywords: ['21점 하락'] },
          neutral: { trend: '네, 떨어졌네요.' }
        },
        {
          id: 't2', text: '공부를 안 하니까 떨어진 거겠죠.',
          hint: '정말 다 안 한 걸까? 시험지를 단원별로 봐.',
          press: { reply: '휴대폰만 보던데요.', expr: 'doubt' },
          present: { exam: { trust: 2, solve: true, coach: '앞 단원은 80%를 맞혔어요. 틀린 건 마지막 두 단원뿐이에요. 안 한 게 아니라 끝까지 못 간 겁니다.', reply: '…앞부분은 맞혔다고요?', expr: 'surprise', keywords: ['마지막 두 단원'] } }
        },
        {
          id: 't3', text: '선생님 수업은 문제없었던 거죠?',
          hint: '인정할 게 있어. 수업 일지를 봐.',
          press: { reply: '그냥 여쭤보는 거예요.', expr: 'normal' },
          present: {
            log: {
              followUp: [
                { text: '아니요, 제 문제도 있었습니다. 마지막 두 단원을 시험 3일 전에야 급히 나갔어요. 진도를 더 일찍 끝냈어야 했습니다.', trust: 2, solve: true, reply: '…선생님이 그렇게까지 말씀하시니 할 말이 없네요.', expr: 'surprise', keywords: ['시험 3일 전 급한 진도'] },
                { text: '네, 수업은 문제없었습니다.', trust: -1, ng: '변명', reply: '그럼 애 문제라는 거네요.', expr: 'doubt' }
              ]
            }
          }
        },
        {
          id: 't4', text: '애가 공부 얘기는 저한테 안 해요.',
          hint: '{S}가 시험 전날 누구에게 무슨 말을 했는지 보여 드려. 요즘 집에서 어떤지도 여쭤 봐.',
          press: { question: '혹시 {S}가 요즘 집에서 어떤 모습이에요?', reply: '…방에서 휴대폰만 봐요. 근데 그게 혹시 포기한 건가 싶어서, 사실 무서워서 안 물어봤어요.', expr: 'sincere', keywords: ['포기했을까 봐 못 묻는 엄마'] },
          present: { photo: { trust: 2, coach: '시험 전날 밤 11시에 {S}가 저한테 보낸 메시지예요. "선생님 저 이거 다 못 볼 것 같아요."', reply: '…애가 이런 문자를 보냈어요? 저는 자는 줄 알았는데.', expr: 'surprise', keywords: ['전날 밤 11시 문자'] } }
        },
        {
          id: 't5', text: '방학엔 선생님이 알아서 해 주세요.',
          hint: '"알아서"는 위험해. 어머님 몫을 아주 작게 드려.',
          press: { reply: '전 잘 모르니까요.', expr: 'normal' },
          present: {
            roadmap: {
              followUp: [
                { text: '제가 매 수업 후에 전화나 문자로 진행 상황을 알려드릴게요. 어머님은 그걸 보시고 {S}에게 "애썼네" 한마디만 해 주세요.', trust: 2, solve: true, reply: '…그 정도는 할 수 있어요.', expr: 'sincere', keywords: ['수업 후 연락과 한마디'] },
                { text: '네, 알아서 하겠습니다.', trust: -1, ng: '관심의 보류 방치', reply: '네~', expr: 'normal' }
              ]
            }
          }
        }
      ]
    },
    required: ['t2', 't3', 't5'],
    event: {
      speaker: 'student', line: '(방문을 열고) 엄마, 나 국어 그만할래.', expr: 'normal',
      choices: [
        { text: '{S}야, 앞 단원은 80%나 맞혔어. 끝까지 못 간 것뿐이야. 마지막 두 단원만 같이 다시 해 보자.', trust: 1, best: true, reply: '…80%요? 진짜요?', speaker: 'student' },
        { text: '그만두면 더 떨어져.', trust: -1, ng: '위협', reply: '(문을 쾅 닫는다)', speaker: 'narration' },
        { text: '어머님, {S} 좀 들어가 있으라고 해 주세요.', trust: -1, ng: '아이 배제', reply: '(어머님이 난감한 표정을 짓는다)', speaker: 'narration' }
      ]
    },
    final: {
      prompt: '어머님이 정말 마음에 걸리시는 건…',
      answer: '포기했을까 봐 못 묻는 엄마',
      reveal: '…맞아요. 애가 포기한 걸까 봐 무서워서, 일부러 "원래 그래요"라고 했어요.',
      wrongReply: '음… 그것보다는요.',
      missingHint: '{S}가 집에서 어떤 모습인지 여쭤 봐. "공부 얘기는 안 해요" 문장이야.'
    },
    roadmap: {
      template: '1~3주차에는 [[b1]]을 처음부터 다시 세우고, 새 학년 진도는 [[b2]] 같은 일이 없게 시험 2주 전에 끝내겠습니다. {S}는 [[b3]]이라 [[b4]]으로 가고, [[b5]] 방식으로 어머님과 함께 가겠습니다. 첫 결과는 [[b6]] 보여드릴게요.',
      blanks: { b1: '마지막 두 단원', b2: '시험 3일 전 급한 진도', b3: '{style}', b4: '{plan}', b5: '수업 후 연락과 한마디', b6: '4주 뒤' },
      distractors: ['국어 문제집 3권', '방학 내내 휴회', '알아서 진행', '매주 30분 통화']
    },
    verdict: {
      success: '애한테 한마디 해 볼게요. 방학도 부탁드려요.',
      hold: '애한테 물어보고 연락드릴게요.',
      fail: '애가 그만하고 싶다니 쉬어 볼게요.'
    },
    mentorEnd: '"원래 그래요"는 포기가 아니라 겁이었어. 네가 {S}의 문자를 보여 드린 순간, 어머님이 다시 아이 쪽으로 돌아서셨지.'
  }
});
