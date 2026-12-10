/**
 * 상담실의 판결 — 플레이 기록 · 랭킹 · 게시판용 Apps Script
 *
 * 쓰는 법
 * 1. 구글 시트를 새로 만들고 [확장 프로그램] → [Apps Script]를 엽니다.
 * 2. 이 파일 내용을 Code.gs에 통째로 붙여 넣고 저장합니다.
 * 3. 아래 TOKEN 값을 게임의 js/config.js에 있는 TOKEN과 똑같이 맞춥니다.
 * 4. 편집기 위쪽에서 setup 함수를 골라 [실행]을 한 번 누릅니다. (권한 허용 → 시트 2개가 만들어짐)
 * 5. [배포] → [새 배포] → 유형: 웹 앱
 *      - 실행 사용자: 나
 *      - 액세스 권한: 모든 사용자
 *    배포 후 나오는 웹 앱 URL(…/exec)을 js/config.js의 APPS_SCRIPT_URL에 넣습니다.
 * 6. 코드를 고친 뒤에는 [배포] → [배포 관리] → 연필 → 버전 "새 버전"으로 다시 배포해야 반영됩니다.
 *
 * 시트
 * - 플레이기록: 판결이 날 때마다 한 줄. 랭킹은 여기서 계산합니다.
 * - 게시판: 후기 · 서비스 평가 · 오류/아이디어. 글을 숨기려면 "숨김" 칸에 Y를 적으세요.
 * - 문의: 안내센터에서 남긴 문의 · 오류 제보 · 아이디어(별점). 관리자 페이지에서 처리 상태와 답변을 적습니다.
 * - 접속기록: 접속 · 상담 시작 · 중도 종료(quit) · 이탈(leave) · 복귀(return). 관리자 페이지가 씁니다.
 *
 * 관리자 페이지 (admin.html)
 * - [프로젝트 설정(톱니)] → [스크립트 속성]에 ADMIN_KEY = 관리자 비밀번호 를 추가하세요.
 *   비밀번호는 이 코드와 GitHub에 적지 않습니다. 맞을 때만 실명이 담긴 전체 기록을 내보냅니다.
 *
 * 개인정보
 * - 랭킹 · 게시판 · 다른 사람 기록은 이름 가운데를 가려서(김*운) 내보냅니다. 실명은 시트에만 남습니다.
 */

const TOKEN = 'cv-5BbDfs_YytLE7GqB';
const SHEET_NAME = '플레이기록';
const BOARD_SHEET = '게시판';

const COLUMNS = [
  ['time', '시간'],
  ['coachName', '코치 이름'],
  ['coachGender', '코치 성별'],
  ['studentName', '학생 이름'],
  ['level', '학생 수준'],
  ['style', '학생 성향'],
  ['grade', '새 학년'],
  ['result', '시험결과'],
  ['parentType', '학부모 유형'],
  ['difficulty', '난이도'],
  ['episode', '에피소드'],
  ['verdict', '판결'],
  ['trust', '최종 신뢰'],
  ['empathy', '공감 오프닝'],
  ['data', '데이터 진단'],
  ['fit', '유형 맞춤'],
  ['plan', '겨울방학 처방'],
  ['closing', '클로징'],
  ['total', '총점(10)'],
  ['wrongPresents', '엉뚱한 자료 제시'],
  ['traps', '함정'],
  ['ngs', '금지 멘트'],
  ['retries', '재시도'],
  ['hintsUsed', '힌트 사용'],
  ['durationSec', '플레이 시간(초)'],
  ['device', '기기'],
  ['teacherName', '선생님 이름'],
  ['caseKey', '케이스'],
  ['sessionId', '판 번호'],
  ['deviceId', '기기 번호'],
  ['subject', '과목']
];

const EVENT_SHEET = '접속기록';
const EVENT_COLUMNS = [
  ['time', '시간'],
  ['event', '종류'],
  ['teacherName', '선생님 이름'],
  ['deviceId', '기기 번호'],
  ['sessionId', '판 번호'],
  ['caseKey', '케이스'],
  ['episode', '에피소드'],
  ['subject', '과목'],
  ['grade', '학년'],
  ['difficulty', '난이도'],
  ['stage', '진행 단계'],
  ['elapsedSec', '경과(초)'],
  ['device', '기기']
];
const EVENT_TYPES = ['visit', 'start', 'quit', 'leave', 'return'];

const INQ_SHEET = '문의';
const INQ_COLUMNS = [
  ['time', '시간'],
  ['id', '번호'],
  ['kind', '종류'],
  ['teacherName', '선생님 이름'],
  ['coachName', '코치 이름'],
  ['caseKey', '관련 케이스'],
  ['rating', '별점'],
  ['title', '제목'],
  ['content', '내용'],
  ['device', '기기'],
  ['status', '처리 상태'],
  ['answer', '답변'],
  ['answeredAt', '답변 시간']
];
const INQ_KINDS = ['문의', '오류 제보', '아이디어'];
const NAME_RE = /^[가-힣]{2,6}$/;

const BOARD_COLUMNS = [
  ['time', '시간'],
  ['teacherName', '선생님 이름'],
  ['coachName', '코치 이름'],
  ['caseKey', '케이스'],
  ['episode', '에피소드'],
  ['verdict', '판결'],
  ['total', '총점'],
  ['rating', '서비스 평가(1~5)'],
  ['review', '후기'],
  ['idea', '오류 · 아이디어'],
  ['device', '기기'],
  ['hidden', '숨김']
];

const DIFF_W = { '캐주얼': 1, '노멀': 2, '하드': 3 };

function getSheet_(name, columns) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(columns.map(c => c[1]));
    sh.setFrozenRows(1);
  }
  // 예전 버전 시트에 새 칸 머리글이 없으면 채워 넣음
  if (sh.getLastColumn() < columns.length) {
    sh.getRange(1, 1, 1, columns.length).setValues([columns.map(c => c[1])]);
  }
  sh.getRange(1, 1, 1, columns.length).setFontWeight('bold').setBackground('#1b2340').setFontColor('#ffffff');
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function readRows_(name, columns) {
  const sh = getSheet_(name, columns);
  const last = sh.getLastRow();
  if (last < 2) return [];
  return sh.getRange(2, 1, last - 1, columns.length).getValues().map(r => {
    const o = {};
    columns.forEach(([key], i) => { o[key] = r[i] instanceof Date ? r[i].toISOString() : r[i]; });
    return o;
  });
}

function clip_(v, n) { return String(v === undefined || v === null ? '' : v).slice(0, n); }

/** 이름 가운데 가리기: 김지운 → 김*운, 김운 → 김*, 남궁민수 → 남**수 */
function maskName_(name) {
  const ch = Array.from(String(name || '').trim());
  if (!ch.length) return '익명';
  if (ch.length === 1) return '*';
  if (ch.length === 2) return ch[0] + '*';
  return ch[0] + '*'.repeat(ch.length - 2) + ch[ch.length - 1];
}

/** '테스트'로 시작하는 이름(테스트 아이디)은 랭킹에서 뺍니다. 기록은 시트에 그대로 남습니다. */
function isTest_(name) { return /^테스트/.test(String(name || '').trim()); }

function teacherOf_(r) { return String(r.teacherName || r.coachName || '').trim(); }

/* ------------------------------------------------ 쓰기 */
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.token !== TOKEN) return json_({ ok: false, error: 'token' });
    const lock = LockService.getScriptLock();
    lock.waitLock(5000);
    try {
      if (data.type === 'inquiry') {
        const kind = String(data.kind || '');
        const teacher = String(data.teacherName || '').replace(/\s/g, '');
        const coach = String(data.coachName || '').trim();
        if (INQ_KINDS.indexOf(kind) < 0) return json_({ ok: false, error: 'kind' });
        if (!NAME_RE.test(teacher)) return json_({ ok: false, error: 'teacherName' });
        if (kind === '문의' && !coach) return json_({ ok: false, error: 'coachName' });
        if (!String(data.content || '').trim()) return json_({ ok: false, error: 'content' });
        const sh = getSheet_(INQ_SHEET, INQ_COLUMNS);
        const rating = Math.max(0, Math.min(5, Math.round(Number(data.rating) || 0)));
        sh.appendRow(INQ_COLUMNS.map(([key]) => {
          if (key === 'time') return new Date();
          if (key === 'id') return clip_(data.id, 40);
          if (key === 'teacherName') return teacher;
          if (key === 'rating') return rating || '';
          if (key === 'content') return clip_(data.content, 2000);
          if (key === 'status') return '접수';
          if (key === 'answer' || key === 'answeredAt') return '';
          return clip_(data[key], 100);
        }));
      } else if (data.type === 'inquiryAnswer') {
        if (!isAdmin_(data.key)) return json_({ ok: false, error: 'admin-key' });
        const sh = getSheet_(INQ_SHEET, INQ_COLUMNS);
        const last = sh.getLastRow();
        if (last < 2) return json_({ ok: false, error: 'notfound' });
        const ids = sh.getRange(2, 2, last - 1, 1).getValues();
        let row = -1;
        for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(data.id)) row = i + 2;
        if (row < 0) return json_({ ok: false, error: 'notfound' });
        const col = k => INQ_COLUMNS.findIndex(c => c[0] === k) + 1;
        sh.getRange(row, col('status')).setValue(clip_(data.status || '접수', 20));
        sh.getRange(row, col('answer')).setValue(clip_(data.answer, 2000));
        sh.getRange(row, col('answeredAt')).setValue(String(data.answer || '').trim() ? new Date() : '');
      } else if (data.type === 'event') {
        if (EVENT_TYPES.indexOf(data.event) < 0) return json_({ ok: false, error: 'event' });
        const sh = getSheet_(EVENT_SHEET, EVENT_COLUMNS);
        sh.appendRow(EVENT_COLUMNS.map(([key]) => {
          if (key === 'time') return data.time ? new Date(data.time) : new Date();
          if (key === 'elapsedSec') return Number(data.elapsedSec) || 0;
          return clip_(data[key], 100);
        }));
      } else if (data.type === 'feedback') {
        const sh = getSheet_(BOARD_SHEET, BOARD_COLUMNS);
        const rating = Math.max(0, Math.min(5, Math.round(Number(data.rating) || 0)));
        sh.appendRow(BOARD_COLUMNS.map(([key]) => {
          if (key === 'time') return data.time ? new Date(data.time) : new Date();
          if (key === 'rating') return rating || '';
          if (key === 'review' || key === 'idea') return clip_(data[key], 500);
          if (key === 'hidden') return '';
          return clip_(data[key], 100);
        }));
      } else {
        const sh = getSheet_(SHEET_NAME, COLUMNS);
        sh.appendRow(COLUMNS.map(([key]) => {
          if (key === 'time') return data.time ? new Date(data.time) : new Date();
          const v = data[key];
          return v === undefined || v === null ? '' : v;
        }));
      }
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/* ------------------------------------------------ 읽기
 * ?action=records&name=내이름   내 기록 최근 30건 (이름이 비면 최근 30건, 이름은 가려서)
 * ?action=ranking&case=Bad-D&name=내이름   케이스 랭킹 상위 20명 + 내 순위 (case=all이면 종합)
 * ?action=board   게시판 최근 100개 + 평균 별점
 */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'admin') return json_(admin_(p.key));
  if (p.token !== TOKEN) return json_({ ok: false, error: 'token' });
  if (p.action === 'myInquiries') return json_(myInquiries_(p.name, p.coach));
  const action = p.action || 'records';
  if (action === 'ranking') return json_(ranking_(p.case || 'all', p.name));
  if (action === 'board') return json_(board_());
  return json_(records_(p.name));
}

function records_(nameParam) {
  const name = String(nameParam || '').trim();
  const rows = readRows_(SHEET_NAME, COLUMNS)
    .filter(o => !name || teacherOf_(o) === name)
    .reverse()
    .slice(0, 30)
    .map(o => {
      if (name) return o;
      const t = maskName_(teacherOf_(o));
      return Object.assign({}, o, { teacherName: t, coachName: t, studentName: '' });
    });
  return { ok: true, rows: rows };
}

function cmpRec_(a, b) {
  return ((+b.total || 0) - (+a.total || 0)) ||
    ((DIFF_W[b.difficulty] || 0) - (DIFF_W[a.difficulty] || 0)) ||
    ((+b.trust || 0) - (+a.trust || 0)) ||
    ((+a.durationSec || 0) - (+b.durationSec || 0)) ||
    (new Date(a.time) - new Date(b.time));
}

function ranking_(caseKey, me) {
  const rows = readRows_(SHEET_NAME, COLUMNS);
  const best = {};
  rows.forEach(r => {
    const t = teacherOf_(r), c = String(r.caseKey || '');
    if (!t || !c || isTest_(t) || (caseKey !== 'all' && c !== caseKey)) return;
    const k = t + '|' + c;
    if (!best[k] || cmpRec_(r, best[k]) < 0) best[k] = r;
  });
  let list;
  if (caseKey === 'all') {
    const per = {};
    Object.keys(best).forEach(k => {
      const r = best[k], t = teacherOf_(r);
      const o = per[t] = per[t] || { teacher: t, cases: 0, clears: 0, sum: 0 };
      o.cases++; if (r.verdict === '재등록') o.clears++; o.sum += +r.total || 0;
    });
    list = Object.keys(per).map(k => per[k]).sort((a, b) => (b.sum - a.sum) || (b.clears - a.clears) || (a.cases - b.cases));
  } else {
    list = Object.keys(best).map(k => best[k]).sort(cmpRec_).map(r => ({
      teacher: teacherOf_(r), total: +r.total || 0, difficulty: r.difficulty, verdict: r.verdict,
      trust: r.trust, durationSec: r.durationSec, time: r.time
    }));
  }
  const meName = String(me || '').trim();
  const out = list.map((o, i) => {
    const row = { rank: i + 1, name: maskName_(o.teacher), mine: !!meName && o.teacher === meName };
    Object.keys(o).forEach(k => { if (k !== 'teacher') row[k] = o[k]; });
    return row;
  });
  return { ok: true, count: out.length, list: out.slice(0, 20), me: out.filter(o => o.mine)[0] || null };
}

function board_() {
  const posts = readRows_(BOARD_SHEET, BOARD_COLUMNS)
    .filter(o => String(o.hidden || '').trim().toUpperCase() !== 'Y')
    .reverse()
    .map(o => ({
      time: o.time, name: maskName_(o.teacherName), caseKey: o.caseKey, episode: o.episode,
      verdict: o.verdict, total: o.total, rating: +o.rating || 0, review: o.review, idea: o.idea
    }));
  const rated = posts.filter(o => o.rating > 0);
  const avg = rated.length ? rated.reduce((a, o) => a + o.rating, 0) / rated.length : 0;
  return { ok: true, count: posts.length, rated: rated.length, avg: avg, posts: posts.slice(0, 100) };
}

/** 내 문의 내역: 선생님 이름 + 코치 이름이 둘 다 맞는 글만 */
function myInquiries_(name, coach) {
  name = String(name || '').replace(/\s/g, ''); coach = String(coach || '').trim();
  if (!NAME_RE.test(name) || !coach) return { ok: false, error: 'need-name' };
  const rows = readRows_(INQ_SHEET, INQ_COLUMNS)
    .filter(o => String(o.teacherName) === name && String(o.coachName).trim() === coach)
    .reverse()
    .map(o => ({ time: o.time, kind: o.kind, title: o.title, content: o.content, rating: o.rating, caseKey: o.caseKey, status: o.status, answer: o.answer, answeredAt: o.answeredAt }));
  return { ok: true, rows: rows };
}

function isAdmin_(key) {
  const real = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  return !!real && String(key || '') === real;
}

/** 관리자: 스크립트 속성 ADMIN_KEY와 맞을 때만 실명 포함 전체 기록 */
function admin_(key) {
  const real = PropertiesService.getScriptProperties().getProperty('ADMIN_KEY');
  if (!real) return { ok: false, error: 'no-admin-key' };
  if (String(key || '') !== real) {
    Utilities.sleep(800);
    return { ok: false, error: 'admin-key' };
  }
  return {
    ok: true,
    now: new Date().toISOString(),
    plays: readRows_(SHEET_NAME, COLUMNS),
    events: readRows_(EVENT_SHEET, EVENT_COLUMNS),
    board: readRows_(BOARD_SHEET, BOARD_COLUMNS),
    inquiries: readRows_(INQ_SHEET, INQ_COLUMNS)
  };
}

/** 편집기에서 한 번 실행해 보면 시트 2개와 권한이 준비됩니다. */
function setup() {
  getSheet_(SHEET_NAME, COLUMNS);
  getSheet_(BOARD_SHEET, BOARD_COLUMNS);
  getSheet_(EVENT_SHEET, EVENT_COLUMNS);
  getSheet_(INQ_SHEET, INQ_COLUMNS);
}
