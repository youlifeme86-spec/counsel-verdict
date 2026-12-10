/* 과목 버전 (중3 기준) — 화마다 원래 과목과 다른 과목을 고르면 아래 문장으로 바꿔 끼웁니다.
   경로는 js/episodes.js의 에피소드 구조를 따릅니다. 예: 'testimony.lines.2.text' */
window.SUBJECTS = {
 "names": {
  "kor": "국어",
  "eng": "영어",
  "math": "수학",
  "sci": "과학",
  "soc": "사회"
 },
 "native": {
  "Bad-D": "math",
  "Good-B": "math",
  "So-so-D": "eng",
  "Good-A": "math",
  "Good-C": "eng",
  "Good-D": "sci",
  "So-so-A": "kor",
  "So-so-B": "math",
  "So-so-C": "eng",
  "Bad-A": "soc",
  "Bad-B": "math",
  "Bad-C": "kor"
 },
 "variants": {
  "Bad-D": {
   "kor": {
    "summary": "{grade} {S}. 국어 81점 → 63점. 결과형 아버님이 \"선생님 교체\"를 고민 중이다.",
    "evidenceDetail.exam": "교과서 기본 문항 12개 중 11개 정답. 낯선 지문 적용·서술형에서 대량 실점.",
    "testimony.lines.2.present.exam.coach": "시험 대비 때 약속한 교과서 기본 문항은 12개 중 11개를 맞혔습니다. 무너진 건 낯선 지문 적용과 서술형입니다.",
    "event.choices.0.text": "가격보다 지금 {S}에게 필요한 처방이 다릅니다. 처음 보는 지문에 적용하는 연습이 먼저입니다."
   },
   "eng": {
    "summary": "{grade} {S}. 영어 81점 → 63점. 결과형 아버님이 \"선생님 교체\"를 고민 중이다.",
    "evidenceDetail.exam": "기본 어휘·문법 문항 12개 중 11개 정답. 외부 지문 응용·서술형 영작에서 대량 실점.",
    "testimony.lines.2.present.exam.coach": "시험 대비 때 약속한 기본 어휘·문법 문항은 12개 중 11개를 맞혔습니다. 무너진 건 외부 지문 응용과 서술형 영작입니다.",
    "event.choices.0.text": "가격보다 지금 {S}에게 필요한 처방이 다릅니다. 외부 지문 응용과 영작 복구가 먼저입니다."
   }
  },
  "Good-B": {
   "kor": {
    "summary": "{grade} {S}. 국어 72점 → 88점. 확인형 어머님은 방학 선행 진도를 최대한 빼고 싶어 한다.",
    "evidenceDetail.exam": "88점. 확신 없이 맞힌 별표 문항 3개, 서술형 1문항 부분 감점(조건 누락).",
    "evidenceDetail.msg": "어머님 문자: \"옆집 ○○이는 벌써 고등 국어 문학 개념 한대요ㅠ\"",
    "testimony.lines.2.text": "옆집 애는 벌써 고등 국어 들어갔대요.",
    "testimony.lines.4.present.exam.coach": "이번에도 서술형 1문항에서 부분 감점이 있었습니다. 조건에 맞춰 답안을 쓰는 연습은 지금 잡아야 합니다."
   },
   "eng": {
    "summary": "{grade} {S}. 영어 72점 → 88점. 확인형 어머님은 방학 선행 진도를 최대한 빼고 싶어 한다.",
    "evidenceDetail.exam": "88점. 확신 없이 맞힌 별표 문항 3개, 서술형 영작 1문항 부분 감점(시제 오류).",
    "evidenceDetail.msg": "어머님 문자: \"옆집 ○○이는 벌써 고등 영어 한대요ㅠ\"",
    "testimony.lines.2.text": "옆집 애는 벌써 고등 영어 들어갔대요.",
    "testimony.lines.4.present.exam.coach": "이번에도 서술형 영작 1문항에서 부분 감점이 있었습니다. 조건 영작은 지금 잡아야 합니다."
   }
  },
  "So-so-D": {
   "kor": {
    "summary": "{grade} {S}, 수업 1년 6개월째. 국어 78 → 79 → 80점. 결과형 아버님이 학원을 알아보는 중이다.",
    "evidenceDetail.exam": "오답 중 개념 부족 40%, 실수 30%. 교과서 밖 외부 지문 문항은 전부 오답.",
    "evidenceDetail.log": "1년 반 동안 수업 구성 그대로 (어휘 확인 → 교과서 작품 해설 → 숙제 확인)",
    "roadmap.distractors.0": "작품 해설 두 배"
   },
   "math": {
    "summary": "{grade} {S}, 수업 1년 6개월째. 수학 78 → 79 → 80점. 결과형 아버님이 학원을 알아보는 중이다.",
    "evidenceDetail.exam": "오답 중 개념 부족 40%, 실수 30%. 교과서 밖 신유형 문항은 전부 오답.",
    "evidenceDetail.log": "1년 반 동안 수업 구성 그대로 (개념 설명 → 유형 문제 풀이 → 숙제 확인)",
    "quiz.2.q": "교과서 밖 신유형 문항은 대부분 맞혔다.",
    "quiz.2.memo": "신유형 문항은 전부 틀렸다.",
    "testimony.lines.3.text": "학원은 신유형 대비반이 따로 있대요.",
    "testimony.lines.3.hint": "신유형 문항 결과, 시험지에 있었어.",
    "testimony.lines.3.present.exam.coach": "이번 시험 교과서 밖 신유형 문항은 전부 틀렸습니다. 방학 1주차에 그 원인부터 잡겠습니다.",
    "testimony.lines.3.present.exam.keywords.0": "신유형 전부 오답",
    "roadmap.blanks.b1": "신유형 전부 오답",
    "roadmap.distractors.0": "문제 풀이 양 두 배"
   }
  },
  "Good-A": {
   "kor": {
    "summary": "{grade} {S}. 국어 70점 → 86점. 자율형 아버님이 \"방학엔 아이가 혼자 해 보겠대요\"라고 한다.",
    "evidenceDetail.exam": "86점. 확신 없이 맞힌 별표 문항 3개. 오답은 서술형 답안의 근거 생략이 대부분.",
    "testimony.lines.3.present.exam.coach": "서술형 오답 대부분이 근거를 빼고 결론만 쓴 경우였어요. 문제 수보다 근거까지 끝까지 쓰는 연습이 필요합니다.",
    "testimony.lines.3.present.exam.reply": "아, 근거를 안 쓴 거였군요.",
    "testimony.lines.3.present.exam.keywords.0": "서술형 근거 생략",
    "roadmap.blanks.b3": "서술형 근거 생략",
    "roadmap.template": "방학 계획은 [[b1]] 원칙으로 갑니다. 1주차에는 [[b2]]부터 다시 풀고, 2~3주차에는 [[b3]]을 잡는 답안 쓰기 연습을 넣겠습니다. {S}는 [[b4]]이라 [[b5]]으로 가고, 제 뼈대를 얹은 조율안은 [[b6]]에 드리겠습니다."
   },
   "eng": {
    "summary": "{grade} {S}. 영어 70점 → 86점. 자율형 아버님이 \"방학엔 아이가 혼자 해 보겠대요\"라고 한다.",
    "evidenceDetail.exam": "86점. 확신 없이 맞힌 별표 문항 3개. 오답은 서술형 영작의 조건 누락이 대부분.",
    "testimony.lines.3.present.exam.coach": "서술형 오답 대부분이 문제 조건(단어 수·시제)을 빠뜨린 경우였어요. 문제 수보다 조건을 끝까지 확인하며 쓰는 연습이 필요합니다.",
    "testimony.lines.3.present.exam.reply": "아, 조건을 빠뜨린 거였군요.",
    "testimony.lines.3.present.exam.keywords.0": "서술형 조건 누락",
    "roadmap.blanks.b3": "서술형 조건 누락",
    "roadmap.template": "방학 계획은 [[b1]] 원칙으로 갑니다. 1주차에는 [[b2]]부터 다시 풀고, 2~3주차에는 [[b3]]을 잡는 조건 영작 연습을 넣겠습니다. {S}는 [[b4]]이라 [[b5]]으로 가고, 제 뼈대를 얹은 조율안은 [[b6]]에 드리겠습니다."
   }
  },
  "Good-C": {
   "kor": {
    "summary": "{grade} {S}. 국어 74점 → 90점. 무관심형 어머님은 \"선생님이 알아서 해 주세요\"라고만 한다.",
    "evidenceDetail.exam": "90점. 확신 없이 맞힌 문항 2개, 문법 1문항 실수.",
    "testimony.lines.0.present.exam.coach": "90점 안에 확신 없이 맞힌 게 2개, 문법 실수가 1개 있습니다. 잘 나왔을 때가 자만심에 빠지기 제일 쉬운 때예요."
   },
   "math": {
    "summary": "{grade} {S}. 수학 74점 → 90점. 무관심형 어머님은 \"선생님이 알아서 해 주세요\"라고만 한다.",
    "evidenceDetail.exam": "90점. 확신 없이 맞힌 문항 2개, 계산 1문항 실수.",
    "testimony.lines.0.present.exam.coach": "90점 안에 확신 없이 맞힌 게 2개, 계산 실수가 1개 있습니다. 잘 나왔을 때가 자만심에 빠지기 제일 쉬운 때예요."
   }
  },
  "Good-D": {
   "kor": {
    "summary": "{grade} {S}. 국어 68점 → 89점. 결과형 아버님은 \"다음 학년에도 이 점수 나오는 거죠?\"라고 묻는다.",
    "testimony.lines.2.present.exam.followUp.0.text": "실점은 서술형 2문항이었습니다. 선행 전에 답안 쓰기를 3주만 잡겠습니다.",
    "roadmap.template": "이번 점수를 만든 건 [[b1]]입니다. 1~3주차에는 [[b2]] 답안 쓰기를 먼저 잡고, 선행은 [[b3]]부터 [[b4]] 순서로 갑니다. {S}는 [[b5]]이라 [[b6]]으로 가고, 결과는 [[b7]]로 확인해 드리겠습니다."
   },
   "eng": {
    "summary": "{grade} {S}. 영어 68점 → 89점. 결과형 아버님은 \"다음 학년에도 이 점수 나오는 거죠?\"라고 묻는다.",
    "evidenceDetail.exam": "89점. 오답은 서술형 영작 2문항 부분 감점. 기본 어휘·문법 문항은 전부 정답.",
    "testimony.lines.2.present.exam.followUp.0.text": "실점은 서술형 2문항이었습니다. 선행 전에 조건 영작을 3주만 잡겠습니다.",
    "roadmap.template": "이번 점수를 만든 건 [[b1]]입니다. 1~3주차에는 [[b2]] 영작 연습을 먼저 잡고, 선행은 [[b3]]부터 [[b4]] 순서로 갑니다. {S}는 [[b5]]이라 [[b6]]으로 가고, 결과는 [[b7]]로 확인해 드리겠습니다."
   },
   "math": {
    "summary": "{grade} {S}. 수학 68점 → 89점. 결과형 아버님은 \"다음 학년에도 이 점수 나오는 거죠?\"라고 묻는다.",
    "roadmap.template": "이번 점수를 만든 건 [[b1]]입니다. 1~3주차에는 [[b2]] 풀이 쓰기를 먼저 잡고, 선행은 [[b3]]부터 [[b4]] 순서로 갑니다. {S}는 [[b5]]이라 [[b6]]으로 가고, 결과는 [[b7]]로 확인해 드리겠습니다."
   }
  },
  "So-so-A": {
   "eng": {
    "summary": "{grade} {S}. 영어 세 번 연속 81~83점. 자율형 아버님은 \"본인이 만족하면 된 거 아닐까요\"라고 한다.",
    "evidenceDetail.exam": "오답 중 어법 40%, 독해(빈칸·순서 추론) 근거 찾기 실패 40%.",
    "evidenceDetail.homework": "숙제 이행률 90%. 독해 숙제는 답만 적은 날이 많다.",
    "evidenceDetail.log": "수업 16회 모두 진행. 어법 위주로 수업.",
    "evidenceDetail.photo": "{S}의 수업 노트 구석 메모: \"영어 독해 만점 받아 보고 싶다\"",
    "quiz.0.memo": "노트에 \"영어 독해 만점 받아 보고 싶다\"고 적어 두었다.",
    "quiz.1.q": "오답의 상당수가 독해 근거 찾기 실패였다.",
    "quiz.1.memo": "독해 근거 찾기 실패가 오답의 40%.",
    "testimony.lines.1.present.photo.coach": "{S} 노트 구석에 이렇게 적혀 있었어요. \"영어 독해 만점 받아 보고 싶다.\"",
    "testimony.lines.1.present.photo.keywords.0": "독해 만점",
    "testimony.lines.2.text": "영어는 원래 감으로 푸는 과목 아닌가요?",
    "testimony.lines.2.present.exam.coach": "오답의 40%가 독해에서 근거를 못 찾은 문항이었습니다. 감이 아니라 근거 찾기 훈련으로 바뀌는 과목이에요.",
    "testimony.lines.2.present.exam.keywords.0": "독해 근거 찾기",
    "testimony.lines.3.present.homework.followUp.0.text": "네, 90%입니다. 다만 독해 숙제는 답만 적은 날이 많았어요. 숙제 방식을 바꾸겠습니다.",
    "event.choices.0.text": "{S}야, 노트에 적어 둔 \"독해 만점\", 그거 진짜 해 볼 수 있어. 같이 해 볼래?",
    "roadmap.blanks.b1": "독해 만점",
    "roadmap.blanks.b2": "독해 근거 찾기",
    "roadmap.distractors.0": "어법 암기만",
    "roadmap.template": "이번 방학 목표는 {S}가 노트에 적은 [[b1]]입니다. 1주차에는 [[b2]] 실패 문항부터 다시 보고, 숙제는 [[b3]] 대신 근거에 밑줄 긋기로 바꾸겠습니다. 방법은 [[b4]] 원칙으로 {S}가 고르고, {S}는 [[b5]]이라 [[b6]]으로 가겠습니다."
   },
   "math": {
    "summary": "{grade} {S}. 수학 세 번 연속 81~83점. 자율형 아버님은 \"본인이 만족하면 된 거 아닐까요\"라고 한다.",
    "evidenceDetail.exam": "오답 중 공식 암기 실수 40%, 문제 조건 해석 실패 40%.",
    "evidenceDetail.homework": "숙제 이행률 90%. 서술형 숙제는 답만 적은 날이 많다.",
    "evidenceDetail.log": "수업 16회 모두 진행. 개념 설명 위주로 수업.",
    "evidenceDetail.photo": "{S}의 수업 노트 구석 메모: \"수학 100점 받아 보고 싶다\"",
    "quiz.0.memo": "노트에 \"수학 100점 받아 보고 싶다\"고 적어 두었다.",
    "quiz.1.q": "오답의 상당수가 문제 조건 해석 실패였다.",
    "quiz.1.memo": "문제 조건 해석 실패가 오답의 40%.",
    "testimony.lines.1.present.photo.coach": "{S} 노트 구석에 이렇게 적혀 있었어요. \"수학 100점 받아 보고 싶다.\"",
    "testimony.lines.1.present.photo.keywords.0": "수학 100점",
    "testimony.lines.2.text": "수학은 원래 머리로 푸는 과목 아닌가요?",
    "testimony.lines.2.present.exam.coach": "오답의 40%가 문제 조건을 잘못 읽은 문항이었습니다. 머리가 아니라 조건 해석 훈련으로 바뀌는 과목이에요.",
    "testimony.lines.2.present.exam.keywords.0": "조건 해석",
    "testimony.lines.3.present.homework.followUp.0.text": "네, 90%입니다. 다만 서술형 숙제는 답만 적은 날이 많았어요. 숙제 방식을 바꾸겠습니다.",
    "event.choices.0.text": "{S}야, 노트에 적어 둔 \"수학 100점\", 그거 진짜 해 볼 수 있어. 같이 해 볼래?",
    "roadmap.blanks.b1": "수학 100점",
    "roadmap.blanks.b2": "조건 해석",
    "roadmap.distractors.0": "공식 암기만",
    "roadmap.template": "이번 방학 목표는 {S}가 노트에 적은 [[b1]]입니다. 1주차에는 [[b2]] 실패 문항부터 다시 보고, 숙제는 [[b3]] 대신 문제 조건에 밑줄 긋기로 바꾸겠습니다. 방법은 [[b4]] 원칙으로 {S}가 고르고, {S}는 [[b5]]이라 [[b6]]으로 가겠습니다."
   }
  },
  "So-so-B": {
   "kor": {
    "summary": "{grade} {S}. 국어 77 → 76 → 78점. 확인형 어머님은 \"숙제는 다 했는데 왜 그대로냐\"고 묻는다.",
    "evidenceDetail.exam": "오답 중 선지 잘못 읽기 실수 35%, 같은 유형 반복 오답 45%.",
    "roadmap.distractors.2": "문법 문제집 3권"
   },
   "eng": {
    "summary": "{grade} {S}. 영어 77 → 76 → 78점. 확인형 어머님은 \"숙제는 다 했는데 왜 그대로냐\"고 묻는다.",
    "evidenceDetail.exam": "오답 중 철자·어법 실수 35%, 같은 유형 반복 오답 45%.",
    "roadmap.distractors.2": "단어장 3권"
   }
  },
  "So-so-C": {
   "kor": {
    "summary": "{grade} {S}. 국어 1년째 70점대. 무관심형 어머님은 \"계속 해 주세요\"라는 말뿐이다.",
    "evidenceDetail.exam": "72점. 개념어 문항 오답 50%. 서술형은 빈칸으로 냄.",
    "evidenceDetail.photo": "{S}의 개념어 노트. 같은 개념어에 별표가 세 번씩 쳐져 있다.",
    "testimony.lines.1.present.log.followUp.0.text": "1년째 같은 방식이었습니다. 제가 먼저 바꾸겠습니다. 틀린 개념어는 다음 수업 첫 5분에 다시 보고, 확인 시험은 수업 끝에 봅니다.",
    "testimony.lines.2.text": "애가 원래 국어를 별로 안 좋아해서요.",
    "testimony.lines.2.hint": "싫어하는 게 아니라 같은 개념어에서 막히는 거야. 증거가 있어. 집에서 {S}가 무슨 말을 했는지 여쭤 보는 것도 좋아.",
    "testimony.lines.2.press.question": "집에서 {S}가 국어 얘기를 한 적 있어요?",
    "testimony.lines.2.present.exam.coach": "오답의 절반이 개념어 문항이었습니다. 싫어서가 아니라 같은 개념어에서 계속 막히는 거예요.",
    "testimony.lines.2.present.exam.reply": "아, 개념어 때문이었구나.",
    "testimony.lines.2.present.exam.keywords.0": "개념어 오답 50%",
    "testimony.lines.2.present.photo.coach": "개념어 노트를 보면 같은 개념어에 별표가 세 번씩 있어요. 익히려고 애쓴 흔적이에요.",
    "testimony.lines.2.present.photo.keywords.0": "개념어 오답 50%",
    "testimony.lines.4.present.roadmap.followUp.0.text": "일요일마다 {S} 개념어 노트 사진 한 장만 보내드릴게요. 별표가 줄어드는 게 보이실 거예요.",
    "event.choices.0.text": "특강도 좋지만, {S}에게 지금 필요한 건 막힌 개념어부터 푸는 거예요. 특강은 4주 뒤에 같이 판단하시죠.",
    "final.missingHint": "{S}가 집에서 국어 얘기를 한 적 있는지 여쭤 봐. \"국어를 별로 안 좋아해서요\" 문장이야.",
    "roadmap.blanks.b2": "개념어 오답 50%",
    "roadmap.distractors.3": "개념어 문제집 2권 추가"
   },
   "math": {
    "summary": "{grade} {S}. 수학 1년째 70점대. 무관심형 어머님은 \"계속 해 주세요\"라는 말뿐이다.",
    "evidenceDetail.exam": "72점. 공식 문항 오답 50%. 서술형은 빈칸으로 냄.",
    "evidenceDetail.photo": "{S}의 공식 노트. 같은 공식에 별표가 세 번씩 쳐져 있다.",
    "testimony.lines.1.present.log.followUp.0.text": "1년째 같은 방식이었습니다. 제가 먼저 바꾸겠습니다. 틀린 공식는 다음 수업 첫 5분에 다시 보고, 확인 시험은 수업 끝에 봅니다.",
    "testimony.lines.2.text": "애가 원래 수학을 별로 안 좋아해서요.",
    "testimony.lines.2.hint": "싫어하는 게 아니라 같은 공식에서 막히는 거야. 증거가 있어. 집에서 {S}가 무슨 말을 했는지 여쭤 보는 것도 좋아.",
    "testimony.lines.2.press.question": "집에서 {S}가 수학 얘기를 한 적 있어요?",
    "testimony.lines.2.present.exam.coach": "오답의 절반이 공식 문항이었습니다. 싫어서가 아니라 같은 공식에서 계속 막히는 거예요.",
    "testimony.lines.2.present.exam.reply": "아, 공식 때문이었구나.",
    "testimony.lines.2.present.exam.keywords.0": "공식 오답 50%",
    "testimony.lines.2.present.photo.coach": "공식 노트를 보면 같은 공식에 별표가 세 번씩 있어요. 익히려고 애쓴 흔적이에요.",
    "testimony.lines.2.present.photo.keywords.0": "공식 오답 50%",
    "testimony.lines.4.present.roadmap.followUp.0.text": "일요일마다 {S} 공식 노트 사진 한 장만 보내드릴게요. 별표가 줄어드는 게 보이실 거예요.",
    "event.choices.0.text": "특강도 좋지만, {S}에게 지금 필요한 건 막힌 공식부터 푸는 거예요. 특강은 4주 뒤에 같이 판단하시죠.",
    "final.missingHint": "{S}가 집에서 수학 얘기를 한 적 있는지 여쭤 봐. \"수학을 별로 안 좋아해서요\" 문장이야.",
    "roadmap.blanks.b2": "공식 오답 50%",
    "roadmap.distractors.3": "공식 문제집 2권 추가"
   }
  },
  "Bad-A": {
   "kor": {
    "summary": "{grade} {S}. 국어 84점 → 66점. 자율형 아버님이 \"애가 과외가 안 맞는다며 혼자 해 보겠대요\"라고 한다.",
    "evidenceDetail.exam": "낯선 지문 해석 문항 오답 60%. 문법·개념 암기 문항은 대부분 정답.",
    "evidenceDetail.log": "수업 16회 진행. 낯선 지문 해석 연습은 2회뿐.",
    "evidenceDetail.photo": "{S}가 혼자 만든 문법·개념 요약 노트. 암기 내용은 꼼꼼하다.",
    "evidenceDetail.diag": "{style} 성향. 자기주도 점수는 높고 낯선 지문 해석 점수가 낮다.",
    "quiz.0.memo": "암기 문항은 대부분 맞혔다. 무너진 건 낯선 지문 해석이다.",
    "quiz.1.q": "수업에서 낯선 지문 해석 연습이 부족했다.",
    "quiz.1.memo": "낯선 지문 해석 연습은 2회뿐이었다. 내 몫이다.",
    "testimony.lines.1.present.log.followUp.0.text": "맞는 말씀입니다. 이번 시험은 낯선 지문 해석 문항이 많았는데 수업에서 2번밖에 연습하지 못했어요. 제 부족입니다.",
    "testimony.lines.1.present.log.followUp.0.keywords.0": "낯선 지문 해석 연습 2회",
    "testimony.lines.3.present.exam.coach": "암기 문항은 대부분 맞혔어요. 틀린 건 낯선 지문 해석입니다. 더 외우는 게 아니라 지문을 해석하는 연습이 필요해요.",
    "testimony.lines.3.present.exam.keywords.0": "낯선 지문 해석",
    "testimony.lines.4.present.roadmap.followUp.0.text": "좋습니다. 첫 4주는 {S}가 직접 계획을 짜고, 저는 낯선 지문 해석만 주 1회 점검하겠습니다. 4주 뒤 {S}랑 함께 다시 정하시죠.",
    "event.choices.0.text": "{S}야, 네 요약 노트 정말 꼼꼼하더라. 혼자 해 봐. 대신 낯선 지문 문제만 일주일에 한 번 같이 보자.",
    "roadmap.blanks.b2": "낯선 지문 해석"
   },
   "eng": {
    "summary": "{grade} {S}. 영어 84점 → 66점. 자율형 아버님이 \"애가 과외가 안 맞는다며 혼자 해 보겠대요\"라고 한다.",
    "evidenceDetail.exam": "외부 지문 독해 문항 오답 60%. 단어·문법 암기 문항은 대부분 정답.",
    "evidenceDetail.log": "수업 16회 진행. 외부 지문 독해 연습은 2회뿐.",
    "evidenceDetail.photo": "{S}가 혼자 만든 단어·문법 요약 노트. 암기 내용은 꼼꼼하다.",
    "evidenceDetail.diag": "{style} 성향. 자기주도 점수는 높고 외부 지문 독해 점수가 낮다.",
    "quiz.0.memo": "암기 문항은 대부분 맞혔다. 무너진 건 외부 지문 독해다.",
    "quiz.1.q": "수업에서 외부 지문 독해 연습이 부족했다.",
    "quiz.1.memo": "외부 지문 독해 연습은 2회뿐이었다. 내 몫이다.",
    "testimony.lines.1.present.log.followUp.0.text": "맞는 말씀입니다. 이번 시험은 외부 지문 독해 문항이 많았는데 수업에서 2번밖에 연습하지 못했어요. 제 부족입니다.",
    "testimony.lines.1.present.log.followUp.0.keywords.0": "외부 지문 독해 연습 2회",
    "testimony.lines.3.present.exam.coach": "암기 문항은 대부분 맞혔어요. 틀린 건 외부 지문 독해입니다. 더 외우는 게 아니라 지문을 읽어 내는 연습이 필요해요.",
    "testimony.lines.3.present.exam.keywords.0": "외부 지문 독해",
    "testimony.lines.4.present.roadmap.followUp.0.text": "좋습니다. 첫 4주는 {S}가 직접 계획을 짜고, 저는 외부 지문 독해만 주 1회 점검하겠습니다. 4주 뒤 {S}랑 함께 다시 정하시죠.",
    "event.choices.0.text": "{S}야, 네 요약 노트 정말 꼼꼼하더라. 혼자 해 봐. 대신 외부 지문 문제만 일주일에 한 번 같이 보자.",
    "roadmap.blanks.b2": "외부 지문 독해"
   },
   "math": {
    "summary": "{grade} {S}. 수학 84점 → 66점. 자율형 아버님이 \"애가 과외가 안 맞는다며 혼자 해 보겠대요\"라고 한다.",
    "evidenceDetail.exam": "이차함수 그래프 해석 문항 오답 60%. 공식 암기 문항은 대부분 정답.",
    "evidenceDetail.log": "수업 16회 진행. 함수 그래프 해석 연습은 2회뿐.",
    "evidenceDetail.photo": "{S}가 혼자 만든 공식 요약 노트. 암기 내용은 꼼꼼하다.",
    "evidenceDetail.diag": "{style} 성향. 자기주도 점수는 높고 함수 그래프 해석 점수가 낮다.",
    "quiz.0.memo": "암기 문항은 대부분 맞혔다. 무너진 건 함수 그래프 해석이다.",
    "quiz.1.q": "수업에서 함수 그래프 해석 연습이 부족했다.",
    "quiz.1.memo": "함수 그래프 해석 연습은 2회뿐이었다. 내 몫이다.",
    "testimony.lines.1.present.log.followUp.0.text": "맞는 말씀입니다. 이번 시험은 함수 그래프 해석 문항이 많았는데 수업에서 2번밖에 연습하지 못했어요. 제 부족입니다.",
    "testimony.lines.1.present.log.followUp.0.keywords.0": "함수 그래프 해석 연습 2회",
    "testimony.lines.3.present.exam.coach": "암기 문항은 대부분 맞혔어요. 틀린 건 함수 그래프 해석입니다. 더 외우는 게 아니라 그래프를 해석하는 연습이 필요해요.",
    "testimony.lines.3.present.exam.keywords.0": "함수 그래프 해석",
    "testimony.lines.4.present.roadmap.followUp.0.text": "좋습니다. 첫 4주는 {S}가 직접 계획을 짜고, 저는 함수 그래프 해석만 주 1회 점검하겠습니다. 4주 뒤 {S}랑 함께 다시 정하시죠.",
    "event.choices.0.text": "{S}야, 네 요약 노트 정말 꼼꼼하더라. 혼자 해 봐. 대신 그래프 문제만 일주일에 한 번 같이 보자.",
    "roadmap.blanks.b2": "함수 그래프 해석"
   }
  },
  "Bad-B": {
   "kor": {
    "summary": "{grade} {S}. 국어 85점 → 67점. 확인형 어머님이 \"진도는 다 나간 거 맞냐\"며 수업 기록을 묻는다.",
    "evidenceDetail.exam": "문법(음운 변동) 단원 응용 문항 오답 70%. 작품 이해 문항은 대부분 정답.",
    "testimony.lines.3.hint": "작품 이해는 맞혔어. 무너진 곳이 어딘지 정확히 짚자.",
    "testimony.lines.3.present.exam.coach": "작품 이해 문항은 대부분 맞혔습니다. 무너진 건 문법 단원 응용이에요. 기본이 아니라 응용입니다.",
    "testimony.lines.3.present.exam.reply": "문법 응용… 그 단원만 집중하면 되는 거네요.",
    "testimony.lines.3.present.exam.keywords.0": "문법 응용",
    "testimony.lines.4.present.roadmap.followUp.0.text": "화요일과 금요일, 주 2번 진도와 숙제 이행률을 표로 보내드리고, 밀린 문법 단원은 3주차까지 복구하겠습니다.",
    "roadmap.blanks.b1": "문법 응용"
   },
   "eng": {
    "summary": "{grade} {S}. 영어 85점 → 67점. 확인형 어머님이 \"진도는 다 나간 거 맞냐\"며 수업 기록을 묻는다.",
    "evidenceDetail.exam": "관계대명사·분사 단원 응용 문항 오답 70%. 어휘 문항은 대부분 정답.",
    "testimony.lines.3.hint": "어휘는 맞혔어. 무너진 곳이 어딘지 정확히 짚자.",
    "testimony.lines.3.present.exam.coach": "어휘 문항은 대부분 맞혔습니다. 무너진 건 관계대명사 단원 응용이에요. 기본이 아니라 응용입니다.",
    "testimony.lines.3.present.exam.reply": "관계대명사 응용… 그 단원만 집중하면 되는 거네요.",
    "testimony.lines.3.present.exam.keywords.0": "관계대명사 응용",
    "testimony.lines.4.present.roadmap.followUp.0.text": "화요일과 금요일, 주 2번 진도와 숙제 이행률을 표로 보내드리고, 밀린 관계대명사 단원은 3주차까지 복구하겠습니다.",
    "roadmap.blanks.b1": "관계대명사 응용"
   }
  },
  "Bad-C": {
   "eng": {
    "summary": "{grade} {S}. 영어 79점 → 58점. 무관심형 어머님은 \"애가 원래 공부를 안 좋아해서요\"라고 한다.",
    "testimony.lines.0.press.reply": "애가 원래 영어는 약했어요.",
    "event.line": "(방문을 열고) 엄마, 나 영어 그만할래.",
    "roadmap.distractors.0": "영어 문제집 3권"
   },
   "math": {
    "summary": "{grade} {S}. 수학 79점 → 58점. 무관심형 어머님은 \"애가 원래 공부를 안 좋아해서요\"라고 한다.",
    "testimony.lines.0.press.reply": "애가 원래 수학은 약했어요.",
    "event.line": "(방문을 열고) 엄마, 나 수학 그만할래.",
    "roadmap.distractors.0": "수학 문제집 3권"
   }
  }
 }
};
