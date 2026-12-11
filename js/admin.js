/* 상담실의 판결 — 관리자 페이지
   관리자 비밀번호는 Apps Script 스크립트 속성(ADMIN_KEY)에서 확인합니다. 이 파일에는 적지 않습니다. */
(() => {
  'use strict';
  const CFG = window.GAME_CONFIG || {};
  const EPS = window.EPISODES || {};
  const COM = window.COMMON || {};
  const app = document.getElementById('app');
  const KEY_STORE = 'counsel-admin';
  const ABANDON_MIN = 30; // 시작 후 이 시간(분) 동안 판결·종료 기록이 없으면 이탈로 봄

  /* ---------------------------------------------- 작은 도구 */
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else el.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false) el.append(kid.nodeType ? kid : String(kid));
    return el;
  }
  const pad = n => String(n).padStart(2, '0');
  const D = t => new Date(t);
  const fmtDT = t => { const d = D(t); return isNaN(d) ? '' : `${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  const fmtDay = t => { const d = D(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const fmtDur = sec => { sec = Math.round(+sec || 0); if (!sec) return '-'; const m = Math.floor(sec / 60); return m ? `${m}분 ${pad(sec % 60)}초` : `${sec}초`; };
  const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
  const r1 = n => Math.round(n * 10) / 10;
  const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '-';
  const isTest = n => /^테스트/.test(String(n || '').trim());
  const teacherOf = r => String(r.teacherName || r.coachName || '').trim() || '(이름 없음)';
  function caseLabel(key) {
    const ep = EPS[key];
    if (!ep) return key || '-';
    return `제${ep.no}화 ${ep.title}`;
  }
  function caseSub(key) {
    const ep = EPS[key];
    if (!ep) return '';
    return `${COM.results[ep.result] || ep.result} · ${(COM.parents[ep.parent] || {}).type || ep.parent}`;
  }
  const CASE_KEYS = Object.keys(EPS).sort((a, b) => EPS[a].no - EPS[b].no);

  /* ---------------------------------------------- 상태 */
  let RAW = null;        // 서버에서 받은 원본
  let tab = 'overview';
  let detail = null;     // 선생님 상세 이름
  const F = { period: 'week', test: false, subject: '', grade: '', difficulty: '' };

  /* ---------------------------------------------- 로그인 */
  function savedKey() {
    try {
      const o = JSON.parse(localStorage.getItem(KEY_STORE) || 'null');
      if (o && o.exp > Date.now()) return o.key;
    } catch (e) {}
    return '';
  }
  async function fetchAll(key) {
    if (!CFG.APPS_SCRIPT_URL) throw new Error('Apps Script 주소가 설정되어 있지 않아요.');
    const res = await fetch(`${CFG.APPS_SCRIPT_URL}?action=admin&key=${encodeURIComponent(key)}`);
    const j = await res.json();
    if (!j.ok) {
      if (j.error === 'admin-key') throw new Error('관리자 비밀번호가 맞지 않아요.');
      if (j.error === 'no-admin-key') throw new Error('Apps Script에 관리자 비밀번호(ADMIN_KEY)가 아직 설정되지 않았어요.');
      throw new Error('기록을 불러오지 못했어요. (' + (j.error || '알 수 없음') + ')');
    }
    return j;
  }
  function loginScreen(msg) {
    app.innerHTML = '';
    const input = h('input', { type: 'password', placeholder: '관리자 비밀번호', autocomplete: 'current-password' });
    const err = h('div', { class: 'err' }, msg || '');
    const btn = h('button', { class: 'btn gold', style: 'width:100%;padding:10px' }, '들어가기');
    const go = async () => {
      const key = input.value.trim();
      if (!key) return;
      btn.disabled = true; btn.textContent = '확인 중…'; err.textContent = '';
      try {
        RAW = await fetchAll(key);
        localStorage.setItem(KEY_STORE, JSON.stringify({ key, exp: Date.now() + 12 * 3600 * 1000 }));
        render();
      } catch (e) {
        err.textContent = e.message; btn.disabled = false; btn.textContent = '들어가기'; input.select();
      }
    };
    btn.onclick = go;
    input.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    app.append(h('div', { class: 'login' },
      h('h1', null, '상담실의 판결 관리자'),
      h('div', { class: 'muted' }, '관리자만 들어올 수 있어요. 로그인은 이 브라우저에서 12시간 유지돼요.'),
      input, btn, err));
    setTimeout(() => input.focus(), 30);
  }
  async function reload() {
    const key = savedKey();
    if (!key) return loginScreen();
    try { RAW = await fetchAll(key); render(); }
    catch (e) { localStorage.removeItem(KEY_STORE); loginScreen(e.message); }
  }
  function logout() { localStorage.removeItem(KEY_STORE); RAW = null; loginScreen('로그아웃했어요.'); }

  /* ---------------------------------------------- 데이터 정리 */
  function periodStart() {
    const now = new Date();
    const d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (F.period === 'today') return d0;
    if (F.period === 'week') { const d = new Date(d0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; }
    if (F.period === 'month') return new Date(now.getFullYear(), now.getMonth(), 1);
    if (F.period === 'd30') { const d = new Date(d0); d.setDate(d.getDate() - 29); return d; }
    return new Date(0);
  }

  /* 판(세션) 단위로 묶기: 시작 → (복귀/이탈/중도 종료) → 판결 */
  function buildSessions(plays, events) {
    const S = {};
    const now = Date.now();
    const get = (id, base) => S[id] = S[id] || Object.assign({ id, teacher: '', start: null, end: null, play: null, quit: null, leave: null, returned: null, lastStage: '' }, base || {});
    for (const e of events) {
      if (!e.sessionId || e.event === 'visit') continue;
      const s = get(e.sessionId);
      s.teacher = s.teacher || teacherOf(e);
      s.caseKey = s.caseKey || e.caseKey;
      s.subject = s.subject || e.subject; s.grade = s.grade || e.grade; s.difficulty = s.difficulty || e.difficulty;
      s.device = s.device || e.device;
      if (e.event === 'start') s.start = e.time;
      else if (e.event === 'quit') { s.quit = e; }
      else if (e.event === 'leave') { if (!s.leave || D(e.time) > D(s.leave.time)) s.leave = e; }
      else if (e.event === 'return') { if (!s.returned || D(e.time) > D(s.returned.time)) s.returned = e; }
    }
    let n = 0;
    for (const p of plays) {
      const id = p.sessionId || ('old' + (n++));
      const s = get(id);
      s.play = p;
      s.teacher = teacherOf(p);
      s.caseKey = p.caseKey || s.caseKey;
      s.subject = s.subject || p.subject; s.grade = s.grade || p.grade; s.difficulty = s.difficulty || p.difficulty;
      s.device = s.device || p.device;
      if (!s.start) s.start = new Date(D(p.time).getTime() - (+p.durationSec || 0) * 1000).toISOString();
    }
    const list = Object.values(S).filter(s => s.start);
    for (const s of list) {
      if (s.play) {
        s.status = s.play.verdict || '완료';
        s.kind = s.play.verdict === '재등록' ? 'good' : s.play.verdict === '보류' ? 'hold' : 'bad';
        s.sec = +s.play.durationSec || 0;
        s.score = +s.play.total || 0;
        s.done = true;
      } else if (s.quit) {
        s.status = `중도 종료 · ${s.quit.stage || ''}`.replace(/ · $/, '');
        s.kind = 'quit'; s.sec = +s.quit.elapsedSec || 0; s.abandon = true;
      } else if (s.leave && !(s.returned && D(s.returned.time) > D(s.leave.time))) {
        s.status = `이탈 · ${s.leave.stage || ''}`.replace(/ · $/, '');
        s.kind = 'quit'; s.sec = +s.leave.elapsedSec || 0; s.abandon = true;
      } else if (now - D(s.start).getTime() > ABANDON_MIN * 60000) {
        const last = s.returned || null;
        s.status = '기록 없음 (이탈 추정)';
        s.kind = 'quit'; s.sec = last ? +last.elapsedSec || 0 : 0; s.abandon = true;
      } else {
        s.status = '진행 중'; s.kind = 'run'; s.sec = Math.round((now - D(s.start).getTime()) / 1000);
      }
    }
    return list.sort((a, b) => D(b.start) - D(a.start));
  }

  function filtered() {
    const from = periodStart();
    const okT = name => F.test || !isTest(name);
    const okTime = t => D(t) >= from;
    const plays = RAW.plays.filter(p => okT(teacherOf(p)));
    const events = RAW.events.filter(e => okT(teacherOf(e)));
    let sessions = buildSessions(plays, events).filter(s => okTime(s.start));
    if (F.subject) sessions = sessions.filter(s => s.subject === F.subject);
    if (F.grade) sessions = sessions.filter(s => s.grade === F.grade);
    if (F.difficulty) sessions = sessions.filter(s => s.difficulty === F.difficulty);
    const visits = events.filter(e => e.event === 'visit' && okTime(e.time));
    const board = RAW.board.filter(b => okT(b.teacherName) && okTime(b.time));
    return { sessions, visits, board, allEvents: events, allPlays: plays };
  }

  function teacherRows(data) {
    const T = {};
    const get = n => T[n] = T[n] || { name: n, visits: 0, lastVisit: null, devices: new Set(), sessions: [], };
    for (const v of data.visits) {
      const t = get(teacherOf(v)); t.visits++; if (v.deviceId) t.devices.add(v.deviceId);
      if (!t.lastVisit || D(v.time) > D(t.lastVisit)) t.lastVisit = v.time;
    }
    for (const s of data.sessions) {
      const t = get(s.teacher); t.sessions.push(s);
      if (!t.lastVisit || D(s.start) > D(t.lastVisit)) t.lastVisit = s.start;
    }
    return Object.values(T).map(t => {
      const done = t.sessions.filter(s => s.done);
      const scores = done.map(s => s.score);
      return Object.assign(t, {
        started: t.sessions.length,
        done: done.length,
        abandon: t.sessions.filter(s => s.abandon).length,
        good: done.filter(s => s.kind === 'good').length,
        avgScore: scores.length ? r1(avg(scores)) : null,
        best: scores.length ? Math.max(...scores) : null,
        cases: new Set(t.sessions.map(s => s.caseKey).filter(Boolean)).size,
        practiceSec: t.sessions.reduce((a, s) => a + (s.sec || 0), 0),
        avgSec: done.length ? avg(done.map(s => s.sec)) : 0
      });
    }).sort((a, b) => D(b.lastVisit) - D(a.lastVisit));
  }

  /* ---------------------------------------------- 표 + 엑셀 */
  function table(cols, rows, opts = {}) {
    let sortKey = opts.sort || null, dir = opts.asc ? 1 : -1;
    const wrap = h('div');
    function draw() {
      wrap.innerHTML = '';
      const rs = rows.slice();
      if (sortKey) {
        const c = cols.find(c => c.key === sortKey);
        const val = c.sortVal || (r => r[c.key]);
        rs.sort((a, b) => { const x = val(a), y = val(b); return (x > y ? 1 : x < y ? -1 : 0) * dir; });
      }
      const thead = h('tr', null, cols.map(c => h('th', {
        class: c.num ? 'num' : null,
        onclick: () => { if (sortKey === c.key) dir = -dir; else { sortKey = c.key; dir = -1; } draw(); }
      }, c.label + (sortKey === c.key ? (dir < 0 ? ' ▼' : ' ▲') : ''))));
      const body = rs.map(r => h('tr', { class: opts.onRow ? 'click' : null, onclick: opts.onRow ? () => opts.onRow(r) : null },
        cols.map(c => { const v = c.show ? c.show(r) : r[c.key]; return h('td', { class: c.num ? 'num' : null }, v === null || v === undefined || v === '' ? '-' : v); })));
      wrap.append(h('table', null, h('thead', null, thead), h('tbody', null, body.length ? body : h('tr', null, h('td', { colspan: cols.length, class: 'muted' }, opts.empty || '기록이 없어요.')))));
    }
    draw();
    return wrap;
  }
  function downloadCsv(name, cols, rows) {
    const esc = v => { v = v === null || v === undefined ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    const lines = [cols.map(c => esc(c.label)).join(',')].concat(rows.map(r => cols.map(c => esc(c.csv ? c.csv(r) : (c.text ? c.text(r) : r[c.key]))).join(',')));
    const blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const a = h('a', { href: URL.createObjectURL(blob), download: `${name}_${fmtDay(new Date())}.csv` });
    document.body.append(a); a.click(); a.remove();
  }
  const statusTag = s => h('span', { class: 'tag t-' + s.kind }, s.status);
  const scoreShow = s => s.done ? `${s.score}점` : '-';

  /* ---------------------------------------------- 공통 틀 */
  function render() {
    app.innerHTML = '';
    const inq = (RAW.inquiries || []).filter(q => (q.status || '접수') !== '처리 완료').length;
    const tabs = [['overview', '한눈에 보기'], ['teachers', '선생님별'], ['cases', '케이스별'], ['mistakes', '실수와 후기'], ['inbox', '문의함' + (inq ? ` (${inq})` : '')]];
    app.append(h('header', null,
      h('h1', null, '상담실의 판결 · 관리자'),
      h('nav', null, tabs.map(([k, l]) => h('button', { class: tab === k ? 'on' : '', onclick: () => { tab = k; detail = null; render(); } }, l))),
      h('div', { class: 'sp' }),
      h('button', { class: 'btn', onclick: reload }, '새로 고침'),
      h('button', { class: 'btn', onclick: logout }, '로그아웃')));
    const main = h('main');
    app.append(main);
    main.append(filterBar());
    const data = filtered();
    if (tab === 'overview') overview(main, data);
    else if (tab === 'teachers') detail ? teacherDetail(main, data, detail) : teachers(main, data);
    else if (tab === 'cases') cases(main, data);
    else if (tab === 'inbox') inbox(main);
    else mistakes(main, data);
    main.append(h('p', { class: 'muted' }, `불러온 시각 ${fmtDT(RAW.now)} · 시작 후 ${ABANDON_MIN}분 동안 판결이 없으면 '이탈 추정'으로 봐요.`));
  }
  function filterBar() {
    const sel = (key, opts) => {
      const s = h('select', { onchange: () => { F[key] = s.value; render(); } }, opts.map(([v, l]) => h('option', { value: v, selected: F[key] === v ? 'selected' : null }, l)));
      return s;
    };
    const vals = k => [...new Set(RAW.events.map(e => e[k]).concat(RAW.plays.map(p => p[k])).filter(Boolean))].sort();
    const chk = h('input', { type: 'checkbox', checked: F.test ? 'checked' : null, onchange: e => { F.test = e.target.checked; render(); } });
    return h('div', { class: 'filters' },
      h('b', null, '기간'), sel('period', [['today', '오늘'], ['week', '이번 주'], ['month', '이번 달'], ['d30', '최근 30일'], ['all', '전체']]),
      h('b', null, '과목'), sel('subject', [['', '전체']].concat(vals('subject').map(v => [v, v]))),
      h('b', null, '학년'), sel('grade', [['', '전체']].concat(vals('grade').map(v => [v, v]))),
      h('b', null, '난이도'), sel('difficulty', [['', '전체']].concat(vals('difficulty').map(v => [v, v]))),
      h('label', null, chk, ' 테스트 아이디 포함'));
  }

  /* ---------------------------------------------- 1. 한눈에 보기 */
  function overview(main, data) {
    const T = teacherRows(data);
    const done = data.sessions.filter(s => s.done);
    const abandon = data.sessions.filter(s => s.abandon);
    const card = (k, v, s) => h('div', { class: 'card' }, h('div', { class: 'k' }, k), h('div', { class: 'v' }, v), s ? h('div', { class: 's' }, s) : null);
    main.append(h('div', { class: 'cards' },
      card('참여 선생님', T.length + '명', `접속 ${data.visits.length}회`),
      card('시작한 상담', data.sessions.length + '판', `끝까지 ${done.length}판 · ${pct(done.length, data.sessions.length)}`),
      card('중도 이탈', abandon.length + '판', pct(abandon.length, data.sessions.length)),
      card('평균 점수', done.length ? r1(avg(done.map(s => s.score))) + '점' : '-', '10점 만점'),
      card('재등록 판결', pct(done.filter(s => s.kind === 'good').length, done.length), `${done.filter(s => s.kind === 'good').length}판`),
      card('평균 소요 시간', done.length ? fmtDur(avg(done.map(s => s.sec))) : '-', '끝까지 한 판 기준')));
    main.append(h('div', { class: 'box' }, h('h2', null, '날짜별 이용'), dailyChart(data)));
    main.append(h('div', { class: 'box' },
      h('h2', null, '최근 상담 20판', h('span', { class: 'sp' })),
      sessionTable(data.sessions.slice(0, 20), true)));
  }
  function dailyChart(data) {
    const days = {};
    const add = (t, k) => { const d = fmtDay(t); days[d] = days[d] || { visit: 0, start: 0, done: 0 }; days[d][k]++; };
    data.visits.forEach(v => add(v.time, 'visit'));
    data.sessions.forEach(s => { add(s.start, 'start'); if (s.done) add(s.play.time, 'done'); });
    const keys = Object.keys(days).sort().slice(-31);
    if (!keys.length) return h('p', { class: 'muted' }, '이 기간에는 기록이 없어요.');
    const W = Math.max(520, keys.length * 54), H = 200, L = 34, B = 34, T = 14;
    const max = Math.max(1, ...keys.map(k => Math.max(days[k].visit, days[k].start, days[k].done)));
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
    const el = (n, a, txt) => { const e = document.createElementNS(ns, n); for (const k in a) e.setAttribute(k, a[k]); if (txt !== undefined) e.textContent = txt; svg.append(e); return e; };
    const y = v => T + (H - T - B) * (1 - v / max);
    for (let i = 0; i <= 4; i++) { const v = Math.round(max * i / 4); el('line', { x1: L, x2: W, y1: y(v), y2: y(v), stroke: '#eee7d6' }); el('text', { x: L - 6, y: y(v) + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#888' }, v); }
    const series = [['visit', '#c9cff0', '접속'], ['start', '#f2b544', '시작'], ['done', '#1b2340', '완료']];
    const slot = (W - L) / keys.length, bw = Math.min(14, slot / 4);
    keys.forEach((k, i) => {
      series.forEach(([key, color, lab], j) => {
        const v = days[k][key], x = L + i * slot + slot / 2 + (j - 1) * (bw + 2) - bw / 2;
        const r = el('rect', { x, y: y(v), width: bw, height: (H - B) - y(v), fill: color, rx: 2 });
        const t = document.createElementNS(ns, 'title'); t.textContent = `${k} ${lab} ${v}`; r.append(t);
      });
      el('text', { x: L + i * slot + slot / 2, y: H - B + 16, 'text-anchor': 'middle', 'font-size': 11, fill: '#555' }, k.slice(5).replace('-', '/'));
    });
    series.forEach(([, color, lab], j) => { el('rect', { x: L + j * 64, y: H - 12, width: 10, height: 10, fill: color, rx: 2 }); el('text', { x: L + j * 64 + 14, y: H - 3, 'font-size': 11, fill: '#555' }, lab); });
    return h('div', { style: 'overflow-x:auto' }, svg);
  }
  const SESSION_COLS = withTeacher => [
    { key: 'start', label: '시작', show: s => fmtDT(s.start), sortVal: s => D(s.start).getTime(), csv: s => fmtDT(s.start) },
    withTeacher ? { key: 'teacher', label: '선생님', show: s => h('a', { href: '#', onclick: e => { e.preventDefault(); e.stopPropagation(); tab = 'teachers'; detail = s.teacher; render(); } }, s.teacher) , csv: s => s.teacher, sortVal: s => s.teacher } : null,
    { key: 'caseKey', label: '케이스', show: s => caseLabel(s.caseKey), csv: s => caseLabel(s.caseKey) },
    { key: 'subject', label: '과목' },
    { key: 'grade', label: '학년' },
    { key: 'difficulty', label: '난이도' },
    { key: 'status', label: '결과', show: statusTag, csv: s => s.status },
    { key: 'score', label: '점수', num: true, show: scoreShow, sortVal: s => s.done ? s.score : -1, csv: s => s.done ? s.score : '' },
    { key: 'sec', label: '걸린 시간', num: true, show: s => fmtDur(s.sec), csv: s => Math.round(s.sec / 6) / 10 + '분' },
    { key: 'device', label: '기기' }
  ].filter(Boolean);
  function sessionTable(list, withTeacher) { return table(SESSION_COLS(withTeacher), list, { sort: 'start' }); }

  /* ---------------------------------------------- 2. 선생님별 */
  function teachers(main, data) {
    const T = teacherRows(data);
    const cols = [
      { key: 'name', label: '선생님', show: t => h('b', null, t.name, isTest(t.name) ? h('span', { class: 'tag t-test', style: 'margin-left:6px' }, '테스트') : null) , csv: t => t.name },
      { key: 'visits', label: '접속', num: true, show: t => t.visits + '회' },
      { key: 'lastVisit', label: '마지막 접속', show: t => fmtDT(t.lastVisit), sortVal: t => D(t.lastVisit).getTime(), csv: t => fmtDT(t.lastVisit) },
      { key: 'started', label: '시작한 판', num: true },
      { key: 'done', label: '끝까지', num: true },
      { key: 'abandon', label: '중도 이탈', num: true },
      { key: 'cases', label: '해 본 케이스', num: true, show: t => `${t.cases} / ${CASE_KEYS.length}` },
      { key: 'avgScore', label: '평균 점수', num: true, sortVal: t => t.avgScore === null ? -1 : t.avgScore },
      { key: 'best', label: '최고 점수', num: true, sortVal: t => t.best === null ? -1 : t.best },
      { key: 'good', label: '재등록', num: true },
      { key: 'avgSec', label: '한 판 평균', num: true, show: t => fmtDur(t.avgSec), csv: t => Math.round(t.avgSec / 6) / 10 + '분' },
      { key: 'practiceSec', label: '총 연습 시간', num: true, show: t => fmtDur(t.practiceSec), csv: t => Math.round(t.practiceSec / 6) / 10 + '분' },
      { key: 'devices', label: '기기 수', num: true, show: t => t.devices.size || '-', sortVal: t => t.devices.size, csv: t => t.devices.size }
    ];
    main.append(h('div', { class: 'box' },
      h('h2', null, `선생님 ${T.length}명`, h('span', { class: 'sp' }),
        h('button', { class: 'btn dark', onclick: () => downloadCsv('선생님별', cols, T) }, '엑셀로 받기'),
        h('button', { class: 'btn dark', onclick: () => downloadCsv('전체_상담기록', SESSION_COLS(true), data.sessions) }, '상담 기록 전체 받기')),
      h('p', { class: 'muted', style: 'margin:0 0 8px' }, '이름을 누르면 그 선생님의 상담 기록을 모두 볼 수 있어요.'),
      table(cols, T, { sort: 'lastVisit', onRow: t => { detail = t.name; render(); } })));
  }
  function teacherDetail(main, data, name) {
    const t = teacherRows(data).find(x => x.name === name) || { name, visits: 0, sessions: [], devices: new Set() };
    main.append(h('span', { class: 'back', onclick: () => { detail = null; render(); } }, '← 선생님 목록'));
    const card = (k, v, s) => h('div', { class: 'card' }, h('div', { class: 'k' }, k), h('div', { class: 'v' }, v), s ? h('div', { class: 's' }, s) : null);
    main.append(h('h2', { style: 'color:#1b2340;margin:4px 0 12px' }, `${name} 선생님`));
    main.append(h('div', { class: 'cards' },
      card('접속', (t.visits || 0) + '회', t.lastVisit ? '마지막 ' + fmtDT(t.lastVisit) : ''),
      card('시작한 판', (t.started || 0) + '판', `끝까지 ${t.done || 0} · 이탈 ${t.abandon || 0}`),
      card('해 본 케이스', `${t.cases || 0} / ${CASE_KEYS.length}`),
      card('평균 점수', t.avgScore === null || t.avgScore === undefined ? '-' : t.avgScore + '점', t.best ? `최고 ${t.best}점` : ''),
      card('총 연습 시간', fmtDur(t.practiceSec))));
    // 케이스별 요약
    const byCase = CASE_KEYS.map(k => {
      const ss = t.sessions.filter(s => s.caseKey === k);
      const done = ss.filter(s => s.done);
      return { key: k, tries: ss.length, done: done.length, abandon: ss.filter(s => s.abandon).length,
        best: done.length ? Math.max(...done.map(s => s.score)) : null,
        avgSec: done.length ? avg(done.map(s => s.sec)) : 0,
        last: ss.length ? ss[0] : null };
    });
    const ccols = [
      { key: 'key', label: '케이스', show: c => h('span', null, caseLabel(c.key), h('span', { class: 'muted' }, '  ' + caseSub(c.key))), sortVal: c => EPS[c.key].no, csv: c => caseLabel(c.key) },
      { key: 'tries', label: '시도', num: true },
      { key: 'done', label: '끝까지', num: true },
      { key: 'abandon', label: '중도 이탈', num: true },
      { key: 'best', label: '최고 점수', num: true, sortVal: c => c.best === null ? -1 : c.best },
      { key: 'avgSec', label: '평균 걸린 시간', num: true, show: c => fmtDur(c.avgSec), csv: c => Math.round(c.avgSec / 6) / 10 + '분' },
      { key: 'last', label: '마지막 결과', show: c => c.last ? statusTag(c.last) : h('span', { class: 'muted' }, '안 해 봄'), sortVal: c => c.last ? D(c.last.start).getTime() : 0, csv: c => c.last ? c.last.status : '안 해 봄' }
    ];
    main.append(h('div', null,
      h('div', { class: 'box' }, h('h2', null, '케이스별', h('span', { class: 'sp' }), h('button', { class: 'btn dark', onclick: () => downloadCsv(`${name}_케이스별`, ccols, byCase) }, '엑셀로 받기')), table(ccols, byCase, { sort: 'key', asc: true })),
      h('div', { class: 'box' }, h('h2', null, '점수 변화'), scoreTrend(t.sessions.filter(s => s.done).slice().reverse()))));
    main.append(h('div', { class: 'box' },
      h('h2', null, '상담 기록 전체', h('span', { class: 'sp' }), h('button', { class: 'btn dark', onclick: () => downloadCsv(`${name}_상담기록`, SESSION_COLS(false), t.sessions) }, '엑셀로 받기')),
      sessionTable(t.sessions, false)));
  }
  function scoreTrend(done) {
    if (!done.length) return h('p', { class: 'muted' }, '끝까지 한 판이 아직 없어요.');
    const W = 460, H = 200, L = 30, R = 12, T = 12, B = 28;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.style.width = '100%';
    const el = (n, a, txt) => { const e = document.createElementNS(ns, n); for (const k in a) e.setAttribute(k, a[k]); if (txt !== undefined) e.textContent = txt; svg.append(e); return e; };
    const x = i => done.length === 1 ? (L + W - R) / 2 : L + (W - L - R) * i / (done.length - 1);
    const y = v => T + (H - T - B) * (1 - v / 10);
    for (const v of [0, 5, 10]) { el('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: '#eee7d6' }); el('text', { x: L - 6, y: y(v) + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#888' }, v); }
    el('polyline', { points: done.map((s, i) => `${x(i)},${y(s.score)}`).join(' '), fill: 'none', stroke: '#1b2340', 'stroke-width': 2 });
    done.forEach((s, i) => {
      const c = el('circle', { cx: x(i), cy: y(s.score), r: 4.5, fill: s.kind === 'good' ? '#2f9e57' : s.kind === 'hold' ? '#e39a1b' : '#d64545' });
      const t = document.createElementNS(ns, 'title'); t.textContent = `${fmtDT(s.start)} ${caseLabel(s.caseKey)} · ${s.score}점 · ${s.status}`; c.append(t);
    });
    el('text', { x: L, y: H - 6, 'font-size': 11, fill: '#888' }, fmtDT(done[0].start));
    el('text', { x: W - R, y: H - 6, 'font-size': 11, fill: '#888', 'text-anchor': 'end' }, fmtDT(done[done.length - 1].start));
    return svg;
  }

  /* ---------------------------------------------- 3. 케이스별 */
  function cases(main, data) {
    const rows = CASE_KEYS.map(k => {
      const ss = data.sessions.filter(s => s.caseKey === k);
      const done = ss.filter(s => s.done);
      return {
        key: k, started: ss.length, done: done.length, abandon: ss.filter(s => s.abandon).length,
        teachers: new Set(ss.map(s => s.teacher)).size,
        good: done.filter(s => s.kind === 'good').length, hold: done.filter(s => s.kind === 'hold').length, bad: done.filter(s => s.kind === 'bad').length,
        avgScore: done.length ? r1(avg(done.map(s => s.score))) : null,
        avgSec: done.length ? avg(done.map(s => s.sec)) : 0,
        stages: ss.filter(s => s.abandon).map(s => (s.status.split(' · ')[1] || '알 수 없음'))
      };
    });
    const topStage = r => { const c = {}; r.stages.forEach(x => c[x] = (c[x] || 0) + 1); const k = Object.keys(c).sort((a, b) => c[b] - c[a])[0]; return k ? `${k} (${c[k]})` : '-'; };
    const cols = [
      { key: 'key', label: '케이스', show: c => h('span', null, h('b', null, caseLabel(c.key)), h('span', { class: 'muted' }, '  ' + caseSub(c.key))), sortVal: c => EPS[c.key].no, csv: c => `${caseLabel(c.key)} (${caseSub(c.key)})` },
      { key: 'teachers', label: '선생님', num: true },
      { key: 'started', label: '시작', num: true },
      { key: 'done', label: '끝까지', num: true },
      { key: 'abandon', label: '중도 이탈', num: true, show: c => c.abandon ? `${c.abandon} (${pct(c.abandon, c.started)})` : 0 },
      { key: 'stage', label: '많이 멈춘 단계', show: topStage, sortVal: c => c.stages.length, csv: topStage },
      { key: 'good', label: '재등록', num: true, show: c => c.done ? `${c.good} (${pct(c.good, c.done)})` : '-' },
      { key: 'hold', label: '보류', num: true },
      { key: 'bad', label: '휴회', num: true },
      { key: 'avgScore', label: '평균 점수', num: true, sortVal: c => c.avgScore === null ? -1 : c.avgScore },
      { key: 'avgSec', label: '평균 걸린 시간', num: true, show: c => fmtDur(c.avgSec), csv: c => Math.round(c.avgSec / 6) / 10 + '분' }
    ];
    main.append(h('div', { class: 'box' },
      h('h2', null, '케이스 12개', h('span', { class: 'sp' }), h('button', { class: 'btn dark', onclick: () => downloadCsv('케이스별', cols, rows) }, '엑셀로 받기')),
      h('p', { class: 'muted', style: 'margin:0 0 8px' }, '위쪽 과목·학년·난이도를 바꾸면 그 조건으로 다시 셉니다.'),
      table(cols, rows, { sort: 'key', asc: true })));
  }

  /* ---------------------------------------------- 4. 실수와 후기 */
  const TALK_HOW = { log: '수업일지', exam: '시험지', homework: '플래너', msg: '문자', plan: '계획 말씀드리기', ask: '질문하기' };
  function talkHow(line) { return line.need.map(x => TALK_HOW[x]).join(' 또는 '); }
  function mistakes(main, data) {
    const done = data.sessions.filter(s => s.done).map(s => s.play);
    const ng = {};
    const stuck = {};
    done.forEach(p => String(p.ngs || '').split(',').map(x => x.trim()).filter(Boolean).forEach(x => {
      const m = x.match(/^막힌말(\d+)x(\d+)$/);
      if (m) {
        const k = p.caseKey + '#' + m[1];
        const line = ((window.TALK || {})[p.caseKey] || [])[+m[1]];
        stuck[k] = stuck[k] || { key: p.caseKey, idx: +m[1], text: line ? line.text : `${+m[1] + 1}번째 말`, how: line ? talkHow(line) : '', plays: 0, miss: 0 };
        stuck[k].plays++; stuck[k].miss += +m[2];
        return;
      }
      ng[x] = ng[x] || { label: x, count: 0, teachers: new Set() }; ng[x].count++; ng[x].teachers.add(teacherOf(p));
    }));
    const stuckRows = Object.values(stuck).map(r => Object.assign(r, { rate: Math.round(r.plays / Math.max(1, done.filter(p => p.caseKey === r.key).length) * 100) }));
    const ngRows = Object.values(ng).sort((a, b) => b.count - a.count);
    const rub = [['empathy', '공감 오프닝'], ['data', '데이터 진단'], ['fit', '유형 맞춤'], ['plan', '겨울방학 처방'], ['closing', '클로징']];
    const rubRows = rub.map(([k, l]) => ({ label: l, avg: done.length ? r1(avg(done.map(p => +p[k] || 0))) : 0 }));
    const maxR = 2;
    const wrong = CASE_KEYS.map(k => { const ps = done.filter(p => p.caseKey === k); return { key: k, n: ps.length, wrong: ps.length ? r1(avg(ps.map(p => +p.wrongPresents || 0))) : null, traps: ps.length ? r1(avg(ps.map(p => +p.traps || 0))) : null, hints: ps.length ? r1(avg(ps.map(p => +p.hintsUsed || 0))) : null }; });
    main.append(h('div', { class: 'grid2' },
      h('div', { class: 'box' }, h('h2', null, '자주 나온 금지 멘트'),
        table([{ key: 'label', label: '금지 멘트' }, { key: 'count', label: '횟수', num: true }, { key: 't', label: '선생님 수', num: true, show: r => r.teachers.size, sortVal: r => r.teachers.size }], ngRows, { sort: 'count', empty: '금지 멘트 기록이 없어요.' })),
      h('div', { class: 'box' }, h('h2', null, '채점 항목별 평균'),
        done.length ? h('div', null, rubRows.map(r => h('div', { style: 'display:grid;grid-template-columns:110px 1fr 44px;gap:8px;align-items:center;margin:8px 0' },
          h('span', null, r.label), h('div', { style: 'background:#f0ead9;border-radius:5px' }, h('div', { class: 'bar', style: `width:${Math.min(100, r.avg / maxR * 100)}%` })), h('b', { style: 'text-align:right' }, r.avg)))) : h('p', { class: 'muted' }, '끝까지 한 판이 아직 없어요.'),
        h('p', { class: 'muted' }, '항목마다 2점 만점이에요. 낮은 항목이 교육 때 짚어 줄 부분이에요.'))));
    main.append(h('div', { class: 'box' }, h('h2', null, '학부모 말별 막힌 횟수'),
      h('p', { class: 'muted' }, '자료, 기록 한 줄, 선생님 말 중 하나라도 잘못 고른 판을 셉니다. 막힌 비율이 높은 말이 교육 때 짚어 줄 부분이에요.'),
      table([
        { key: 'key', label: '케이스', show: r => caseLabel(r.key), csv: r => caseLabel(r.key), sortVal: r => -EPS[r.key].no },
        { key: 'text', label: '학부모 말', show: r => h('span', { style: 'white-space:normal' }, `“${r.text}”`) },
        { key: 'how', label: '푸는 법' },
        { key: 'plays', label: '막힌 판', num: true },
        { key: 'rate', label: '막힌 비율(%)', num: true },
        { key: 'miss', label: '실수 합계', num: true }
      ], stuckRows, { sort: 'plays', empty: '새 방식으로 끝까지 한 판이 아직 없어요.' })));
    main.append(h('div', { class: 'box' }, h('h2', null, '케이스별 헛발질 (끝까지 한 판 평균)'),
      table([
        { key: 'key', label: '케이스', show: c => caseLabel(c.key), sortVal: c => -EPS[c.key].no },
        { key: 'n', label: '판 수', num: true },
        { key: 'wrong', label: '자료·기록 잘못 고름', num: true, sortVal: c => c.wrong === null ? -1 : c.wrong },
        { key: 'traps', label: '말 잘못 고름(함정)', num: true, sortVal: c => c.traps === null ? -1 : c.traps },
        { key: 'hints', label: '힌트 사용', num: true, sortVal: c => c.hints === null ? -1 : c.hints }
      ], wrong, { sort: 'wrong' })));
    const bcols = [
      { key: 'time', label: '시간', show: b => fmtDT(b.time), sortVal: b => D(b.time).getTime(), csv: b => fmtDT(b.time) },
      { key: 'teacherName', label: '선생님' },
      { key: 'caseKey', label: '케이스', show: b => caseLabel(b.caseKey), csv: b => caseLabel(b.caseKey) },
      { key: 'rating', label: '별점', num: true, show: b => b.rating ? '★'.repeat(+b.rating) : '-' },
      { key: 'review', label: '후기', show: b => h('span', { style: 'white-space:normal' }, b.review || '') },
      { key: 'idea', label: '오류·아이디어', show: b => h('span', { style: 'white-space:normal' }, b.idea || '') },
      { key: 'hidden', label: '숨김', show: b => String(b.hidden || '').toUpperCase() === 'Y' ? '숨김' : '' }
    ];
    const rated = data.board.filter(b => +b.rating > 0);
    main.append(h('div', { class: 'box' },
      h('h2', null, `후기 ${data.board.length}개`, h('span', { class: 'muted' }, rated.length ? ` · 평균 별점 ${r1(avg(rated.map(b => +b.rating)))}` : ''), h('span', { class: 'sp' }), h('button', { class: 'btn dark', onclick: () => downloadCsv('후기', bcols, data.board) }, '엑셀로 받기')),
      table(bcols, data.board, { sort: 'time', empty: '후기가 아직 없어요.' })));
  }

  /* ---------------------------------------------- 5. 문의함 */
  const IF = { kind: '', status: 'open' };
  async function saveAnswer(q, status, answer, btn) {
    btn.disabled = true; btn.textContent = '저장 중…';
    try {
      await fetch(CFG.APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ type: 'inquiryAnswer', key: savedKey(), id: q.id, status, answer }) });
      q.status = status; q.answer = answer; q.answeredAt = answer ? new Date().toISOString() : '';
      btn.textContent = '저장했어요';
      setTimeout(render, 600);
    } catch (e) { btn.disabled = false; btn.textContent = '다시 저장'; alert('저장하지 못했어요.'); }
  }
  function inbox(main) {
    const all = (RAW.inquiries || []).filter(q => F.test || !isTest(q.teacherName)).slice().reverse();
    const list = all.filter(q => (!IF.kind || q.kind === IF.kind) &&
      (IF.status === 'all' || (IF.status === 'open' ? (q.status || '접수') !== '처리 완료' : (q.status || '접수') === IF.status)));
    const sel = (key, opts) => { const s = h('select', { onchange: () => { IF[key] = s.value; render(); } }, opts.map(([v, l]) => h('option', { value: v, selected: IF[key] === v ? 'selected' : null }, l))); return s; };
    const cnt = k => all.filter(q => q.kind === k).length;
    const ideas = all.filter(q => q.kind === '아이디어' && +q.rating > 0);
    main.append(h('div', { class: 'cards' },
      h('div', { class: 'card' }, h('div', { class: 'k' }, '문의'), h('div', { class: 'v' }, cnt('문의') + '건')),
      h('div', { class: 'card' }, h('div', { class: 'k' }, '오류 제보'), h('div', { class: 'v' }, cnt('오류 제보') + '건')),
      h('div', { class: 'card' }, h('div', { class: 'k' }, '아이디어'), h('div', { class: 'v' }, cnt('아이디어') + '건'), h('div', { class: 's' }, ideas.length ? `평균 별점 ${r1(avg(ideas.map(q => +q.rating)))}` : '별점 없음')),
      h('div', { class: 'card' }, h('div', { class: 'k' }, '아직 처리 안 함'), h('div', { class: 'v' }, all.filter(q => (q.status || '접수') !== '처리 완료').length + '건'))));
    const cols = [
      { key: 'time', label: '시간', csv: q => fmtDT(q.time) }, { key: 'kind', label: '종류' }, { key: 'teacherName', label: '선생님' }, { key: 'coachName', label: '코치 이름' },
      { key: 'caseKey', label: '케이스', csv: q => q.caseKey ? caseLabel(q.caseKey) : '' }, { key: 'rating', label: '별점' }, { key: 'title', label: '제목' }, { key: 'content', label: '내용' },
      { key: 'status', label: '처리 상태' }, { key: 'answer', label: '답변' }];
    const box = h('div', { class: 'box' },
      h('h2', null, `문의 · 오류 · 아이디어 ${list.length}건`, h('span', { class: 'sp' }),
        sel('kind', [['', '종류 전체'], ['문의', '문의'], ['오류 제보', '오류 제보'], ['아이디어', '아이디어']]),
        sel('status', [['open', '처리 안 한 것'], ['접수', '접수'], ['확인 중', '확인 중'], ['처리 완료', '처리 완료'], ['all', '전체']]),
        h('button', { class: 'btn dark', onclick: () => downloadCsv('문의함', cols, list) }, '엑셀로 받기')),
      h('p', { class: 'muted', style: 'margin:0 0 8px' }, '답변을 적고 저장하면, 선생님이 안내센터 "내 문의 내역"에서 볼 수 있어요.'));
    if (!list.length) box.append(h('p', { class: 'muted' }, '해당하는 글이 없어요.'));
    for (const q of list) {
      const st = h('select', null, ['접수', '확인 중', '처리 완료'].map(v => h('option', { value: v, selected: (q.status || '접수') === v ? 'selected' : null }, v)));
      const ta = h('textarea', { rows: 3, style: 'width:100%;font:inherit;padding:8px;border:1px solid #b9b3a0;border-radius:8px', placeholder: '답변 (선생님에게 보여요)' });
      ta.value = q.answer || '';
      const btn = h('button', { class: 'btn gold' }, '저장');
      btn.onclick = () => saveAnswer(q, st.value, ta.value.trim(), btn);
      const tagCls = q.kind === '오류 제보' ? 't-bad' : q.kind === '아이디어' ? 't-good' : 't-run';
      const stCls = (q.status || '접수') === '처리 완료' ? 't-good' : (q.status === '확인 중' ? 't-hold' : 't-quit');
      box.append(h('div', { style: 'border:1px solid #eee7d6;border-radius:10px;padding:12px;margin:10px 0' },
        h('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap' },
          h('span', { class: 'tag ' + tagCls }, q.kind), h('b', null, `${q.teacherName} 선생님`), h('span', { class: 'muted' }, `코치 ${q.coachName || '-'}`),
          q.caseKey ? h('span', { class: 'muted' }, caseLabel(q.caseKey)) : null, +q.rating ? h('span', null, '★'.repeat(+q.rating)) : null,
          h('span', { class: 'muted' }, fmtDT(q.time) + ' · ' + (q.device || '')), h('span', { class: 'tag ' + stCls }, q.status || '접수')),
        q.title ? h('div', { style: 'font-weight:700;margin-top:6px' }, q.title) : null,
        h('div', { style: 'white-space:pre-wrap;margin:6px 0 10px' }, q.content),
        h('div', { class: 'ans-row' }, st, ta, btn)));
    }
    main.append(box);
  }

  /* ---------------------------------------------- 시작 */
  if (savedKey()) { app.append(h('p', { style: 'text-align:center;margin-top:20vh;color:#6b6f80' }, '기록을 불러오는 중…')); reload(); }
  else loginScreen();
})();
