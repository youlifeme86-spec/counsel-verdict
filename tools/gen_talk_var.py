#!/usr/bin/env python3
"""tools/talk_var.txt → js/talk_var.js (새 상담 방식의 학년·과목 버전). 경로가 js/talk.js에 없으면 멈춥니다."""
import json, re, subprocess, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
base = json.loads(subprocess.check_output(['node', '-e', 'global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.TALK))', str(root / 'js/talk.js')]))
out, key, layer = {}, None, None
for n, raw in enumerate((root / 'tools/talk_var.txt').read_text(encoding='utf-8').splitlines(), 1):
    line = raw.strip()
    if not line or line.startswith('#'): continue
    m = re.match(r'@(\S+)\s+(\S+)$', line)
    if m:
        key, layer = m.groups(); assert key in base, f'{n}: 케이스 {key} 없음'
        out.setdefault(key, {}).setdefault(layer, {}); continue
    path, _, text = line.partition(' = ')
    parts = path.split('.')
    node = base[key][int(parts[0])]
    for p in parts[1:-1]: node = node[int(p)] if p.isdigit() else node[p]
    last = parts[-1]
    if last.isdigit(): assert int(last) < len(node), f'{n}: {path} 없음'; assert 'text' in node[int(last)]; path += '.text'
    else: assert last in node, f'{n}: {key} {path} 없음'
    out[key][layer][path] = text
(root / 'js/talk_var.js').write_text('/* 자동 생성: tools/gen_talk_var.py ← tools/talk_var.txt. 직접 고치지 마세요. */\nwindow.TALK_VAR = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
print(sum(len(v) for l in out.values() for v in l.values()), 'lines,', sum(len(l) for l in out.values()), 'layers')
