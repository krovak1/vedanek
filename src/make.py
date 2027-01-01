import json,re,math,base64
from pathlib import Path
cases=Path('pripady').read_text().splitlines()
rows=[]
for sub in ['fyzika','elektronika','elektrotechnika','chemie']:
 lines=Path(sub).read_text().splitlines()
 assert len(lines)==52
 for i,line in enumerate(lines):
  title,info,first,second,question,f,u=line.split('|')
  q,r,w=cases[len(rows)].split('|')
  assert '=' in first and '=' in second and '@' in question and '#' in question and r!=w
  assert re.fullmatch(r'[ab0-9+*/.,() -]+',re.sub('sqrt|abs|min','',f))
  for a in range(2,52):
   for b in range(2,12):
    v=eval(f,{'__builtins__':{},'sqrt':math.sqrt,'abs':abs,'min':min},{'a':a,'b':b})
    assert math.isfinite(v)
  rows.append(dict(t=title,d=info,p=[first.split('=',1),second.split('=',1)],q=question,f=f,u=u,c=[q,r,w],id=len(rows),s=len(rows)//52,i=i))
assert len(cases)==len(rows)
data='const D='+json.dumps(rows,ensure_ascii=False)+', F=['+','.join('(a,b)=>'+re.sub('sqrt|abs|min',lambda m:'Math.'+m[0],x['f']) for x in rows)+'];'
oral=[r.split('|') for r in Path('ustni').read_text().splitlines()]
assert len(oral)==52 and all(len(r)==5 for r in oral)
data+='const O='+json.dumps(oral,ensure_ascii=False)+';'
for file,key,n,m in [('plan','PLAN',52,3),('hloubka','H',208,4)]:
 table=[r.split('|') for r in Path(file).read_text().splitlines()]
 assert len(table)==n and all(len(r)==m and all(r) for r in table)
 data+='const '+key+'='+json.dumps(table,ensure_ascii=False)+';'
data+='D.forEach((x,i)=>x.h=H[i]);'
Path('assets/index.html').write_text(Path('page').read_text().replace('/*DATA*/',data).replace('/*ADVENTURE*/',Path('adventure.js').read_text()).replace('</html>', '<!-- '+Path('OFL.txt').read_text()+' -->\n</html>').replace('/*EFFECTS*/',Path('effects.js').read_text()+'\n'+Path('victory.js').read_text()).replace('/*POLISH*/',Path('polish.css').read_text()+Path('adventure.css').read_text().replace('FONTDATA',base64.b64encode(Path('nunito.ttf').read_bytes()).decode())).replace('/*CHAPTERS*/',Path('chapters.js').read_text()))
