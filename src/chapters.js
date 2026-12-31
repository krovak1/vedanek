const chapter=(g=G)=>PLAN[S*13+g],year=g=>Number(chapter(g)[0]),years=()=>[...new Set(Array.from({length:13},(_,g)=>year(g)))],label=y=>y<=9?y+'. třída ZŠ':(y-9)+'. ročník SŠ',grade=i=>label(year(Math.floor(i/4)))
const yearOptions=y=>years().map(v=>`<option value="${v}" ${v===y?'selected':''}>${label(v)}</option>`).join('')
const options=g=>Array.from({length:13},(_,i)=>year(i)===year(g)?`<option value="${i}" ${g===i?'selected':''}>${i+1}. ${chapter(i)[1]}</option>`:'').join('')
function chooseYear(y,train=false){G=Array.from({length:13},(_,i)=>i).find(i=>year(i)===y);if(train)training();else home()}
function chapterIntro(g){return `<details class="panel"><summary>Úvod do kapitoly</summary><p id="intro">${chapter(g)[2]}</p><button class="chip" onclick="voice($('intro').innerText)">▷ Přečíst</button></details>`}
function focusCase(x){let [q,a,b,e]=x.h;return `<div class="panel"><div class="tag">Rozšíření · nepovinné</div><h3>${q}</h3><div id="tryIt">${mix([a,b]).map(v=>`<button class="choice" data-silent onclick="showCase(${v===a})">${v}</button>`).join('')}</div><details id="reason"><summary>Rozbor řešení</summary><div id="explain"><b>${a}</b><p>${e}</p></div><button class="chip" onclick="voice($('explain').innerText)">▷ Přečíst postup</button></details></div>`}
function showCase(ok){sound(ok?'right':'wrong');$('tryIt').innerHTML=ok?'<div class="ok">Správně! Zkus vysvětlit proč.</div>':'<div class="bad">Podívej se, ve kterém kroku se výsledek liší.</div>';$('reason').open=true}
function challenge(){let xs=yearRows();begin('Rozšíření · '+chapter()[1],mix(xs).map(x=>task(x.id,10)),'deep')}
function exam(){
 const group=years().filter(y=>y>=10).map(y=>mix(course().filter(x=>year(Math.floor(x.i/4))===y)))
 let pool=[];while(pool.length<24){for(const a of group)if(a.length&&pool.length<24)pool.push(a.pop())}
 begin('Maturitní trénink',mix(pool).map((x,i)=>task(x.id,[7,4,10,6,3,7,10,8][i%8])),'exam')
}
function labLinks(which){
 return '<div class="grid">'+['Základní pokus','Rozšířený pokus'].map((t,i)=>`<button class="${i===which?'on':''}" onclick="${i?'experiment()':'lab()'}">${t}</button>`).join('')+'</div>'
}
function experiment(){
 const [name,inputs,goal,id]=[
 ['Rozjezd z klidu',[['Zrychlení (m/s²)',1,8,2],['Doba (s)',1,10,5]],'Najdi dvě kombinace, při kterých vozík ujede 36 m. Má na konci vždy stejnou rychlost?',26],
 ['Amplitudová modulace',[['Hloubka modulace (%)',0,120,60,5],['Kmitočet tónu (kHz)',1,5,2]],'Nastav pásmo 6 kHz a hloubku 80 %. Potom překroč 100 % a sleduj místa, kde se obálky protnou.',48],
 ['Zatížený dělič',[['Dolní odpor R₂ (kΩ)',1,20,10],['Zátěž Rz (kΩ)',1,40,10]],'Zdroj má 12 V a R₁ má 10 kΩ. Nastav při připojené zátěži výstup 4 V. Porovnej ho s napětím naprázdno.',17],
 ['Ředění roztoku',[['Počáteční objem (ml)',10,100,40,10],['Přidaná voda (ml)',0,300,60,10]],'Výchozí koncentrace je 1 mol/l. Dostaň ji na 0,25 mol/l. Při změně přidané vody sleduj počet částic.',29]
 ][S]
 paint(labLinks(1)+`<h1 style="margin-top:20px">${name}</h1><div class="panel"><div id="sim"></div>${inputs.map(([n,min,max,val,step],i)=>`<label class="row between" for="r${i}">${n}<b id="v${i}"></b></label><input id="r${i}" type="range" min="${min}" max="${max}" step="${step||1}" value="${val}" oninput="experimentDraw()">`).join('')}${S===2?'<label class="row"><input type="checkbox" style="width:auto" id="loadR" checked onchange="experimentDraw()"> Připojit zátěž</label>':''}<div class="hint">${goal}</div><b id="win"></b></div><button class="full" onclick="lesson(${S*52+id})">K výkladu →</button>`,'lab',3)
 experimentDraw()
}
function experimentDraw(){
 const a=+$('r0').value,b=+$('r1').value
 $('v0').textContent=a;$('v1').textContent=b
 let art='',out='',why='',done=false
 if(S===0){
 const v=a*b,d=v*b/2,x=30+b*25,y=145-v*1.5
 art=`<path fill="var(--p)" d="M30 145L${x} ${y}V145Z"/><path fill="none" stroke="#71819e" d="M30 16V145H295"/><path stroke="currentColor" stroke-width="3" d="M30 145L${x} ${y}"/><text x="35" y="16">v (m/s)</text><text x="265" y="164">t (s)</text><circle cx="${x}" cy="${y}" r="5" fill="#ee8122"/><text x="${x-4}" y="${y-9}" text-anchor="end">${v} m/s</text>`
 out='s = ½at² = '+fmt(d)+' m';why='Plocha trojúhelníku pod grafem rychlosti je dráha. Jeho základna je '+b+' s a výška '+v+' m/s. Průměrná rychlost je '+fmt(v/2)+' m/s.';done=d===36
 }else if(S===1){
 const path=f=>Array.from({length:901},(_,i)=>(i?'L':'M')+(10+i/3).toFixed(2)+' '+(83-31*f(2*Math.PI*i/900)).toFixed(2)).join('')
 const env=t=>1+a/100*Math.cos(b*t)
 art=`<path stroke="#9eabc0" d="M10 83H310"/><g fill="none"><path stroke="currentColor" d="${path(t=>env(t)*Math.cos(30*t))}"/><path stroke="#ce5515" stroke-width="2" d="${path(env)} ${path(t=>-env(t))}"/></g><text x="10" y="166">0 ms</text><text x="266" y="166">1 ms</text>`
 out='Pásmo '+(2*b)+' kHz · nosná 30 kHz';why=(a?'Postranní složky leží na '+(30-b)+' a '+(30+b)+' kHz. ':'Při nulové modulaci zůstává jen nosná. ')+(a>100?'Přemodulování způsobí změny fáze. Běžný obálkový detektor zkreslí tón.':'Oranžové křivky ukazují meze rozkmitu vysokofrekvenčního signálu.');if(!a)out='Pouze nosná 30 kHz';done=b===3&&a===80
 }else if(S===2){
 const conn=$('loadR').checked,r=conn?a*b/(a+b):a,v=12*r/(10+r)
 $('r1').disabled=!conn
 art=`<g fill="none" stroke="currentColor" stroke-width="2.5"><path d="M34 10H114V24M114 60V104M114 139V155H34M114 80H272"/><rect x="101" y="24" width="26" height="36"/><rect x="101" y="104" width="26" height="35"/>${conn?'<path d="M230 80V104M230 139V155H114"/><rect x="217" y="104" width="26" height="35"/>':''}</g><text x="7" y="26">12 V</text><text x="10" y="151">0 V</text><text x="139" y="46">R₁ = 10 kΩ</text><text x="57" y="125">R₂</text><text x="246" y="125">${conn?'Rz':''}</text><text x="157" y="74" fill="#b14500">${fmt(v)} V</text>`
 out='U₂ = '+fmt(v)+' V';why='Dolní část děliče má '+fmt(r)+' kΩ. Horním odporem teče '+fmt(12/(10+r))+' mA. Bez zátěže je výstup '+fmt(12*a/(10+a))+' V.';done=conn&&Math.abs(v-4)<1e-8
 }else{
 const h=(a+b)*.32,c=a/(a+b)
 art=`<rect x="68" y="${146-h}" width="184" height="${h}" fill="hsl(165,65%,${92-45*c}%)"/><path d="M68 14V146H252V14" fill="none" stroke="currentColor" stroke-width="3"/>${Array.from({length:a/10},(_,i)=>`<circle cx="${80+(i*53)%161}" cy="${146-h*(0.2+((i*37)%65)/100)}" r="2.5" fill="#173763"/>`).join('')}<text x="160" y="165" text-anchor="middle">${a+b} ml</text>`
 out='c₂ = '+fmt(c)+' mol/l';why='Každý bod představuje 10 mmol rozpuštěné látky. Celkem je jí '+a+' mmol. V tomto modelu se objemy sčítají. Koncentrace je '+a+' mmol děleno '+(a+b)+' ml.';done=c===.25
 }
 $('sim').innerHTML=`<svg viewBox="0 0 320 174" style="font-size:13px;width:100%;max-height:245px;color:var(--g)">${art}</svg><p class="eq">${out}</p><p>${why}</p>`
 labResult(done)
}
