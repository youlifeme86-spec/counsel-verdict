/* 안내센터 문의 · 오류 제보 · 아이디어 */
(() => {
  const CFG = window.GAME_CONFIG || {};
  const EPS = window.EPISODES || {};
  const $ = id => document.getElementById(id);
  const NAME_RE = /^[가-힣]{2,6}$/;
  let kind = '문의', rating = 0;
  let prof = {};
  try { prof = JSON.parse(localStorage.getItem('counsel-profile') || '{}') || {}; } catch (e) {}
  $('teacher').value = prof.teacherName || '';
  $('coach').value = prof.coachName || '';

  Object.keys(EPS).sort((a, b) => EPS[a].no - EPS[b].no).forEach(k => {
    const o = document.createElement('option'); o.value = k; o.textContent = `제${EPS[k].no}화 ${EPS[k].title}`; $('case').append(o);
  });

  const PH = { '문의': '궁금한 점을 적어 주세요.', '오류 제보': '어느 화면에서, 무엇을 눌렀을 때, 어떻게 됐는지 적어 주세요. (기기: 휴대폰/PC)', '아이디어': '이런 게 있으면 좋겠어요! 별점도 함께 남겨 주세요.' };
  function drawKind() {
    document.querySelectorAll('#kinds button').forEach(b => b.classList.toggle('on', b.dataset.k === kind));
    $('content').placeholder = PH[kind];
    $('coachReq').style.visibility = kind === '문의' ? 'visible' : 'hidden';
    $('ratingRow').style.display = kind === '아이디어' ? '' : 'none';
  }
  document.querySelectorAll('#kinds button').forEach(b => b.onclick = () => { kind = b.dataset.k; drawKind(); });
  for (let i = 1; i <= 5; i++) {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = '★'; b.title = i + '점';
    b.onclick = () => { rating = i; [...$('stars').children].forEach((x, j) => x.classList.toggle('on', j < i)); };
    $('stars').append(b);
  }
  drawKind();

  const msg = (t, ok) => { $('msg').textContent = t; $('msg').className = 'msg ' + (ok ? 'ok' : 'err'); };
  $('send').onclick = async () => {
    const teacher = $('teacher').value.replace(/\s/g, '');
    const coach = $('coach').value.trim();
    const content = $('content').value.trim();
    if (!NAME_RE.test(teacher)) { $('teacher').focus(); return msg('선생님 실명을 한글 2~6글자로 적어 주세요.'); }
    if (kind === '문의' && !coach) { $('coach').focus(); return msg('문의에는 코치 이름이 꼭 필요해요.'); }
    if (!content) { $('content').focus(); return msg('내용을 적어 주세요.'); }
    if (!CFG.APPS_SCRIPT_URL) return msg('지금은 보낼 수 없어요. 관리자에게 알려 주세요.');
    $('send').disabled = true;
    const body = {
      token: CFG.TOKEN || '', type: 'inquiry', id: 'q' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      kind, teacherName: teacher, coachName: coach, caseKey: $('case').value, rating: kind === '아이디어' ? rating : 0,
      title: $('title').value.trim(), content, device: /Mobi/i.test(navigator.userAgent) ? '모바일' : 'PC'
    };
    try {
      await fetch(CFG.APPS_SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });
      prof.teacherName = prof.teacherName || teacher; prof.coachName = prof.coachName || coach;
      msg(`보냈어요! 관리자가 확인하면 아래 "내 문의 내역"에서 답변을 볼 수 있어요.`, true);
      $('title').value = ''; $('content').value = '';
      setTimeout(loadMine, 1500);
    } catch (e) { msg('보내지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.'); }
    $('send').disabled = false;
  };

  function esc(t) { return String(t || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
  const fmt = t => { const d = new Date(t); return isNaN(d) ? '' : `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
  async function loadMine() {
    const name = $('teacher').value.replace(/\s/g, ''), coach = $('coach').value.trim();
    const box = $('mine');
    if (!NAME_RE.test(name) || !coach) { box.innerHTML = '<p class="msg err">선생님 실명과 코치 이름을 위 칸에 적어 주세요.</p>'; return; }
    box.innerHTML = '<p>불러오는 중…</p>';
    try {
      const j = await fetch(`${CFG.APPS_SCRIPT_URL}?action=myInquiries&token=${encodeURIComponent(CFG.TOKEN || '')}&name=${encodeURIComponent(name)}&coach=${encodeURIComponent(coach)}`).then(r => r.json());
      if (!j.ok) throw new Error(j.error);
      if (!j.rows.length) { box.innerHTML = '<p>아직 남긴 글이 없어요.</p>'; return; }
      box.innerHTML = j.rows.map(r => {
        const st = r.status || '접수';
        const cls = st === '처리 완료' ? 's2' : st === '확인 중' ? 's1' : '';
        const ep = EPS[r.caseKey] ? ` · 제${EPS[r.caseKey].no}화` : '';
        return `<div class="inq"><div class="meta"><b>${esc(r.kind)}</b> · ${fmt(r.time)}${ep}${+r.rating ? ' · ' + '★'.repeat(+r.rating) : ''} <span class="st ${cls}">${esc(st)}</span></div>
          ${r.title ? `<b>${esc(r.title)}</b>` : ''}<div style="white-space:pre-wrap">${esc(r.content)}</div>
          ${r.answer ? `<div class="ans"><b>관리자 답변</b> <span class="meta">${fmt(r.answeredAt)}</span><div style="white-space:pre-wrap">${esc(r.answer)}</div></div>` : ''}</div>`;
      }).join('');
    } catch (e) { box.innerHTML = '<p class="msg err">불러오지 못했어요. 잠시 뒤 다시 눌러 주세요.</p>'; }
  }
  $('load').onclick = loadMine;
})();
