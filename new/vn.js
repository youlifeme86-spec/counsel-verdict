/* =========================================================
   상담실의 판결 (새 버전) — 선택형 비주얼노벨 엔진
   흐름: 타이틀 → 코치 선택 → 상담 요청 문자 → 프로필 → 자료 조사(6개 중 4개)
        → 진단 미션 → 전략 선택 → 상담 1~4막(돌발·회복·휴회) → 결말
        → 속마음 → 4주 후 → 판결 → 선배 피드백 → 되감기
   숨은 수치 5개(신뢰·감정·이해·협력·휴회 의사)는 끝날 때만 보여 줍니다.
   ========================================================= */
(() => {
  'use strict';

  const CFG = window.GAME_CONFIG || {};
  const V2 = window.V2;
  const EP = V2.EP01;
  const ART = '../assets/v2/';
  const OLD = '../assets/';
  const SPEED = CFG.TEXT_SPEED || 22;
  const app = document.getElementById('app');
  const STAT_NAMES = { trust: '신뢰', emo: '감정', und: '이해', coop: '협력', quit: '휴회 의사' };

  /* ---------------------------------------------------- 도구 */
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const clone = o => JSON.parse(JSON.stringify(o));
  function h(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'html') e.innerHTML = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) {
      if (kid === null || kid === undefined || kid === false) continue;
      e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    }
    return e;
  }
  const img = (src, cls, alt) => h('img', { src, class: cls || '', alt: alt || '', draggable: 'false' });
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------------------------------------------------- 화면 배율 (클래식과 같은 방식) */
  let rotateDismissed = false;
  function fit() {
    const vv = window.visualViewport;
    const w = window.innerWidth, ht = vv ? Math.min(window.innerHeight, vv.height) : window.innerHeight;
    document.documentElement.style.setProperty('--u', Math.min(w / 1280, ht / 720).toFixed(4));
    document.documentElement.style.setProperty('--vh', ht + 'px');
    const phonePortrait = w < ht && Math.min(screen.width, screen.height) < 600 && w < 600;
    let tip = document.getElementById('rotate-tip');
    if (phonePortrait && !rotateDismissed) {
      if (!tip) {
        tip = h('div', { id: 'rotate-tip', html: '<div class="rt-box"><div class="rt-icon">📱↻</div><b>휴대폰을 가로로 돌려 주세요</b><p>상담 화면은 가로에 맞춰져 있어요.</p><button type="button">세로로 그냥 볼게요</button></div>' });
        tip.querySelector('button').onclick = () => { rotateDismissed = true; tip.remove(); };
        document.body.append(tip);
      }
    } else if (tip) tip.remove();
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', () => setTimeout(fit, 250));
  if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
  fit();

  /* ---------------------------------------------------- 배경음악 */
  const BGM = (() => {
    const FILES = { title: 'bgm_title', prep: 'bgm_prep', talk: 'bgm_testimony', crisis: 'bgm_crisis', sincere: 'bgm_sincere', ending: 'bgm_ending' };
    const VOL = typeof CFG.BGM_VOLUME === 'number' ? CFG.BGM_VOLUME : 0.35;
    let on = store.get('cv_bgm_v2', 'on') !== 'off', cur = null, curKey = null, want = null, unlocked = false;
    const cache = {};
    const btns = new Set();
    function el(k) { if (!cache[k]) { const a = new Audio(OLD + 'audio/' + FILES[k] + '.mp3'); a.loop = true; a.volume = VOL; cache[k] = a; } return cache[k]; }
    function refresh() {
      if (!on || !unlocked || !want) return;
      if (curKey === want && cur && !cur.paused) return;
      if (cur) cur.pause();
      cur = el(want); curKey = want;
      try { cur.currentTime = 0; } catch (e) {}
      const p = cur.play(); if (p && p.catch) p.catch(() => {});
    }
    function play(k) { want = k; refresh(); }
    const unlock = () => { unlocked = true; refresh(); };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    function label(b) { b.textContent = on ? '♪ 음악 켜짐' : '♪ 음악 꺼짐'; b.classList.toggle('off', !on); }
    function toggle(ev) {
      ev.stopPropagation(); on = !on; store.set('cv_bgm_v2', on ? 'on' : 'off');
      if (on) { unlocked = true; curKey = null; refresh(); } else if (cur) { cur.pause(); curKey = null; }
      btns.forEach(b => b.isConnected ? label(b) : btns.delete(b));
    }
    function button() { const b = h('button', { class: 'sound-btn', onclick: toggle }); label(b); btns.add(b); return b; }
    return { play, button };
  })();

  /* ---------------------------------------------------- 무대 */
  let stage;
  function newStage(bg, cls) {
    app.innerHTML = '';
    stage = h('div', { class: 'stage v2 ' + (cls || '') },
      h('div', { class: 'bgwrap' }, img(OLD + bg + '.png', 'bg')),
      BGM.button());
    app.append(stage);
    return stage;
  }
  function panel(title, ...kids) {
    const p = h('div', { class: 'panel v2-panel' }, title ? h('h2', null, title) : null, ...kids);
    stage.append(p);
    return p;
  }

  /* ---------------------------------------------------- 입장 확인 (클래식 입장 화면을 그대로 씀) */
  const prof = store.get('counsel-profile', {});
  const teacherName = prof.teacherName || '';
  const unlocked = !CFG.ACCESS_HASH || store.get('counsel-unlocked', '') === CFG.ACCESS_HASH;
  if (!unlocked || !/^[가-힣]{2,6}$/.test(teacherName)) {
    newStage('bg_title');
    stage.append(h('div', { class: 'title-wrap' },
      h('div', { class: 'logo' }, '상담실의 판결'),
      h('div', { class: 'gate' }, h('b', null, '먼저 입장해 주세요'),
        h('p', null, '처음 화면에서 접속 비밀번호와 선생님 실명을 넣으면 새 버전도 열려요.'),
        h('a', { class: 'btn gold', href: '../', style: 'text-decoration:none;display:inline-block' }, '처음 화면으로'))));
    return;
  }

  /* ---------------------------------------------------- 한 판 상태 */
  let G = null;        // 지금 판
  let FIRST = null;    // 되감기 전 원래 결과
  const P = { coach: store.get('cv2-coach', 'daon') };

  function newGame() {
    G = {
      coach: P.coach,
      stats: clone(EP.start),
      flags: {}, path: [], traps: [], docs: [], hints: 0, hintsUsed: 0,
      strategy: null, empStreak: 0, daonFired: false, recUsed: false, quitShown: false,
      snaps: {}, rewind: false, log: []
    };
  }
  const C = () => V2.COACHES[G.coach];

  function applyFx(fx, why) {
    for (const [k, v] of Object.entries(fx || {})) {
      G.stats[k] = clamp(G.stats[k] + v, 0, 100);
      if (v) G.log.push({ why, k, v });
    }
  }

  /* =========================================================
     1. 타이틀
     ========================================================= */
  function titleScreen() {
    newStage('bg_title');
    BGM.play('title');
    const rec = store.get('cv2-records', []);
    const seen = new Set(rec.map(r => r.ending));
    stage.append(h('div', { class: 'title-wrap' },
      h('div', { class: 'logo' }, '상담실의 판결'),
      h('div', { class: 'logo-sub' }, '새 버전 · EP.01 체험'),
      h('div', { class: 'row' },
        h('button', { class: 'btn gold big', onclick: coachScreen }, '시작하기'),
        h('button', { class: 'btn ghost big', onclick: endingBook }, `결말 도감 ${[...seen].filter(k => V2.ENDINGS[k]).length}/${Object.keys(V2.ENDINGS).length}`)),
      h('div', { class: 'row' },
        h('a', { class: 'btn ghost', href: '../', style: 'text-decoration:none' }, '← 클래식 모드')),
      h('div', { class: 'who-line' }, `${teacherName} 선생님`)),
      h('div', { class: 'credit' }, '상상진학연구소'));
  }

  function endingBook() {
    newStage('bg_title');
    const rec = store.get('cv2-records', []);
    const best = {};
    for (const r of rec) if (!best[r.ending] || best[r.ending].score < r.score) best[r.ending] = r;
    const grid = h('div', { class: 'book' });
    for (const [k, e] of Object.entries(V2.ENDINGS)) {
      const got = best[k];
      grid.append(h('div', { class: 'book-card ' + (got ? 'got ' + e.tone : 'none') },
        h('b', null, k), h('span', null, got || !e.hidden ? e.title : '???'),
        h('small', null, got ? `${e.result} · 최고 ${got.score}점` : (e.hidden ? '숨은 결말' : '아직 못 봤어요'))));
    }
    panel('결말 도감 · EP.01', h('p', { class: 'muted' }, '같은 상담도 고르는 말에 따라 결말이 달라져요. 숨은 결말 2개도 찾아보세요.'), grid,
      h('div', { class: 'row', style: 'justify-content:flex-end;margin-top:1em' }, h('button', { class: 'btn', onclick: titleScreen }, '돌아가기')));
  }

  /* =========================================================
     2. 코치 선택
     ========================================================= */
  function coachScreen() {
    newStage('bg_title');
    BGM.play('prep');
    const cards = h('div', { class: 'coach4' });
    function draw() {
      cards.innerHTML = '';
      for (const [id, c] of Object.entries(V2.COACHES)) {
        cards.append(h('button', { class: 'coach4-card' + (P.coach === id ? ' on' : ''), style: `--c:${c.color}`, onclick: () => { P.coach = id; store.set('cv2-coach', id); draw(); } },
          img(ART + `coach_${id}_${P.coach === id ? 'confident' : 'normal'}.png`, 'coach4-img'),
          h('b', null, `${c.name} · ${c.type}`),
          h('small', null, c.desc),
          h('div', { class: 'coach4-fx good' }, '＋ ', c.bonus),
          h('div', { class: 'coach4-fx bad' }, '！ ', c.pitfall)));
      }
    }
    draw();
    panel('상담할 코치 고르기', h('p', null, '코치마다 잘 통하는 말과 빠지기 쉬운 실수가 달라요.'), cards,
      h('div', { class: 'row', style: 'justify-content:space-between' },
        h('button', { class: 'btn ghost', onclick: titleScreen }, '← 처음으로'),
        h('button', { class: 'btn gold big', onclick: () => { newGame(); requestScreen(); } }, '이 코치로 상담 시작')));
  }

  /* =========================================================
     3. 상담 요청 문자 → 프로필
     ========================================================= */
  function requestScreen() {
    newStage('bg_desk');
    BGM.play('prep');
    const phone = h('div', { class: 'phone' },
      h('div', { class: 'phone-top' }, '최지우 어머님'),
      h('div', { class: 'phone-body' }, h('div', { class: 'bubble in' }, EP.request), h('div', { class: 'phone-time' }, '오후 5:12')));
    stage.append(h('div', { class: 'req-wrap' },
      h('div', { class: 'ep-tag' }, `EP.0${EP.no}`), h('div', { class: 'ep-title' }, EP.title), phone,
      h('button', { class: 'btn gold big', onclick: profileScreen }, '상담 준비하기')));
  }

  function profileScreen() {
    newStage('bg_desk');
    const t = h('table', { class: 'v2-table' }, EP.profile.map(([k, v]) => h('tr', null, h('th', null, k), h('td', null, v))));
    panel('지우 프로필',
      h('div', { class: 'prof-row' },
        h('div', { class: 'prof-pics' }, img(ART + EP.student.art + '_sulky.png', 'prof-img'), img(ART + EP.parent.art + '_normal.png', 'prof-img')),
        t),
      h('div', { class: 'row', style: 'justify-content:flex-end;margin-top:.8em' }, h('button', { class: 'btn gold', onclick: docsScreen }, '자료 조사하러 가기 →')));
  }

  /* =========================================================
     4. 자료 조사 (6개 중 4개)
     ========================================================= */
  function docsScreen() {
    newStage('bg_desk');
    const grid = h('div', { class: 'docs' });
    const info = h('div', { class: 'doc-info' }, h('p', { class: 'muted' }, '자료를 눌러 열어 보세요. 상담 시간이 빠듯해서 4개만 볼 수 있어요.'));
    const count = h('b', null);
    const go = h('button', { class: 'btn gold', onclick: diagScreen }, '진단하러 가기 →');
    function draw() {
      grid.innerHTML = '';
      count.textContent = `열어 본 자료 ${G.docs.length}/${EP.pickMax}`;
      for (const d of EP.docs) {
        const opened = G.docs.includes(d.id);
        const full = G.docs.length >= EP.pickMax && !opened;
        grid.append(h('button', { class: 'doc' + (opened ? ' on' : '') + (full ? ' off' : ''), disabled: full, onclick: () => open(d) },
          img(ART + d.icon + '.png', 'doc-icon'), h('b', null, d.name), opened ? h('small', null, '✓ 봤어요') : null));
      }
      go.disabled = G.docs.length === 0;
    }
    function open(d) {
      if (!G.docs.includes(d.id)) G.docs.push(d.id);
      info.innerHTML = '';
      info.append(h('div', { class: 'doc-open' }, img(ART + d.icon + '.png', 'doc-icon big'),
        h('div', null, h('h3', null, d.name), h('p', null, d.see), h('p', { class: 'clue' }, '🔎 ', d.clue))));
      if (G.docs.includes('exam') && G.docs.includes('print'))
        info.append(h('p', { class: 'combo' }, '✨ 콤보: 시험지 + 학교 프린트 → "시험 유형이 프린트와 같다"를 근거로 쓸 수 있어요.'));
      draw();
    }
    draw();
    panel('상담 전 자료 조사', h('div', { class: 'row' }, count, h('span', { class: 'spacer' }), go), h('div', { class: 'docs-row' }, grid, info));
  }

  /* =========================================================
     5. 진단 미션 → 6. 전략 선택
     ========================================================= */
  function diagScreen() {
    newStage('bg_desk');
    const ans = EP.diag.map(() => null);
    const box = h('div', { class: 'diag' });
    const go = h('button', { class: 'btn gold', disabled: true, onclick: () => {
      G.hints = ans.filter((a, i) => a === EP.diag[i].a).length;
      const res = h('div', { class: 'diag-res' }, h('b', null, `${G.hints}개 맞혔어요. 상담 중 힌트 ${G.hints}번을 쓸 수 있어요.`),
        EP.diag.map((d, i) => h('p', { class: ans[i] === d.a ? 'ok' : 'ng' }, `${ans[i] === d.a ? '○' : '×'} ${d.q} → ${d.opts[d.a]}`)),
        h('button', { class: 'btn gold', onclick: strategyScreen }, '전략 고르기 →'));
      box.replaceWith(res); go.remove();
    } }, '진단 확정');
    EP.diag.forEach((d, i) => {
      const row = h('div', { class: 'diag-q' }, h('b', null, `${i + 1}. ${d.q}`));
      const opts = h('div', { class: 'row' });
      d.opts.forEach((o, j) => opts.append(h('button', { class: 'chip', onclick: e => {
        ans[i] = j; opts.querySelectorAll('.chip').forEach(c => c.classList.remove('on')); e.currentTarget.classList.add('on');
        go.disabled = ans.includes(null);
      } }, o)));
      row.append(opts); box.append(row);
    });
    panel('진단 미션', h('p', { class: 'muted' }, '조사한 자료로 답해 보세요. 맞힌 개수만큼 상담 중 힌트를 쓸 수 있어요.'), box, h('div', { class: 'row', style: 'justify-content:flex-end' }, go));
  }

  function strategyScreen() {
    newStage('bg_desk');
    const list = h('div', { class: 'strats' });
    for (const s of EP.strategies) list.append(h('button', { class: 'strat', onclick: () => { G.strategy = s.id; enterScreen(); } },
      h('b', null, s.name), h('span', null, s.desc), h('small', null, s.fx)));
    panel('어떻게 시작할까요?', h('p', null, '첫 말을 어떤 방향으로 열지 정해요. 상담 중에 효과가 조금씩 붙어요.'), list);
  }

  /* =========================================================
     7. 상담 (대화 무대)
     ========================================================= */
  let parentImg, coachImg, box, nameTag, textEl, choiceWrap, eventTag;
  function talkStage() {
    newStage('bg_office', 'talk');
    BGM.play('talk');
    coachImg = img(ART + `coach_${G.coach}_normal.png`, 'v2-coach');
    parentImg = img(ART + EP.parent.art + '_angry.png', 'v2-parent');
    eventTag = h('div', { class: 'event-tag hidden' });
    nameTag = h('div', { class: 'name-tag' });
    textEl = h('div', { class: 'say-text' });
    box = h('div', { class: 'say-box' }, nameTag, textEl, h('div', { class: 'say-next' }, '▼'));
    choiceWrap = h('div', { class: 'choices' });
    const hintBtn = h('div', { class: 'hud' }, h('span', null, `${C().name} 코치`), h('span', { id: 'hint-left' }, `💡 힌트 ${G.hints - G.hintsUsed}`));
    stage.append(h('div', { class: 'call-bar' }, '📞 통화 중 · 최지우 어머님'), coachImg, parentImg, eventTag, hintBtn, choiceWrap, box);
  }
  function face(f) {
    const m = { angry: 'angry', relief: 'relief', normal: 'normal', worried: 'normal' };
    parentImg.src = ART + EP.parent.art + '_' + (m[f] || 'normal') + '.png';
  }
  function coachFace(f) { coachImg.src = ART + `coach_${G.coach}_${f}.png`; }

  // 한 줄 말하기: 클릭하면 끝까지, 한 번 더 누르면 다음
  function say(who, text) {
    return new Promise(res => {
      box.classList.toggle('coach', who === 'coach');
      box.classList.toggle('sys', who === 'sys');
      nameTag.textContent = who === 'coach' ? `${C().name} 코치` : who === 'sys' ? '' : EP.parent.name;
      nameTag.style.display = who === 'sys' ? 'none' : '';
      textEl.textContent = '';
      let i = 0, done = false;
      const tick = setInterval(() => {
        i++; textEl.textContent = text.slice(0, i);
        if (i >= text.length) { clearInterval(tick); done = true; }
      }, SPEED);
      const next = e => {
        if (e && e.target.closest && e.target.closest('.sound-btn')) return;
        if (!done) { clearInterval(tick); textEl.textContent = text; done = true; return; }
        stage.removeEventListener('click', next); window.removeEventListener('keydown', key);
        res();
      };
      const key = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } };
      setTimeout(() => { stage.addEventListener('click', next); window.addEventListener('keydown', key); }, 60);
    });
  }

  function choose(sc) {
    return new Promise(res => {
      choiceWrap.innerHTML = '';
      const btns = [];
      for (const c of sc.choices) {
        const miss = (c.need || []).filter(n => !G.docs.includes(n));
        const b = h('button', { class: 'choice', disabled: miss.length > 0, onclick: e => { e.stopPropagation(); choiceWrap.innerHTML = ''; res(c); } },
          img(ART + c.icon + '.png', 'choice-icon'),
          h('span', null, h('b', null, c.label), miss.length ? h('small', null, `🔒 ${miss.map(n => EP.docs.find(d => d.id === n).name).join(' + ')} 조사가 필요해요`) : h('small', null, '“' + c.say.slice(0, 34) + (c.say.length > 34 ? '…”' : '”'))));
        b._id = c.id; btns.push(b); choiceWrap.append(b);
      }
      const left = G.hints - G.hintsUsed;
      if (left > 0) choiceWrap.append(h('button', { class: 'hint-btn', onclick: e => {
        e.stopPropagation(); G.hintsUsed++;
        const tgt = btns.find(b => b._id === sc.best);
        if (tgt && !tgt.disabled) tgt.classList.add('hinted');
        else e.currentTarget.after(h('div', { class: 'hint-note' }, '가장 좋은 말은 조사하지 않은 자료가 필요해요. 열린 것 중에서 골라 보세요.'));
        e.currentTarget.remove();
        const hl = document.getElementById('hint-left'); if (hl) hl.textContent = `💡 힌트 ${G.hints - G.hintsUsed}`;
      } }, `💡 힌트 쓰기 (${left})`));
    });
  }

  // 코치 보너스·함정, 전략 효과
  function coachEffects(c, sc) {
    const co = C();
    if (c.tag && c.tag === co.bonusTag) applyFx(co.bonusFx, `${co.name} 코치 보너스`);
    if (G.coach === 'hangyeol' && c.id === '1B') applyFx({ emo: -5 }, '한결: 1막 자료 먼저');
    if (G.coach === 'saebom' && c.tag === 'delay') applyFx({ trust: -5 }, '새봄: 미루는 말');
    if (G.strategy === 'sorry' && sc.act === 1) applyFx({ emo: 5 }, '전략: 사과 먼저');
    if (G.strategy === 'data' && sc.act === 1) applyFx({ emo: -5 }, '전략: 자료 먼저');
    if (G.strategy === 'data' && sc.act === 4) applyFx({ und: 5 }, '전략: 자료 먼저');
    if (G.strategy === 'plan' && sc.act === 2) applyFx({ trust: -5 }, '전략: 계획 먼저');
    if (G.strategy === 'plan' && sc.act === 5) applyFx({ coop: 5 }, '전략: 계획 먼저');
    G.empStreak = c.tag === 'emp' ? G.empStreak + 1 : 0;
  }

  function snapshot(act) {
    if (G.snaps[act]) return;
    const { snaps, ...rest } = G;
    G.snaps[act] = clone(rest);
  }

  async function runFrom(id) {
    while (id && id !== 'END') {
      if (id === 'R') { id = G.stats.emo < 30 && !G.recUsed ? 'REC' : 'A3'; continue; }
      if (id === 'H') { id = G.stats.quit >= 70 ? 'QUIT' : 'END'; continue; }
      const sc = EP.scenes[id];
      if (['A1', 'A2', 'X', 'A3', 'A4'].includes(id)) snapshot(id);
      if (sc.event) { eventTag.textContent = '⚡ ' + sc.event; eventTag.classList.remove('hidden'); BGM.play(id === 'QUIT' || id === 'X' ? 'crisis' : 'talk'); }
      else eventTag.classList.add('hidden');
      if (id === 'REC') G.recUsed = true;
      if (id === 'QUIT') G.quitShown = true;
      face(sc.face);
      if (sc.auto) {
        if (sc.say) { coachFace('normal'); await say('coach', sc.say); }
        if (sc.line) { face(sc.face); await say('parent', sc.line); }
        applyFx(sc.fx, id);
        id = sc.next; continue;
      }
      if (sc.line) await say('parent', sc.line);
      const c = await choose(sc);
      G.path.push(c.id);
      if (c.trap) G.traps.push(c.trap);
      if (c.flag) G.flags[c.flag] = true;
      applyFx(c.fx, c.id);
      coachEffects(c, sc);
      coachFace(c.trap ? 'worried' : 'confident');
      await say('coach', c.say);
      face(c.reply[0]);
      await say('parent', c.reply[1]);
      coachFace('normal');
      // 다온: 공감 3연속이면 돌발
      if (G.coach === 'daon' && G.empStreak >= 3 && !G.daonFired) {
        G.daonFired = true; face('angry'); applyFx({ trust: -5 }, '다온: 공감만 3연속');
        await say('parent', '선생님, 위로는 됐고요. 그래서 어떻게 하실 건데요?');
      }
      // 도현: '계획 먼저' 전략이면 원인을 찾기 전(2막)에 돌발
      if (G.coach === 'dohyun' && G.strategy === 'plan' && sc === EP.scenes.A2 && !G.flags.dohyunFired) {
        G.flags.dohyunFired = true; face('angry'); applyFx({ emo: -5 }, '도현: 원인 전에 계획');
        await say('parent', '아직 원인도 모르는데 계획부터 말씀하시는 거예요?');
      }
      id = c.next;
    }
    return finish();
  }

  /* =========================================================
     8. 결말 판정 (기획서 5단계 순서 그대로)
     ========================================================= */
  function decideEnding() {
    const p = new Set(G.path), f = G.flags, s = G.stats;
    const perfect = ['1A', 'a', '2A', 'X1', '3A', '3D', '4A', '4D', '4F'].every(x => p.has(x)) && !G.quitShown;
    if (perfect) return '08';
    if (f.talk && f.note && f.okay && f.gap3 && !f.H3) return '10';
    if (f.H3) return f.back ? '16' : '17';
    if (f.H1 && s.quit >= 70) return '17';
    if (f.promise) return '11';
    if (s.emo < 40) return '04';
    if (f.H2 || s.trust < 70) return '03';
    if (f.talk) return '23';
    if (f.expect && G.path.includes('4C')) return '09';
    return '01';
  }

  function verdict() {
    const p = new Set(G.path), traps = G.traps;
    const kid = traps.filter(t => t === '아이 탓').length;
    const items = [
      ['경청 먼저', p.has('1A') ? 10 : p.has('1C') ? 3 : 0],
      ['사과 시점', p.has('2A') ? 10 : G.flags.rec ? 5 : 0],
      ['숫자로 말하기', p.has('2A') ? 10 : 0],
      ['자료 순서', p.has('1B') ? 4 : (p.has('3A') || p.has('3D')) ? 10 : 6],
      ['아이 탓 피하기', kid === 0 ? 10 : kid === 1 ? 5 : 0],
      ['돌발 대응', p.has('X1') ? 10 : p.has('X3') ? 4 : 0],
      ['원인 짚기', p.has('3A') && p.has('3D') ? 10 : (p.has('3A') || p.has('3D')) ? 5 : 0],
      ['계획 구체성', p.has('4A') ? 10 : p.has('4C') ? 6 : 0],
      ['학부모 역할 크기', p.has('4F') ? 10 : p.has('4H') ? 5 : 0],
      ['약속 수위', p.has('4D') ? 10 : 0]
    ];
    const score = items.reduce((a, [, v]) => a + v, 0);
    const grade = score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 60 ? 'B' : 'C';
    return { items, score, grade };
  }

  function fourWeeks(end) {
    const p = new Set(G.path);
    if (end === '16' || end === '17') return {
      rate: '휴회 중', acc: '-', face: 'normal',
      line: end === '16' ? '선생님, 정리해 주신 자료 지우랑 같이 봤어요. 기말 끝나고 다시 연락드릴게요.' : '선생님, 정리해 주신 자료 지우랑 같이 봤어요. 감사했어요.'
    };
    if (G.flags.promise) return { rate: '38% → 60%', acc: '30% → 65%', face: 'angry', line: '단원평가 58점이에요. 70점 된다고 하셨잖아요.', fx: { trust: -15 } };
    if (p.has('4A') && p.has('4F')) return { rate: '38% → 65%', acc: '30% → 72%', face: 'relief', line: '문자 받는 게 습관이 됐어요. 지우도 요즘은 먼저 얘기해요.', fx: { trust: 10 } };
    if (p.has('4A')) return { rate: '38% → 52%', acc: '30% → 55%', face: 'normal', line: '조금 나아졌네요.', fx: {} };
    if (p.has('4B')) return { rate: '38% → 45%', acc: '30% → 40%', face: 'angry', line: '달라진 게 없는 것 같아요.', fx: { quit: 20 } };
    return { rate: '38% → 48%', acc: '30% → 45%', face: 'normal', line: '조금은 하는 것 같은데, 잘 모르겠어요.', fx: {} };
  }

  async function finish() {
    const end = decideEnding();
    const e = V2.ENDINGS[end];
    const [f, line] = EP.endLine[end];
    BGM.play('ending');
    eventTag.textContent = (e.hidden ? '🌟 숨은 결말 ' : '결말 ') + end; eventTag.classList.remove('hidden');
    face(f);
    await say('parent', line);
    G.ending = end;
    G.verdict = verdict();
    endingCard(end);
  }

  function endingCard(end) {
    const e = V2.ENDINGS[end];
    const card = h('div', { class: 'end-card ' + e.tone },
      h('small', null, e.hidden ? '숨은 결말' : '결말'), h('b', null, `${end} · ${e.title}`), h('span', null, e.result),
      h('button', { class: 'btn gold', onclick: innerScreen }, '속마음 보기 →'));
    stage.append(h('div', { class: 'modal-wrap' }, card));
  }

  /* =========================================================
     9. 속마음 → 4주 후 → 판결 → 선배 → 되감기
     ========================================================= */
  function innerScreen() {
    newStage('bg_office');
    BGM.play('sincere');
    const rows = EP.inner.map(([who, t]) => h('div', { class: 'inner' },
      img(ART + (who === '지우' ? EP.student.art + '_sulky' : EP.parent.art + '_normal') + '.png', 'inner-img'),
      h('div', null, h('b', null, who + '의 속마음'), h('p', null, t))));
    panel('그날 밤, 두 사람의 속마음', ...rows, h('div', { class: 'row', style: 'justify-content:flex-end' }, h('button', { class: 'btn gold', onclick: weeksScreen }, '4주 후 →')));
  }

  function weeksScreen() {
    newStage('bg_desk');
    const w = fourWeeks(G.ending);
    if (!G.w4Applied) { applyFx(w.fx, '4주 후'); G.w4Applied = true; }
    const plan = (G.path.includes('4A') && G.ending !== '16' && G.ending !== '17')
      ? h('table', { class: 'v2-table small' }, h('tr', null, ['주', '목표', '학부모 역할', '선생님 연락'].map(t => h('th', null, t))),
        EP.plan4w.map(r => h('tr', null, r.map(c => h('td', null, c))))) : null;
    panel('4주 후',
      h('div', { class: 'w4' },
        img(ART + EP.parent.art + '_' + (w.face === 'angry' ? 'angry' : w.face === 'relief' ? 'relief' : 'normal') + '.png', 'w4-img'),
        h('div', null,
          h('div', { class: 'w4-nums' }, h('div', null, h('small', null, '숙제 달성률'), h('b', null, w.rate)), h('div', null, h('small', null, '막힌 단원 정답률'), h('b', null, w.acc))),
          h('p', { class: 'w4-line' }, '“' + w.line + '”'),
          G.path.includes('4A') ? h('p', { class: 'muted' }, '📱 한 줄 문자 예: ' + EP.sms) : null)),
      plan,
      h('div', { class: 'row', style: 'justify-content:flex-end' }, h('button', { class: 'btn gold', onclick: verdictScreen }, '판결 보기 →')));
  }

  function bars() {
    return h('div', { class: 'bars' }, Object.entries(STAT_NAMES).map(([k, n]) => {
      const v = G.stats[k];
      const bad = k === 'quit' ? v >= 70 : v < 40;
      return h('div', { class: 'bar-row' }, h('span', null, n), h('div', { class: 'bar' }, h('i', { class: bad ? 'bad' : '', style: `width:${v}%` })), h('b', null, v));
    }));
  }

  function verdictScreen() {
    newStage('bg_title');
    const v = G.verdict, e = V2.ENDINGS[G.ending];
    if (!G.rewind && !G.saved) {
      G.saved = true;
      const rec = store.get('cv2-records', []);
      rec.push({ t: Date.now(), ep: 1, coach: G.coach, ending: G.ending, score: v.score, grade: v.grade });
      store.set('cv2-records', rec.slice(-200));
      FIRST = { ending: G.ending, score: v.score, grade: v.grade, path: G.path.slice(), stats: clone(G.stats), snaps: G.snaps };
    }
    const tbl = h('table', { class: 'v2-table small' }, v.items.map(([n, s], i) => h('tr', null, h('td', null, `${i + 1}. ${n}`), h('td', { class: 'sc' + (s === 10 ? ' full' : s === 0 ? ' zero' : '') }, `${s}/10`))));
    const traps = [...new Set(G.traps)];
    panel(G.rewind ? '판결 (되감기 · 기록 안 됨)' : '판결',
      h('div', { class: 'verdict' },
        h('div', { class: 'grade g' + v.grade }, v.grade, h('small', null, `${v.score}점`)),
        h('div', { class: 'v-mid' }, tbl),
        h('div', { class: 'v-side' },
          h('h3', null, '운영 결과'), h('p', null, `${G.ending} ${e.title} · ${e.result}`),
          h('h3', null, '숨은 수치'), bars(),
          traps.length ? [h('h3', null, '빠진 함정'), h('p', { class: 'traps' }, traps.join(' · '))] : null)),
      h('div', { class: 'row', style: 'justify-content:flex-end' }, h('button', { class: 'btn gold', onclick: mentorScreen }, '선배와 이야기하기 →')));
  }

  async function mentorScreen() {
    newStage('bg_office', 'talk');
    BGM.play('sincere');
    const mentor = img(OLD + 'mentor_normal.png', 'v2-parent mentor');
    coachImg = img(ART + `coach_${G.coach}_normal.png`, 'v2-coach');
    nameTag = h('div', { class: 'name-tag' }); textEl = h('div', { class: 'say-text' });
    box = h('div', { class: 'say-box' }, nameTag, textEl, h('div', { class: 'say-next' }, '▼'));
    stage.append(coachImg, mentor, box);
    for (const [who, t] of EP.mentor) {
      box.classList.toggle('coach', who === '나');
      nameTag.textContent = who === '나' ? `${C().name} 코치 (나)` : '윤서진 선배';
      await sayRaw(t);
    }
    afterScreen();
  }
  function sayRaw(text) {
    return new Promise(res => {
      textEl.textContent = ''; let i = 0, done = false;
      const tick = setInterval(() => { i++; textEl.textContent = text.slice(0, i); if (i >= text.length) { clearInterval(tick); done = true; } }, SPEED);
      const next = e => {
        if (e && e.target.closest && e.target.closest('.sound-btn')) return;
        if (!done) { clearInterval(tick); textEl.textContent = text; done = true; return; }
        stage.removeEventListener('click', next); res();
      };
      setTimeout(() => stage.addEventListener('click', next), 60);
    });
  }

  function afterScreen() {
    newStage('bg_title');
    const acts = [['A1', '1막 · 경청'], ['A2', '2막 · 사실 확인'], ['X', '돌발 사건'], ['A3', '3막 · 원인 찾기'], ['A4', '4막 · 계획']];
    const base = FIRST || { snaps: G.snaps };
    panel('이 화의 교훈',
      h('p', { class: 'lesson' }, EP.lesson),
      G.rewind && FIRST ? compare() : null,
      h('h3', null, '⏪ 되감기 · 한 막을 골라 다시 해 보기 (기록에는 남지 않아요)'),
      h('div', { class: 'row' }, acts.filter(([id]) => base.snaps[id]).map(([id, n]) => h('button', { class: 'btn ghost', onclick: () => rewindFrom(id) }, n))),
      h('div', { class: 'row', style: 'justify-content:flex-end;margin-top:1em' },
        h('button', { class: 'btn ghost', onclick: endingBook }, '결말 도감'),
        h('button', { class: 'btn', onclick: () => { FIRST = null; coachScreen(); } }, '처음부터 다시'),
        h('button', { class: 'btn gold', onclick: titleScreen }, '타이틀로')));
  }

  function compare() {
    const e1 = V2.ENDINGS[FIRST.ending], e2 = V2.ENDINGS[G.ending];
    const diff = Object.keys(STAT_NAMES).map(k => {
      const d = G.stats[k] - FIRST.stats[k];
      return d ? `${STAT_NAMES[k]} ${d > 0 ? '+' : ''}${d}` : null;
    }).filter(Boolean).join(' · ') || '수치 차이 없음';
    return h('div', { class: 'compare' },
      h('div', null, h('small', null, '처음 고른 길'), h('b', null, `${FIRST.ending} ${e1.title}`), h('span', null, `${FIRST.grade} · ${FIRST.score}점`)),
      h('div', { class: 'cmp-arrow' }, '→'),
      h('div', null, h('small', null, '되감기한 길'), h('b', null, `${G.ending} ${e2.title}`), h('span', null, `${G.verdict.grade} · ${G.verdict.score}점`)),
      h('p', { class: 'muted', style: 'flex-basis:100%' }, '처음과 비교한 숨은 수치: ' + diff));
  }

  function rewindFrom(id) {
    G = Object.assign(clone(FIRST.snaps[id]), { snaps: {}, rewind: true, saved: false, w4Applied: false });
    talkStage();
    runFrom(id);
  }

  /* ---------------------------------------------------- 입장 연출 → 상담 시작 */
  async function enterScreen() {
    talkStage();
    face('angry');
    await say('sys', '저녁 8시. 휴대폰 화면에 "지우 어머님"이 떠요. 뒤에서 버스 안내 방송이 들려요.');
    runFrom('A1');
  }

  titleScreen();
})();
