"""Run the smoke test on one built pack and say where it broke: FATAL mapped to its line in smoke.js, and each step error
with the output line before it. Usage: python -I tests/smoke_debug.py <pack>"""
import importlib.util
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
pack = sys.argv[1]
_spec = importlib.util.spec_from_file_location("packpaths", HERE.parent / "packpaths.py")
paths = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(paths)
built = (paths.find_pack(pack) or HERE.parent / "packs" / pack) / "dist" / "report-builder.html"
out = HERE / "out" / f"{pack}-now.txt"
subprocess.run([sys.executable, "-I", str(HERE / "run_smoke.py"), str(built), str(out)] + sys.argv[2:])
lines = out.read_text(encoding="utf-8").split("\n")
offset = built.read_text(encoding="utf-8").count("\n") + 2 + (1 if "--attack" in sys.argv else 0)
smoke = (HERE / "smoke.js").read_text(encoding="utf-8").split("\n")
for i, l in enumerate(lines):
    if l.startswith("!!! "):
        prev = next((lines[j] for j in range(i - 1, -1, -1) if lines[j].startswith("--")), "")
        print(f"step error after {prev[:80]!r}: {l[:160]}")
        for m in re.finditer(r"test\.html:(\d+):(\d+)", l):
            n = int(m.group(1)) - offset
            print(f"  smoke.js:{n + 1}: {smoke[n][:200] if 0 <= n < len(smoke) else '(engine line ' + str(n + offset) + ')'}")
    if l.startswith("FATAL"):
        print(l[:200])
        for m in re.finditer(r"test\.html:(\d+):(\d+)", "\n".join(lines[i:i + 4])):
            n = int(m.group(1)) - offset
            print(f"  smoke.js:{n + 1}: {smoke[n][:220] if 0 <= n < len(smoke) else '?'}")
