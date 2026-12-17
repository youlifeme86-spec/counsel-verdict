/* =========================================================
   상담실의 판결 — 게임 엔진
   화면 흐름: 타이틀 → 코치 선택 → 케이스 선택 → 준비 파트 → 오프닝
            → 증언과 추궁 → 결정적 한 마디 → 로드맵 빈칸 → 판결 → 리포트
   ========================================================= */
(() => {
  'use strict';

  const CFG = window.GAME_CONFIG || {};
  const COM = window.COMMON;
  const EPS = window.EPISODES;
  const ASSET = CFG.ASSET_PATH || 'assets/';
  const SPEED = CFG.TEXT_SPEED || 22;
  const app = document.getElementById('app');

  /* ---------------------------------------------------- 도구 */
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v === undefined || v === null || v === false) continue;
        if (k === 'class') e.className = v;
        else if (k === 'html') e.innerHTML = v;
        else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v === true ? '' : v);
      }
    }
    for (const kid of kids.flat()) {
      if (kid === null || kid === undefined || kid === false) continue;
      e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return e;
  }

  // 이미지: 파일이 없으면 자리표시 상자로 바꿔 끼움
  function pic(file, label, cls) {
    const img = h('img', { class: cls || '', alt: label || '' });
    img.onerror = () => {
      const box = h('div', { class: (cls || '') + ' ph' }, h('span', null, label || file));
      if (img.parentNode) img.replaceWith(box);
      else img._fallback = box;
    };
    img.src = ASSET + file + '.png';
    return img;
  }

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* 저장 불가 환경 */ } }
  };

  function hasBatchim(word) {
    const c = word.charCodeAt(word.length - 1);
    if (c < 0xac00 || c > 0xd7a3) return false;
    return (c - 0xac00) % 28 !== 0;
  }
  const colloquial = name => (hasBatchim(name) ? name + '이' : name);

  /* ---------------------------------------------------- 화면 배율 */
  // 휴대폰 세로 화면에서는 무대가 너무 작아져 가로로 돌리라는 안내를 띄웁니다.
  let rotateDismissed = false;
  function fit() {
    const vv = window.visualViewport;
    const w = window.innerWidth, ht = vv ? Math.min(window.innerHeight, vv.height) : window.innerHeight;
    const u = Math.min(w / 1280, ht / 720);
    document.documentElement.style.setProperty('--u', u.toFixed(4));
    document.documentElement.style.setProperty('--vh', ht + 'px');
    const phonePortrait = w < ht && Math.min(screen.width, screen.height) < 600 && w < 600;
    let tip = document.getElementById('rotate-tip');
    if (phonePortrait && !rotateDismissed) {
      if (!tip) {
        tip = document.createElement('div');
        tip.id = 'rotate-tip';
        tip.innerHTML = '<div class="rt-box"><div class="rt-icon">📱↻</div><b>휴대폰을 가로로 돌려 주세요</b>' +
          '<p>상담 화면은 가로에 맞춰져 있어요.<br>세로로 두면 글씨가 너무 작아져요.</p>' +
          '<p class="rt-small">화면 자동 회전이 꺼져 있다면 켜 주세요.</p>' +
          '<button type="button">세로로 그냥 볼게요</button></div>';
        tip.querySelector('button').onclick = () => { rotateDismissed = true; tip.remove(); };
        document.body.appendChild(tip);
      }
    } else if (tip) tip.remove();
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', () => setTimeout(fit, 250));
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
  fit();

  // 전체 화면(안드로이드·아이패드 등 지원 기기만)
  const fsEl = document.documentElement;
  const canFullscreen = !!(fsEl.requestFullscreen || fsEl.webkitRequestFullscreen) &&
    (document.fullscreenEnabled || document.webkitFullscreenEnabled) && matchMedia('(pointer: coarse)').matches;
  function toggleFullscreen() {
    const cur = document.fullscreenElement || document.webkitFullscreenElement;
    try {
      if (cur) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else {
        const r = (fsEl.requestFullscreen || fsEl.webkitRequestFullscreen).call(fsEl);
        if (r && r.then) r.then(() => { try { screen.orientation.lock('landscape').catch(() => {}); } catch (e) {} }).catch(() => {});
      }
    } catch (e) {}
  }

  /* ---------------------------------------------------- 상태 */
  // 예전 기록(MBTI 키 EP·IJ 등)이 남아 있어도 깨지지 않게 '50% 안팎'으로 맞춤
  function styleOf() { if (!window.COMMON.styles[P.style]) P.style = 'M'; return window.COMMON.styles[P.style]; }
  const saved = store.get('counsel-profile', {});
  const P = {
    gender: saved.gender || 'f',
    coachName: saved.coachName || '',
    teacherName: saved.teacherName || '',
    studentName: saved.studentName || '민준',
    level: saved.level || 'mid',
    style: saved.style || 'M',
    grade: (saved.grade && (window.COMMON.grades || {})[saved.grade]) ? saved.grade : 'm3',
    result: saved.result || 'Bad',
    parent: saved.parent || 'D',
    difficulty: saved.difficulty || 'normal',
    subject: saved.subject || 'auto',
    random: false
  };
  let S = null; // 한 판의 상태

  const coachName = () => P.coachName || COM.coaches[P.gender].name;
  const parentOf = () => COM.parents[S.ep.parent];
  const fill = text => String(text)
    .replace(/\{S\}/g, colloquial(P.studentName))
    .replace(/\{grade\}/g, COM.grades[P.grade].label)
    .replace(/\{adv\}/g, advFor())
    .replace(/\{subjects\}/g, levelSubjects())
    .replace(/\{style\}/g, styleOf().label)
    .replace(/\{plan\}/g, styleOf().plan)
    .replace(/\{title\}/g, S ? parentOf().title : '어머님');

  function epKey(result, parent) { return result + '-' + parent; }

  /* ---------------------------------------------------- 과목 버전 (국어·영어·수학) */
  const SUBJ = window.SUBJECTS || { names: {}, native: {}, variants: {} };
  const SUBJ_NAMES = { auto: '원래 과목', kor: '국어', eng: '영어', math: '수학' };
  function nativeSubject(key) { return SUBJ.native[key] || 'math'; }
  const GRADE_LAYER = SUBJ.grades || {};
  const CORE3 = ['kor', 'eng', 'math'];
  function subjectOf(key, choice, grade) {
    const nat = nativeSubject(key);
    const g = grade || P.grade;
    if (GRADE_LAYER[g] && GRADE_LAYER[g].coreOnly) {
      if (CORE3.includes(choice)) return choice;
      return CORE3.includes(nat) ? nat : 'math';
    }
    if (!choice || choice === 'auto') return nat;
    return choice;
  }
  function subjectLabel(code) { return SUBJ.names[code] || SUBJ_NAMES[code] || code; }
  function setPath(obj, path, val) {
    const parts = path.split('.');
    let o = obj;
    for (let i = 0; i < parts.length - 1; i++) {
      const k = /^\d+$/.test(parts[i]) ? +parts[i] : parts[i];
      if (o[k] === undefined) return false;
      o = o[k];
    }
    const last = /^\d+$/.test(parts[parts.length - 1]) ? +parts[parts.length - 1] : parts[parts.length - 1];
    o[last] = val;
    return true;
  }
  function mapStrings(o, fn) {
    if (typeof o === 'string') return fn(o);
    if (Array.isArray(o)) return o.map(v => mapStrings(v, fn));
    if (o && typeof o === 'object') { for (const k of Object.keys(o)) o[k] = mapStrings(o[k], fn); }
    return o;
  }
  function gradeRewrite(text, rules) {
    let t = text;
    for (const [re, rep] of rules) t = t.replace(re, rep);
    return t;
  }
  function episodeFor(key, choice, grade) {
    const g = grade || P.grade;
    const base = EPS[key];
    const subj = subjectOf(key, choice, g);
    const nat = nativeSubject(key);
    const GL = GRADE_LAYER[g];
    if (subj === nat && !GL) return { ep: base, subj };
    let ep = JSON.parse(JSON.stringify(base));
    let used = nat;
    if (subj !== nat) {
      const over = (SUBJ.variants[key] || {})[subj];
      if (over) { for (const [path, val] of Object.entries(over)) setPath(ep, path, val); used = subj; }
    }
    if (GL) {
      const rules = (GL.rewrite || []).map(([a, b]) => [new RegExp(a, 'g'), b]);
      if (rules.length) ep = mapStrings(ep, t => gradeRewrite(t, rules));
      const per = (GL.episodes || {})[key] || {};
      for (const layer of [per.common, per[used]]) {
        if (!layer) continue;
        for (const [path, val] of Object.entries(layer)) setPath(ep, path, val);
      }
    }
    return { ep, subj: used };
  }
  function advFor() {
    const gr = COM.grades[P.grade];
    const subj = S ? S.subj : subjectOf(epKey(P.result, P.parent), P.subject);
    if (gr.adv && typeof gr.adv === 'object') return gr.adv[subj] || gr.adv.math || '';
    return gr.adv || '';
  }
  function levelSubjects() {
    const GL = GRADE_LAYER[P.grade];
    if (GL && GL.levels && GL.levels[P.level]) return GL.levels[P.level];
    return COM.levels[P.level].subjects;
  }
  function gradeEvidence() {
    const GL = GRADE_LAYER[P.grade];
    const ev = JSON.parse(JSON.stringify(COM.evidence));
    if (GL && GL.evidence) for (const [id, o] of Object.entries(GL.evidence)) Object.assign(ev[id], o);
    return ev;
  }
  const EVD = () => (S && S.evidence) || COM.evidence;

  window.__counselEpisodeFor = (key, choice, grade) => episodeFor(key, choice, grade).ep; // 자동 테스트용
  window.__counselFill = t => fill(t);
  window.__counselEvidence = () => EVD();
  window.__counselState = () => S; // 자동 테스트용
  window.__counselStart = o => { Object.assign(P, o); startGame(); }; // 자동 테스트용

  function newRun() {
    const key = epKey(P.result, P.parent);
    const { ep, subj } = episodeFor(key, P.subject);
    const diff = COM.difficulties[P.difficulty];
    S = {
      ep, diff, key, subj, evidence: gradeEvidence(), wrongByLine: {}, easyShown: {},
      trust: diff.start, start: diff.start,
      packed: [], memos: [],
      keywords: new Set(), keywordsAtTestimony: [],
      solved: {}, pressed: {},
      lineIdx: 0,
      hintsLeft: diff.hints, hintsUsed: 0,
      wrongPresents: 0, traps: 0, ngs: [],
      openingBest: false, eventsRun: 0, eventsBest: 0,
      finalTries: 0, typeGuessRight: null,
      roadCorrect: 0, roadTotal: 0, roadText: '',
      blind: diff.blind && !!P.random,
      timeline: [{ label: '시작', trust: diff.start }],
      retries: 0, missingHinted: false,
      sessionId: 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      startedAt: Date.now()
    };
    setupTalk();
  }

  /* ---------------------------------------------------- 새 상담 방식 (js/talk.js)
     중3 + 케이스 기본 과목일 때: 학부모 말 → 자료 4개 중 하나 → 기록 한 줄 → 선생님 말 */
  const TALK_EV = ['log', 'exam', 'homework', 'msg'];
  const TALK_NAMES = {
    log: { name: '수업일지', short: '수업일지', rule: '수업에서 한 일 (진도·과제 안내·코칭)' },
    exam: { name: '시험지', short: '시험지', rule: '점수 안쪽 사정 (문항별 결과)' },
    homework: { name: '공부 플래너', short: '플래너', rule: '아이가 집에서 한 일 (체크·밀린 날·메모)' },
    msg: { name: '주고받은 문자', short: '문자', rule: '연락과 약속 (미리 알렸는지)' }
  };
  function setupTalk() {
    const base = (window.TALK || {})[S.key];
    S.talk = !!base;
    if (!S.talk) return;
    S.ep = JSON.parse(JSON.stringify(S.ep));
    let data = JSON.parse(JSON.stringify(base));
    // 학년·과목 버전: 초2는 grades.js 바꿔 쓰기 규칙(시험→평가 등)을 먼저 적용하고, js/talk_var.js 문장으로 덮어쓴다
    const GL = GRADE_LAYER[P.grade];
    if (GL && GL.rewrite) { const rules = GL.rewrite.map(([a, b]) => [new RegExp(a, 'g'), b]); data = mapStrings(data, t => gradeRewrite(t, rules)); }
    const V = (window.TALK_VAR || {})[S.key] || {};
    const layers = GL ? [V[P.grade + '.common'], V[P.grade + '.' + S.subj]] : (S.subj !== nativeSubject(S.key) ? [V['m3.' + S.subj]] : []);
    for (const layer of layers) if (layer) for (const [path, val] of Object.entries(layer)) setPath(data, path, val);
    for (const id of TALK_EV) Object.assign(S.evidence[id], TALK_NAMES[id]);
    if (GL && GL.rewrite) S.evidence.exam.name = gradeRewrite('시험지', GL.rewrite.map(([a, b]) => [new RegExp(a, 'g'), b]));
    S.ep.testimony.lines = data.map((l, i) => Object.assign({ id: 't' + i }, l));
    S.ep.required = S.ep.testimony.lines.map(l => l.id);
    // 결정적 한 마디 후보: 원래 증언의 키워드를 풀 때마다 나눠 준다
    const kws = [];
    const grab = o => { for (const k of ((o || {}).keywords || [])) if (!kws.includes(k)) kws.push(k); };
    for (const l of EPS[S.key].testimony.lines) {
      grab(l.press);
      for (const e of Object.values(l.present || {})) { grab(e); for (const f of (e.followUp || [])) grab(f); }
    }
    if (!kws.includes(S.ep.final.answer)) kws.push(S.ep.final.answer);
    S.talkKw = kws;
  }
  function talkGiveKeywords() {
    const n = S.ep.testimony.lines.length;
    const done = Object.keys(S.solved).length;
    const upto = done >= n ? S.talkKw.length : Math.ceil(S.talkKw.length * done / n);
    addKeywords(S.talkKw.slice(0, upto));
  }
  const TALK_DECOY = {
    log: ['예정 수업 모두 진행', '다음 수업 진도 안내', '출석 체크'],
    exam: ['성적표 총점', '반 평균과 비교한 점수', '객관식 정답 수'],
    homework: ['과제 체크율 평균', '주간 공부 시간 합계', '플래너 표지의 목표 한 줄'],
    msg: ['수업 일정 안내 문자', '수업료 안내 문자', '보강 시간 확인 문자']
  };
  const TALK_OK = {
    A: '…그렇게 말씀해 주시니 이해가 되네요.',
    B: '아, 그건 몰랐어요. 그럼 어떻게 하면 돼요?',
    C: '(휴대폰을 내려놓으며) …그랬어요?',
    D: '…그건 몰랐습니다. 계속 말씀해 보시죠.'
  };
  function talkMiss(line) { S.talkMiss = S.talkMiss || {}; S.talkMiss[line.id] = (S.talkMiss[line.id] || 0) + 1; }
  function talkNeedText(line) {
    return line.need.filter(x => TALK_NAMES[x]).map(x => `「${TALK_NAMES[x].name}」`).join(' 또는 ');
  }
  async function talkSolve(line) {
    S.solved[line.id] = true;
    changeTrust(1, '오해가 풀림');
    if (S.trust <= 0) return;
    await say('parent', line.reply || TALK_OK[S.ep.parent], { expr: line.reply ? 'sincere' : 'surprise' });
    await say('mentor', `방금 그 말의 속뜻은 이거였어. ${line.hidden}`);
    talkGiveKeywords();
  }
  async function talkSay(line, prompt) {
    const opts = shuffle(line.say.map(x => x));
    const i = await choose(prompt, opts.map(o => o.text));
    const o = opts[i];
    await say('coach', o.text);
    if (o.ok) { await cutin(); await talkSolve(line); return; }
    recordNg(o.ng, o.text, '증언'); S.traps++; talkMiss(line);
    changeTrust(-1, o.ng);
    if (S.trust <= 0) return;
    await say('parent', COM.parentWrong[S.ep.parent], { expr: 'angry' });
    await say('mentor', `그 말은 「${o.ng}」로 들려. 다른 말을 골라 봐.`);
  }
  async function talkPress(line) {
    if (line.need.includes('ask')) return talkSay(line, '어떻게 여쭤 볼까?');
    await say('coach', '그 말씀, 조금 더 여쭤 봐도 될까요?');
    if (line.clue) {
      await say('parent', line.clue, { expr: 'normal' });
      await say('mentor', line.need.includes('plan') ? '원하시는 게 나왔지? 이제 계획을 말씀드릴 때야.' : '방금 말에 힌트가 있어. 어떤 자료 얘기를 하신 건지 들어 봐.');
    } else {
      await say('parent', COM.parentNoPress[S.ep.parent], { expr: 'doubt' });
    }
  }
  async function talkPlan(line) {
    if (line.need.includes('plan')) return talkSay(line, '어떻게 말씀드릴까?');
    await say('coach', '방학 계획을 먼저 말씀드리면요…');
    talkMiss(line);
    changeTrust(-1, '계획부터 꺼냄');
    if (S.trust <= 0) return;
    await say('parent', '계획은 나중에 듣죠. 제 말에 먼저 답해 주세요.', { expr: 'doubt' });
    await say('mentor', line.need.includes('ask') ? '계획은 아직 일러. 이 말은 마음을 먼저 들어야 해.' : `계획은 아직 일러. 이 말은 ${talkNeedText(line)}로 풀어 봐.`);
  }
  async function talkPresent(line, id) {
    if (!line.need.includes(id)) {
      showEvidence(id);
      await say('coach', `${EVD()[id].name}를 보시면…`);
      S.wrongPresents++; talkMiss(line);
      changeTrust(-S.diff.penalty, '엉뚱한 자료 제시');
      hideEvidence();
      if (S.trust <= 0) return;
      await say('parent', COM.parentWrong[S.ep.parent], { expr: 'doubt' });
      const right = talkNeedText(line);
      await say('mentor', `이 말은 ${TALK_NAMES[id].rule.split(' (')[0]} 얘기가 아니야. ` + (right ? `${right} 쪽을 봐.` : (line.need.includes('ask') ? '자료보다 마음을 먼저 여쭤 봐.' : '자료보다 계획을 말씀드릴 때야.')));
      return;
    }
    // 같은 자료 안의 기록 줄: 이 케이스 모든 말에서 이 자료의 기록을 모은다
    const recs = [];
    for (const l of S.ep.testimony.lines) for (const r of (l.records || [])) if (r.ev === id) recs.push({ text: r.text, ok: l.id === line.id && r.ok });
    for (const t of TALK_DECOY[id]) { if (recs.length >= 3) break; if (!recs.some(r => r.text === t)) recs.push({ text: t, ok: false }); }
    const pick = shuffle(recs);
    showEvidence(id);
    await say('coach', `${parentOf().title}, ${EVD()[id].name} 같이 보실래요?`);
    const i = await choose(`${EVD()[id].name}에서 이 말과 맞는 기록은?`, pick.map(r => r.text));
    const r = pick[i];
    UI.pop.querySelector('p').textContent = fill(r.text);
    await say('coach', `여기 보시면, ${r.text}`);
    if (!r.ok) {
      S.wrongPresents++; talkMiss(line);
      changeTrust(-1, '맞지 않는 기록');
      hideEvidence();
      if (S.trust <= 0) return;
      await say('parent', COM.parentWrong[S.ep.parent], { expr: 'doubt' });
      await say('mentor', '자료는 맞아. 그런데 고른 기록이 이 말과 안 맞아. 같은 자료에서 다른 줄을 찾아봐.');
      return;
    }
    await talkSay(line, '이 기록으로 뭐라고 말씀드릴까?');
    hideEvidence();
  }


  /* ---------------------------------------------------- 배경음악 */
  const BGM = (() => {
    const FILES = { title: 'bgm_title', prep: 'bgm_prep', testimony: 'bgm_testimony', crisis: 'bgm_crisis', sincere: 'bgm_sincere', ending: 'bgm_ending' };
    const VOL = typeof CFG.BGM_VOLUME === 'number' ? CFG.BGM_VOLUME : 0.35;
    const cache = {};
    const btns = new Set();
    let on = true, unlocked = false, wanted = null, cur = null, curKey = null;
    try { on = localStorage.getItem('cv_bgm') !== 'off'; } catch (e) {}

    function el(key) {
      if (!cache[key]) {
        const a = new Audio(ASSET + 'audio/' + FILES[key] + '.mp3');
        a.loop = true; a.preload = 'auto'; a.volume = 0; a._tok = 0;
        a.addEventListener('error', () => { a.dead = true; });
        cache[key] = a;
      }
      return cache[key];
    }
    function fade(a, to, ms, done) {
      const tok = ++a._tok, from = a.volume, t0 = performance.now();
      const step = () => {
        if (tok !== a._tok) return;
        const k = Math.min(1, (performance.now() - t0) / ms);
        a.volume = clamp(from + (to - from) * k, 0, 1);
        if (k < 1) setTimeout(step, 30); else if (done) done();
      };
      step();
    }
    function stopCur(ms) {
      if (!cur) return;
      const a = cur; cur = null;
      fade(a, 0, ms, () => a.pause());
    }
    function play(key) {
      wanted = key;
      if (!on || !unlocked || curKey === key) return;
      curKey = key;
      stopCur(700);
      if (!key || !FILES[key]) return;
      const a = el(key);
      if (a.dead) return;
      cur = a;
      try { a.currentTime = 0; } catch (e) {}
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
      fade(a, VOL, 700);
    }
    function refresh() { const k = wanted; curKey = undefined; play(k); }
    function unlock() { if (unlocked) return; unlocked = true; refresh(); }
    document.addEventListener('pointerdown', unlock, true);
    document.addEventListener('keydown', unlock, true);
    function label(b) { b.textContent = on ? '♪ 음악 켬' : '♪ 음악 끔'; b.classList.toggle('off', !on); }
    function toggle(ev) {
      if (ev) ev.stopPropagation();
      on = !on;
      try { localStorage.setItem('cv_bgm', on ? 'on' : 'off'); } catch (e) {}
      if (on) { unlocked = true; refresh(); } else { stopCur(300); curKey = null; }
      btns.forEach(b => { if (b.isConnected) label(b); else btns.delete(b); });
    }
    function button() {
      const b = h('button', { class: 'sound-btn', title: '배경음악 켜기/끄기', onclick: toggle });
      label(b); btns.add(b); return b;
    }
    return { play, button };
  })();

  /* ---------------------------------------------------- 공통 무대 */
  let stage, bgWrap;
  function newStage(bgFile) {
    app.innerHTML = '';
    stage = h('div', { class: 'stage' });
    bgWrap = h('div', { class: 'bgwrap' }, pic(bgFile || 'bg_title', '', 'bg'));
    stage.append(bgWrap, BGM.button());
    app.append(stage);
    return stage;
  }
  function setBg(file) { bgWrap.innerHTML = ''; bgWrap.append(pic(file, '', 'bg')); }

  /* =========================================================
     1. 타이틀
     ========================================================= */
  function titleScreen() {
    newStage('bg_title');
    BGM.play('title');
    stage.append(h('div', { class: 'title-wrap' },
      h('div', { class: 'logo' }, '상담실의 판결'),
      h('div', { class: 'logo-sub' }, '겨울방학 상담 시뮬레이션'),
      h('div', { class: 'row' },
        h('button', { class: 'btn gold big', onclick: coachScreen }, '시작하기'),
        h('button', { class: 'btn ghost big', onclick: recordsScreen }, '기록 보기'),
        h('a', { class: 'btn gold big', href: 'new/', style: 'text-decoration:none' }, '✨ 새 버전 EP.01')
      ),
      h('div', { class: 'logo-sub', style: 'font-size:.7em;margin-top:.2em' }, '지금 화면은 클래식 모드예요'),
      h('div', { class: 'row' },
        h('button', { class: 'btn ghost', onclick: () => noteScreen() }, '📒 상담 노트'),
        h('button', { class: 'btn ghost', onclick: () => rankingScreen('all') }, '🏆 랭킹'),
        h('button', { class: 'btn ghost', onclick: () => boardScreen() }, '📝 게시판'),
        h('a', { class: 'btn ghost', href: 'support/', target: '_blank', rel: 'noopener', style: 'text-decoration:none' }, '❓ 안내'),
        canFullscreen ? h('button', { class: 'btn ghost', onclick: toggleFullscreen }, '⛶ 전체 화면') : null
      ),
      P.teacherName ? h('div', { class: 'who-line' }, `${P.teacherName} 선생님으로 기록돼요 · `,
        h('a', { href: '#', onclick: e => { e.preventDefault(); gateScreen(true); } }, '다른 선생님이세요?')) : null
    ), h('div', { class: 'credit' }, '상상진학연구소'));
  }

  /* =========================================================
     2. 코치 선택 (남/여, 이름)
     ========================================================= */
  function coachScreen() {
    newStage('bg_title');
    const panel = h('div', { class: 'panel' });
    const nameInput = h('input', { class: 'text', maxlength: 8, placeholder: COM.coaches[P.gender].name, value: P.coachName });
    const cards = h('div', { class: 'coach-cards' });
    const teacherInput = h('input', { class: 'text', maxlength: 10, placeholder: '예: 김지운', value: P.teacherName });
    const teacherWarn = h('p', { class: 'warn-line hidden' }, '기록에 쓸 선생님 실명을 한글로 적어 주세요. (2~6글자)');

    function drawCards() {
      cards.innerHTML = '';
      for (const g of ['f', 'm']) {
        const c = COM.coaches[g];
        cards.append(h('button', {
          class: 'coach-card' + (P.gender === g ? ' on' : ''),
          onclick: () => { P.gender = g; nameInput.placeholder = c.name; drawCards(); }
        },
          pic(`coach_${g}_normal`, `${g === 'f' ? '여자' : '남자'} 코치\ncoach_${g}_normal.png`, 'portrait'),
          h('b', null, `${c.name} 코치 (${g === 'f' ? '여' : '남'})`),
          h('small', null, c.desc)
        ));
      }
    }
    drawCards();

    panel.append(
      h('h2', null, '내 코치 고르기'),
      h('p', null, '상담을 진행할 코치를 고르고, 기록에 남길 내 이름을 적어 주세요.'),
      cards,
      h('div', { class: 'row', style: 'justify-content:center' },
        h('b', null, '코치 이름'), nameInput,
        h('small', null, '(게임 속 이름 · 비워 두면 기본 이름)')
      ),
      h('div', { class: 'row', style: 'justify-content:center' },
        h('b', null, '내 이름'), teacherInput,
        h('small', null, '(실명 · 랭킹과 게시판엔 김*운처럼 가려져요)')
      ),
      teacherWarn,
      h('div', { class: 'row', style: 'justify-content:center;margin-top:1em' },
        h('button', { class: 'btn ghost', onclick: titleScreen }, '처음으로'),
        h('button', {
          class: 'btn gold', onclick: () => {
            P.coachName = nameInput.value.trim();
            P.teacherName = teacherInput.value.trim();
            P.teacherName = P.teacherName.replace(/\s/g, '');
            if (!NAME_RE.test(P.teacherName)) { teacherWarn.classList.remove('hidden'); teacherInput.focus(); return; }
            store.set('counsel-profile', P);
            caseScreen();
          }
        }, '다음: 케이스 고르기')
      )
    );
    stage.append(panel);
  }

  /* =========================================================
     3. 케이스 선택
     ========================================================= */
  function caseScreen() {
    newStage('bg_title');
    const panel = h('div', { class: 'panel' });

    function chips(obj, key, labelFn) {
      const wrap = h('div', { class: 'row' });
      for (const [k, v] of Object.entries(obj)) {
        wrap.append(h('button', {
          class: 'chip' + (P[key] === k ? ' on' : ''),
          onclick: () => { P[key] = k; draw(); }
        }, ...labelFn(k, v)));
      }
      return wrap;
    }

    function matrix() {
      const t = h('table', { class: 'matrix' });
      const head = h('tr', null, h('th'));
      for (const [k, p] of Object.entries(COM.parents)) head.append(h('th', null, `${k} ${p.type}`));
      t.append(head);
      for (const r of Object.keys(COM.results)) {
        const tr = h('tr', null, h('th', null, r, h('small', null, COM.results[r])));
        for (const pk of Object.keys(COM.parents)) {
          const ep = EPS[epKey(r, pk)];
          const on = P.result === r && P.parent === pk && !(P.random && P.difficulty === 'hard');
          tr.append(h('td', null, h('button', {
            class: on ? 'on' : '', disabled: !ep,
            onclick: () => { P.result = r; P.parent = pk; P.random = false; draw(); }
          }, ep ? `제${ep.no}화` : '준비 중', ep ? h('small', null, ep.title) : null)));
        }
        t.append(tr);
      }
      return t;
    }

    const nameInput = h('input', { class: 'text', maxlength: 6, value: P.studentName });
    nameInput.addEventListener('input', () => { P.studentName = nameInput.value.trim() || '민준'; });

    function subjectChoices() {
      const GL = GRADE_LAYER[P.grade];
      if (GL && GL.coreOnly) {
        if (!CORE3.includes(P.subject)) P.subject = subjectOf(epKey(P.result, P.parent), P.subject);
        return { kor: '국어', eng: GL.engLabel || '영어', math: '수학' };
      }
      return SUBJ_NAMES;
    }

    function draw() {
      panel.innerHTML = '';
      const ready = !!EPS[epKey(P.result, P.parent)];
      panel.append(
        h('h2', null, '케이스 고르기'),
        h('div', { class: 'case-grid' },
          h('div', null,
            h('div', { class: 'row' }, h('b', { style: 'font-size:.95em;color:#1b2340' }, '학생 이름'), nameInput),
            h('h3', null, '학생 수준'), chips(COM.levels, 'level', (k, v) => [v.label]),
            h('h3', null, '과제 달성률'), chips(COM.styles, 'style', (k, v) => [v.label, h('small', null, v.axis)]),
            h('p', { style: 'font-size:.75em;color:#555;margin:.2em 0 0' }, `${styleOf().label}(${styleOf().axis}): ${styleOf().desc}`),
            h('h3', null, '학년'), chips(COM.grades, 'grade', (k, v) => [v.label]),
            h('h3', null, '난이도'), chips(COM.difficulties, 'difficulty', (k, v) => [v.label]),
            h('p', { style: 'font-size:.75em;color:#555' },
              P.difficulty === 'casual' ? '신뢰 5칸에서 시작, 선배 힌트 무제한, 돌발 이벤트 없음'
                : P.difficulty === 'normal' ? '신뢰 4칸에서 시작, 힌트 2회, 돌발 이벤트 1회'
                  : '신뢰 3칸에서 시작, 힌트 없음, 돌발 이벤트 2회. "오늘의 상담(무작위)"으로 시작하면 학부모 유형도 비공개')
          ),
          h('div', null,
            h('h3', null, '과목'),
            chips(subjectChoices(), 'subject', (k, v) => [v]),
            h('p', { style: 'font-size:.72em;color:#555;margin:.2em 0 0' }, P.subject === 'auto'
              ? `원래 과목: ${subjectLabel(nativeSubject(epKey(P.result, P.parent)))} (화마다 대본에 맞춰 쓴 과목)`
              : `${COM.grades[P.grade].label} ${SUBJ_NAMES[P.subject]} 버전 — ${((GRADE_LAYER[P.grade] || {}).notes || {})[P.subject] || '오답 분석, 상담 자료, 로드맵이 과목에 맞게 바뀝니다.'}`),
            h('h3', null, '시험결과 × 학부모 유형'),
            matrix(),
            (P.random && P.difficulty === 'hard') ? h('p', { style: 'font-size:.8em;font-weight:700;color:#9b2f3c' }, '무작위 케이스 · 학부모 유형 비공개 (블라인드 상담)') : null,
            null
          )
        ),
        h('div', { class: 'row', style: 'margin-top:1em' },
          h('button', { class: 'btn ghost', onclick: coachScreen }, '이전'),
          h('div', { class: 'spacer' }),
          h('button', {
            class: 'btn ghost', onclick: () => {
              const keys = Object.keys(EPS);
              const k = keys[Math.floor(Math.random() * keys.length)];
              [P.result, P.parent] = [EPS[k].result, EPS[k].parent];
              P.level = shuffle(Object.keys(COM.levels))[0];
              P.style = shuffle(Object.keys(COM.styles))[0];
              P.grade = shuffle(Object.keys(COM.grades))[0];
              P.random = true;
              draw();
            }
          }, '오늘의 상담 (무작위)'),
          h('button', {
            class: 'btn gold big', disabled: !ready, onclick: () => {
              P.studentName = nameInput.value.trim() || '민준';
              store.set('counsel-profile', P);
              startGame();
            }
          }, '상담 시작')
        )
      );
    }
    draw();
    stage.append(panel);
  }

  /* =========================================================
     4. 플레이 무대 (비주얼노벨 화면)
     ========================================================= */
  const UI = {};
  let typing = null;       // { finish() }
  let advance = null;      // 대사 넘기기 resolver
  let actionResolve = null;

  function buildPlayStage(bgFile) {
    newStage(bgFile);
    stage.classList.add('play');
    UI.dim = h('div', { class: 'dim' });
    UI.standing = h('div', { class: 'standing hidden' });
    UI.pop = h('div', { class: 'ev-pop' });
    UI.banner = h('div', { class: 'banner' }, '');
    UI.gauge = h('div', { class: 'gauge' });
    UI.fileBtn = h('button', { class: 'file-btn', onclick: () => { if (actionResolve) actionResolve({ type: 'file' }); else openFile('view'); } }, '상담 파일');
    UI.top = h('div', { class: 'topbar' },
      h('button', { class: 'menu-btn', title: '처음으로', onclick: confirmQuit }, '메뉴'),
      UI.banner, UI.gauge, UI.fileBtn);
    UI.nametag = h('div', { class: 'nametag' });
    UI.text = h('div', { class: 'text' });
    UI.next = h('div', { class: 'next' }, '▼');
    UI.dialog = h('div', { class: 'dialog wide', onclick: onDialogClick }, UI.nametag, UI.text, UI.next);
    UI.actions = h('div', { class: 'actions hidden' });
    UI.layer = h('div', { class: 'layer' });
    stage.append(UI.dim, UI.standing, UI.pop, UI.top, UI.dialog, UI.actions, UI.layer);
    drawGauge();
  }

  function onDialogClick() {
    if (typing) { typing.finish(); return; }
    if (advance) { const r = advance; advance = null; r(); }
  }
  document.addEventListener('keydown', e => {
    if (!stage || !UI.dialog || !stage.contains(UI.dialog)) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onDialogClick(); }
    if (actionResolve) {
      const k = e.key.toLowerCase();
      if (k === 'q') actionResolve({ type: 'press' });
      if (k === 'e') actionResolve({ type: 'present' });
      if (k === 'w' && S && S.talk) actionResolve({ type: 'plan' });
      if (e.key === 'ArrowLeft') actionResolve({ type: 'prev' });
      if (e.key === 'ArrowRight') actionResolve({ type: 'next' });
    }
  });

  function drawGauge(dir) {
    UI.gauge.innerHTML = '';
    for (let i = 0; i < 10; i++) {
      const f = clamp(S.trust - i, 0, 1);
      UI.gauge.append(h('div', { class: 'seg' }, h('i', { style: `width:${f * 100}%` })));
    }
    UI.gauge.append(h('span', { class: 'label' }, `신뢰 ${S.trust} / 10`));
    UI.gauge.classList.remove('up', 'down');
    if (dir) { void UI.gauge.offsetWidth; UI.gauge.classList.add(dir); setTimeout(() => UI.gauge.classList.remove(dir), 700); }
  }

  function moodMusic() {
    if (S.phase === 'testimony') BGM.play(S.trust <= 2 ? 'crisis' : 'testimony');
  }

  function changeTrust(d, label) {
    if (!d) return;
    S.trust = clamp(Math.round((S.trust + d) * 2) / 2, 0, 10);
    S.timeline.push({ label, trust: S.trust });
    drawGauge(d > 0 ? 'up' : 'down');
    moodMusic();
    toast(`${d > 0 ? '신뢰 +' + d : '신뢰 ' + d} · ${label}`);
  }

  function toast(msg) {
    const t = h('div', { class: 'toast' }, msg);
    stage.append(t);
    setTimeout(() => t.remove(), 1900);
  }

  const exprLabel = { normal: '기본', doubt: '의심', surprise: '놀람', angry: '화남', sincere: '진심' };
  function setParent(expr) {
    const p = parentOf();
    const shown = (S.blind && S.typeGuessRight === null) ? '???형' : p.type;
    UI.standing.innerHTML = '';
    UI.standing.append(pic(`${p.img}_${expr || 'normal'}`, `${p.name}\n(${shown} · ${exprLabel[expr || 'normal']})\n${p.img}_${expr || 'normal'}.png`));
    UI.standing.classList.remove('hidden', 'bump');
    void UI.standing.offsetWidth;
    if (expr === 'surprise' || expr === 'angry') UI.standing.classList.add('bump');
  }

  function showEvidence(id) {
    const ev = EVD()[id];
    UI.pop.innerHTML = '';
    UI.pop.append(pic(`ev_${id}`, `${ev.name}\nev_${id}.png`, 'ev-img'), h('b', null, ev.name), h('p', null, S.talk ? TALK_NAMES[id].rule : fill(S.ep.evidenceDetail[id] || '')));
    UI.pop.classList.add('on');
  }
  const hideEvidence = () => UI.pop.classList.remove('on');

  /* 대사 한 줄 출력 → 클릭하면 다음 */
  function say(who, text, opts = {}) {
    text = fill(text);
    UI.nametag.className = 'nametag';
    UI.nametag.innerHTML = '';
    UI.text.className = 'text';
    if (who === 'parent') {
      UI.nametag.classList.add('on');
      UI.nametag.append(parentOf().name);
      if (opts.expr) setParent(opts.expr);
    } else if (who === 'coach') {
      UI.nametag.classList.add('on', 'coach');
      UI.nametag.append(pic(`coach_${P.gender}_normal`, '코치', 'avatar'), coachName() + ' 코치');
    } else if (who === 'mentor') {
      UI.nametag.classList.add('on', 'mentor');
      UI.nametag.append(pic('mentor_normal', '선배', 'avatar'), COM.mentor.name + ' 선배');
    } else if (who === 'student') {
      UI.nametag.classList.add('on', 'student');
      UI.nametag.append(pic('student_normal', '학생', 'avatar'), P.studentName);
    } else {
      UI.text.classList.add('narr');
    }
    UI.next.style.display = 'none';
    UI.text.textContent = '';
    return new Promise(resolve => {
      let i = 0, done = false;
      const timer = setInterval(() => {
        i++;
        UI.text.textContent = text.slice(0, i);
        if (i >= text.length) finish();
      }, SPEED);
      function finish() {
        if (done) return;
        done = true;
        clearInterval(timer);
        UI.text.textContent = text;
        typing = null;
        UI.next.style.display = '';
        advance = resolve;
      }
      typing = { finish };
    });
  }

  /* 선택지 */
  function choose(prompt, options) {
    return new Promise(resolve => {
      const box = h('div', { class: 'choice-box' }, prompt ? h('div', { class: 'prompt' }, fill(prompt)) : null);
      const ov = h('div', { class: 'overlay shade' }, box);
      options.forEach((o, i) => box.append(h('button', { onclick: () => { ov.remove(); resolve(i); } }, fill(o))));
      UI.layer.append(ov);
    });
  }

  async function titleCard(small, big, ms = 1300) {
    const ov = h('div', { class: 'overlay' }, h('div', { class: 'title-card' }, h('small', null, small), big));
    UI.layer.append(ov);
    await sleep(ms);
    ov.remove();
  }

  async function cutin() {
    const text = `자료 있습니다, ${parentOf().title}!`;
    const ov = h('div', { class: 'overlay' }, h('div', { class: 'cutin' }, pic(`coach_${P.gender}_confident`, '코치 컷인', ''), h('b', null, text)));
    UI.layer.append(ov);
    await sleep(1000);
    ov.remove();
  }

  async function stamp(kind, label) {
    const ov = h('div', { class: 'overlay shade' }, h('div', { class: 'stamp ' + kind }, label));
    UI.layer.append(ov);
    await sleep(1400);
    ov.remove();
  }

  async function confirmQuit() {
    const i = await choose('상담을 그만두고 처음으로 돌아갈까요? (기록은 남지 않습니다)', ['계속하기', '처음으로']);
    if (i === 1) { logEvent('quit'); S = null; titleScreen(); }
  }

  /* 상담 파일 열기: mode 'view' | 'present' */
  function openFile(mode, line) {
    return new Promise(resolve => {
      const box = h('div', { class: 'file-box' });
      const ov = h('div', { class: 'overlay shade' }, box);
      const close = v => { ov.remove(); resolve(v); };
      box.append(h('div', { class: 'row' },
        h('h3', null, mode === 'present' ? '어떤 자료를 제시할까?' : '상담 파일'),
        h('div', { class: 'spacer' }),
        h('button', { class: 'btn ghost', onclick: () => close(null) }, '닫기')));

      const list = h('div', { class: 'ev-list' });
      const sol = S.talk ? null : mode === 'present' && line && (S.wrongByLine[line.id] || 0) >= 2 && !S.solved[line.id] ? solutionFor(line) : null;
      const suggest = sol ? sol.id : null;
      const all = S.talk ? [...TALK_EV] : [...S.packed];
      if (mode === 'present' && !S.talk) for (const id of COM.prepPool) if (!all.includes(id)) all.push(id);
      for (const id of all) {
        const ev = EVD()[id];
        const packed = S.packed.includes(id);
        list.append(h('button', {
          class: 'ev-card' + (mode === 'present' ? ' pick' : '') + (packed ? '' : ' off') + (suggest === id ? ' suggest' : ''),
          onclick: mode === 'present' ? () => close(id) : null
        },
          pic(`ev_${id}`, ev.short, 'ev-img'),
          h('b', null, ev.name),
          S.talk ? TALK_NAMES[id].rule : packed ? fill(S.ep.evidenceDetail[id] || '') : '챙겨 오지 않은 자료 · 휴대폰에서 찾기 (신뢰 −1)'
        ));
      }
      box.append(list);

      box.append(h('h4', null, `키워드 카드 (${S.keywords.size})`));
      box.append(S.keywords.size
        ? h('div', { class: 'kw-list' }, [...S.keywords].map(k => h('span', { class: 'kw' }, k)))
        : h('p', { style: 'font-size:.75em' }, '아직 없음. 질문하기와 자료 제시로 모읍니다.'));
      if (S.memos.length) {
        box.append(h('h4', null, '진단 메모'));
        for (const m of S.memos) box.append(h('div', { class: 'memo' }, fill(m)));
      }
      UI.layer.append(ov);
    });
  }

  function addKeywords(list) {
    for (const k of list || []) {
      const kk = fill(k);
      if (!S.keywords.has(kk)) { S.keywords.add(kk); toast('키워드 카드 획득: ' + kk); }
    }
  }

  function recordNg(label, text, phase) {
    S.ngs.push({ label, text: fill(text), phase });
  }

  /* =========================================================
     5. 게임 진행
     ========================================================= */
  async function startGame() {
    if (S && S.sessionId && !S.done) logEvent('quit');
    newRun();
    logEvent('start');
    buildPlayStage('bg_desk');
    try {
      await prepPhase();
      await openingPhase();
      while (true) {
        const ok = await testimonyPhase();
        if (ok) break;
        const again = await gameOver();
        if (!again) { logEvent('quit'); S.done = true; titleScreen(); return; }
        resetTestimony();
      }
      await finalPhase();
      await roadmapPhase();
      const verdict = await verdictPhase();
      reportScreen(verdict);
    } catch (err) {
      if (err && err.message === 'quit') return;
      console.error(err);
    }
  }

  /* --- 준비 파트 */
  async function prepPhase() {
    S.phase = 'prep';
    BGM.play('prep');
    UI.banner.textContent = '상담 전날 밤';
    await titleCard(`제${S.ep.no}화`, S.ep.title, 1500);
    await say('narration', S.ep.summary);
    if (S.talk) {
      await say('mentor', `${coachName()}, 내일 ${parentOf().name} 상담이지? 자료는 네 가지야. 수업일지, ${EVD().exam.name}, 공부 플래너, 주고받은 문자.`);
      await say('mentor', `고르는 법은 간단해. 수업 얘기엔 수업일지, 점수 얘기엔 ${EVD().exam.name}, 집에서 한 일엔 플래너, 연락 얘기엔 문자. 앞으로의 얘기엔 계획을 말씀드리고, 속마음이 궁금하면 질문하기야.`);
      S.packed = [...TALK_EV];
    } else {
    await say('mentor', `${coachName()}, 내일 ${parentOf().name} 상담이지? 가져갈 자료는 딱 ${COM.prepLimit}개만 골라. 상담 파일이 무거우면 말이 흐려져.`);

    // 자료 고르기
    await new Promise(resolve => {
      const box = h('div', { class: 'prep-box' });
      const ov = h('div', { class: 'overlay shade' }, box);
      const detail = h('div', { class: 'prep-detail' }, '자료를 누르면 내용이 보이고, 상담 파일에 넣거나 뺄 수 있습니다.');
      const list = h('div', { class: 'ev-list' });
      const done = h('button', { class: 'btn gold', disabled: true, onclick: () => { ov.remove(); resolve(); } }, '챙기기 완료');
      const count = h('b', null, '');
      function draw() {
        list.innerHTML = '';
        for (const id of COM.prepPool) {
          const ev = EVD()[id];
          const on = S.packed.includes(id);
          list.append(h('button', {
            class: 'ev-card pick' + (on ? ' on' : ''),
            onclick: () => {
              if (on) S.packed = S.packed.filter(x => x !== id);
              else if (S.packed.length < COM.prepLimit) S.packed.push(id);
              detail.textContent = `${ev.name}: ${fill(S.ep.evidenceDetail[id])}`;
              draw();
            }
          }, pic(`ev_${id}`, ev.short, 'ev-img'), h('b', null, (on ? '✔ ' : '') + ev.name)));
        }
        count.textContent = `${S.packed.length} / ${COM.prepLimit}`;
        done.disabled = S.packed.length === 0;
      }
      draw();
      box.append(h('div', { class: 'row' }, h('h3', { style: 'margin:0' }, '상담 파일에 넣을 자료'), h('div', { class: 'spacer' }), count), list, detail,
        h('div', { class: 'row' }, h('small', null, '로드맵 초안과 학부모 문자 기록은 항상 들어 있습니다.'), h('div', { class: 'spacer' }), done));
      UI.layer.append(ov);
    });
    S.packed.push(...COM.alwaysPacked);
    }

    // 3축 자가진단 O/X
    await say('mentor', '좋아. 이제 상담 전에 스스로 점검해 보자. 맞힌 건 진단 메모로 파일에 넣어 둘게.');
    await new Promise(resolve => {
      const box = h('div', { class: 'prep-box' });
      const ov = h('div', { class: 'overlay shade' }, box);
      const answers = S.ep.quiz.map(() => null);
      const items = [];
      const ok = h('button', { class: 'btn gold', disabled: true }, '채점하기');
      box.append(h('h3', { style: 'margin:0 0 .4em' }, '상담 전 자가진단 (O / X)'));
      if (!S.talk) box.append(h('p', { style: 'font-size:.75em;margin:0 0 .4em' }, '챙긴 자료: ' + S.packed.filter(x => COM.prepPool.includes(x)).map(x => `${EVD()[x].short} — ${fill(S.ep.evidenceDetail[x])}`).join(' / ')));
      S.ep.quiz.forEach((q, i) => {
        const bO = h('button', null, 'O'), bX = h('button', null, 'X');
        const row = h('div', { class: 'quiz-item' }, h('span', null, fill(q.q)), bO, bX);
        const pick = v => { answers[i] = v; bO.classList.toggle('on', v === true); bX.classList.toggle('on', v === false); ok.disabled = answers.includes(null); };
        bO.onclick = () => pick(true); bX.onclick = () => pick(false);
        items.push(row); box.append(row);
      });
      ok.onclick = async () => {
        ok.disabled = true;
        S.ep.quiz.forEach((q, i) => {
          const right = answers[i] === q.a;
          items[i].classList.add(right ? 'right' : 'wrong');
          if (right) S.memos.push(q.memo);
        });
        await sleep(1300);
        ov.remove(); resolve();
      };
      box.append(h('div', { class: 'row', style: 'justify-content:flex-end' }, ok));
      UI.layer.append(ov);
    });
    await say('mentor', S.memos.length === S.ep.quiz.length ? '완벽해. 내일은 자료가 말하게 하면 돼.' : `메모 ${S.memos.length}개를 챙겼어. 상담 파일에서 언제든 다시 볼 수 있어.`);
  }

  /* --- 오프닝 */
  async function openingPhase() {
    S.phase = 'opening';
    setBg('bg_office');
    S.phase = 'testimony';
    moodMusic();
    UI.banner.textContent = S.ep.banner;
    setParent('normal');
    await say('narration', '다음 날, 상담실.');
    const o = S.ep.opening;
    await say('parent', o.line, { expr: o.expr });
    const i = await choose(`${coachName()} 코치의 첫마디는?`, o.choices.map(c => c.text));
    const c = o.choices[i];
    await say('coach', c.text);
    S.openingBest = !!c.best;
    if (c.ng) recordNg(c.ng, c.text, '오프닝');
    changeTrust(c.trust, c.ng ? '오프닝: ' + c.ng : '오프닝');
    await say('parent', c.reply, { expr: c.expr });
  }

  /* --- 증언과 추궁 */
  function resetTestimony() {
    S.trust = S.start;
    S.solved = {}; S.pressed = {};
    S.keywords = new Set(S.keywordsAtTestimony);
    S.eventsRun = 0; S.eventsBest = 0; S.missingHinted = false;
    S.retries++;
    S.timeline.push({ label: '다시 시작', trust: S.trust });
    drawGauge();
  }

  function setActions(on) {
    UI.actions.innerHTML = '';
    UI.dialog.classList.toggle('wide', !on);
    UI.actions.classList.toggle('hidden', !on);
    if (!on) return;
    const act = type => () => { if (actionResolve) actionResolve({ type }); };
    UI.actions.append(
      h('button', { onclick: act('press') }, '질문하기', h('small', null, 'Q')),
      h('button', { class: 'present', onclick: act('present') }, '자료 제시', h('small', null, 'E')),
      S.talk ? h('button', { onclick: act('plan') }, '계획 말씀드리기', h('small', null, 'W')) : null,
      h('button', { class: 'hint', onclick: act('hint') }, `선배 힌트 ${S.diff.hints > 50 ? '∞' : S.hintsLeft}`)
    );
  }

  /* 필수 문장을 다 풀었는데 결정적 한 마디 키워드가 없을 때, 그 키워드를 주는 문장 */
  function finalKeyLine() {
    if (!S.ep.required.every(id => S.solved[id])) return null;
    const ans = fill(S.ep.final.answer);
    if (S.keywords.has(ans)) return null;
    for (const l of S.ep.testimony.lines) {
      if (l.press && (l.press.keywords || []).some(k => fill(k) === ans)) return l.id;
    }
    return null;
  }

  function showLine() {
    const lines = S.ep.testimony.lines;
    const line = lines[S.lineIdx];
    UI.nametag.className = 'nametag on';
    UI.nametag.textContent = parentOf().name;
    UI.text.className = 'text';
    UI.text.innerHTML = '';
    UI.next.style.display = 'none';
    const keyId = finalKeyLine();
    const dots = h('div', { class: 'dots' }, lines.map((l, i) => h('i', { class: (i === S.lineIdx ? 'cur ' : '') + (S.solved[l.id] ? 'solved' : '') + (l.id === keyId ? ' key' : '') })));
    UI.text.append(
      h('div', { class: 'tlabel' }, `증언 ${S.lineIdx + 1} / ${lines.length} — ${S.ep.testimony.title}`,
        line.id === keyId ? h('span', { class: 'key-tag' }, '🔑 마지막 열쇠: 이 문장에서 질문하기') : null),
      `“${fill(line.text)}”`,
      h('div', { class: 'tnav' },
        h('button', { onclick: e => { e.stopPropagation(); if (actionResolve) actionResolve({ type: 'prev' }); } }, '◀ 이전 문장'),
        dots,
        h('button', { onclick: e => { e.stopPropagation(); if (actionResolve) actionResolve({ type: 'next' }); } }, '다음 문장 ▶'))
    );
    return line;
  }

  const waitAction = () => new Promise(r => { actionResolve = v => { actionResolve = null; r(v); }; });

  async function testimonyPhase() {
    S.phase = 'testimony';
    moodMusic();
    S.keywordsAtTestimony = [...S.keywords];
    await titleCard('증언', `「${S.ep.testimony.title}」`);
    setParent('normal');
    const lines = S.ep.testimony.lines;
    S.lineIdx = 0;

    while (true) {
      setActions(true);
      const line = showLine();
      const a = await waitAction();
      if (a.type === 'prev') { S.lineIdx = (S.lineIdx - 1 + lines.length) % lines.length; continue; }
      if (a.type === 'next') { S.lineIdx = (S.lineIdx + 1) % lines.length; continue; }
      setActions(false);

      if (a.type === 'file') { await openFile('view'); continue; }
      if (a.type === 'hint') { await giveHint(line); continue; }

      const solvedBefore = Object.keys(S.solved).length;
      if (S.talk && S.solved[line.id] && a.type !== 'hint') { await say('mentor', '이 말은 이미 풀었어. ◀ ▶로 다른 말을 보자.'); continue; }
      if (S.talk && a.type === 'plan') await talkPlan(line);
      if (S.talk && a.type === 'press') await talkPress(line);
      if (S.talk && a.type === 'present') {
        const ev = await openFile('present', line);
        if (!ev) continue;
        await talkPresent(line, ev);
        if (S.trust > 0 && !S.solved[line.id]) {
          S.wrongByLine[line.id] = (S.wrongByLine[line.id] || 0) + 1;
          if (S.wrongByLine[line.id] >= 2) await easyHint(line);
        }
      }
      if (!S.talk && a.type === 'press') await doPress(line);
      if (!S.talk && a.type === 'present') {
        const ev = await openFile('present', line);
        if (!ev) continue;
        await doPresent(line, ev);
        if (S.trust > 0 && !S.solved[line.id]) {
          S.wrongByLine[line.id] = (S.wrongByLine[line.id] || 0) + 1;
          if (S.wrongByLine[line.id] >= 2) await easyHint(line);
        }
      }
      if (S.trust <= 0) return false;

      const solvedNow = Object.keys(S.solved).length;
      if (solvedNow > solvedBefore) {
        // 돌발 이벤트
        if (S.diff.events >= 1 && S.eventsRun === 0 && S.ep.event) { await runEvent(S.ep.event); if (S.trust <= 0) return false; }
        else if (S.diff.events >= 2 && S.eventsRun === 1 && solvedNow >= 2) { await runEvent(COM.hardEvent); if (S.trust <= 0) return false; }
      }

      const reqDone = S.ep.required.every(id => S.solved[id]);
      if (reqDone) {
        if (S.keywords.has(fill(S.ep.final.answer))) {
          setActions(false);
          await say('mentor', '좋아, 증언은 다 풀렸어. 이제 결정적 한 마디를 할 차례야.');
          return true;
        }
        if (!S.missingHinted) { S.missingHinted = true; await say('mentor', S.ep.final.missingHint); }
      }
    }
  }

  /* 같은 문장에서 자료 제시를 두 번 이상 놓치면: 정답 자료를 콕 집어 주는 쉬운 힌트 */
  function solutionFor(line) {
    for (const [id, e] of Object.entries(line.present || {})) {
      if (e.solve) return { id };
      if (e.followUp) { const f = e.followUp.find(x => x.solve); if (f) return { id, choice: f.text }; }
    }
    return null;
  }
  async function easyHint(line) {
    if (S.talk) {
      const right = talkNeedText(line);
      await say('mentor', right ? `쉬운 힌트! 이 말에는 ${right}를 꺼내 봐.` : (line.need.includes('ask') ? '쉬운 힌트! 이 말은 자료 말고 질문하기로 마음을 먼저 여쭤 봐.' : '쉬운 힌트! 이 말은 계획 말씀드리기로 풀어.'));
      return;
    }
    const sol = solutionFor(line);
    const first = !S.easyShown[line.id];
    S.easyShown[line.id] = true;
    if (!sol) { await say('mentor', '이 문장은 꼭 풀지 않아도 돼. ◀ ▶로 다른 문장을 보자.'); return; }
    const name = EVD()[sol.id].name;
    let msg = `쉬운 힌트! 이 문장에는 「${name}」을 제시해 봐.`;
    if (sol.choice) { const t = fill(sol.choice); msg += ` 그다음엔 "${t.length > 26 ? t.slice(0, 26) + '…' : t}"를 고르면 돼.`; }
    if (!S.packed.includes(sol.id)) msg += ' (안 챙겨 왔으면 휴대폰에서 꺼내야 해서 신뢰가 1 깎여.)';
    if (!first) msg = msg.replace('쉬운 힌트!', '다시 한 번,');
    await say('mentor', msg);
  }

  function talkHint(line) {
    const right = talkNeedText(line);
    return `이 말 속뜻을 생각해 봐. ` + (right ? `그 뜻을 보여 줄 자료는 ${right}야.` : line.need.includes('ask') ? '지금은 자료보다 마음을 먼저 여쭤 볼 때야.' : '지금은 앞으로의 계획을 말씀드릴 때야.');
  }
  async function giveHint(line) {
    const reqDone = S.ep.required.every(id => S.solved[id]);
    if (S.diff.hints <= 0) { await say('mentor', '이번엔 힌트 없이 해 보자. 네 상담이니까.'); return; }
    if (S.hintsLeft <= 0) { await say('mentor', '힌트는 다 썼어. 상담 파일을 다시 열어 봐.'); return; }
    if (S.diff.hints < 50) S.hintsLeft--;
    S.hintsUsed++;
    await say('mentor', reqDone && !S.keywords.has(fill(S.ep.final.answer)) ? S.ep.final.missingHint : (S.solved[line.id] ? '이 문장은 이미 풀었어. 다른 문장을 보자.' : S.talk ? talkHint(line) : line.hint));
  }

  async function doPress(line) {
    const pr = line.press;
    await say('coach', pr && pr.question ? pr.question : '그 말씀, 조금 더 여쭤 봐도 될까요?');
    if (!pr) { await say('parent', COM.parentNoPress[S.ep.parent], { expr: 'doubt' }); return; }
    if (S.pressed[line.id]) { await say('parent', '아까 말씀드렸잖아요.', { expr: 'doubt' }); return; }
    S.pressed[line.id] = true;
    await say('parent', pr.reply, { expr: pr.expr });
    addKeywords(pr.keywords);
  }

  async function doPresent(line, id) {
    if (!S.packed.includes(id)) {
      await say('coach', '잠시만요, 휴대폰에 받아 둔 자료가 있습니다…');
      S.packed.push(id);
      changeTrust(-1, '자료를 못 챙겨 옴');
      if (S.trust <= 0) return;
    }
    const entry = line.present && line.present[id];
    const neutral = line.neutral && line.neutral[id];
    showEvidence(id);

    if (entry) {
      if (entry.trust > 0 || entry.followUp) await cutin();
      if (entry.followUp) {
        if (entry.coach) await say('coach', entry.coach);
        const i = await choose('이 자료로 무엇을 말할까?', entry.followUp.map(f => f.text));
        const f = entry.followUp[i];
        await say('coach', f.text);
        await applyOutcome(line, f);
      } else {
        await say('coach', entry.coach || '이 자료를 봐 주시겠어요?');
        await applyOutcome(line, entry);
      }
    } else if (neutral) {
      await say('coach', '이 자료를 보시면…');
      await say('parent', neutral, { expr: 'normal' });
    } else {
      await say('coach', '이 자료를 보시면…');
      S.wrongPresents++;
      changeTrust(-S.diff.penalty, '엉뚱한 자료 제시');
      await say('parent', COM.parentWrong[S.ep.parent], { expr: 'doubt' });
    }
    hideEvidence();
  }

  async function applyOutcome(line, o) {
    if (o.ng) { recordNg(o.ng, o.text || o.coach || '', '증언'); S.traps++; }
    changeTrust(o.trust, o.ng ? o.ng : (o.solve ? '오해가 풀림' : '자료 제시'));
    if (S.trust <= 0) return;
    await say('parent', o.reply, { expr: o.expr });
    if (o.mentor) await say('mentor', o.mentor);
    if (o.solve) S.solved[line.id] = true;
    addKeywords(o.keywords);
  }

  async function runEvent(ev) {
    S.eventsRun++;
    setActions(false);
    BGM.play('crisis');
    await titleCard('돌발', '상황 발생!', 900);
    await say(ev.speaker, ev.line, { expr: ev.expr });
    const i = await choose('어떻게 대응할까?', ev.choices.map(c => c.text));
    const c = ev.choices[i];
    await say('coach', c.text);
    if (c.best) S.eventsBest++;
    if (c.ng) recordNg(c.ng, c.text, '돌발 이벤트');
    changeTrust(c.trust, c.ng ? '돌발: ' + c.ng : '돌발 대응');
    if (S.trust <= 0) return;
    await say(c.speaker || ev.speaker, c.reply, { expr: c.expr });
    moodMusic();
  }

  async function gameOver() {
    S.phase = 'over';
    BGM.play('sincere');
    setActions(false);
    hideEvidence();
    setParent('angry');
    await say('parent', '이번 방학은 좀 쉬겠습니다.', { expr: 'angry' });
    await stamp('fail', '휴회 통보');
    await say('mentor', '괜찮아, 아직 연습이야. 어디서 신뢰가 깎였는지 떠올려 보고 다시 해 보자.');
    const i = await choose(null, ['증언부터 다시 하기', '처음으로']);
    return i === 0;
  }

  /* --- 결정적 한 마디 */
  async function finalPhase() {
    S.phase = 'final';
    BGM.play('sincere');
    UI.dim.classList.add('on');
    await titleCard('클라이맥스', '결정적 한 마디');
    const p = parentOf();

    if (S.blind) {
      const types = Object.entries(COM.parents).map(([k, v]) => `${k} ${v.type}`);
      const i = await choose(`${p.title}의 유형은 무엇일까?`, types);
      S.typeGuessRight = Object.keys(COM.parents)[i] === S.ep.parent;
      await say('mentor', S.typeGuessRight ? `맞아, ${p.type}이야. 잘 봤어.` : `아쉽다. ${p.title}은 ${p.type}이셨어.`);
      if (S.typeGuessRight) changeTrust(1, '유형 판정 성공');
      setParent('normal');
    }

    const answer = fill(S.ep.final.answer);
    let options = shuffle([...S.keywords]);
    for (let tries = 1; tries <= 2; tries++) {
      const i = await choose(S.ep.final.prompt, options.map(k => `“${k}”`));
      const pickKw = options[i];
      await say('coach', `${p.title}이 정말 걱정하시는 건… “${pickKw}” 아니신가요?`);
      if (pickKw === answer) {
        S.finalTries = tries;
        await cutin();
        changeTrust(tries === 1 ? 2 : 1, '진짜 걱정을 짚음');
        await say('parent', S.ep.final.reveal, { expr: 'sincere' });
        UI.dim.classList.remove('on');
        return;
      }
      changeTrust(-1, '걱정을 잘못 짚음');
      await say('parent', S.ep.final.wrongReply, { expr: 'doubt' });
      options = options.filter(k => k !== pickKw);
      if (S.trust <= 0) S.trust = 0.5; // 클라이맥스에서는 게임 오버 없이 진행
    }
    S.finalTries = 3;
    await say('mentor', `${p.title}의 진짜 걱정은 “${answer}”이었어. 다음엔 그 문장에서 한 번 더 여쭤 봐.`);
    await say('parent', S.ep.final.reveal, { expr: 'sincere' });
    UI.dim.classList.remove('on');
  }

  /* --- 로드맵 빈칸 */
  async function roadmapPhase() {
    S.phase = 'roadmap';
    BGM.play('ending');
    await say('mentor', '이제 오늘 들은 걸로 겨울방학 로드맵을 브리핑하자. 빈칸을 채워.');
    const rm = S.ep.roadmap;
    const answers = {};
    for (const [k, v] of Object.entries(rm.blanks)) answers[k] = fill(v);
    // 카드는 키워드만: 빈칸 정답 + 상담 중 모은 키워드 카드 (헷갈리게 하는 가짜 카드 없음)
    const st = styleOf();
    await say('mentor', `${colloquial(P.studentName)} 과제 달성률 카드도 챙겨. 「${st.label}」, 「${st.plan}」. ${st.label}(${st.axis})은 ${st.desc}야.`);
    addKeywords([st.label, st.plan]);
    let pool = [...Object.values(answers), ...S.keywords];
    pool = shuffle([...new Set(pool)]);

    const parts = rm.template.split(/\[\[(b\d+)\]\]/);
    const filled = {};
    let selected = null;

    await new Promise(resolve => {
      const box = h('div', { class: 'road-box' });
      const ov = h('div', { class: 'overlay shade' }, box);
      const textEl = h('div', { class: 'road-text' });
      const poolEl = h('div', { class: 'pool' });
      const submit = h('button', { class: 'btn gold', disabled: true }, '브리핑 확정');
      let checked = false;

      function draw() {
        textEl.innerHTML = '';
        parts.forEach((part, i) => {
          if (i % 2 === 0) { textEl.append(fill(part)); return; }
          const key = part;
          const val = filled[key];
          let cls = 'blank' + (selected === key ? ' sel' : '');
          if (checked) cls += val === answers[key] ? ' right' : ' wrong';
          const b = h('button', {
            class: cls, onclick: () => {
              if (checked) return;
              if (val) { delete filled[key]; selected = key; } else selected = key;
              draw();
            }
          }, val || '　　　　');
          if (checked && val !== answers[key]) b.append(h('span', { class: 'fix' }, '정답: ' + answers[key]));
          textEl.append(b);
        });
        poolEl.innerHTML = '';
        const used = new Set(Object.values(filled));
        for (const card of pool) {
          poolEl.append(h('button', {
            class: (used.has(card) ? 'used' : '') + (S.keywords.has(card) ? ' collected' : ''),
            disabled: used.has(card) || checked,
            onclick: () => {
              let target = selected && !filled[selected] ? selected : Object.keys(answers).find(k => !filled[k]);
              if (!target) return;
              filled[target] = card;
              selected = Object.keys(answers).find(k => !filled[k]) || null;
              draw();
            }
          }, card));
        }
        submit.disabled = checked ? false : Object.keys(answers).some(k => !filled[k]);
      }

      submit.onclick = () => {
        if (!checked) {
          checked = true;
          S.roadTotal = Object.keys(answers).length;
          S.roadCorrect = Object.keys(answers).filter(k => filled[k] === answers[k]).length;
          submit.textContent = '브리핑 시작';
          draw();
          return;
        }
        ov.remove(); resolve();
      };

      box.append(
        h('h3', null, '클로징 브리핑: 빈칸 채우기'),
        h('p', { style: 'font-size:.75em;margin:0' }, '빈칸을 누르고 카드를 고르세요. ★ 표시는 상담 중 모은 키워드 카드입니다. 채운 빈칸을 다시 누르면 비워집니다.'),
        textEl, poolEl,
        h('div', { class: 'row', style: 'justify-content:flex-end' }, submit));
      selected = Object.keys(answers)[0];
      draw();
      UI.layer.append(ov);
    });

    const wrong = S.roadTotal - S.roadCorrect;
    if (wrong > 0) changeTrust(-Math.min(wrong, 3), `로드맵 빈칸 ${wrong}개 틀림`);
    if (S.trust <= 0) S.trust = 0.5;

    // 정답으로 완성된 브리핑을 코치가 낭독
    S.roadText = parts.map((part, i) => (i % 2 === 0 ? fill(part) : answers[part])).join('');
    await titleCard('클로징', '겨울방학 로드맵 브리핑', 1000);
    const sentences = S.roadText.split(/(?<=\.)\s+/).filter(s => s.trim());
    for (const s of sentences) await say('coach', s);
  }

  /* --- 판결 */
  async function verdictPhase() {
    S.phase = 'verdict';
    const v = S.trust >= 7 ? 'success' : S.trust >= 4 ? 'hold' : 'fail';
    const label = { success: '재등록', hold: '보류', fail: '휴회' }[v];
    BGM.play(v === 'success' ? 'ending' : 'sincere');
    await say('parent', S.ep.verdict[v], { expr: v === 'success' ? 'sincere' : v === 'hold' ? 'doubt' : 'angry' });
    await stamp(v, label);
    await say('mentor', S.ep.mentorEnd);
    return v;
  }

  /* =========================================================
     6. 리포트 + 기록 저장
     ========================================================= */
  function scoreRubric() {
    const empathy = S.eventsRun
      ? (S.openingBest ? 1 : 0) + (S.eventsBest === S.eventsRun ? 1 : 0)
      : (S.openingBest ? 2 : 0);
    const data = S.wrongPresents <= 1 ? 2 : S.wrongPresents <= 3 ? 1 : 0;
    let fit = S.traps === 0 ? 2 : S.traps === 1 ? 1 : 0;
    if (S.typeGuessRight === false) fit = Math.max(0, fit - 1);
    const ratio = S.roadTotal ? S.roadCorrect / S.roadTotal : 0;
    const plan = ratio >= 0.8 ? 2 : ratio >= 0.5 ? 1 : 0;
    const closing = S.finalTries === 1 ? 2 : S.finalTries === 2 ? 1 : 0;
    return [
      ['공감 오프닝', empathy, '첫마디와 돌발 상황에서 감정을 먼저 받았는가'],
      ['데이터 진단', data, S.talk ? `자료·기록 잘못 고름 ${S.wrongPresents}회` : `엉뚱한 자료 제시 ${S.wrongPresents}회`],
      ['유형 맞춤', fit, `함정(책임 전가·추상적 약속 등) ${S.traps}회` + (S.typeGuessRight === null ? '' : S.typeGuessRight ? ' · 유형 판정 성공' : ' · 유형 판정 실패')],
      ['겨울방학 처방', plan, `로드맵 빈칸 ${S.roadCorrect} / ${S.roadTotal}`],
      ['클로징', closing, S.finalTries === 1 ? '진짜 걱정을 한 번에 짚음' : S.finalTries === 2 ? '두 번째에 짚음' : '선배가 대신 짚어 줌']
    ];
  }

  function timelineSvg(pts) {
    pts = pts || S.timeline;
    const W = 520, H = 170, L = 34, R = 12, T = 14, B = 26;
    const x = i => L + (pts.length === 1 ? 0 : i * (W - L - R) / (pts.length - 1));
    const y = v => T + (10 - v) * (H - T - B) / 10;
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const add = (tag, attrs, text) => { const e = document.createElementNS(ns, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text !== undefined) e.textContent = text; svg.append(e); return e; };
    for (const v of [0, 4, 7, 10]) {
      add('line', { x1: L, x2: W - R, y1: y(v), y2: y(v), stroke: v === 7 ? '#2f9e57' : v === 4 ? '#e39a1b' : '#e2ddd0', 'stroke-dasharray': v === 7 || v === 4 ? '4 4' : '' });
      add('text', { x: L - 6, y: y(v) + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#666' }, v);
    }
    add('text', { x: W - R, y: y(7) - 4, 'text-anchor': 'end', 'font-size': 10, fill: '#2f9e57' }, '재등록 7');
    add('polyline', { points: pts.map((p, i) => `${x(i)},${y(p.trust)}`).join(' '), fill: 'none', stroke: '#1b2340', 'stroke-width': 2.5 });
    pts.forEach((p, i) => { const c = add('circle', { cx: x(i), cy: y(p.trust), r: 4, fill: '#9b2f3c' }); const t = document.createElementNS(ns, 'title'); t.textContent = `${p.label}: ${p.trust}`; c.append(t); });
    add('text', { x: L, y: H - 6, 'font-size': 11, fill: '#666' }, '시작');
    add('text', { x: W - R, y: H - 6, 'text-anchor': 'end', 'font-size': 11, fill: '#666' }, '판결');
    return svg;
  }

  function buildRecord(verdict, rubric) {
    const total = rubric.reduce((a, r) => a + r[1], 0);
    return {
      token: CFG.TOKEN || '',
      time: new Date().toISOString(),
      teacherName: P.teacherName,
      caseKey: S.key,
      subject: subjectLabel(S.subj),
      coachName: coachName(),
      coachGender: P.gender === 'f' ? '여' : '남',
      studentName: P.studentName,
      level: COM.levels[P.level].label,
      style: styleOf().label,
      grade: COM.grades[P.grade].label,
      result: S.ep.result,
      parentType: COM.parents[S.ep.parent].type,
      difficulty: S.diff.label,
      episode: `제${S.ep.no}화 ${S.ep.title} · ${COM.grades[P.grade].label} ${subjectLabel(S.subj)}`,
      verdict: { success: '재등록', hold: '보류', fail: '휴회' }[verdict],
      trust: S.trust,
      empathy: rubric[0][1], data: rubric[1][1], fit: rubric[2][1], plan: rubric[3][1], closing: rubric[4][1],
      total,
      wrongPresents: S.wrongPresents,
      traps: S.traps,
      // 새 상담 방식: 막힌 학부모 말을 '막힌말<번호>x<실수 수>'로 함께 남긴다 (관리자 '학부모 말별 막힌 횟수' 표)
      ngs: S.ngs.map(n => n.label).concat(S.talk ? Object.entries(S.talkMiss || {}).map(([id, n]) => `막힌말${id.slice(1)}x${n}`) : []).join(', '),
      retries: S.retries,
      hintsUsed: S.hintsUsed,
      durationSec: Math.round((Date.now() - S.startedAt) / 1000),
      device: /Mobi/i.test(navigator.userAgent) ? '모바일' : 'PC',
      sessionId: S.sessionId, deviceId: DEVICE_ID
    };
  }

  async function postSheet(obj) {
    if (!CFG.APPS_SCRIPT_URL) return 'local';
    try {
      await fetch(CFG.APPS_SCRIPT_URL, {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(obj)
      });
      return 'sent';
    } catch (e) {
      return 'error';
    }
  }

  /* --- 이용 기록 (관리자 페이지용): 접속 · 상담 시작 · 중도 종료 · 이탈 */
  const DEVICE_ID = (() => {
    let id = store.get('counsel-device', '');
    if (!id) { id = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); store.set('counsel-device', id); }
    return id;
  })();
  const PHASE_LABEL = { prep: '상담 준비', opening: '첫마디', testimony: '증언', over: '휴회 후', final: '결정적 한 마디', roadmap: '로드맵', verdict: '판결' };
  function eventBase(ev) {
    const o = {
      token: CFG.TOKEN || '', type: 'event', event: ev, time: new Date().toISOString(),
      deviceId: DEVICE_ID, teacherName: P.teacherName || '',
      device: /Mobi/i.test(navigator.userAgent) ? '모바일' : 'PC'
    };
    if (S && S.sessionId) {
      Object.assign(o, {
        sessionId: S.sessionId, caseKey: S.key,
        episode: `제${S.ep.no}화 ${S.ep.title} · ${subjectLabel(S.subj)}`,
        subject: subjectLabel(S.subj), grade: COM.grades[P.grade].label, difficulty: S.diff.label,
        stage: PHASE_LABEL[S.phase] || S.phase || '',
        elapsedSec: Math.round((Date.now() - S.startedAt) / 1000)
      });
    }
    return o;
  }
  function logEvent(ev) { postSheet(eventBase(ev)); }
  function logLeave() {
    if (!S || !S.sessionId || S.done || S.leaveSent || !CFG.APPS_SCRIPT_URL) return;
    S.leaveSent = true;
    const body = JSON.stringify(eventBase('leave'));
    try {
      if (!(navigator.sendBeacon && navigator.sendBeacon(CFG.APPS_SCRIPT_URL, new Blob([body], { type: 'text/plain;charset=utf-8' }))))
        fetch(CFG.APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
    } catch (e) {}
  }
  window.addEventListener('pagehide', logLeave);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') logLeave(); else if (S && S.leaveSent && !S.done) { S.leaveSent = false; logEvent('return'); } });

  async function sendRecord(rec) {
    const local = store.get('counsel-records', []);
    local.unshift(rec);
    store.set('counsel-records', local.slice(0, 300));
    return postSheet(rec);
  }

  /* 한 판의 결과를 그대로 다시 그릴 수 있게 묶어 둠 (상담 노트 · 세이브 파일용) */
  function makePlay(verdict, rubric, rec) {
    return {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      time: rec.time, teacherName: P.teacherName, caseKey: rec.caseKey,
      epNo: S.ep.no, epTitle: S.ep.title, result: S.ep.result, parent: S.ep.parent, subject: S.subj,
      verdict, total: rec.total, trust: S.trust, rubric: rubric.map(r => r.slice(0, 3)),
      ngs: S.ngs.map(n => ({ phase: n.phase, label: n.label, text: n.text })),
      timeline: S.timeline.map(t => ({ label: t.label, trust: t.trust })),
      roadText: S.roadText, durationSec: rec.durationSec, difficulty: rec.difficulty,
      coachName: rec.coachName, studentName: rec.studentName, grade: rec.grade, level: rec.level, style: rec.style,
      setup: { gender: P.gender, coachName: P.coachName, studentName: P.studentName, level: P.level, style: P.style, grade: P.grade, result: S.ep.result, parent: S.ep.parent, difficulty: P.difficulty, subject: P.subject }
    };
  }

  const VLABEL = { success: '재등록', hold: '보류', fail: '휴회' };

  function renderReport(play, opts) {
    const panel = h('div', { class: 'panel' });
    const table = h('table', { class: 'rubric' }, h('tr', null, h('th', null, '항목'), h('th', null, '점수'), h('th', null, '근거')));
    for (const [name, pts, why] of play.rubric) table.append(h('tr', null, h('td', null, name), h('td', { class: 'pts' }, `${pts} / 2`), h('td', null, why)));
    const ngBox = h('div');
    if (play.ngs.length) for (const n of play.ngs) ngBox.append(h('div', { class: 'ng-item' }, h('b', null, `[${n.phase}] ${n.label}`), ' — ', `“${n.text}”`));
    else ngBox.append(h('p', { style: 'font-size:.8em' }, '금지 멘트 없음. 훌륭해요.'));
    const copyBtn = h('button', {
      class: 'btn ghost', onclick: async () => {
        try { await navigator.clipboard.writeText(play.roadText); copyBtn.textContent = '복사됨'; } catch (e) { copyBtn.textContent = '복사 실패'; }
      }
    }, '브리핑 문장 복사');
    const parent = COM.parents[play.parent];
    panel.append(
      h('div', { class: 'report-head' },
        opts.review ? h('span', { class: 'review-tag' }, `복기 · ${fmtDate(play.time)}`) : null,
        h('h2', { style: 'margin:0' }, `제${play.epNo}화 「${play.epTitle}」 리포트`),
        play.subject ? h('span', { class: 'subj-tag' }, `${play.grade ? play.grade + ' ' : ''}${subjectLabel(play.subject)}`) : null,
        h('span', { class: 'badge ' + play.verdict }, VLABEL[play.verdict]),
        h('div', { class: 'spacer' }),
        h('span', { class: 'score-big' }, `${play.total}`), h('span', null, ' / 10')),
      h('p', { style: 'font-size:.8em;color:#555;margin:.2em 0' }, `${play.coachName} 코치 · ${play.studentName} (${play.grade}, ${play.level}, ${play.style}) · ${parent.type} ${parent.name} · ${play.difficulty} · ${fmtDur(play.durationSec)}`),
      h('div', { class: 'two-col' },
        h('div', null, h('h3', null, '채점 기준 10점'), table,
          h('h3', null, '금지 멘트'), ngBox),
        h('div', null, h('h3', null, '장면별 신뢰 변화'), h('div', { class: 'timeline' }, timelineSvg(play.timeline)),
          h('h3', null, '완성한 로드맵 브리핑'), h('div', { class: 'road-final' }, play.roadText),
          h('div', { class: 'row', style: 'margin-top:.4em' }, copyBtn))),
      opts.footer);
    return panel;
  }

  function reportScreen(verdict) {
    const rubric = scoreRubric();
    const rec = buildRecord(verdict, rubric);
    const play = makePlay(verdict, rubric, rec);
    savePlay(play);
    newStage('bg_office');
    stage.classList.add('report');
    const status = h('span', { class: 'save-status' }, '기록 저장 중…');
    const footer = h('div', { class: 'report-foot' },
      h('div', { class: 'row' },
        status, h('div', { class: 'spacer' }),
        h('button', { class: 'linkish', onclick: () => feedbackModal(rec) }, '후기 남기기'), '·',
        h('button', { class: 'linkish', onclick: () => rankingScreen(rec.caseKey) }, '랭킹'), '·',
        h('button', { class: 'linkish', onclick: () => boardScreen() }, '게시판')),
      h('div', { class: 'row' },
        h('button', { class: 'btn ghost', onclick: () => resultImageModal(play) }, '🖼 결과 이미지 저장'),
        h('button', { class: 'btn ghost', onclick: exportSave }, '💾 세이브 파일 저장'),
        h('button', { class: 'btn ghost', onclick: () => noteScreen(play.caseKey) }, '📒 상담 노트'),
        h('div', { class: 'spacer' }),
        h('button', { class: 'btn ghost', onclick: caseScreen }, '다른 케이스'),
        h('button', { class: 'btn gold', onclick: startGame }, '같은 케이스 다시')));
    const panel = renderReport(play, { footer });
    stage.append(panel);
    S.done = true;
    sendRecord(rec).then(async r => {
      status.textContent = r === 'sent' ? '기록을 구글 시트로 보냈어요.' : r === 'local' ? '이 브라우저에 기록했어요.' : '시트 전송에 실패해 이 브라우저에만 기록했어요.';
      const rk = await loadRanking(rec.caseKey);
      if (rk && rk.me && status.isConnected) status.textContent += ` · 이 케이스 랭킹 ${rk.me.rank}위 / ${rk.count}명`;
      else if (isTestName(P.teacherName) && status.isConnected) status.textContent += ' · 테스트 아이디라 랭킹에는 오르지 않아요';
    });
    setTimeout(() => { if (panel.isConnected && !stage.querySelector('.modal-wrap')) feedbackModal(rec); }, 1500);
  }

  function reviewScreen(play) {
    newStage('bg_office');
    stage.classList.add('report');
    const footer = h('div', { class: 'report-foot' },
      h('div', { class: 'row' },
        h('button', { class: 'btn ghost', onclick: () => resultImageModal(play) }, '🖼 결과 이미지 저장'),
        h('button', { class: 'btn ghost', onclick: () => noteScreen(play.caseKey) }, '📒 상담 노트로'),
        h('div', { class: 'spacer' }),
        h('button', { class: 'btn gold', onclick: () => replayFrom(play.setup) }, '이 케이스 다시 하기')));
    stage.append(renderReport(play, { review: true, footer }));
  }

  function replayFrom(setup) {
    Object.assign(P, setup, { random: false });
    if (!COM.grades[P.grade]) P.grade = 'm3';
    store.set('counsel-profile', P);
    startGame();
  }

  /* =========================================================
     7. 기록 보기
     ========================================================= */
  async function recordsScreen() {
    newStage('bg_title');
    BGM.play('title');
    const panel = h('div', { class: 'panel' });
    const nameInput = h('input', { class: 'text', value: P.teacherName });
    const body = h('div');
    const load = async () => {
      body.innerHTML = '<p>불러오는 중…</p>';
      let rows = null, src = '';
      if (CFG.APPS_SCRIPT_URL) {
        try {
          const url = `${CFG.APPS_SCRIPT_URL}?name=${encodeURIComponent(nameInput.value.trim())}&token=${encodeURIComponent(CFG.TOKEN || '')}`;
          const res = await fetch(url);
          const json = await res.json();
          if (json.ok) { rows = json.rows; src = '구글 시트'; }
        } catch (e) { /* 시트 실패 시 로컬로 */ }
      }
      if (!rows) {
        const n = nameInput.value.trim();
        rows = store.get('counsel-records', []).filter(r => !n || teacherOf(r) === n);
        src = '이 브라우저';
      }
      body.innerHTML = '';
      body.append(h('p', { style: 'font-size:.75em;color:#555' }, `${src}에서 불러온 기록 ${rows.length}건`));
      if (!rows.length) { body.append(h('p', null, '아직 기록이 없어요.')); return; }
      const t = h('table', { class: 'records' }, h('tr', null, ...['날짜', '선생님', '에피소드', '학부모', '난이도', '판결', '총점', '함정', '시간'].map(x => h('th', null, x))));
      for (const r of rows) {
        const d = new Date(r.time);
        t.append(h('tr', null,
          h('td', null, isNaN(d) ? r.time : `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`),
          h('td', null, teacherOf(r) === nameInput.value.trim() ? teacherOf(r) : maskName(teacherOf(r))), h('td', null, r.episode), h('td', null, r.parentType), h('td', null, r.difficulty),
          h('td', null, r.verdict), h('td', null, `${r.total}/10`), h('td', null, r.traps), h('td', null, `${Math.round(r.durationSec / 60)}분`)));
      }
      body.append(t);
    };
    panel.append(
      h('h2', null, '상담 기록'),
      h('div', { class: 'row' }, h('b', null, '내 이름'), nameInput, h('button', { class: 'btn', onclick: load }, '불러오기'), h('div', { class: 'spacer' }), h('button', { class: 'btn ghost', onclick: titleScreen }, '처음으로')),
      body);
    stage.append(panel);
    load();
  }


  /* =========================================================
     8. 랭킹 · 게시판 · 후기
     ========================================================= */
  const DIFF_W = { '캐주얼': 1, '노멀': 2, '하드': 3 };
  function maskName(name) {
    const ch = [...String(name || '').trim()];
    if (!ch.length) return '익명';
    if (ch.length === 1) return '*';
    if (ch.length === 2) return ch[0] + '*';
    return ch[0] + '*'.repeat(ch.length - 2) + ch[ch.length - 1];
  }
  function teacherOf(r) { return String(r.teacherName || r.coachName || '').trim(); }
  function caseLabel(key) {
    const ep = EPS[key];
    if (!ep) return '케이스 밖';
    return `제${ep.no}화 ${COM.results[ep.result]}·${COM.parents[ep.parent].type}`;
  }
  const fmtDate = t => { const d = new Date(t); return isNaN(d) ? '' : `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const fmtDur = sec => `${Math.floor((+sec || 0) / 60)}분 ${(+sec || 0) % 60}초`;

  /* 순위 비교: 총점 → 난이도 → 최종 신뢰 → 플레이 시간(짧을수록) → 먼저 한 기록 */
  function cmpRec(a, b) {
    return ((+b.total || 0) - (+a.total || 0)) ||
      ((DIFF_W[b.difficulty] || 0) - (DIFF_W[a.difficulty] || 0)) ||
      ((+b.trust || 0) - (+a.trust || 0)) ||
      ((+a.durationSec || 0) - (+b.durationSec || 0)) ||
      (new Date(a.time) - new Date(b.time));
  }
  /* 시트를 못 쓸 때(Apps Script 주소가 없을 때) 이 브라우저 기록으로 같은 규칙의 랭킹을 만듦 */
  function computeRanking(rows, caseKey, me) {
    const best = {};
    for (const r of rows) {
      const t = teacherOf(r), c = r.caseKey;
      if (!t || !c || isTestName(t) || (caseKey !== 'all' && c !== caseKey)) continue;
      const k = t + '|' + c;
      if (!best[k] || cmpRec(r, best[k]) < 0) best[k] = r;
    }
    let list;
    if (caseKey === 'all') {
      const per = {};
      for (const r of Object.values(best)) {
        const t = teacherOf(r);
        const o = per[t] = per[t] || { teacher: t, cases: 0, clears: 0, sum: 0 };
        o.cases++; if (r.verdict === '재등록') o.clears++; o.sum += +r.total || 0;
      }
      list = Object.values(per).sort((a, b) => (b.sum - a.sum) || (b.clears - a.clears) || (a.cases - b.cases));
    } else {
      list = Object.values(best).sort(cmpRec).map(r => ({ teacher: teacherOf(r), total: +r.total || 0, difficulty: r.difficulty, verdict: r.verdict, trust: r.trust, durationSec: r.durationSec, time: r.time }));
    }
    const meName = String(me || '').trim();
    const out = list.map((o, i) => { const { teacher, ...rest } = o; return { rank: i + 1, name: maskName(teacher), mine: !!meName && teacher === meName, ...rest }; });
    return { ok: true, count: out.length, list: out.slice(0, 20), me: out.find(o => o.mine) || null };
  }

  async function apiGet(params) {
    if (!CFG.APPS_SCRIPT_URL) return null;
    try {
      const q = new URLSearchParams(Object.assign({}, params, { token: CFG.TOKEN || '' }));
      const res = await fetch(`${CFG.APPS_SCRIPT_URL}?${q}`);
      const json = await res.json();
      return json && json.ok ? json : null;
    } catch (e) { return null; }
  }
  async function loadRanking(caseKey) {
    const remote = await apiGet({ action: 'ranking', case: caseKey, name: P.teacherName });
    if (remote) return Object.assign(remote, { src: '구글 시트' });
    return Object.assign(computeRanking(store.get('counsel-records', []), caseKey, P.teacherName), { src: '이 브라우저' });
  }

  function rankingScreen(caseKey) {
    caseKey = caseKey && (caseKey === 'all' || EPS[caseKey]) ? caseKey : 'all';
    newStage('bg_title');
    BGM.play('title');
    const panel = h('div', { class: 'panel' });
    const picker = h('div', { class: 'rank-picker' });
    const body = h('div', { class: 'rank-body' });

    function drawPicker() {
      picker.innerHTML = '';
      picker.append(h('button', { class: 'rank-all' + (caseKey === 'all' ? ' on' : ''), onclick: () => { caseKey = 'all'; drawPicker(); load(); } }, '🏆 종합'));
      const grid = h('div', { class: 'rank-grid' });
      grid.append(h('span'), ...['A', 'B', 'C', 'D'].map(p => h('span', { class: 'rk-h' }, COM.parents[p].type)));
      for (const res of ['Good', 'So-so', 'Bad']) {
        grid.append(h('span', { class: 'rk-h' }, COM.results[res]));
        for (const p of ['A', 'B', 'C', 'D']) {
          const k = epKey(res, p), ep = EPS[k];
          grid.append(h('button', { class: 'rk-cell' + (caseKey === k ? ' on' : ''), title: ep ? ep.title : '', onclick: () => { caseKey = k; drawPicker(); load(); } }, ep ? `제${ep.no}화` : '-'));
        }
      }
      picker.append(grid);
    }

    async function load() {
      body.innerHTML = '';
      body.append(h('p', null, '불러오는 중…'));
      const rk = await loadRanking(caseKey);
      if (!body.isConnected) return;
      body.innerHTML = '';
      const ep = EPS[caseKey];
      body.append(h('h3', { style: 'margin-top:0' }, caseKey === 'all' ? '종합 랭킹 · 케이스별 최고점 합계' : `제${ep.no}화 「${ep.title}」 · ${COM.results[ep.result]} × ${COM.parents[ep.parent].type}`));
      body.append(h('p', { class: 'muted' }, `${rk.src} 기준 · 참가 ${rk.count}명 · 한 사람은 최고 기록 하나만 올라가요` + (caseKey === 'all' ? '' : ' · 순위: 총점 → 난이도 → 최종 신뢰 → 플레이 시간')));
      if (!rk.list.length) { body.append(h('p', null, '아직 기록이 없어요. 첫 번째 주인공이 되어 보세요!')); return; }
      const medal = n => n === 1 ? '🥇' : n === 2 ? '🥈' : n === 3 ? '🥉' : n;
      const t = h('table', { class: 'records rank' });
      if (caseKey === 'all') {
        t.append(h('tr', null, ...['순위', '선생님', '최고점 합계', '재등록 케이스', '도전 케이스'].map(x => h('th', null, x))));
        for (const o of rk.list) t.append(h('tr', { class: o.mine ? 'mine' : '' }, h('td', null, medal(o.rank)), h('td', null, o.name + (o.mine ? ' (나)' : '')), h('td', null, `${o.sum}점`), h('td', null, `${o.clears} / 12`), h('td', null, `${o.cases} / 12`)));
      } else {
        t.append(h('tr', null, ...['순위', '선생님', '총점', '난이도', '판결', '최종 신뢰', '플레이 시간', '날짜'].map(x => h('th', null, x))));
        for (const o of rk.list) t.append(h('tr', { class: o.mine ? 'mine' : '' }, h('td', null, medal(o.rank)), h('td', null, o.name + (o.mine ? ' (나)' : '')), h('td', null, `${o.total} / 10`), h('td', null, o.difficulty), h('td', null, o.verdict), h('td', null, o.trust), h('td', null, fmtDur(o.durationSec)), h('td', null, fmtDate(o.time))));
      }
      body.append(t);
      if (rk.me && rk.me.rank > rk.list.length) body.append(h('p', { class: 'my-rank' }, `내 순위: ${rk.me.rank}위 / ${rk.count}명`));
      else if (!rk.me && P.teacherName) body.append(h('p', { class: 'muted' }, `${P.teacherName} 선생님 기록은 아직 이 랭킹에 없어요.`));
    }

    panel.append(
      h('div', { class: 'row' }, h('h2', { style: 'margin:0' }, '선생님 랭킹'), h('div', { class: 'spacer' }),
        h('button', { class: 'btn ghost', onclick: () => boardScreen() }, '게시판'),
        h('button', { class: 'btn ghost', onclick: titleScreen }, '처음으로')),
      h('div', { class: 'rank-layout' }, picker, body));
    stage.append(panel);
    drawPicker();
    load();
  }

  /* --- 후기 · 서비스 평가 · 오류/아이디어 */
  function feedbackModal(rec) {
    if (stage.querySelector('.modal-wrap')) return;
    let rating = 0;
    const stars = h('div', { class: 'stars' });
    const drawStars = () => {
      stars.innerHTML = '';
      for (let i = 1; i <= 5; i++) stars.append(h('button', { class: 'star' + (i <= rating ? ' on' : ''), title: `${i}점`, onclick: () => { rating = i; drawStars(); } }, '★'));
    };
    drawStars();
    const review = h('textarea', { maxlength: 500, rows: 3, placeholder: '좋았던 점, 상담 연습에 도움이 된 점, 아쉬운 점을 자유롭게 적어 주세요.' });
    const idea = h('textarea', { maxlength: 500, rows: 3, placeholder: '어색한 대사, 버그, 이런 케이스나 기능이 있으면 좋겠다는 아이디어' });
    const warn = h('p', { class: 'warn-line hidden' }, '별점이나 내용 중 하나는 남겨 주세요.');
    const wrap = h('div', { class: 'modal-wrap' });
    const close = () => wrap.remove();
    const submit = async () => {
      if (!rating && !review.value.trim() && !idea.value.trim()) { warn.classList.remove('hidden'); return; }
      const post = {
        type: 'feedback', token: CFG.TOKEN || '', time: new Date().toISOString(),
        teacherName: P.teacherName, coachName: coachName(),
        caseKey: rec ? rec.caseKey : '', episode: rec ? rec.episode : '', verdict: rec ? rec.verdict : '', total: rec ? rec.total : '',
        rating, review: review.value.trim(), idea: idea.value.trim(),
        device: /Mobi/i.test(navigator.userAgent) ? '모바일' : 'PC'
      };
      const local = store.get('counsel-posts', []);
      local.unshift(post);
      store.set('counsel-posts', local.slice(0, 200));
      sendBtn.disabled = true; sendBtn.textContent = '올리는 중…';
      const r = await postSheet(post);
      modal.innerHTML = '';
      modal.append(h('h2', null, '고마워요!'),
        h('p', null, r === 'sent' ? '게시판에 올렸어요. 남겨 주신 의견은 다음 업데이트에 반영할게요.' : '이 브라우저 게시판에 저장했어요. (Apps Script를 연결하면 모두가 함께 보는 게시판이 돼요)'),
        h('div', { class: 'row', style: 'justify-content:flex-end;margin-top:1em' },
          h('button', { class: 'btn ghost', onclick: close }, '닫기'),
          h('button', { class: 'btn gold', onclick: () => boardScreen() }, '게시판 보기')));
    };
    const sendBtn = h('button', { class: 'btn gold', onclick: submit }, '게시판에 올리기');
    const modal = h('div', { class: 'modal' },
      h('h2', null, rec ? `제${(EPS[rec.caseKey] || {}).no || ''}화, 어땠어요?` : '후기 · 의견 남기기'),
      h('p', { class: 'muted' }, `게시판에는 ${maskName(P.teacherName)}처럼 이름 가운데를 가려서 올라가요.`),
      h('div', { class: 'fb-row' }, h('b', null, '서비스 평가'), stars),
      h('label', null, h('b', null, '후기'), review),
      h('label', null, h('b', null, '오류 · 아이디어'), h('small', null, ' (선택)'), idea),
      warn,
      h('div', { class: 'row', style: 'justify-content:flex-end;margin-top:.6em' },
        h('button', { class: 'btn ghost', onclick: close }, '나중에'), sendBtn));
    wrap.append(modal);
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
    stage.append(wrap);
  }

  async function loadBoard() {
    const remote = await apiGet({ action: 'board' });
    if (remote) return Object.assign(remote, { src: '구글 시트' });
    const posts = store.get('counsel-posts', []).map(p => Object.assign({}, p, { name: maskName(p.teacherName), teacherName: undefined }));
    const rated = posts.filter(p => +p.rating > 0);
    return { ok: true, src: '이 브라우저', posts, count: posts.length, avg: rated.length ? rated.reduce((a, p) => a + (+p.rating), 0) / rated.length : 0, rated: rated.length };
  }

  function boardScreen() {
    newStage('bg_title');
    BGM.play('title');
    let filter = 'all', data = null;
    const panel = h('div', { class: 'panel' });
    const summary = h('div', { class: 'board-summary' });
    const tabs = h('div', { class: 'row board-tabs' });
    const list = h('div', { class: 'board-list' });
    const starStr = n => '★'.repeat(n) + '☆'.repeat(5 - n);

    function drawTabs() {
      tabs.innerHTML = '';
      for (const [k, label] of [['all', '전체'], ['review', '후기'], ['idea', '오류 · 아이디어']])
        tabs.append(h('button', { class: 'chip' + (filter === k ? ' on' : ''), onclick: () => { filter = k; drawTabs(); drawList(); } }, label));
    }
    function drawList() {
      list.innerHTML = '';
      if (!data) { list.append(h('p', null, '불러오는 중…')); return; }
      const posts = data.posts.filter(p => filter === 'all' || (filter === 'review' ? p.review || +p.rating : p.idea));
      if (!posts.length) { list.append(h('p', null, '아직 글이 없어요. 첫 글을 남겨 주세요!')); return; }
      for (const p of posts) {
        list.append(h('div', { class: 'post' },
          h('div', { class: 'post-head' },
            +p.rating ? h('span', { class: 'post-stars' }, starStr(+p.rating)) : null,
            h('b', null, p.name),
            h('span', { class: 'post-case' }, p.caseKey ? caseLabel(p.caseKey) : '일반 의견'),
            p.verdict ? h('span', { class: 'post-case' }, `${p.verdict} ${p.total}점`) : null,
            h('div', { class: 'spacer' }),
            h('small', null, fmtDate(p.time))),
          p.review ? h('p', { class: 'post-text' }, p.review) : null,
          p.idea ? h('div', { class: 'post-idea' }, h('b', null, '오류 · 아이디어  '), p.idea) : null));
      }
    }

    panel.append(
      h('div', { class: 'row' }, h('h2', { style: 'margin:0' }, '후기 게시판'), h('div', { class: 'spacer' }),
        h('button', { class: 'btn gold', onclick: () => feedbackModal(null) }, '글쓰기'),
        h('button', { class: 'btn ghost', onclick: () => rankingScreen('all') }, '랭킹'),
        h('button', { class: 'btn ghost', onclick: titleScreen }, '처음으로')),
      summary, tabs, list);
    stage.append(panel);
    drawTabs(); drawList();
    loadBoard().then(d => {
      data = d;
      if (!panel.isConnected) return;
      summary.innerHTML = '';
      summary.append(
        h('span', { class: 'avg' }, d.rated ? `★ ${(+d.avg).toFixed(1)}` : '★ -'),
        h('span', null, d.rated ? ` 서비스 평가 ${d.rated}명 · 글 ${d.count}개` : ` 글 ${d.count}개`),
        h('small', { class: 'muted' }, `  (${d.src} 기준)`));
      drawList();
    });
  }


  /* =========================================================
     9. 세이브 · 상담 노트(복기) · 결과 이미지 · 입장 비밀번호
     ========================================================= */
  const isTestName = name => /^테스트/.test(String(name || '').trim());
  const SAVE_KEY = 'counsel-save';
  function loadSave() {
    const d = store.get(SAVE_KEY, null);
    return d && Array.isArray(d.plays) ? d : { app: 'counsel-verdict', version: 1, plays: [] };
  }
  function savePlay(play) {
    const d = loadSave();
    d.plays.unshift(play);
    d.plays = d.plays.slice(0, 300);
    store.set(SAVE_KEY, d);
  }
  function myPlays() {
    const n = String(P.teacherName || '').trim();
    return loadSave().plays.filter(p => !n || p.teacherName === n);
  }
  const ymd = () => { const d = new Date(); return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`; };
  const safeName = t => String(t || '').replace(/[^0-9A-Za-z가-힣_-]/g, '');

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = h('a', { href: url, download: filename });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function exportSave() {
    const plays = myPlays();
    const data = { app: 'counsel-verdict', version: 1, exportedAt: new Date().toISOString(), teacherName: P.teacherName, profile: Object.assign({}, P, { random: false }), plays };
    downloadBlob(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }), `상담실의판결_세이브_${safeName(P.teacherName) || '기록'}_${ymd()}.json`);
    toast(`세이브 파일을 내려받았어요 (기록 ${plays.length}개)`, 'up');
  }

  function importSave(file, done) {
    const fr = new FileReader();
    fr.onload = () => {
      try {
        const data = JSON.parse(fr.result);
        if (data.app !== 'counsel-verdict' || !Array.isArray(data.plays)) throw new Error('형식');
        const d = loadSave();
        const ids = new Set(d.plays.map(p => p.id));
        const fresh = data.plays.filter(p => p && p.id && p.caseKey && !ids.has(p.id));
        d.plays = fresh.concat(d.plays).sort((a, b) => new Date(b.time) - new Date(a.time)).slice(0, 300);
        store.set(SAVE_KEY, d);
        if (data.profile && !P.teacherName) { Object.assign(P, data.profile, { random: false }); store.set('counsel-profile', P); }
        else if (data.teacherName && !P.teacherName) { P.teacherName = data.teacherName; store.set('counsel-profile', P); }
        done(`세이브 파일에서 새 기록 ${fresh.length}개를 불러왔어요.`);
      } catch (e) {
        done('세이브 파일을 읽지 못했어요. 이 게임에서 내려받은 .json 파일인지 확인해 주세요.');
      }
    };
    fr.readAsText(file);
  }

  function noteScreen(focusKey) {
    newStage('bg_title');
    BGM.play('title');
    const plays = myPlays();
    const byCase = {};
    for (const p of plays) (byCase[p.caseKey] = byCase[p.caseKey] || []).push(p);
    const best = k => (byCase[k] || []).slice().sort((a, b) => (b.total - a.total) || ((DIFF_W[b.difficulty] || 0) - (DIFF_W[a.difficulty] || 0)))[0];
    const keys = Object.keys(EPS);
    const cleared = keys.filter(k => (byCase[k] || []).some(p => p.verdict === 'success')).length;
    const tried = keys.filter(k => byCase[k]).length;
    let sel = focusKey && EPS[focusKey] ? focusKey : null;

    const panel = h('div', { class: 'panel note' });
    const grid = h('div', { class: 'note-grid' });
    const detail = h('div', { class: 'note-detail' });
    const msg = h('span', { class: 'save-status' });
    const fileInput = h('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
    fileInput.addEventListener('change', () => { const f = fileInput.files[0]; if (f) importSave(f, m => { noteScreen(sel); toast(m, 'up'); }); });

    function drawGrid() {
      grid.innerHTML = '';
      grid.append(h('span'), ...['A', 'B', 'C', 'D'].map(p => h('span', { class: 'rk-h' }, `${COM.parents[p].type}`)));
      for (const res of ['Good', 'So-so', 'Bad']) {
        grid.append(h('span', { class: 'rk-h' }, COM.results[res]));
        for (const pk of ['A', 'B', 'C', 'D']) {
          const k = epKey(res, pk), ep = EPS[k], b = best(k);
          grid.append(h('button', { class: 'note-cell' + (sel === k ? ' on' : '') + (b ? ' ' + b.verdict : ' none'), onclick: () => { sel = k; drawGrid(); drawDetail(); } },
            h('b', null, `제${ep.no}화`),
            h('small', null, b ? `${VLABEL[b.verdict]} ${b.total}점` : '미도전')));
        }
      }
    }
    function drawDetail() {
      detail.innerHTML = '';
      if (!sel) {
        detail.append(h('h3', { style: 'margin-top:0' }, '복기하는 법'),
          h('p', null, '왼쪽 표에서 케이스를 누르면 지난 리포트를 다시 볼 수 있어요. 아직 안 해 본 유형은 바로 도전할 수 있어요.'),
          h('p', null, '기록은 이 브라우저에 자동으로 저장돼요. 다른 기기에서 이어 하려면 세이브 파일을 내려받아 그 기기에서 불러오세요.'));
        const nextUntried = keys.map(k => EPS[k]).sort((a, b) => a.no - b.no).find(ep => !byCase[epKey(ep.result, ep.parent)]);
        if (nextUntried) detail.append(h('button', { class: 'btn gold', onclick: () => challenge(epKey(nextUntried.result, nextUntried.parent)) }, `다음 미도전 케이스: 제${nextUntried.no}화 도전`));
        return;
      }
      const ep = EPS[sel], list = byCase[sel] || [];
      detail.append(h('h3', { style: 'margin-top:0' }, `제${ep.no}화 「${ep.title}」`),
        h('p', { class: 'muted' }, `${COM.results[ep.result]} × ${COM.parents[ep.parent].type} · ${COM.parents[ep.parent].name}`));
      if (!list.length) detail.append(h('p', null, '아직 이 유형은 상담해 보지 않았어요.'));
      else {
        const t = h('table', { class: 'records' }, h('tr', null, ...['날짜', '난이도', '판결', '총점', ''].map(x => h('th', null, x))));
        for (const p of list) t.append(h('tr', null, h('td', null, fmtDate(p.time)), h('td', null, p.difficulty), h('td', null, VLABEL[p.verdict]), h('td', null, `${p.total} / 10`),
          h('td', null, h('button', { class: 'btn ghost mini', onclick: () => reviewScreen(p) }, '리포트 보기'))));
        detail.append(t);
      }
      detail.append(h('div', { class: 'row', style: 'margin-top:.8em' },
        h('button', { class: 'btn gold', onclick: () => challenge(sel) }, list.length ? '이 케이스 다시 도전' : '이 케이스 도전하기')));
    }
    function challenge(k) {
      const ep = EPS[k];
      replayFrom({ result: ep.result, parent: ep.parent });
    }

    panel.append(
      h('div', { class: 'row' }, h('h2', { style: 'margin:0' }, '📒 상담 노트 · 복기'), h('div', { class: 'spacer' }),
        h('button', { class: 'btn ghost', onclick: exportSave }, '💾 세이브 파일 저장'),
        h('button', { class: 'btn ghost', onclick: () => fileInput.click() }, '📂 세이브 파일 불러오기'),
        h('button', { class: 'btn ghost', onclick: titleScreen }, '처음으로')),
      h('p', { class: 'note-sum' }, `${P.teacherName ? P.teacherName + ' 선생님 · ' : ''}12개 유형 중 도전 ${tried}개 · 재등록 ${cleared}개 · 상담 ${plays.length}회`),
      h('div', { class: 'rank-layout' }, grid, detail), msg, fileInput);
    stage.append(panel);
    drawGrid(); drawDetail();
  }

  /* --- 결과 이미지 (캔버스로 직접 그림: 글꼴·이미지가 깨지지 않게) */
  function loadImg(src) {
    return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  }
  function wrapText(ctx, text, maxW) {
    const lines = []; let line = '';
    for (const ch of String(text)) {
      if (ch === '\n') { lines.push(line); line = ''; continue; }
      if (ctx.measureText(line + ch).width > maxW && line) { lines.push(line); line = ch.trim() ? ch : ''; }
      else line += ch;
    }
    if (line) lines.push(line);
    return lines;
  }
  async function drawResultCard(play) {
    const W = 1200, H = 675, F = "'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif";
    try { await Promise.all(['400', '700', '900'].map(w => document.fonts.load(`${w} 20px Pretendard`))); } catch (e) {}
    const [bg, coach, parentImg] = await Promise.all([
      loadImg(ASSET + 'bg_office.png'),
      loadImg(ASSET + `coach_${(play.setup && play.setup.gender) || 'f'}_confident.png`),
      loadImg(ASSET + `parent_${play.parent}_${play.verdict === 'success' ? 'sincere' : play.verdict === 'hold' ? 'doubt' : 'angry'}.png`)]);
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d');
    x.imageSmoothingEnabled = true;
    if (bg) { const r = Math.max(W / bg.width, H / bg.height); x.drawImage(bg, (W - bg.width * r) / 2, (H - bg.height * r) / 2, bg.width * r, bg.height * r); }
    else { x.fillStyle = '#e9dcc0'; x.fillRect(0, 0, W, H); }
    x.fillStyle = 'rgba(27,35,64,.35)'; x.fillRect(0, 0, W, H);
    const round = (rx, ry, rw, rh, rr) => { x.beginPath(); x.moveTo(rx + rr, ry); x.arcTo(rx + rw, ry, rx + rw, ry + rh, rr); x.arcTo(rx + rw, ry + rh, rx, ry + rh, rr); x.arcTo(rx, ry + rh, rx, ry, rr); x.arcTo(rx, ry, rx + rw, ry, rr); x.closePath(); };
    // 카드
    round(36, 30, W - 72, H - 60, 26); x.fillStyle = 'rgba(251,243,223,.97)'; x.fill(); x.lineWidth = 4; x.strokeStyle = '#1b2340'; x.stroke();
    // 인물
    const drawFig = (img, cx, bottom, hgt) => { if (!img) return; const w = img.width * hgt / img.height; x.drawImage(img, cx - w / 2, bottom - hgt, w, hgt); };
    drawFig(coach, 190, H - 32, 300);
    drawFig(parentImg, W - 160, H - 32, 250);
    // 머리글
    x.fillStyle = '#1b2340'; x.font = `900 22px ${F}`; x.fillText('상담실의 판결 · 결과 카드', 74, 82);
    x.fillStyle = '#6b6658'; x.font = `500 18px ${F}`; x.textAlign = 'right';
    x.fillText(`${play.teacherName ? play.teacherName + ' 선생님 · ' : ''}${fmtDate(play.time)}`, W - 74, 82); x.textAlign = 'left';
    const ep = { no: play.epNo, title: play.epTitle }, par = COM.parents[play.parent];
    x.fillStyle = '#1b2340'; x.font = `900 40px ${F}`; x.fillText(`제${ep.no}화 「${ep.title}」`, 74, 138);
    x.fillStyle = '#3d3a33'; x.font = `600 19px ${F}`;
    x.fillText(`${play.grade ? play.grade + ' ' : ''}${play.subject ? subjectLabel(play.subject) + ' · ' : ''}${COM.results[play.result]} × ${par.type} ${par.name} · ${play.difficulty} · ${fmtDur(play.durationSec)} · ${play.coachName} 코치`, 74, 172);
    // 판결 배지 + 점수
    const vCol = { success: '#2f9e57', hold: '#e39a1b', fail: '#d64545' }[play.verdict];
    round(370, 202, 150, 62, 14); x.fillStyle = vCol; x.fill();
    x.fillStyle = '#fff'; x.font = `900 34px ${F}`; x.textAlign = 'center'; x.fillText(VLABEL[play.verdict], 445, 246);
    x.fillStyle = '#1b2340'; x.font = `900 76px ${F}`; x.fillText(String(play.total), 620, 262);
    x.font = `700 26px ${F}`; x.fillStyle = '#6b6658'; x.fillText('/ 10', 700, 262); x.textAlign = 'left';
    // 채점 막대
    let yy = 292;
    for (const [name, pts] of play.rubric) {
      x.fillStyle = '#1b2340'; x.font = `700 19px ${F}`; x.fillText(name, 370, yy + 17);
      for (let i = 0; i < 2; i++) { round(520 + i * 92, yy, 84, 24, 7); x.fillStyle = i < pts ? '#f2b544' : '#e2d9c2'; x.fill(); }
      x.fillStyle = '#6b6658'; x.font = `700 17px ${F}`; x.fillText(`${pts} / 2`, 716, yy + 18);
      yy += 36;
    }
    // 신뢰 그래프
    const gx = 370, gy = 520, gw = 400, gh = 78, tl = play.timeline;
    x.fillStyle = '#1b2340'; x.font = `700 17px ${F}`; x.fillText('신뢰 변화', gx, gy - 8);
    x.strokeStyle = '#e2d9c2'; x.lineWidth = 1; x.strokeRect(gx, gy, gw, gh);
    x.setLineDash([5, 5]); x.strokeStyle = '#2f9e57'; x.beginPath(); x.moveTo(gx, gy + gh * 0.3); x.lineTo(gx + gw, gy + gh * 0.3); x.stroke(); x.setLineDash([]);
    x.strokeStyle = '#1b2340'; x.lineWidth = 3; x.beginPath();
    tl.forEach((p, i) => { const px = gx + (tl.length === 1 ? 0 : i * gw / (tl.length - 1)), py = gy + gh * (1 - p.trust / 10); i ? x.lineTo(px, py) : x.moveTo(px, py); });
    x.stroke();
    tl.forEach((p, i) => { const px = gx + (tl.length === 1 ? 0 : i * gw / (tl.length - 1)), py = gy + gh * (1 - p.trust / 10); x.fillStyle = '#9b2f3c'; x.beginPath(); x.arc(px, py, 5, 0, Math.PI * 2); x.fill(); });
    // 로드맵 한 줄
    x.fillStyle = '#1b2340'; x.font = `700 17px ${F}`; x.fillText('로드맵 브리핑', 810, 292 + 17);
    x.fillStyle = '#3d3a33'; x.font = `500 15px ${F}`;
    const all = wrapText(x, play.roadText || '', 316), lines = all.slice(0, 3);
    lines.forEach((ln, i) => x.fillText(ln + (i === 2 && all.length > 3 ? '…' : ''), 810, 336 + i * 21));
    x.fillStyle = '#6b6658'; x.font = `600 14px ${F}`; x.textAlign = 'center'; x.fillText('상상진학연구소', 570, H - 44); x.textAlign = 'left';
    return c;
  }
  async function resultImageModal(play) {
    if (stage.querySelector('.modal-wrap')) return;
    const wrap = h('div', { class: 'modal-wrap' });
    const modal = h('div', { class: 'modal img-modal' }, h('h2', null, '결과 이미지'), h('p', null, '그리는 중…'));
    wrap.append(modal);
    wrap.addEventListener('click', e => { if (e.target === wrap) wrap.remove(); });
    stage.append(wrap);
    const canvas = await drawResultCard(play);
    const url = canvas.toDataURL('image/png');
    const fname = `상담실의판결_제${play.epNo}화_${safeName(play.teacherName) || '결과'}_${ymd()}.png`;
    modal.innerHTML = '';
    modal.append(h('h2', null, '결과 이미지'),
      h('img', { class: 'result-img', src: url, alt: '결과 카드' }),
      h('p', { class: 'muted' }, '휴대폰에서 내려받기가 안 되면 이미지를 길게 눌러 저장하세요.'),
      h('div', { class: 'row', style: 'justify-content:flex-end' },
        h('button', { class: 'btn ghost', onclick: () => wrap.remove() }, '닫기'),
        h('button', { class: 'btn gold', onclick: () => canvas.toBlob(b => downloadBlob(b, fname), 'image/png') }, '이미지 내려받기')));
  }

  /* --- 입장 비밀번호 (정적 사이트용 간단 잠금) */
  function counselHash(pw) {
    let hsh = 2166136261;
    for (const ch of '상담실의판결|' + String(pw)) { hsh ^= ch.codePointAt(0); hsh = Math.imul(hsh, 16777619) >>> 0; }
    return 'h' + hsh.toString(16);
  }
  window.counselHash = counselHash;
  const NAME_RE = /^[가-힣]{2,6}$/;
  function needPassword() { return !!CFG.ACCESS_HASH && store.get('counsel-unlocked', '') !== CFG.ACCESS_HASH; }
  /* 입장: 비밀번호 + 선생님 실명. changeName이면 이름만 다시 받음 */
  function gateScreen(changeName) {
    newStage('bg_title');
    BGM.play('title');
    const askPw = needPassword();
    const input = h('input', { class: 'text', type: 'password', placeholder: '접속 비밀번호', autocomplete: 'off' });
    const nameIn = h('input', { class: 'text', maxlength: 6, placeholder: '실명 (예: 김지운)', autocomplete: 'name', value: changeName ? '' : (P.teacherName || '') });
    const err = h('p', { class: 'warn-line hidden' }, '');
    const fail = (msg, el) => { err.textContent = msg; err.classList.remove('hidden'); el.focus(); el.select && el.select(); };
    const enter = () => {
      if (askPw && counselHash(input.value.trim()) !== CFG.ACCESS_HASH) return fail('비밀번호가 맞지 않아요.', input);
      const nm = nameIn.value.replace(/\s/g, '');
      if (!NAME_RE.test(nm)) return fail('선생님 실명을 한글로 적어 주세요. (2~6글자, 별명·영문 안 돼요)', nameIn);
      if (askPw) store.set('counsel-unlocked', CFG.ACCESS_HASH);
      P.teacherName = nm;
      store.set('counsel-profile', P);
      logEvent('visit');
      titleScreen();
    };
    for (const el of [input, nameIn]) el.addEventListener('keydown', e => { if (e.key === 'Enter') enter(); });
    stage.append(h('div', { class: 'title-wrap' },
      h('div', { class: 'logo' }, '상담실의 판결'),
      h('div', { class: 'gate' },
        h('b', null, changeName ? '선생님 이름 바꾸기' : '상담시뮬레이션 연결하기'),
        h('p', null, askPw ? '안내받은 접속 비밀번호와 선생님 실명을 입력해 주세요.' : '기록에 남길 선생님 실명을 입력해 주세요.'),
        askPw ? h('div', { class: 'row', style: 'justify-content:center' }, input) : null,
        h('div', { class: 'row', style: 'justify-content:center' }, nameIn, h('button', { class: 'btn gold', onclick: enter }, '입장')),
        h('p', { class: 'muted', style: 'font-size:.7em;margin:.4em 0 0' }, '실명은 관리자만 봐요. 랭킹과 게시판에는 김*운처럼 가려져요.'),
        err,
        changeName ? h('button', { class: 'btn ghost', style: 'margin-top:.5em', onclick: titleScreen }, '취소') : null)),
      h('div', { class: 'credit' }, '상상진학연구소'));
    setTimeout(() => (askPw ? input : nameIn).focus(), 50);
  }

  /* ---------------------------------------------------- 시작 */
  if (needPassword() || !NAME_RE.test(P.teacherName || '')) gateScreen();
  else { logEvent('visit'); titleScreen(); }
})();
