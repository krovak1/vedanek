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
 page.on('dialog',lambda dialog:dialog.accept())
 page.locator('.hero button').click()
 page.locator('button.item').first.click()
 for i in range(6):
  page.locator('.choice').nth(ev('quiz.tasks[quiz.pos].opts.indexOf(quiz.tasks[quiz.pos].ans)')).click()
  if i==2:assert page.locator('.combo').is_visible()
  page.locator('#response button').click()
 assert page.locator('.lit').count()==3
 assert ev('rankOf(0,0)')==3
 page.wait_for_timeout(1080)
 page.screenshot(path='/tmp/stars.png')
 page.locator('button.main.full').click()
 assert ev('quiz.l')==1
 ev('P.resume=null;home()')
 for correct,n in [(0,0),(7,1),(8,2),(10,3)]:
  ev(f"""()=>{{begin('test',Array.from({{length:10}},()=>task(0,4)),'path',0,0);while(P.resume){{answer(quiz.pos<{correct}?quiz.tasks[quiz.pos].ans:'x');advance()}}}}""")
  assert page.locator('.lit').count()==n
  assert ev('rankOf(0,0)')==3
 page.reload()
 assert ev('rankOf(0,0)')==3
 ev('importData(JSON.stringify({vedanek:1,list:[P]}))')
 assert ev('rankOf(0,0)')==3
 page.emulate_media(reduced_motion='reduce')
 ev("begin('test',[task(0,4)],'path',0,1);hint();answer(quiz.tasks[0].ans);advance()")
 assert page.locator('.lit').count()==2
 assert not page.locator('.confetti').count()
 assert not errors,errors
 print('Victory and profile tests passed')
