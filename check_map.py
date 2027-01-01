from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':320,'height':720})
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto(Path('src/assets/index.html').absolute().as_uri())
 ev=p.evaluate
 ev('document.fonts.ready')
 for width in [320,390,760]:
  p.set_viewport_size({'width':width,'height':780})
  assert ev('''()=>{for(let s=0;s<4;s++){change(s);for(let g=0;g<13;g++){
   G=g;home()
   if(document.querySelectorAll('.stop').length!==4||document.documentElement.scrollWidth>innerWidth)return false
  }}return true}''')
 ev('change(0);G=0;P.levels={0:3,1:3,2:3,3:2};begin("test",[task(3,4)],"path",3,2);answer(quiz.tasks[0].ans);advance()')
 assert p.locator('.treasure').count()==1
 p.locator('.treasure').click()
 assert 'Odznak získán!' in p.inner_text('main')
 ev('profile()')
 assert '1/52' in p.inner_text('main')
 assert not errors,errors
 print('52 kapitol, mapa, odznak a sbírka OK')
