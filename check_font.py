from playwright.sync_api import sync_playwright
from pathlib import Path
import os
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROME'),args=['--no-sandbox'])
 p=b.new_page(viewport={'width':360,'height':800})
 p.goto(Path('src/assets/index.html').absolute().as_uri())
 ev=p.evaluate
 c=p.context.new_cdp_session(p)
 c.send('DOM.enable')
 c.send('CSS.enable')
 for action in ['home()','lesson(0)','start(0,0)','answer(quiz.tasks[0].ans)','library()','training()','experiment()','profile()']:
  ev(action)
  ev('document.fonts.ready')
  assert ev("""[...document.querySelectorAll('body *')].filter(n=>n.getClientRects().length&&n.textContent.trim()).every(n=>getComputedStyle(n).fontFamily.startsWith('Nunito'))"""),action
  assert ev('document.documentElement.scrollWidth<=innerWidth'),action
 ev('''document.body.innerHTML='<p>Příliš žluťoučký kůň úpěl ďábelské ódy. Řešení měření napětí.</p><button>Správná odpověď</button>' ''')
 ev('document.fonts.ready')
 for selector in ['p','button']:
  node=c.send('DOM.querySelector',{'nodeId':c.send('DOM.getDocument')['root']['nodeId'],'selector':selector})
  fonts=c.send('CSS.getPlatformFontsForNode',node)['fonts']
  print(selector,fonts)
  assert fonts and all('Nunito' in f['familyName'] and f['isCustomFont'] for f in fonts)
