from pathlib import Path
import re
root=Path(__file__).resolve().parents[1]
count=0
for p in [root/'README.md',*root.glob('docs/*.md'),*root.glob('proposal/*.html')]:
 text=p.read_text()
 targets=re.findall(r'\]\(([^)]+)\)',text) if p.suffix=='.md' else re.findall(r'(?:href|src)="([^"]+)"',text)
 for target in targets:
  if target.startswith(('https://','http://','#','mailto:')):continue
  q=(p.parent/target.split('#')[0]).resolve()
  assert q.is_relative_to(root) and q.exists(),(str(p),target)
  count+=1
print(f'{count} local document/asset links resolve')
