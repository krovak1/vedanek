from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__("os").environ.get("CHROME"),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':360,'height':800})
 page.on('pageerror',lambda e: print('ERROR',e))
 page.goto(Path('src/assets/index.html').absolute().as_uri())
 ev=page.evaluate
 page.screenshot(path='/tmp/home.png')
 print(ev('''()=>{let errors=[]; for(let s=0;s<4;s++){change(s);lab();training();library();for(let x of course()){lesson(x.id); if(document.documentElement.scrollWidth>360)errors.push(x.t); for(let j=0;j<11;j++){let t=task(x.id,j);if(!t.opts.includes(t.ans)||new Set(t.opts).size!==t.opts.length)errors.push(t)}}}return errors}'''))
 ev('change(0);lesson(0);start(0,0)')
 ev('answer(quiz.tasks[0].ans)')
 page.reload()
 print(ev('''()=>{resume();advance();for(let l=0;l<3;l++){if(l){lesson(0);start(0,l)}while(P.resume){answer(quiz.tasks[quiz.pos].ans);advance()}}return [P.xp,P.levels,streak()]}'''))
 print(ev('''()=>{let n=0;for(let s=0;s<4;s++){change(s);training();exam();while(P.resume){answer(quiz.tasks[quiz.pos].ans);advance();n++}}return [n,P.exam]}'''))
 ev('change(3);lesson(51+156)')
 page.screenshot(path='/tmp/theme.png')
 print(ev('''()=>{let n=0;for(let s=0;s<4;s++){change(s);library();for(let i=0;i<13;i++){oral(s*13+i);if(!$('draft'))throw Error();n++}}return n}'''))
 print(ev('''()=>{let old=window.confirm;window.confirm=()=>true;let n=0;save=()=>{};ask=()=>{};for(let s=0;s<4;s++){change(s);training();for(let i=0;i<13;i++){G=i;training();for(let j=0;j<9;j++){$('year').value=i;$('set').value=j;setTest();if(quiz.tasks.length!==20||quiz.tasks.some(t=>Math.floor(D[t.id].i/4)!==i))throw Error();n+=quiz.tasks.length}}}return n}'''))
 page.reload()
 page.on('dialog',lambda dialog:dialog.accept())
 print(ev('''()=>{oral(0);$('draft').value='pokus';$('draft').dispatchEvent(new Event('input'));let raw=JSON.stringify({vedanek:1,list:[P]});importData(raw);return [state.list.length,P.notes[0],P.xp,P.exam]}'''))
 print(ev('''()=>{change(0);begin('Test',[task(0,4)],'test');answer('chyba');advance();training();let n=due().length;review();answer(quiz.tasks[0].ans);advance();return [n,due().length]}'''))
 print(ev('''()=>{let ok=[];for(let [id,a,b,str] of [[11,2,4,'0,5'],[11,2,4,'1/2'],[35,2,4,'-2']]){let t=task(id,7);t.a=a;t.b=b;t.ans=fmt(F[id](a,b));begin('test',[t],'test');answer(str);ok.push(t.ok);advance()}return ok}'''))
 page.reload()
 assert ev('''()=>{for(let s=0;s<4;s++){change(s);if(year(0)!==[6,10,10,8][s])return false
 let covered=new Set();for(let y of years()){chooseYear(y);if(document.querySelector('[aria-label="Ročník"]').value!=y)return false
 for(let o of document.querySelector('[aria-label="Kapitola"]').options){if(year(+o.value)!==y)return false;covered.add(+o.value)}}
 if(covered.size!==13)return false
 for(let x of course()){lesson(x.id);showCase(true);if(!$('reason').open||!$('explain').textContent.includes(x.h[3]))return false}
 experiment();let [a,b]=[[2,6],[80,3],[10,10],[50,150]][s];$('r0').value=a;$('r1').value=b;experimentDraw();if(!$('win').textContent)return false
 training();exam();if(new Set(quiz.tasks.map(t=>year(Math.floor(D[t.id].i/4)))).size!==4||quiz.tasks.some(t=>year(Math.floor(D[t.id].i/4))<10))return false
 P.resume=null;quiz=null;home()
 }return true}''')
 ev('change(1);experiment()')
 page.screenshot(path='/tmp/am.png',full_page=True)
 print('Ročníky, kapitoly, rozbory, zkoušky a pokusy OK')
