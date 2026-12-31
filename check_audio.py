from pathlib import Path
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':360,'height':800})
 errors=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.goto(Path('src/assets/index.html').absolute().as_uri())
 ev=page.evaluate
 ev("""window.fxlog=[];const play=sound;sound=k=>{fxlog.push(k);play(k)};window.created=0;const osc=AudioContext.prototype.createOscillator;AudioContext.prototype.createOscillator=function(){created++;return osc.call(this)};true""")
 page.locator('.subject').nth(1).click()
 page.wait_for_timeout(250)
 assert ev("audioCtx.state")=='running'
 ev("P.goals=15;P.days[day()]=10;begin('test',[task(52,4),task(53,4),task(54,4),task(55,4)],'test')")
 for i in range(4):
  right=ev('quiz.tasks[quiz.pos].opts.indexOf(quiz.tasks[quiz.pos].ans)')
  page.locator('.choice').nth(1-right if i==1 else right).click()
  page.locator('#response button').click()
 ev('experiment();$("r0").value=80;$("r1").value=3;experimentDraw();experimentDraw()')
 print(ev('[fxlog,created]'))
 assert ev('fxlog').count('lab')==1
 assert set(['tap','right','wrong','goal','finish','lab'])<=set(ev('fxlog'))
 ev('profile()')
 page.locator('#fxSwitch').click()
 before=ev('created')
 ev('Object.keys(effects).forEach(sound)')
 assert ev('created')==before
 page.reload()
 assert ev('P.sound===false')
 page.locator('.subject').nth(0).click()
 assert ev('!audioCtx')
 for width in [320,360,390,412,760]:
  page.set_viewport_size({'width':width,'height':800})
  assert ev('document.documentElement.scrollWidth<=innerWidth'),width
 assert not errors,errors
 print('Zvukové efekty, ztlumení a šířky rozhraní OK')
