/* 자동 생성: build/e2_src.py — 학년별(초2) 대본 덮어쓰기 */
window.SUBJECTS = window.SUBJECTS || { names: {}, native: {}, variants: {} };
window.SUBJECTS.grades = {
 "e2": {
  "coreOnly": true,
  "notes": {
   "kor": "단원평가·받아쓰기 기준으로 대본이 바뀝니다.",
   "eng": "학원·과외 영어(파닉스·사이트워드·리딩북·단어테스트) 기준으로 대본이 바뀝니다.",
   "math": "단원평가(곱셈구구·길이 재기·표와 그래프 등) 기준으로 대본이 바뀝니다."
  },
  "levels": {
   "top": "국·영·수 3과목",
   "mid": "국어·수학 2과목",
   "low": "수학 1과목 집중"
  },
  "evidence": {
   "exam": {
    "name": "최근 평가지 + 오답 5분류표",
    "short": "오답 분류표"
   },
   "trend": {
    "name": "월말 평가 점수 추이표",
    "short": "점수 추이표"
   },
   "photo": {
    "name": "공부 흔적 사진",
    "short": "공부 흔적"
   }
  },
  "rewrite": [
   [
    "단어 시험",
    "단어테스트"
   ],
   [
    "시험지",
    "평가지"
   ],
   [
    "시험이었",
    "평가였"
   ],
   [
    "시험이에요",
    "평가예요"
   ],
   [
    "시험이",
    "평가가"
   ],
   [
    "시험은",
    "평가는"
   ],
   [
    "시험을",
    "평가를"
   ],
   [
    "시험과",
    "평가와"
   ],
   [
    "시험으로",
    "평가로"
   ],
   [
    "시험",
    "평가"
   ],
   [
    "중간고사",
    "평가"
   ],
   [
    "기말고사",
    "평가"
   ],
   [
    "고등 ",
    "3학년 "
   ]
  ],
  "episodes": {
   "Bad-D": {
    "common": {
     "evidenceDetail.trend": "9월 78 → 10월 80 → 11월 81 → 12월 63 (월말 평가)",
     "evidenceDetail.photo": "평가 전 2주 공부 체크표. 마지막 2주는 빈칸이 많다.",
     "testimony.lines.3.press.reply": "…요즘 \"나는 공부 못해\" 소리를 하긴 하더군요. 장난인 줄 알았는데.",
     "testimony.lines.3.press.keywords.0": "\"나는 못해\"라는 아이",
     "final.answer": "\"나는 못해\"라는 아이",
     "final.reveal": "…사실 점수보다, 애가 벌써 \"나는 못해\" 소리를 해서요. 겨우 2학년인데 자신감을 잃은 건 아닌가 싶어서.",
     "roadmap.blanks.b4": "{adv} 맛보기"
    },
    "math": {
     "summary": "{grade} {S}. 수학 단원평가 81점 → 63점. 결과형 아버님이 \"선생님 교체\"를 고민 중이다.",
     "evidenceDetail.exam": "기본 계산 12문항 중 11개 정답. 받아올림 문장제·서술형에서 대량 실점.",
     "testimony.lines.2.present.exam.coach": "평가 대비 때 약속한 기본 계산은 12문항 중 11개를 맞혔습니다. 무너진 건 문장제 같은 응용과 서술형입니다."
    },
    "kor": {
     "summary": "{grade} {S}. 국어 단원평가 81점 → 63점. 결과형 아버님이 \"선생님 교체\"를 고민 중이다.",
     "evidenceDetail.exam": "받아쓰기·낱말 문제 12개 중 11개 정답. 글 내용 파악·문장 쓰기에서 대량 실점.",
     "testimony.lines.2.present.exam.coach": "평가 대비 때 약속한 받아쓰기·낱말 문제는 12개 중 11개를 맞혔습니다. 무너진 건 글 내용 파악과 문장 쓰기입니다.",
     "event.choices.0.text": "가격보다 지금 {S}에게 필요한 처방이 다릅니다. 글을 읽고 내용을 말해 보는 연습이 먼저입니다."
    },
    "eng": {
     "summary": "{grade} {S}. 영어 월말 평가 81점 → 63점. 결과형 아버님이 \"선생님 교체\"를 고민 중이다.",
     "evidenceDetail.exam": "파닉스·사이트워드 기본 문제 12개 중 11개 정답. 리딩북 문장 이해·단어 쓰기에서 대량 실점.",
     "testimony.lines.2.present.exam.coach": "평가 대비 때 약속한 파닉스·사이트워드 기본 문제는 12개 중 11개를 맞혔습니다. 무너진 건 리딩북 문장 이해와 단어 쓰기입니다.",
     "event.choices.0.text": "가격보다 지금 {S}에게 필요한 처방이 다릅니다. 리딩북 문장을 소리 내 읽고 뜻을 말해 보는 연습이 먼저입니다."
    }
   },
   "Good-B": {
    "common": {
     "evidenceDetail.trend": "9월 72 → 10월 79 → 11월 84 → 12월 88 (월말 평가)",
     "testimony.lines.4.text": "서술형은 고학년 되면 알아서 늘겠죠."
    },
    "math": {
     "summary": "{grade} {S}. 수학 단원평가 72점 → 88점. 확인형 어머님은 방학 선행 진도를 최대한 빼고 싶어 한다.",
     "evidenceDetail.exam": "88점. 확신 없이 맞힌 별표 문항 3개, 서술형 1문항 부분 감점(풀이 과정 빠짐).",
     "evidenceDetail.msg": "어머님 문자: \"옆집 ○○이는 벌써 3학년 수학 끝냈대요ㅠ\"",
     "testimony.lines.2.text": "옆집 애는 벌써 3학년 수학 들어갔대요.",
     "testimony.lines.4.present.exam.coach": "이번에도 서술형 1문항에서 부분 감점이 있었습니다. 풀이 과정을 쓰는 습관은 지금 잡아야 합니다."
    },
    "kor": {
     "summary": "{grade} {S}. 국어 단원평가 72점 → 88점. 확인형 어머님은 방학 선행 진도를 최대한 빼고 싶어 한다.",
     "evidenceDetail.exam": "88점. 확신 없이 맞힌 별표 문항 3개, 문장 쓰기 1문항 부분 감점(문장부호 빠짐).",
     "evidenceDetail.msg": "어머님 문자: \"옆집 ○○이는 벌써 3학년 국어 문제집 푼대요ㅠ\"",
     "testimony.lines.2.text": "옆집 애는 벌써 3학년 국어 들어갔대요.",
     "testimony.lines.4.text": "문장 쓰기는 고학년 되면 알아서 늘겠죠.",
     "testimony.lines.4.hint": "문장 쓰기 감점, 평가지에 있었지?",
     "testimony.lines.4.present.exam.coach": "이번에도 문장 쓰기 1문항에서 부분 감점이 있었습니다. 문장부호까지 바르게 쓰는 습관은 지금 잡아야 합니다.",
     "testimony.lines.4.present.exam.reply": "아, 그 감점이 문장 쓰기였군요.",
     "testimony.lines.4.present.exam.keywords.0": "문장 쓰기 부분 감점"
    },
    "eng": {
     "summary": "{grade} {S}. 영어 단어테스트 72점 → 88점. 확인형 어머님은 방학 선행 진도를 최대한 빼고 싶어 한다.",
     "evidenceDetail.exam": "88점. 확신 없이 맞힌 별표 문항 3개, 문장 쓰기 1문항 부분 감점(대문자·마침표 빠짐).",
     "evidenceDetail.msg": "어머님 문자: \"옆집 ○○이는 벌써 챕터북 읽는대요ㅠ\"",
     "testimony.lines.2.text": "옆집 애는 벌써 챕터북 들어갔대요.",
     "testimony.lines.4.text": "영어 문장 쓰기는 크면 알아서 늘겠죠.",
     "testimony.lines.4.hint": "문장 쓰기 감점, 평가지에 있었지?",
     "testimony.lines.4.present.exam.coach": "이번에도 문장 쓰기 1문항에서 부분 감점이 있었습니다. 대문자와 마침표까지 챙겨 쓰는 습관은 지금 잡아야 합니다.",
     "testimony.lines.4.present.exam.reply": "아, 그 감점이 문장 쓰기였군요.",
     "testimony.lines.4.present.exam.keywords.0": "문장 쓰기 부분 감점"
    }
   },
   "So-so-D": {
    "common": {},
    "eng": {
     "summary": "{grade} {S}, 영어 수업 1년 6개월째. 월말 평가 78 → 79 → 80점. 결과형 아버님이 학원을 알아보는 중이다.",
     "evidenceDetail.exam": "오답 중 파닉스 규칙 부족 40%, 실수 30%. 처음 보는 리딩북 문장 문항은 전부 오답.",
     "evidenceDetail.log": "1년 반 동안 수업 구성 그대로 (단어테스트 → 리딩북 읽기 → 숙제 확인)",
     "quiz.2.q": "처음 보는 문장 문항은 대부분 맞혔다.",
     "quiz.2.memo": "처음 보는 문장 문항은 전부 틀렸다.",
     "testimony.lines.3.text": "학원은 리딩 레벨별 반이 따로 있대요.",
     "testimony.lines.3.hint": "처음 보는 문장 결과, 평가지에 있었어.",
     "testimony.lines.3.present.exam.coach": "이번 평가에서 처음 보는 리딩북 문장 문항은 전부 틀렸습니다. 방학 1주차에 그 원인부터 잡겠습니다.",
     "testimony.lines.3.present.exam.keywords.0": "새 문장 전부 오답",
     "roadmap.blanks.b1": "새 문장 전부 오답",
     "roadmap.distractors.0": "단어테스트 두 배"
    },
    "kor": {
     "summary": "{grade} {S}, 국어 수업 1년 6개월째. 단원평가 78 → 79 → 80점. 결과형 아버님이 학원을 알아보는 중이다.",
     "evidenceDetail.exam": "오답 중 낱말 뜻 부족 40%, 실수 30%. 교과서 밖 새 글 문항은 전부 오답.",
     "evidenceDetail.log": "1년 반 동안 수업 구성 그대로 (받아쓰기 → 교과서 읽기 → 숙제 확인)",
     "quiz.2.q": "교과서 밖 새 글 문항은 대부분 맞혔다.",
     "quiz.2.memo": "새 글 문항은 전부 틀렸다.",
     "testimony.lines.3.text": "학원은 독서 논술반이 따로 있대요.",
     "testimony.lines.3.hint": "새 글 문항 결과, 평가지에 있었어.",
     "testimony.lines.3.present.exam.coach": "이번 단원평가에서 교과서 밖 새 글 문항은 전부 틀렸습니다. 방학 1주차에 그 원인부터 잡겠습니다.",
     "testimony.lines.3.present.exam.keywords.0": "새 글 전부 오답",
     "roadmap.blanks.b1": "새 글 전부 오답",
     "roadmap.distractors.0": "받아쓰기 두 배"
    },
    "math": {
     "summary": "{grade} {S}, 수학 수업 1년 6개월째. 단원평가 78 → 79 → 80점. 결과형 아버님이 학원을 알아보는 중이다.",
     "evidenceDetail.exam": "오답 중 개념 부족 40%, 실수 30%. 교과서 밖 새 유형 문장제는 전부 오답.",
     "evidenceDetail.log": "1년 반 동안 수업 구성 그대로 (개념 설명 → 익힘책 풀이 → 숙제 확인)",
     "quiz.2.q": "새 유형 문장제는 대부분 맞혔다.",
     "quiz.2.memo": "새 유형 문장제는 전부 틀렸다.",
     "testimony.lines.3.text": "학원은 사고력 수학반이 따로 있대요.",
     "testimony.lines.3.hint": "새 유형 문장제 결과, 평가지에 있었어.",
     "testimony.lines.3.present.exam.coach": "이번 단원평가에서 교과서 밖 새 유형 문장제는 전부 틀렸습니다. 방학 1주차에 그 원인부터 잡겠습니다.",
     "testimony.lines.3.present.exam.keywords.0": "새 유형 전부 오답",
     "roadmap.blanks.b1": "새 유형 전부 오답",
     "roadmap.distractors.0": "문제 풀이 양 두 배"
    }
   },
   "Good-A": {
    "common": {
     "evidenceDetail.trend": "9월 70 → 10월 76 → 11월 81 → 12월 86 (월말 평가)"
    },
    "math": {
     "summary": "{grade} {S}. 수학 단원평가 70점 → 86점. 자율형 아버님이 \"방학엔 아이가 혼자 해 보겠대요\"라고 한다.",
     "evidenceDetail.exam": "86점. 확신 없이 맞힌 별표 문항 3개. 오답은 문장제 풀이 과정 생략이 대부분."
    },
    "kor": {
     "summary": "{grade} {S}. 국어 단원평가 70점 → 86점. 자율형 아버님이 \"방학엔 아이가 혼자 해 보겠대요\"라고 한다.",
     "evidenceDetail.exam": "86점. 확신 없이 맞힌 별표 문항 3개. 오답은 문장으로 답하기에서 이유를 빼먹은 경우가 대부분.",
     "testimony.lines.3.text": "문장으로 답하기는 문제 많이 풀면 되겠죠.",
     "testimony.lines.3.hint": "틀린 문장 답이 왜 틀렸는지, 평가지에 있어.",
     "testimony.lines.3.present.exam.coach": "문장으로 답하는 문제 오답 대부분이 \"왜냐하면\"을 빼고 답만 쓴 경우였어요. 문제 수보다 이유까지 끝까지 쓰는 연습이 필요합니다.",
     "testimony.lines.3.present.exam.reply": "아, 이유를 안 쓴 거였군요.",
     "testimony.lines.3.present.exam.keywords.0": "이유 쓰기 생략",
     "roadmap.blanks.b3": "이유 쓰기 생략",
     "roadmap.template": "방학 계획은 [[b1]] 원칙으로 갑니다. 1주차에는 [[b2]]부터 다시 풀고, 2~3주차에는 [[b3]]을 잡는 문장으로 답하기 연습을 넣겠습니다. {S}는 [[b4]]이라 [[b5]]으로 가고, 제 뼈대를 얹은 조율안은 [[b6]]에 드리겠습니다."
    },
    "eng": {
     "summary": "{grade} {S}. 영어 리딩 평가 70점 → 86점. 자율형 아버님이 \"방학엔 아이가 혼자 해 보겠대요\"라고 한다.",
     "evidenceDetail.exam": "86점. 확신 없이 맞힌 별표 문항 3개. 오답은 영어 문장 쓰기에서 대문자·마침표를 빼먹은 경우가 대부분.",
     "testimony.lines.3.text": "영어 문장 쓰기는 많이 써 보면 되겠죠.",
     "testimony.lines.3.hint": "틀린 문장 쓰기가 왜 틀렸는지, 평가지에 있어.",
     "testimony.lines.3.present.exam.coach": "문장 쓰기 오답 대부분이 대문자와 마침표를 빠뜨린 경우였어요. 문제 수보다 규칙을 끝까지 확인하며 쓰는 연습이 필요합니다.",
     "testimony.lines.3.present.exam.reply": "아, 규칙을 빠뜨린 거였군요.",
     "testimony.lines.3.present.exam.keywords.0": "대문자·마침표 누락",
     "roadmap.blanks.b3": "대문자·마침표 누락",
     "roadmap.template": "방학 계획은 [[b1]] 원칙으로 갑니다. 1주차에는 [[b2]]부터 다시 풀고, 2~3주차에는 [[b3]]을 잡는 문장 쓰기 연습을 넣겠습니다. {S}는 [[b4]]이라 [[b5]]으로 가고, 제 뼈대를 얹은 조율안은 [[b6]]에 드리겠습니다."
    }
   },
   "Good-C": {
    "common": {
     "evidenceDetail.trend": "9월 74 → 10월 80 → 11월 85 → 12월 90 (월말 평가)"
    },
    "eng": {
     "summary": "{grade} {S}. 영어 리딩 평가 74점 → 90점. 무관심형 어머님은 \"선생님이 알아서 해 주세요\"라고만 한다.",
     "evidenceDetail.exam": "90점. 확신 없이 맞힌 문항 2개, 듣고 쓰기 1문항 실수.",
     "testimony.lines.0.present.exam.coach": "90점 안에 확신 없이 맞힌 게 2개, 듣고 쓰기 실수가 1개 있습니다. 잘 나왔을 때가 자만심에 빠지기 제일 쉬운 때예요."
    },
    "kor": {
     "summary": "{grade} {S}. 국어 단원평가 74점 → 90점. 무관심형 어머님은 \"선생님이 알아서 해 주세요\"라고만 한다.",
     "evidenceDetail.exam": "90점. 확신 없이 맞힌 문항 2개, 받아쓰기 1문항 실수(받침).",
     "testimony.lines.0.present.exam.coach": "90점 안에 확신 없이 맞힌 게 2개, 받아쓰기 받침 실수가 1개 있습니다. 잘 나왔을 때가 자만심에 빠지기 제일 쉬운 때예요."
    },
    "math": {
     "summary": "{grade} {S}. 수학 단원평가 74점 → 90점. 무관심형 어머님은 \"선생님이 알아서 해 주세요\"라고만 한다.",
     "evidenceDetail.exam": "90점. 확신 없이 맞힌 문항 2개, 받아올림 계산 1문항 실수.",
     "testimony.lines.0.present.exam.coach": "90점 안에 확신 없이 맞힌 게 2개, 받아올림 계산 실수가 1개 있습니다. 잘 나왔을 때가 자만심에 빠지기 제일 쉬운 때예요."
    }
   },
   "Good-D": {
    "common": {
     "evidenceDetail.trend": "9월 68 → 10월 74 → 11월 82 → 12월 89 (월말 평가)",
     "testimony.lines.2.press.reply": "…이제 곧 3학년이니까요. 이번에 반짝하고 다시 떨어지면 애가 더 실망할 것 같아서."
    },
    "math": {
     "summary": "{grade} {S}. 수학 단원평가 68점 → 89점. 결과형 아버님은 \"다음 학년에도 이 점수 나오는 거죠?\"라고 묻는다.",
     "evidenceDetail.exam": "89점. 오답은 서술형 2문항 부분 감점. 기본 계산 문항은 전부 정답.",
     "quiz.2.q": "기본 계산 문항에서 실점이 많았다.",
     "quiz.2.memo": "기본 계산은 전부 맞혔다. 실점은 서술형이다.",
     "testimony.lines.2.present.exam.followUp.0.text": "실점은 서술형 2문항이었습니다. 선행 전에 풀이 쓰기를 3주만 잡겠습니다.",
     "testimony.lines.2.present.exam.followUp.0.reply": "서술형이라. 구체적이군요.",
     "testimony.lines.2.present.exam.followUp.0.keywords.0": "서술형 2문항",
     "roadmap.blanks.b2": "서술형 2문항",
     "roadmap.template": "이번 점수를 만든 건 [[b1]]입니다. 1~3주차에는 [[b2]] 풀이 쓰기를 먼저 잡고, 선행은 [[b3]]부터 [[b4]] 순서로 갑니다. {S}는 [[b5]]이라 [[b6]]으로 가고, 결과는 [[b7]]로 확인해 드리겠습니다."
    },
    "kor": {
     "summary": "{grade} {S}. 국어 단원평가 68점 → 89점. 결과형 아버님은 \"다음 학년에도 이 점수 나오는 거죠?\"라고 묻는다.",
     "evidenceDetail.exam": "89점. 오답은 문장 쓰기 2문항 부분 감점. 받아쓰기·낱말 문항은 전부 정답.",
     "quiz.2.q": "받아쓰기·낱말 문항에서 실점이 많았다.",
     "quiz.2.memo": "받아쓰기·낱말은 전부 맞혔다. 실점은 문장 쓰기다.",
     "testimony.lines.2.present.exam.followUp.0.text": "실점은 문장 쓰기 2문항이었습니다. 선행 전에 고쳐 쓰기를 3주만 잡겠습니다.",
     "testimony.lines.2.present.exam.followUp.0.reply": "문장 쓰기라. 구체적이군요.",
     "testimony.lines.2.present.exam.followUp.0.keywords.0": "문장 쓰기 2문항",
     "roadmap.blanks.b2": "문장 쓰기 2문항",
     "roadmap.template": "이번 점수를 만든 건 [[b1]]입니다. 1~3주차에는 [[b2]] 고쳐 쓰기를 먼저 잡고, 선행은 [[b3]]부터 [[b4]] 순서로 갑니다. {S}는 [[b5]]이라 [[b6]]으로 가고, 결과는 [[b7]]로 확인해 드리겠습니다."
    },
    "eng": {
     "summary": "{grade} {S}. 영어 리딩 평가 68점 → 89점. 결과형 아버님은 \"다음 학년에도 이 점수 나오는 거죠?\"라고 묻는다.",
     "evidenceDetail.exam": "89점. 오답은 영어 문장 쓰기 2문항 부분 감점. 파닉스·단어 문항은 전부 정답.",
     "quiz.2.q": "파닉스·단어 문항에서 실점이 많았다.",
     "quiz.2.memo": "파닉스·단어는 전부 맞혔다. 실점은 문장 쓰기다.",
     "testimony.lines.2.present.exam.followUp.0.text": "실점은 영어 문장 쓰기 2문항이었습니다. 선행 전에 고쳐 쓰기를 3주만 잡겠습니다.",
     "testimony.lines.2.present.exam.followUp.0.reply": "문장 쓰기라. 구체적이군요.",
     "testimony.lines.2.present.exam.followUp.0.keywords.0": "문장 쓰기 2문항",
     "roadmap.blanks.b2": "문장 쓰기 2문항",
     "roadmap.template": "이번 점수를 만든 건 [[b1]]입니다. 1~3주차에는 [[b2]] 고쳐 쓰기를 먼저 잡고, 선행은 [[b3]]부터 [[b4]] 순서로 갑니다. {S}는 [[b5]]이라 [[b6]]으로 가고, 결과는 [[b7]]로 확인해 드리겠습니다."
    }
   },
   "So-so-A": {
    "common": {
     "evidenceDetail.trend": "10월 82 → 11월 81 → 12월 83 (월말 평가)"
    },
    "kor": {
     "summary": "{grade} {S}. 국어 단원평가 세 번 연속 81~83점. 자율형 아버님은 \"본인이 만족하면 된 거 아닐까요\"라고 한다.",
     "evidenceDetail.exam": "오답 중 받침 실수 40%, 글에서 답 찾기 실패 40%.",
     "evidenceDetail.homework": "숙제 이행률 90%. 읽기 숙제는 답만 적은 날이 많다.",
     "evidenceDetail.log": "수업 16회 모두 진행. 받아쓰기 위주로 수업.",
     "evidenceDetail.photo": "{S}의 공책 구석 메모: \"국어 100점 받아 보고 싶다\"",
     "quiz.0.memo": "공책에 \"국어 100점 받아 보고 싶다\"라고 적어 두었다.",
     "quiz.1.q": "오답의 상당수가 글에서 답 찾기 실패였다.",
     "quiz.1.memo": "글에서 답 찾기 실패가 오답의 40%.",
     "testimony.lines.1.present.photo.coach": "{S} 공책 구석에 이렇게 적혀 있었어요. \"국어 100점 받아 보고 싶다.\"",
     "testimony.lines.1.present.photo.keywords.0": "국어 100점",
     "testimony.lines.2.present.exam.coach": "오답의 40%가 글에서 답을 못 찾은 문항이었습니다. 감이 아니라 글 속에서 답을 찾는 훈련으로 바뀌는 과목이에요.",
     "testimony.lines.2.present.exam.reply": "아, 감으로 하면 안 되는 거군요.",
     "testimony.lines.2.present.exam.keywords.0": "글에서 답 찾기",
     "testimony.lines.3.present.homework.followUp.0.text": "네, 90%입니다. 다만 읽기 숙제는 답만 적은 날이 많았어요. 숙제 방식을 바꾸겠습니다.",
     "event.choices.0.text": "{S}야, 공책에 \"국어 100점 받아 보고 싶다\"고 적었지? 그거 진짜 해 볼 수 있어. 같이 해 볼래?",
     "roadmap.blanks.b1": "국어 100점",
     "roadmap.blanks.b2": "글에서 답 찾기",
     "roadmap.distractors.0": "받침 암기만",
     "roadmap.template": "이번 방학 목표는 {S}가 공책에 적은 [[b1]]입니다. 1주차에는 [[b2]] 실패 문항부터 다시 보고, 숙제는 [[b3]] 대신 답이 나온 문장에 밑줄 긋기로 바꾸겠습니다. 방법은 [[b4]] 원칙으로 {S}가 고르고, {S}는 [[b5]]이라 [[b6]]으로 가겠습니다."
    },
    "eng": {
     "summary": "{grade} {S}. 영어 리딩 평가 세 번 연속 81~83점. 자율형 아버님은 \"본인이 만족하면 된 거 아닐까요\"라고 한다.",
     "evidenceDetail.exam": "오답 중 사이트워드 철자 40%, 리딩북에서 답 찾기 실패 40%.",
     "evidenceDetail.homework": "숙제 이행률 90%. 리딩북 숙제는 답만 적은 날이 많다.",
     "evidenceDetail.log": "수업 16회 모두 진행. 단어 외우기 위주로 수업.",
     "evidenceDetail.photo": "{S}의 공책 구석 메모: \"영어책 혼자 술술 읽고 싶다\"",
     "quiz.0.memo": "공책에 \"영어책 혼자 술술 읽고 싶다\"라고 적어 두었다.",
     "quiz.1.q": "오답의 상당수가 문장에서 답 찾기 실패였다.",
     "quiz.1.memo": "문장에서 답 찾기 실패가 오답의 40%.",
     "testimony.lines.1.present.photo.coach": "{S} 공책 구석에 이렇게 적혀 있었어요. \"영어책 혼자 술술 읽고 싶다.\"",
     "testimony.lines.1.present.photo.keywords.0": "영어책 혼자 읽기",
     "testimony.lines.2.present.exam.coach": "오답의 40%가 리딩북에서 답이 나온 문장을 못 찾은 문항이었습니다. 많이 듣는 것만으로는 안 되고, 문장에서 답을 찾는 훈련이 필요해요.",
     "testimony.lines.2.present.exam.reply": "아, 듣기만 하면 안 되는 거군요.",
     "testimony.lines.2.present.exam.keywords.0": "문장에서 답 찾기",
     "testimony.lines.3.present.homework.followUp.0.text": "네, 90%입니다. 다만 리딩북 숙제는 답만 적은 날이 많았어요. 숙제 방식을 바꾸겠습니다.",
     "event.choices.0.text": "{S}야, 공책에 \"영어책 혼자 술술 읽고 싶다\"고 적었지? 그거 진짜 해 볼 수 있어. 같이 해 볼래?",
     "roadmap.blanks.b1": "영어책 혼자 읽기",
     "roadmap.blanks.b2": "문장에서 답 찾기",
     "roadmap.distractors.0": "단어 암기만",
     "roadmap.template": "이번 방학 목표는 {S}가 공책에 적은 [[b1]]입니다. 1주차에는 [[b2]] 실패 문항부터 다시 보고, 숙제는 [[b3]] 대신 답이 나온 문장에 밑줄 긋기로 바꾸겠습니다. 방법은 [[b4]] 원칙으로 {S}가 고르고, {S}는 [[b5]]이라 [[b6]]으로 가겠습니다.",
     "testimony.lines.2.text": "영어는 원래 많이 들으면 되는 거 아닌가요?",
     "testimony.lines.2.hint": "듣기만으로는 안 돼. 평가지에 증거가 있어.",
     "testimony.lines.2.press.reply": "영어 영상 많이 보여 주면 되는 줄 알았죠."
    },
    "math": {
     "summary": "{grade} {S}. 수학 단원평가 세 번 연속 81~83점. 자율형 아버님은 \"본인이 만족하면 된 거 아닐까요\"라고 한다.",
     "evidenceDetail.exam": "오답 중 계산 실수 40%, 문장제 조건 읽기 실패 40%.",
     "evidenceDetail.homework": "숙제 이행률 90%. 문장제 숙제는 답만 적은 날이 많다.",
     "evidenceDetail.log": "수업 16회 모두 진행. 계산 연습 위주로 수업.",
     "evidenceDetail.photo": "{S}의 공책 구석 메모: \"수학 100점 받아 보고 싶다\"",
     "quiz.0.memo": "공책에 \"수학 100점 받아 보고 싶다\"라고 적어 두었다.",
     "quiz.1.q": "오답의 상당수가 문장제 조건 읽기 실패였다.",
     "quiz.1.memo": "문장제 조건 읽기 실패가 오답의 40%.",
     "testimony.lines.1.present.photo.coach": "{S} 공책 구석에 이렇게 적혀 있었어요. \"수학 100점 받아 보고 싶다.\"",
     "testimony.lines.1.present.photo.keywords.0": "수학 100점",
     "testimony.lines.2.present.exam.coach": "오답의 40%가 문장제에서 조건을 놓친 문항이었습니다. 계산보다 문제를 끝까지 읽고 조건을 찾는 훈련이 필요해요.",
     "testimony.lines.2.present.exam.reply": "아, 계산만 빠르다고 되는 게 아니군요.",
     "testimony.lines.2.present.exam.keywords.0": "문장제 조건 읽기",
     "testimony.lines.3.present.homework.followUp.0.text": "네, 90%입니다. 다만 문장제 숙제는 답만 적은 날이 많았어요. 숙제 방식을 바꾸겠습니다.",
     "event.choices.0.text": "{S}야, 공책에 \"수학 100점 받아 보고 싶다\"고 적었지? 그거 진짜 해 볼 수 있어. 같이 해 볼래?",
     "roadmap.blanks.b1": "수학 100점",
     "roadmap.blanks.b2": "문장제 조건 읽기",
     "roadmap.distractors.0": "연산 학습지만",
     "roadmap.template": "이번 방학 목표는 {S}가 공책에 적은 [[b1]]입니다. 1주차에는 [[b2]] 실패 문항부터 다시 보고, 숙제는 [[b3]] 대신 조건에 밑줄 긋기로 바꾸겠습니다. 방법은 [[b4]] 원칙으로 {S}가 고르고, {S}는 [[b5]]이라 [[b6]]으로 가겠습니다.",
     "testimony.lines.2.text": "수학은 원래 계산만 빠르면 되는 거 아닌가요?",
     "testimony.lines.2.hint": "계산만의 문제가 아니야. 평가지에 증거가 있어.",
     "testimony.lines.2.press.reply": "연산 학습지만 많이 시키면 되는 줄 알았죠."
    }
   },
   "So-so-B": {
    "common": {
     "evidenceDetail.trend": "10월 77 → 11월 76 → 12월 78 (월말 평가)"
    },
    "math": {
     "summary": "{grade} {S}. 수학 단원평가 77 → 76 → 78점. 확인형 어머님은 \"숙제는 다 했는데 왜 그대로냐\"고 묻는다."
    },
    "kor": {
     "summary": "{grade} {S}. 국어 단원평가 77 → 76 → 78점. 확인형 어머님은 \"숙제는 다 했는데 왜 그대로냐\"고 묻는다.",
     "evidenceDetail.exam": "오답 중 받침·띄어쓰기 실수 35%, 같은 유형 반복 오답 45%.",
     "roadmap.distractors.2": "받아쓰기 문제집 3권"
    },
    "eng": {
     "summary": "{grade} {S}. 영어 단어테스트 77 → 76 → 78점. 확인형 어머님은 \"숙제는 다 했는데 왜 그대로냐\"고 묻는다.",
     "evidenceDetail.exam": "오답 중 철자 실수 35%, 같은 유형 반복 오답 45%.",
     "roadmap.distractors.2": "단어장 3권"
    }
   },
   "So-so-C": {
    "common": {
     "evidenceDetail.trend": "10월 71 → 11월 73 → 12월 72 (월말 평가)",
     "testimony.lines.2.press.reply": "…\"엄마는 내 공부 관심 없잖아\" 그러더라고요. 좀 찔렸어요."
    },
    "eng": {
     "summary": "{grade} {S}. 영어 1년째 단어테스트 70점대. 무관심형 어머님은 \"계속 해 주세요\"라는 말뿐이다.",
     "evidenceDetail.exam": "72점. 사이트워드 문항 오답 50%. 문장 쓰기는 빈칸으로 냄.",
     "testimony.lines.1.present.log.followUp.0.text": "1년째 같은 방식이었습니다. 제가 먼저 바꾸겠습니다. 틀린 단어는 다음 수업 첫 5분에 다시 보고, 단어테스트는 수업 끝에 봅니다."
    },
    "kor": {
     "summary": "{grade} {S}. 국어 1년째 단원평가 70점대. 무관심형 어머님은 \"계속 해 주세요\"라는 말뿐이다.",
     "evidenceDetail.exam": "72점. 받침 낱말 문항 오답 50%. 문장 쓰기는 빈칸으로 냄.",
     "evidenceDetail.photo": "{S}의 받아쓰기 공책. 같은 낱말에 별표가 세 번씩 쳐져 있다.",
     "testimony.lines.1.present.log.followUp.0.text": "1년째 같은 방식이었습니다. 제가 먼저 바꾸겠습니다. 틀린 낱말은 다음 수업 첫 5분에 다시 보고, 받아쓰기는 수업 끝에 봅니다.",
     "testimony.lines.2.text": "애가 원래 국어를 별로 안 좋아해서요.",
     "testimony.lines.2.hint": "싫어하는 게 아니라 같은 받침 낱말에서 막히는 거야. 증거가 있어. 집에서 {S}가 무슨 말을 했는지 여쭤 보는 것도 좋아.",
     "testimony.lines.2.press.question": "집에서 {S}가 받아쓰기 얘기를 한 적 있어요?",
     "testimony.lines.2.present.exam.coach": "오답의 절반이 받침 낱말 문항이었습니다. 싫어서가 아니라 같은 낱말에서 계속 막히는 거예요.",
     "testimony.lines.2.present.exam.reply": "아, 받침 때문이었구나.",
     "testimony.lines.2.present.exam.keywords.0": "받침 오답 50%",
     "testimony.lines.2.present.photo.coach": "받아쓰기 공책을 보면 같은 낱말에 별표가 세 번씩 있어요. 익히려고 애쓴 흔적이에요.",
     "testimony.lines.2.present.photo.keywords.0": "받침 오답 50%",
     "testimony.lines.4.present.roadmap.followUp.0.text": "일요일마다 {S} 받아쓰기 공책 사진 한 장만 보내드릴게요. 별표가 줄어드는 게 보이실 거예요.",
     "event.choices.0.text": "특강도 좋지만, {S}에게 지금 필요한 건 막힌 받침 낱말부터 푸는 거예요. 특강은 4주 뒤에 같이 판단하시죠.",
     "final.missingHint": "{S}가 집에서 받아쓰기 얘기를 한 적 있는지 여쭤 봐. \"국어를 별로 안 좋아해서요\" 문장이야.",
     "roadmap.blanks.b2": "받침 오답 50%",
     "roadmap.distractors.3": "받아쓰기 문제집 2권 추가"
    },
    "math": {
     "summary": "{grade} {S}. 수학 1년째 단원평가 70점대. 무관심형 어머님은 \"계속 해 주세요\"라는 말뿐이다.",
     "evidenceDetail.exam": "72점. 곱셈구구 문항 오답 50%. 서술형은 빈칸으로 냄.",
     "evidenceDetail.photo": "{S}의 곱셈구구 카드. 7단·8단에 별표가 세 번씩 쳐져 있다.",
     "testimony.lines.1.present.log.followUp.0.text": "1년째 같은 방식이었습니다. 제가 먼저 바꾸겠습니다. 틀린 구구단은 다음 수업 첫 5분에 다시 보고, 구구단 확인은 수업 끝에 합니다.",
     "testimony.lines.2.text": "애가 원래 수학을 별로 안 좋아해서요.",
     "testimony.lines.2.hint": "싫어하는 게 아니라 같은 단에서 막히는 거야. 증거가 있어. 집에서 {S}가 무슨 말을 했는지 여쭤 보는 것도 좋아.",
     "testimony.lines.2.press.question": "집에서 {S}가 수학 얘기를 한 적 있어요?",
     "testimony.lines.2.present.exam.coach": "오답의 절반이 곱셈구구 문항이었습니다. 싫어서가 아니라 같은 단에서 계속 막히는 거예요.",
     "testimony.lines.2.present.exam.reply": "아, 구구단 때문이었구나.",
     "testimony.lines.2.present.exam.keywords.0": "구구단 오답 50%",
     "testimony.lines.2.present.photo.coach": "곱셈구구 카드를 보면 7단, 8단에 별표가 세 번씩 있어요. 외우려고 애쓴 흔적이에요.",
     "testimony.lines.2.present.photo.keywords.0": "구구단 오답 50%",
     "testimony.lines.4.present.roadmap.followUp.0.text": "일요일마다 {S} 구구단 카드 사진 한 장만 보내드릴게요. 별표가 줄어드는 게 보이실 거예요.",
     "event.choices.0.text": "특강도 좋지만, {S}에게 지금 필요한 건 막힌 구구단부터 푸는 거예요. 특강은 4주 뒤에 같이 판단하시죠.",
     "final.missingHint": "{S}가 집에서 수학 얘기를 한 적 있는지 여쭤 봐. \"수학을 별로 안 좋아해서요\" 문장이야.",
     "roadmap.blanks.b2": "구구단 오답 50%",
     "roadmap.distractors.3": "연산 문제집 2권 추가"
    }
   },
   "Bad-A": {
    "common": {
     "evidenceDetail.trend": "10월 80 → 11월 84 → 12월 66 (월말 평가)",
     "testimony.lines.2.present.photo.coach": "맞아요. {S}가 혼자 만든 정리 공책을 보면 외운 내용은 정말 꼼꼼해요. 혼자 할 힘은 충분합니다.",
     "testimony.lines.2.present.photo.keywords.0": "꼼꼼한 정리 공책",
     "roadmap.blanks.b3": "꼼꼼한 정리 공책",
     "roadmap.template": "첫 4주는 [[b1]] 방식으로 갑니다. {S}가 직접 짠 계획에 [[b2]] 연습만 주 1회 얹고, 암기는 {S}의 [[b3]]을 그대로 씁니다. {S}는 [[b4]]이라 [[b5]]으로 가고, [[b6]]에 {S}와 함께 다음 단계를 정하겠습니다."
    },
    "kor": {
     "summary": "{grade} {S}. 국어 단원평가 84점 → 66점. 자율형 아버님이 \"애가 과외가 안 맞는다며 혼자 해 보겠대요\"라고 한다.",
     "evidenceDetail.exam": "긴 글 읽고 답하기 문항 오답 60%. 낱말 뜻·받아쓰기 문항은 대부분 정답.",
     "evidenceDetail.log": "수업 16회 진행. 긴 글 읽기 연습은 2회뿐.",
     "evidenceDetail.photo": "{S}가 혼자 만든 낱말 뜻 정리 공책. 외운 내용은 꼼꼼하다.",
     "evidenceDetail.diag": "{style} 성향. 자기주도 점수는 높고 긴 글 읽기 점수가 낮다.",
     "quiz.0.memo": "외우는 문항은 대부분 맞혔다. 무너진 건 긴 글 읽기다.",
     "quiz.1.q": "수업에서 긴 글 읽기 연습이 부족했다.",
     "quiz.1.memo": "긴 글 읽기 연습은 2회뿐이었다. 내 몫이다.",
     "testimony.lines.1.present.log.followUp.0.text": "맞는 말씀입니다. 이번 평가는 긴 글 읽기 문항이 많았는데 수업에서 2번밖에 연습하지 못했어요. 제 부족입니다.",
     "testimony.lines.1.present.log.followUp.0.keywords.0": "긴 글 읽기 연습 2회",
     "testimony.lines.3.present.exam.coach": "외우는 문항은 대부분 맞혔어요. 틀린 건 긴 글을 읽고 답하는 문제입니다. 더 외우는 게 아니라 글을 끝까지 읽고 내용을 찾는 연습이 필요해요.",
     "testimony.lines.3.present.exam.keywords.0": "긴 글 읽기",
     "testimony.lines.4.present.roadmap.followUp.0.text": "좋습니다. 첫 4주는 {S}가 직접 계획을 짜고, 저는 긴 글 읽기만 주 1회 점검하겠습니다. 4주 뒤 {S}랑 함께 다시 정하시죠.",
     "event.choices.0.text": "{S}야, 네 정리 공책 정말 꼼꼼하더라. 혼자 해 봐. 대신 긴 글 문제만 일주일에 한 번 같이 보자.",
     "roadmap.blanks.b2": "긴 글 읽기"
    },
    "eng": {
     "summary": "{grade} {S}. 영어 리딩 평가 84점 → 66점. 자율형 아버님이 \"애가 과외가 안 맞는다며 혼자 해 보겠대요\"라고 한다.",
     "evidenceDetail.exam": "처음 보는 리딩북 지문 문항 오답 60%. 단어·사이트워드 문항은 대부분 정답.",
     "evidenceDetail.log": "수업 16회 진행. 새 지문 읽기 연습은 2회뿐.",
     "evidenceDetail.photo": "{S}가 혼자 만든 영어 단어 정리 공책. 외운 내용은 꼼꼼하다.",
     "evidenceDetail.diag": "{style} 성향. 자기주도 점수는 높고 새 지문 읽기 점수가 낮다.",
     "quiz.0.memo": "외우는 문항은 대부분 맞혔다. 무너진 건 새 지문 읽기다.",
     "quiz.1.q": "수업에서 새 지문 읽기 연습이 부족했다.",
     "quiz.1.memo": "새 지문 읽기 연습은 2회뿐이었다. 내 몫이다.",
     "testimony.lines.1.present.log.followUp.0.text": "맞는 말씀입니다. 이번 평가는 새 지문 읽기 문항이 많았는데 수업에서 2번밖에 연습하지 못했어요. 제 부족입니다.",
     "testimony.lines.1.present.log.followUp.0.keywords.0": "새 지문 읽기 연습 2회",
     "testimony.lines.3.present.exam.coach": "외우는 문항은 대부분 맞혔어요. 틀린 건 처음 보는 지문을 읽는 문제입니다. 더 외우는 게 아니라 문장을 읽어 내는 연습이 필요해요.",
     "testimony.lines.3.present.exam.keywords.0": "새 지문 읽기",
     "testimony.lines.4.present.roadmap.followUp.0.text": "좋습니다. 첫 4주는 {S}가 직접 계획을 짜고, 저는 새 지문 읽기만 주 1회 점검하겠습니다. 4주 뒤 {S}랑 함께 다시 정하시죠.",
     "event.choices.0.text": "{S}야, 네 정리 공책 정말 꼼꼼하더라. 혼자 해 봐. 대신 새 지문 문제만 일주일에 한 번 같이 보자.",
     "roadmap.blanks.b2": "새 지문 읽기"
    },
    "math": {
     "summary": "{grade} {S}. 수학 단원평가 84점 → 66점. 자율형 아버님이 \"애가 과외가 안 맞는다며 혼자 해 보겠대요\"라고 한다.",
     "evidenceDetail.exam": "표와 그래프 해석 문항 오답 60%. 곱셈구구 문항은 대부분 정답.",
     "evidenceDetail.log": "수업 16회 진행. 표와 그래프 해석 연습은 2회뿐.",
     "evidenceDetail.photo": "{S}가 혼자 만든 곱셈구구 정리 공책. 외운 내용은 꼼꼼하다.",
     "evidenceDetail.diag": "{style} 성향. 자기주도 점수는 높고 표와 그래프 해석 점수가 낮다.",
     "quiz.0.memo": "외우는 문항은 대부분 맞혔다. 무너진 건 표와 그래프 해석이다.",
     "quiz.1.q": "수업에서 표와 그래프 해석 연습이 부족했다.",
     "quiz.1.memo": "표와 그래프 해석 연습은 2회뿐이었다. 내 몫이다.",
     "testimony.lines.1.present.log.followUp.0.text": "맞는 말씀입니다. 이번 평가는 표와 그래프 해석 문항이 많았는데 수업에서 2번밖에 연습하지 못했어요. 제 부족입니다.",
     "testimony.lines.1.present.log.followUp.0.keywords.0": "표·그래프 해석 연습 2회",
     "testimony.lines.3.present.exam.coach": "외우는 문항은 대부분 맞혔어요. 틀린 건 표와 그래프를 해석하는 문제입니다. 더 외우는 게 아니라 표를 읽어 내는 연습이 필요해요.",
     "testimony.lines.3.present.exam.keywords.0": "표·그래프 해석",
     "testimony.lines.4.present.roadmap.followUp.0.text": "좋습니다. 첫 4주는 {S}가 직접 계획을 짜고, 저는 표·그래프 해석만 주 1회 점검하겠습니다. 4주 뒤 {S}랑 함께 다시 정하시죠.",
     "event.choices.0.text": "{S}야, 네 정리 공책 정말 꼼꼼하더라. 혼자 해 봐. 대신 표·그래프 문제만 일주일에 한 번 같이 보자.",
     "roadmap.blanks.b2": "표·그래프 해석"
    }
   },
   "Bad-B": {
    "common": {
     "evidenceDetail.trend": "10월 82 → 11월 85 → 12월 67 (월말 평가)",
     "testimony.lines.2.press.reply": "…학원 보강이 겹쳐서 저녁 8시에 들어왔어요. 2학년짜리가 너무 지쳐 보였는데, 제가 그냥 다 가라고 했어요.",
     "testimony.lines.2.press.keywords.0": "저녁 8시에 들어온 아이",
     "final.answer": "저녁 8시에 들어온 아이"
    },
    "math": {
     "summary": "{grade} {S}. 수학 단원평가 85점 → 67점. 확인형 어머님이 \"진도는 다 나간 거 맞냐\"며 수업 기록을 묻는다.",
     "evidenceDetail.exam": "길이 재기 단원 응용 문항 오답 70%. 계산 문항은 대부분 정답.",
     "testimony.lines.3.present.exam.coach": "계산 문항은 대부분 맞혔습니다. 무너진 건 길이 재기 단원 응용이에요. 기본이 아니라 응용입니다.",
     "testimony.lines.3.present.exam.reply": "길이 재기 응용… 그 단원만 집중하면 되는 거네요.",
     "testimony.lines.3.present.exam.keywords.0": "길이 재기 응용",
     "roadmap.blanks.b1": "길이 재기 응용",
     "testimony.lines.4.present.roadmap.followUp.0.text": "화요일과 금요일, 주 2번 진도와 숙제 이행률을 표로 보내드리고, 밀린 길이 재기 단원은 3주차까지 복구하겠습니다."
    },
    "kor": {
     "summary": "{grade} {S}. 국어 단원평가 85점 → 67점. 확인형 어머님이 \"진도는 다 나간 거 맞냐\"며 수업 기록을 묻는다.",
     "evidenceDetail.exam": "인물의 마음 짐작하기 단원 응용 문항 오답 70%. 받아쓰기 문항은 대부분 정답.",
     "testimony.lines.3.present.exam.coach": "받아쓰기 문항은 대부분 맞혔습니다. 무너진 건 인물의 마음을 짐작하는 단원 응용이에요. 기본이 아니라 응용입니다.",
     "testimony.lines.3.present.exam.reply": "인물 마음 짐작하기… 그 단원만 집중하면 되는 거네요.",
     "testimony.lines.3.present.exam.keywords.0": "인물 마음 짐작하기",
     "roadmap.blanks.b1": "인물 마음 짐작하기",
     "testimony.lines.4.present.roadmap.followUp.0.text": "화요일과 금요일, 주 2번 진도와 숙제 이행률을 표로 보내드리고, 밀린 인물 마음 짐작하기 단원은 3주차까지 복구하겠습니다.",
     "testimony.lines.3.hint": "받아쓰기는 맞혔어. 무너진 곳이 어딘지 정확히 짚자."
    },
    "eng": {
     "summary": "{grade} {S}. 영어 월말 평가 85점 → 67점. 확인형 어머님이 \"진도는 다 나간 거 맞냐\"며 수업 기록을 묻는다.",
     "evidenceDetail.exam": "이중모음(ee·oa) 파닉스 응용 문항 오답 70%. 사이트워드 문항은 대부분 정답.",
     "testimony.lines.3.present.exam.coach": "사이트워드 문항은 대부분 맞혔습니다. 무너진 건 이중모음 파닉스 응용이에요. 기본이 아니라 응용입니다.",
     "testimony.lines.3.present.exam.reply": "이중모음… 그 단원만 집중하면 되는 거네요.",
     "testimony.lines.3.present.exam.keywords.0": "이중모음 응용",
     "roadmap.blanks.b1": "이중모음 응용",
     "testimony.lines.4.present.roadmap.followUp.0.text": "화요일과 금요일, 주 2번 진도와 숙제 이행률을 표로 보내드리고, 밀린 이중모음 단원은 3주차까지 복구하겠습니다.",
     "testimony.lines.3.hint": "사이트워드는 맞혔어. 무너진 곳이 어딘지 정확히 짚자."
    }
   },
   "Bad-C": {
    "common": {
     "evidenceDetail.trend": "10월 75 → 11월 79 → 12월 58 (월말 평가)",
     "evidenceDetail.photo": "평가 전날 밤 9시에 {S}가 엄마 휴대폰으로 보낸 문자: \"선생님 저 이거 다 못 할 것 같아요\"",
     "quiz.2.memo": "전날 밤 \"다 못 할 것 같아요\"라고 보냈다.",
     "testimony.lines.1.press.reply": "유튜브만 보던데요.",
     "testimony.lines.3.press.reply": "…요즘 태블릿만 봐요. 근데 벌써 공부를 포기한 건가 싶어서, 사실 무서워서 안 물어봤어요.",
     "testimony.lines.3.present.photo.coach": "평가 전날 밤 9시에 {S}가 어머님 휴대폰으로 저한테 보낸 메시지예요. \"선생님 저 이거 다 못 할 것 같아요.\"",
     "testimony.lines.3.present.photo.reply": "…애가 제 폰으로 이런 문자를 보냈어요? 저는 자는 줄 알았는데.",
     "testimony.lines.3.present.photo.keywords.0": "전날 밤 9시 문자"
    },
    "kor": {
     "summary": "{grade} {S}. 국어 단원평가 79점 → 58점. 무관심형 어머님은 \"애가 원래 공부를 안 좋아해서요\"라고 한다.",
     "event.line": "(방문을 열고) 엄마, 나 국어 공부 그만할래."
    },
    "math": {
     "summary": "{grade} {S}. 수학 단원평가 79점 → 58점. 무관심형 어머님은 \"애가 원래 공부를 안 좋아해서요\"라고 한다.",
     "testimony.lines.0.press.reply": "애가 원래 수학은 약했어요.",
     "event.line": "(방문을 열고) 엄마, 나 수학 그만할래.",
     "roadmap.distractors.0": "수학 문제집 3권"
    },
    "eng": {
     "summary": "{grade} {S}. 영어 월말 평가 79점 → 58점. 무관심형 어머님은 \"애가 원래 공부를 안 좋아해서요\"라고 한다.",
     "testimony.lines.0.press.reply": "애가 원래 영어는 약했어요.",
     "event.line": "(방문을 열고) 엄마, 나 영어 학원 그만 다닐래.",
     "roadmap.distractors.0": "영어 문제집 3권"
    }
   }
  }
 }
};
