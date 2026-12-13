#!/usr/bin/env python3
"""상담실의 판결 선생님 안내 페이지(support/) 생성기. 같은 머리·꼬리를 여러 페이지에 붙인다."""
import json, os, subprocess, sys, html

ROOT = sys.argv[1]
OUT = os.path.join(ROOT, 'support')
os.makedirs(OUT, exist_ok=True)

eps = json.loads(subprocess.check_output(['node', '-e', """
const vm=require('vm'),fs=require('fs');const c={window:{}};vm.createContext(c);
vm.runInContext(fs.readFileSync(process.argv[1],'utf8'),c);
const E=c.window.EPISODES;console.log(JSON.stringify(Object.keys(E).map(k=>({k,no:E[k].no,title:E[k].title,result:E[k].result,parent:E[k].parent,summary:E[k].summary}))));
""", os.path.join(ROOT, 'js/episodes.js')]))
eps.sort(key=lambda e: e['no'])

NAV = [('index.html', '홈'), ('start.html', '처음 시작하기'), ('play.html', '상담 진행법'),
       ('cases.html', '케이스 도감'), ('report.html', '채점과 리포트'), ('faq.html', '자주 묻는 질문'), ('contact.html', '문의·제보')]

CSS_ADD = r'''
.form{background:#fff;border:3px solid var(--navy);border-radius:14px;padding:18px;box-shadow:0 5px 0 var(--navy)}
.form .row{display:grid;grid-template-columns:130px 1fr;gap:10px;align-items:center;margin:10px 0}
.form label{font-weight:700;color:var(--navy)}
.form label i{color:var(--bad);font-style:normal}
.form input,.form select,.form textarea{font:inherit;padding:9px 11px;border:2px solid #c9bf9f;border-radius:10px;width:100%;background:#fffdf7}
.form textarea{min-height:140px;resize:vertical}
.kinds{display:flex;gap:8px;flex-wrap:wrap}
.kinds button{font:inherit;font-weight:700;padding:8px 16px;border-radius:999px;border:2px solid var(--navy);background:#fff;color:var(--navy);cursor:pointer}
.kinds button.on{background:var(--navy);color:#fff}
.stars button{font-size:26px;background:none;border:0;cursor:pointer;color:#d8cfb4;padding:0 2px}
.stars button.on{color:var(--gold)}
.msg{font-weight:700;margin-top:10px;min-height:22px}
.msg.ok{color:var(--good)}.msg.err{color:var(--bad)}
.inq{background:#fff;border:2px solid var(--line);border-radius:12px;padding:12px 14px;margin:10px 0}
.inq .meta{font-size:13px;color:#666}
.inq .ans{background:#eef6ef;border-left:5px solid var(--good);border-radius:8px;padding:8px 12px;margin-top:8px}
.st{font-size:12px;font-weight:800;border-radius:999px;padding:1px 8px;background:#eee;color:#555}
.st.s1{background:#fdf1da;color:#a86a00}.st.s2{background:#e3f4e8;color:var(--good)}
@media (max-width:720px){.form .row{grid-template-columns:1fr;gap:4px}}
'''
CSS = r"""
:root{--navy:#1b2340;--navy2:#26305a;--cream:#fbf3df;--gold:#f2b544;--maroon:#9b2f3c;--good:#2f9e57;--warn:#e39a1b;--bad:#d64545;--ink:#1a1d29;--line:#e3d8bd}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font-family:'Pretendard','Apple SD Gothic Neo','Malgun Gothic',sans-serif;background:var(--cream);color:var(--ink);line-height:1.65;font-size:16px}
a{color:var(--maroon)}
.top{position:sticky;top:0;z-index:10;background:#fffaf0;border-bottom:3px solid var(--navy);display:flex;align-items:center;gap:6px;padding:8px 16px;flex-wrap:wrap}
.brand{display:flex;align-items:center;gap:8px;font-weight:800;color:var(--navy);text-decoration:none;margin-right:10px}
.brand img{width:34px;height:34px;object-fit:contain;image-rendering:pixelated}
.brand .help{background:var(--maroon);color:#fff;font-size:11px;padding:1px 6px;border-radius:4px}
.top nav{display:flex;gap:2px;flex-wrap:wrap}
.top nav a{color:var(--navy);text-decoration:none;font-weight:600;font-size:14.5px;padding:7px 11px;border-radius:8px}
.top nav a:hover{background:#f3e7c7}
.top nav a.on{background:var(--navy);color:#fff;box-shadow:0 3px 0 #0d1124}
.hero{position:relative;background:url(../assets/bg_title.png) center/cover;min-height:360px;display:flex;align-items:center;justify-content:center;text-align:center;padding:40px 16px;border-bottom:6px solid var(--navy)}
.hero.sm{min-height:200px;background-image:url(../assets/bg_office.png)}
.hero::before{content:'';position:absolute;inset:0;background:linear-gradient(rgba(13,17,36,.25),rgba(13,17,36,.55))}
.hero>div{position:relative}
.hero h1{margin:0;font-size:46px;color:#fff;text-shadow:0 4px 0 var(--navy),0 0 18px rgba(0,0,0,.4);letter-spacing:2px}
.hero.sm h1{font-size:34px}
.hero .sub{display:inline-block;margin-top:12px;background:var(--cream);border:2px solid var(--gold);border-radius:10px;padding:4px 14px;font-weight:700;color:var(--navy)}
.hero p{color:#fff;font-weight:600;text-shadow:0 2px 4px rgba(0,0,0,.6);margin:14px 0 0}
main{max-width:1040px;margin:0 auto;padding:28px 18px 60px}
h2{color:var(--navy);font-size:24px;margin:36px 0 14px;display:flex;align-items:center;gap:10px}
h2::before{content:'';width:14px;height:14px;background:var(--gold);border:2px solid var(--navy);display:inline-block}
h3{color:var(--navy);margin:22px 0 8px}
.btns{display:flex;gap:12px;flex-wrap:wrap;margin:4px 0 8px}
.btn{display:inline-block;text-decoration:none;font-weight:800;padding:12px 22px;border-radius:12px;border:3px solid var(--navy);box-shadow:0 4px 0 var(--navy);color:var(--navy);background:#fff}
.btn.gold{background:var(--gold)}
.btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--navy)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px}
.card{background:#fff;border:3px solid var(--navy);border-radius:14px;padding:16px 18px;box-shadow:0 5px 0 var(--navy);text-decoration:none;color:var(--ink);display:flex;flex-direction:column;gap:6px}
a.card:hover{transform:translateY(-2px)}
.card .ico{width:64px;height:64px;object-fit:contain;image-rendering:pixelated}
.card b{font-size:18px;color:var(--navy)}
.card span{font-size:14.5px;color:#4a4e5e}
.card .go{margin-top:auto;font-weight:800;color:var(--maroon)}
.flow{display:flex;flex-wrap:wrap;gap:8px;align-items:stretch;counter-reset:f}
.flow li{list-style:none;flex:1 1 150px;background:#fff;border:2px solid var(--navy);border-radius:12px;padding:10px 12px;position:relative;counter-increment:f;font-size:14.5px}
.flow li::before{content:counter(f);position:absolute;top:-12px;left:10px;background:var(--navy);color:#fff;font-weight:800;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px}
.flow li b{display:block;color:var(--navy);margin-top:4px}
.flow{padding:12px 0 0;margin:0}
.note{background:#fff7e0;border-left:6px solid var(--gold);border-radius:8px;padding:12px 16px;margin:14px 0;font-size:15px}
.note.red{background:#fdeceb;border-color:var(--bad)}
.box{background:#fff;border:2px solid var(--line);border-radius:14px;padding:16px 18px;margin:12px 0}
table{border-collapse:collapse;width:100%;background:#fff;border:2px solid var(--navy);border-radius:12px;overflow:hidden;font-size:15px}
th,td{padding:10px 12px;border-bottom:1px solid #eee3c6;text-align:left;vertical-align:top}
th{background:var(--navy);color:#fff;font-weight:700}
.tbl{overflow-x:auto;-webkit-overflow-scrolling:touch;margin:10px 0}
@media (max-width:560px){.tbl table{min-width:540px;font-size:14px}th,td{padding:8px 9px}}
@media (pointer:coarse){input,select,textarea{font-size:16px!important}}
.tag{display:inline-block;font-size:12.5px;font-weight:800;border-radius:999px;padding:1px 9px;white-space:nowrap}
.t-Good{background:#e3f4e8;color:var(--good)}.t-So-so{background:#fdf1da;color:#a86a00}.t-Bad{background:#fbe3e3;color:var(--bad)}
.steps{counter-reset:s;padding:0;margin:0}
.steps>li{list-style:none;counter-increment:s;background:#fff;border:2px solid var(--line);border-radius:14px;padding:14px 16px 14px 60px;margin:10px 0;position:relative}
.steps>li::before{content:counter(s);position:absolute;left:14px;top:14px;width:32px;height:32px;border-radius:8px;background:var(--gold);border:2px solid var(--navy);font-weight:900;display:flex;align-items:center;justify-content:center;color:var(--navy)}
.steps>li b.t{display:block;color:var(--navy);font-size:17px;margin-bottom:2px}
.key{display:inline-block;min-width:26px;text-align:center;border:2px solid var(--navy);border-bottom-width:4px;border-radius:6px;padding:0 6px;font-weight:800;font-size:13px;background:#fff}
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.people{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px}
.person{background:#fff;border:2px solid var(--navy);border-radius:14px;padding:12px;text-align:center}
.person img{width:110px;height:130px;object-fit:contain;object-position:top}
.person b{display:block;color:var(--navy);font-size:17px}
.person small{display:block;color:#555;font-size:13.5px;margin-top:4px;text-align:left}
details{background:#fff;border:2px solid var(--line);border-radius:12px;margin:10px 0;padding:0 16px}
details summary{cursor:pointer;font-weight:700;color:var(--navy);padding:14px 0;list-style:none}
details summary::before{content:'Q. ';color:var(--maroon);font-weight:900}
details[open] summary{border-bottom:1px dashed var(--line)}
details>div{padding:10px 0 14px}
.verdicts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.verdicts div{border-radius:12px;padding:12px;color:#fff;font-weight:700;text-align:center}
footer{background:var(--navy);color:#d9dcef;padding:22px 16px;text-align:center;font-size:13.5px}
footer a{color:var(--gold);margin:0 8px}
@media (max-width:720px){.hero h1{font-size:34px}.two,.verdicts{grid-template-columns:1fr}.top nav a{padding:6px 8px;font-size:13.5px}h2{font-size:21px}}
"""

def page(fname, title, hero, body, small=True, scripts=''):
    nav = ''.join(f'<a href="{f}"{" class=on" if f == fname else ""}>{t}</a>' for f, t in NAV)
    heroh = (f'<section class="hero{" sm" if small else ""}"><div><h1>{hero[0]}</h1>'
             + (f'<div class="sub">{hero[1]}</div>' if hero[1] else '')
             + (f'<p>{hero[2]}</p>' if len(hero) > 2 and hero[2] else '') + '</div></section>')
    doc = f"""<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · 상담실의 판결 안내센터</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/static/pretendard.min.css">
<link rel="stylesheet" href="support.css?v=2">
</head>
<body>
<header class="top">
<a class="brand" href="index.html"><img src="../assets/ev_roadmap.png" alt="">상담실의 판결 <span class="help">HELP</span></a>
<nav>{nav}</nav>
</header>
{heroh}
<main>
{body}
</main>
{scripts}
<footer>
<div><a href="../">게임 입장</a> · <a href="faq.html">자주 묻는 질문</a> · <a href="../admin.html">관리자</a></div>
<div style="margin-top:8px">접속 비밀번호는 이 사이트에 없어요. 원장님·실장님께 받아 주세요. · 상상진학연구소</div>
</footer>
</body>
</html>
"""
    open(os.path.join(OUT, fname), 'w').write(doc)

open(os.path.join(OUT, 'support.css'), 'w').write(CSS.strip() + '\n' + CSS_ADD.strip() + '\n')

# ---------------------------------------------------------------- 홈
page('index.html', '홈', ('상담실의 판결', '선생님 안내센터', '학부모 겨울방학 상담을, 실제로 하기 전에 게임으로 먼저 연습해요.'), """
<div class="btns"><a class="btn gold" href="../">게임 입장하기</a><a class="btn" href="start.html">처음이세요? 시작 가이드</a></div>

<h2>무엇을 찾으세요?</h2>
<div class="cards">
<a class="card" href="start.html"><img class="ico" src="../assets/coach_f_normal.png" alt=""><b>처음 시작하기</b><span>입장, 실명 입력, 코치 고르기, 케이스 고르기까지 5분 안에.</span><span class="go">시작 가이드 →</span></a>
<a class="card" href="play.html"><img class="ico" src="../assets/ev_exam.png" alt=""><b>상담 진행법</b><span>자료 4가지 고르는 법, 질문하기와 자료 제시, 계획 말씀드리기, 결정적 한 마디.</span><span class="go">진행법 보기 →</span></a>
<a class="card" href="cases.html"><img class="ico" src="../assets/parent_B_normal.png" alt=""><b>케이스 도감</b><span>12개 케이스, 학부모 4유형, 학생 유형 3가지(과제 달성률), 난이도.</span><span class="go">도감 펼치기 →</span></a>
<a class="card" href="report.html"><img class="ico" src="../assets/ev_trend.png" alt=""><b>채점과 리포트</b><span>10점 채점표, 금지 멘트, 결과 이미지, 상담 노트로 복기하기.</span><span class="go">채점 기준 보기 →</span></a>
<a class="card" href="faq.html"><img class="ico" src="../assets/ev_msg.png" alt=""><b>자주 묻는 질문</b><span>막혔을 때, 기록이 안 보일 때, 휴대폰에서 할 때.</span><span class="go">FAQ 보기 →</span></a>
<a class="card" href="contact.html"><img class="ico" src="../assets/ev_homework.png" alt=""><b>문의 · 제보</b><span>문의, 오류 제보, 아이디어와 별점을 남기고 답변을 확인해요.</span><span class="go">남기러 가기 →</span></a>
<a class="card" href="../admin.html"><img class="ico" src="../assets/mentor_normal.png" alt=""><b>관리자</b><span>원장님·실장님 전용. 선생님별 이용 기록과 점수를 봐요.</span><span class="go">관리자 페이지 →</span></a>
</div>

<h2>한 판은 이렇게 흘러가요</h2>
<ol class="flow">
<li><b>상담 전날 밤</b>자료 고르는 법 듣기, O/X 자가진단</li>
<li><b>첫마디</b>학부모 감정 먼저 받기</li>
<li><b>증언</b>학부모 말마다 자료 → 기록 한 줄 → 선생님 말</li>
<li><b>결정적 한 마디</b>학부모의 진짜 걱정 짚기</li>
<li><b>로드맵 브리핑</b>겨울방학 계획 빈칸 채우기</li>
<li><b>판결</b>재등록 · 보류 · 휴회 + 10점 리포트</li>
</ol>
<div class="note">한 판은 보통 <b>10~15분</b>이에요. 휴회가 나와도 괜찮아요. <b>증언부터 다시 하기</b>로 바로 이어서 연습할 수 있어요.</div>

<h2>꼭 알아 두세요</h2>
<div class="box">
<ul>
<li>입장할 때 <b>선생님 실명</b>을 적어요. 실명은 관리자만 보고, 랭킹과 게시판에는 <b>김*운</b>처럼 가려져요.</li>
<li>게임 속 학생과 학부모는 모두 <b>가상 인물</b>이에요. 실제 학생 이름이나 개인정보는 넣지 마세요.</li>
<li>휴대폰과 PC 모두 돼요. 화면이 예전 모습이면 새로 고침(PC는 Ctrl+Shift+R)을 해 주세요.</li>
</ul>
</div>
""", small=False)

# ---------------------------------------------------------------- 시작
page('start.html', '처음 시작하기', ('처음 시작하기', '5분이면 첫 상담에 들어가요', ''), """
<ol class="steps">
<li><b class="t">게임 주소로 들어가요</b>안내받은 링크를 열어요. 휴대폰이면 가로로 돌리면 더 크게 보여요.<div class="btns" style="margin-top:8px"><a class="btn gold" href="../">게임 입장하기</a></div></li>
<li><b class="t">비밀번호와 실명을 적어요</b>안내받은 <b>접속 비밀번호</b>와 <b>선생님 실명</b>(한글 2~6글자)을 적고 <b>입장</b>을 눌러요. 별명이나 영문은 안 받아요. 한 번 들어오면 그 기기에서는 다시 묻지 않아요.
<div class="note">다른 선생님이 같은 기기로 하신다면, 첫 화면 아래 <b>다른 선생님이세요?</b>를 눌러 이름을 바꿔 주세요. 그래야 기록이 섞이지 않아요.</div></li>
<li><b class="t">코치를 골라요</b>게임 속 나를 대신할 코치(다온 · 한결)를 골라요. 코치 이름은 바꿔도 되고, 기록에는 실명이 남아요.</li>
<li><b class="t">케이스를 골라요</b>학생 이름, 수준, 과제 달성률, 학년, 난이도, 과목을 고르고 <b>시험결과 × 학부모 유형</b> 표에서 케이스 하나를 눌러요. 고민되면 <b>오늘의 상담(무작위)</b>을 눌러요.</li>
<li><b class="t">상담 시작!</b>선배 코치 윤서진이 옆에서 안내해 줘요. 진행 방법은 <a href="play.html">상담 진행법</a>에 정리해 두었어요.</li>
</ol>

<h2>처음이라면 이렇게 고르세요</h2>
<div class="tbl"><table>
<tr><th>항목</th><th>추천</th><th>이유</th></tr>
<tr><td>난이도</td><td><b>캐주얼</b></td><td>신뢰 5칸에서 시작하고 선배 힌트가 무제한이에요.</td></tr>
<tr><td>케이스</td><td><b>제3화 18점의 행방</b></td><td>성적 하락 · 결과형 아버님. 실제로 가장 자주 만나는 상황이라 첫 연습으로 좋아요.</td></tr>
<tr><td>학년 · 과목</td><td><b>내가 가르치는 학년과 과목</b></td><td>초2 · 중3, 국어 · 영어 · 수학 중에서 고르면 오답 분석과 대사가 그 수준으로 바뀌어요.</td></tr>
</table></div>

<h2>난이도</h2>
<div class="tbl"><table>
<tr><th>난이도</th><th>시작 신뢰</th><th>선배 힌트</th><th>돌발 이벤트</th></tr>
<tr><td>캐주얼</td><td>5칸</td><td>무제한</td><td>없음</td></tr>
<tr><td>노멀</td><td>4칸</td><td>2회</td><td>1회</td></tr>
<tr><td>하드</td><td>3칸</td><td>없음</td><td>2회 · 무작위로 시작하면 학부모 유형도 비공개</td></tr>
</table></div>
<div class="note">같은 학부모 말에서 두 번 놓치면, 난이도와 상관없이 선배가 <b>쉬운 힌트</b>로 꺼낼 자료를 알려 줘요. 힌트 횟수는 깎이지 않아요.</div>
""")

# ---------------------------------------------------------------- 진행법
page('play.html', '상담 진행법', ('상담 진행법', '학부모 말의 숨은 뜻을 읽고, 맞는 자료로 답하기', ''), """
<h2>1. 상담 전날 밤</h2>
<div class="two">
<div class="box"><h3 style="margin-top:0">자료 4가지와 고르는 법</h3>
상담 자료는 실제 상담실에 있는 <b>네 가지</b>뿐이에요. 따로 챙길 필요 없이 모두 들고 가요.
<div class="tbl"><table>
<tr><th>자료</th><th>이럴 때 꺼내요</th></tr>
<tr><td><b>수업일지</b></td><td>수업 얘기 (진도, 과제 안내, 코칭)</td></tr>
<tr><td><b>시험지</b> <small>(초2는 평가지)</small></td><td>점수 · 실력 얘기 (문항별 결과)</td></tr>
<tr><td><b>공부 플래너</b></td><td>아이가 집에서 한 일 (체크, 밀린 날, 메모)</td></tr>
<tr><td><b>주고받은 문자</b></td><td>연락 · 약속 얘기 (미리 알렸는지)</td></tr>
</table></div>
앞으로의 얘기에는 <b>계획 말씀드리기</b>, 속마음이 궁금할 땐 <b>질문하기</b>예요.</div>
<div class="box"><h3 style="margin-top:0">O/X 자가진단</h3>
상담 전에 이 케이스를 스스로 점검해요. 맞힌 문항은 <b>진단 메모</b>가 되어 상담 파일에 들어가요. 증언 중에 다시 꺼내 볼 수 있어요.</div>
</div>

<h2>2. 첫마디</h2>
<p>학부모의 첫 말에 답을 골라요. 정답은 대개 <b>감정을 먼저 받는 말</b>이에요. 변명이나 바로 설명하기는 신뢰를 깎아요. 여기서 고른 답이 채점표의 <b>공감 오프닝</b>에 들어가요.</p>

<h2>3. 증언: 이 게임의 핵심</h2>
<p>학부모가 하는 말 <b>3~5개</b>가 증언으로 나와요. 말마다 <b>숨은 뜻</b>이 있어요. 겉말만 믿지 말고, 그 뜻을 보여 줄 방법을 골라요.</p>
<div class="two">
<div class="box"><h3 style="margin-top:0">자료 제시 <span class="key">E</span></h3>세 단계로 답해요.
<ol><li><b>자료 고르기</b>: 수업일지, 시험지, 플래너, 문자 중 하나</li><li><b>기록 한 줄 고르기</b>: 그 자료에서 이 말과 맞는 줄</li><li><b>선생님 말 고르기</b>: 그 기록으로 뭐라고 말씀드릴지</li></ol>
자료가 틀리면 선배가 어느 자료를 봐야 하는지 알려 줘요. 자료가 맞아도 기록 줄이 틀리면 신뢰가 깎여요.</div>
<div class="box"><h3 style="margin-top:0">질문하기 <span class="key">Q</span></h3>학부모가 집에서 본 모습을 한마디 흘려요. 거기에 <b>어떤 자료를 꺼낼지 힌트</b>가 있어요. 신뢰는 깎이지 않아요.<br>속마음을 먼저 들어야 하는 말에서는 <b>어떻게 여쭐지</b> 골라요.</div>
<div class="box"><h3 style="margin-top:0">계획 말씀드리기 <span class="key">W</span></h3>"방학엔 어떻게 하실 건데요?"처럼 앞으로의 얘기일 때 써요. 언제, 무엇을, 어떻게 보여 드릴지 구체적인 쪽이 정답이에요. 너무 일찍 꺼내면 신뢰가 깎여요.</div>
<div class="box"><h3 style="margin-top:0">선배 힌트</h3>이 말의 속뜻을 어디서 찾을지 알려 줘요. 말을 하나 풀 때마다 선배가 <b>숨은 뜻</b>도 정리해 줘요.</div>
</div>
<ul>
<li>화면 아래 <b>점</b>이 학부모 말이에요. 초록 점은 이미 푼 말이에요. <span class="key">←</span> <span class="key">→</span>로 오가요. 모두 풀면 다음 단계로 넘어가요.</li>
<li>선생님 말은 <b>내 몫을 인정하고 구체적으로 약속하는 쪽</b>을 고르세요. 아이 탓, 따지기, "열심히 하겠습니다" 같은 막연한 약속은 함정이에요.</li>
<li>신뢰가 0이 되면 <b>휴회</b>로 끝나요. <b>증언부터 다시 하기</b>로 바로 다시 해 볼 수 있어요.</li>
</ul>
<div class="note">노멀 · 하드에서는 상담 중간에 <b>돌발 이벤트</b>가 끼어들어요. 학생이 방에서 나오거나, 학부모가 "5분밖에 없어요"라고 해요. 이때도 감정을 먼저 받는 답이 좋아요.</div>

<h2>4. 결정적 한 마디</h2>
<p>"어머님이 정말 마음에 걸리시는 건…" 뒤에 들어갈 <b>학부모의 진짜 걱정</b>을 골라요. 학부모 말을 풀 때마다 모은 키워드 카드가 후보로 나와요. 선배가 정리해 준 숨은 뜻을 떠올리면 쉬워요. 한 번에 맞히면 <b>클로징</b> 2점이에요.</p>

<h2>5. 겨울방학 로드맵 브리핑</h2>
<p>로드맵 문장의 빈칸에 <b>키워드 카드</b>를 끼워 넣어요. 상담에서 모은 키워드와, 선배가 챙겨 주는 <b>과제 달성률 카드</b>가 나와요. 80% 이상 맞히면 <b>겨울방학 처방</b> 2점이에요.</p>

<h2>6. 판결</h2>
<div class="verdicts">
<div style="background:var(--good)">재등록<br><small>최종 신뢰 7칸 이상</small></div>
<div style="background:var(--warn)">보류<br><small>4~6칸</small></div>
<div style="background:var(--bad)">휴회<br><small>3칸 이하</small></div>
</div>
<p>판결 뒤에는 10점 리포트가 나와요. 읽는 법은 <a href="report.html">채점과 리포트</a>에 있어요.</p>

<h2>조작 키 (PC)</h2>
<div class="tbl"><table>
<tr><th>키</th><th>하는 일</th></tr>
<tr><td>클릭 · <span class="key">Enter</span> · <span class="key">Space</span></td><td>대사 넘기기</td></tr>
<tr><td><span class="key">Q</span></td><td>질문하기</td></tr>
<tr><td><span class="key">E</span></td><td>자료 제시</td></tr>
<tr><td><span class="key">W</span></td><td>계획 말씀드리기</td></tr>
<tr><td><span class="key">←</span> <span class="key">→</span></td><td>증언 문장 이동</td></tr>
</table></div>
""")

# ---------------------------------------------------------------- 케이스 도감
PARENTS = [
    ('A', '정우 아버님', '자율형', '아이의 결정을 존중하고 싶어 해요. 코치가 끌고 가는 느낌을 싫어해요.', '"계획은 아이가, 점검은 코치가"처럼 아이에게 주도권을 주고 점검 구조만 약속해요.'),
    ('B', '박정란 어머님', '확인형', '기록과 근거를 원해요. 진도, 숙제, 보강을 하나하나 확인해요.', '숫자와 기록으로 답하고, 정해진 요일에 보고하겠다고 약속해요.'),
    ('C', '최수아 어머님', '무관심형', '"알아서 해 주세요"라고만 해요. 관심이 없는 게 아니라 부담스러워하는 경우가 많아요.', '짧고 눈에 보이는 소식(사진 한 장, 3줄 문자)으로 부담 없이 함께하게 해요.'),
    ('D', '강태호 아버님', '결과형', '점수와 성과로 판단해요. 학원이나 선생님 교체를 꺼내기도 해요.', '원인을 데이터로 보여 주고, 점수 보장 대신 측정 가능한 약속(4주 뒤 진단)을 해요.'),
]
pcards = ''.join(f'<div class="person"><img src="../assets/parent_{k}_normal.png" alt=""><b>{t}</b><span class="tag t-So-so">{n}</span><small><b>특징</b> {d}</small><small><b>통하는 말</b> {w}</small></div>' for k, n, t, d, w in PARENTS)
RES = {'Good': '성적 상승', 'So-so': '성적 정체', 'Bad': '성적 하락'}
PT = {k: t for k, n, t, d, w in PARENTS}
rows = ''.join(
    f'<tr><td><b>제{e["no"]}화</b></td><td><b>{html.escape(e["title"])}</b></td><td><span class="tag t-{e["result"]}">{RES[e["result"]]}</span></td><td>{PT[e["parent"]]}</td>'
    f'<td>{html.escape(e["summary"].replace("{grade} {S}, ", "").replace("{grade} {S}. ", ""))}</td></tr>' for e in eps)
grid_rows = ''
for r in ['Good', 'So-so', 'Bad']:
    cells = ''
    for p in 'ABCD':
        e = next(x for x in eps if x['result'] == r and x['parent'] == p)
        cells += f'<td><b>제{e["no"]}화</b><br>{html.escape(e["title"])}</td>'
    grid_rows += f'<tr><th>{r}<br><small>{RES[r]}</small></th>{cells}</tr>'
page('cases.html', '케이스 도감', ('케이스 도감', '시험결과 3가지 × 학부모 4유형 = 12화', ''), f"""
<h2>한눈에 보는 12화</h2>
<div class="tbl"><table>
<tr><th></th><th>A 자율형</th><th>B 확인형</th><th>C 무관심형</th><th>D 결과형</th></tr>
{grid_rows}
</table></div>
<div class="note">학년은 <b>초2</b>와 <b>중3</b>, 과목은 <b>국어 · 영어 · 수학</b> 중에서 골라요. 12화 모두 학년 · 과목마다 오답 분석, 상담 자료, 학부모 대사, 로드맵이 그 수준에 맞게 바뀌어요. 초2는 단원평가 · 받아쓰기 · 단어테스트 기준이에요.</div>

<h2>학부모 4유형</h2>
<div class="people">{pcards}</div>

<h2>케이스별 줄거리</h2>
<div class="tbl"><table>
<tr><th>화</th><th>제목</th><th>시험결과</th><th>학부모</th><th>상황 (기본 대본 기준)</th></tr>
{rows}
</table></div>

<h2>학생 유형 3가지 (과제 달성률)</h2>
<div class="tbl"><table>
<tr><th>과제 달성률</th><th>어떤 아이</th><th>잘 맞는 계획</th></tr>
<tr><td><b>70% 이상</b> 스스로 해 오는 편</td><td>과제를 70% 넘게 해 오니, 계획은 맡기고 코치는 점검만 하면 되는 아이</td><td>스스로 짜는 주간 계획</td></tr>
<tr><td><b>50% 안팎</b> 절반쯤 해 오는 편 (50~69%)</td><td>하다 말다 하니, 하루 분량을 작게 나눠 체크해 주면 끝까지 가는 아이</td><td>하루 분량을 나눈 체크 일정</td></tr>
<tr><td><b>50% 미만</b> 자주 밀리는 편</td><td>과제가 절반도 안 되니, 양부터 줄이고 매일 확인해서 습관을 먼저 만드는 아이</td><td>양을 줄이고 매일 확인하는 습관</td></tr>
</table></div>
<p>고른 과제 달성률은 로드맵 브리핑에서 <b>달성률 카드</b>로 나와요. 달성률에 맞는 계획을 빈칸에 넣어야 점수가 올라요.</p>
""")

# ---------------------------------------------------------------- 채점
page('report.html', '채점과 리포트', ('채점과 리포트', '10점 만점, 5항목 × 2점', ''), """
<h2>채점표</h2>
<div class="tbl"><table>
<tr><th>항목</th><th>2점</th><th>1점</th><th>0점</th></tr>
<tr><td><b>공감 오프닝</b></td><td>첫마디와 돌발 상황 모두 감정을 먼저 받음</td><td>둘 중 하나만</td><td>둘 다 놓침</td></tr>
<tr><td><b>데이터 진단</b></td><td>자료 · 기록 잘못 고름 1회 이하</td><td>2~3회</td><td>4회 이상</td></tr>
<tr><td><b>유형 맞춤</b></td><td>함정 말 선택 0회</td><td>1회</td><td>2회 이상 · 유형 판정 실패 시 1점 감점</td></tr>
<tr><td><b>겨울방학 처방</b></td><td>로드맵 빈칸 80% 이상</td><td>50% 이상</td><td>50% 미만</td></tr>
<tr><td><b>클로징</b></td><td>진짜 걱정을 한 번에 짚음</td><td>두 번째에 짚음</td><td>선배가 대신 짚어 줌</td></tr>
</table></div>
<p>점수와 별개로 <b>판결</b>은 최종 신뢰로 정해져요. 재등록은 7칸 이상, 보류는 4~6칸, 휴회는 3칸 이하예요.</p>

<h2>자주 나오는 금지 멘트</h2>
<p>아래 말을 고르면 신뢰가 깎이고 리포트에 <b>금지 멘트</b>로 남아요. 실제 상담에서도 피하면 좋은 말이에요.</p>
<div class="tbl"><table>
<tr><th>금지 멘트</th><th>예시</th><th>대신 이렇게</th></tr>
<tr><td><b>변명</b></td><td>"이번 시험이 원래 어려웠어요."</td><td>원인을 데이터로 보여 주고 내 몫을 먼저 인정해요.</td></tr>
<tr><td><b>추상적 약속</b></td><td>"방학 때 열심히 하겠습니다."</td><td>무엇을, 몇 주 안에, 어떻게 보여 줄지 숫자로 약속해요.</td></tr>
<tr><td><b>아이 탓</b></td><td>"아이가 숙제를 안 해 와서요."</td><td>아이의 사정을 먼저 여쭙고, 바꿀 방법을 제안해요.</td></tr>
<tr><td><b>위협</b></td><td>"이대로면 내년에 더 떨어져요."</td><td>걱정은 공감하고, 지금 할 수 있는 한 가지를 보여 줘요.</td></tr>
<tr><td><b>점수 보장</b></td><td>"다음엔 90점 나오게 해 드릴게요."</td><td>점수 대신 4주 뒤 진단처럼 확인할 수 있는 약속을 해요.</td></tr>
<tr><td><b>다른 기관 비방</b></td><td>"학원 가면 관리가 안 돼요."</td><td>학원에서 무엇이 좋아 보였는지 먼저 들어요.</td></tr>
</table></div>

<h2>리포트에서 할 수 있는 것</h2>
<div class="cards">
<div class="card"><b>🖼 결과 이미지 저장</b><span>판결, 점수, 채점 막대, 신뢰 그래프가 담긴 카드를 PNG로 받아요. 휴대폰은 이미지를 길게 눌러 저장해요. 카드에는 선생님 실명이 들어가니 공유할 때 주의해 주세요.</span></div>
<div class="card"><b>📒 상담 노트</b><span>12화 진행표를 봐요. 초록은 재등록, 노랑은 보류, 빨강은 휴회예요. 케이스를 누르면 지난 리포트를 다시 열어 복기해요.</span></div>
<div class="card"><b>💾 세이브 파일</b><span>내 기록을 .json 파일로 받아 두면, 다른 기기에서 📂 불러오기로 이어서 볼 수 있어요.</span></div>
<div class="card"><b>🏆 랭킹 · 📝 게시판</b><span>케이스별 랭킹과 후기를 남겨요. 이름은 김*운처럼 가려져요.</span></div>
</div>
""")

# ---------------------------------------------------------------- FAQ
faq = [
 ('비밀번호를 모르겠어요.', '접속 비밀번호는 이 안내 사이트에 적지 않아요. 원장님 · 실장님께 받아 주세요.'),
 ('실명을 꼭 적어야 하나요?', '네. 누가 연습했는지 기록을 남기기 위해 한글 실명을 받아요. 실명은 관리자만 보고, 랭킹과 게시판에는 김*운처럼 가려져요.'),
 ('이름을 잘못 적었어요. / 다른 선생님이 같은 기기로 해요.', '첫 화면 아래 <b>다른 선생님이세요?</b>를 눌러 이름을 다시 적어 주세요. 코치 고르기 화면의 "내 이름"에서도 바꿀 수 있어요.'),
 ('증언이 안 끝나요.', '아직 안 푼 학부모 말이 있어요. 화면 아래 <b>초록이 아닌 점</b>으로 가서 풀어 주세요. 모두 초록이 되면 바로 다음 단계로 넘어가요.'),
 ('어떤 자료를 내야 할지 모르겠어요.', '먼저 규칙을 떠올려요. 수업 얘기는 <b>수업일지</b>, 점수 · 실력은 <b>시험지</b>, 집에서 한 일은 <b>플래너</b>, 연락 · 약속은 <b>문자</b>예요. 그래도 헷갈리면 <b>질문하기</b>를 눌러 보세요. 학부모가 힌트를 흘려요. 같은 말에서 두 번 틀리면 선배가 꺼낼 자료를 직접 알려 줘요.'),
 ('자료는 맞혔는데 신뢰가 깎였어요.', '자료 안에는 여러 줄의 기록이 있어요. 그중 <b>이 학부모 말과 맞는 한 줄</b>을 골라야 해요. 다른 말에 쓰는 기록이나 점수 총합 같은 겉 기록은 함정이에요.'),
 ('휴회가 나왔어요. 기록이 나쁘게 남나요?', '연습이니 괜찮아요. <b>증언부터 다시 하기</b>로 바로 이어서 해 보세요. 랭킹은 케이스별로 가장 좋은 기록만 반영돼요.'),
 ('중간에 그만두면 어떻게 되나요?', '메뉴 → 처음으로를 누르면 그 판은 판결 없이 끝나요. 관리자 화면에는 어디까지 했는지(중도 종료)만 남아요.'),
 ('화면이 예전 모습 그대로예요.', '브라우저가 예전 파일을 쓰고 있어서 그래요. PC는 <span class="key">Ctrl</span>+<span class="key">Shift</span>+<span class="key">R</span>(맥은 Cmd+Shift+R), 휴대폰은 새로 고침을 두세 번 해 주세요.'),
 ('휴대폰에서 글씨가 작아요.', '휴대폰을 <b>가로</b>로 돌려 주세요. 게임 화면이 1280×720 비율에 맞춰 커져요.'),
 ('결과 이미지가 안 내려받아져요.', '미리보기 창에 뜬 이미지를 <b>길게 눌러 저장</b>해 주세요. 카카오톡 안에서 열었다면 "다른 브라우저로 열기" 후 다시 해 보세요.'),
 ('내 기록은 어디서 보나요?', '첫 화면의 <b>기록 보기</b>와 <b>📒 상담 노트</b>에서 볼 수 있어요. 다른 기기로 옮기려면 상담 노트에서 세이브 파일을 저장하고 불러오세요.'),
 ('테스트로 한 번 해 보고 싶어요.', '이름을 <b>테스트</b>로 시작하게 적으면(예: 테스트코치) 랭킹에 오르지 않아요.'),
]
faqh = ''.join(f'<details><summary>{q}</summary><div>{a}</div></details>' for q, a in faq)
page('faq.html', '자주 묻는 질문', ('자주 묻는 질문', '', ''), f"""
{faqh}
<div class="note">여기 없는 문제는 <a href="contact.html"><b>문의 · 제보</b></a>에 남겨 주세요. 관리자가 확인하고 답변을 달아요.</div>
""")
print('ok', len(eps))

# ---------------------------------------------------------------- 문의·제보
page('contact.html', '문의·제보', ('문의 · 제보', '문의 · 오류 제보 · 아이디어', ''), """
<div class="note">문의를 남길 때는 <b>선생님 실명</b>과 <b>코치 이름</b>(게임 속 코치 아이디)을 꼭 적어 주세요. 같은 이름 두 개로 아래 <b>내 문의 내역</b>에서 답변을 확인해요.</div>
<div class="form" id="form">
<div class="row"><label>종류 <i>*</i></label><div class="kinds" id="kinds"><button type="button" data-k="문의" class="on">문의</button><button type="button" data-k="오류 제보">오류 제보</button><button type="button" data-k="아이디어">아이디어</button></div></div>
<div class="row"><label for="teacher">선생님 실명 <i>*</i></label><input id="teacher" maxlength="6" placeholder="예: 김지운" autocomplete="name"></div>
<div class="row"><label for="coach">코치 이름 <i id="coachReq">*</i></label><input id="coach" maxlength="8" placeholder="게임에서 쓰는 코치 이름 (예: 다온)"></div>
<div class="row"><label for="case">관련 케이스</label><select id="case"><option value="">선택 안 함</option></select></div>
<div class="row" id="ratingRow"><label>별점</label><div class="stars" id="stars"></div></div>
<div class="row"><label for="title">제목</label><input id="title" maxlength="60" placeholder="한 줄로 적어 주세요"></div>
<div class="row"><label for="content">내용 <i>*</i></label><textarea id="content" maxlength="2000" placeholder=""></textarea></div>
<div class="row"><span></span><div><button class="btn gold" id="send" type="button">보내기</button><div class="msg" id="msg"></div></div></div>
</div>

<h2>내 문의 내역</h2>
<p>위에 적은 <b>선생님 실명</b>과 <b>코치 이름</b>이 둘 다 맞는 글만 보여요.</p>
<div class="btns"><button class="btn" id="load" type="button">내 문의 내역 불러오기</button></div>
<div id="mine"></div>
""", scripts='<script src="../js/config.js?v=2"></script><script src="../js/episodes.js?v=2"></script><script src="contact.js?v=1"></script>')
print('contact ok')
