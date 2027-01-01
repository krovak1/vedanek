const worlds=['Hvězdárna','Město robotů','Údolí energie','Zahrada živlů']
const palettes=[
 ['#172e88','#5361df','#ffafa2','#7064cc','#274eae','#122d73'],
 ['#321164','#8335ba','#ff94ac','#a448c7','#56369c','#2b1d68'],
 ['#81302d','#db4a32','#ffd867','#cc6a45','#97424d','#632349'],
 ['#004c5a','#00838a','#ffde7a','#36abb3','#167682','#074452']
]
function nightSky(s){
 const [top,mid,light,far,near,base]=palettes[s]
 const dots=Array.from({length:38},(_,i)=>`<circle cx="${(17+i*173)%440}" cy="${(i*i*31+6)%143}" r="${i%7===1?1.7:.9}" opacity="${.24+i%6*.12}"/>`).join('')
 const skyline=Array.from({length:12},(_,i)=>`<g transform="translate(${i*40},${146+(i*61)%49})"><rect y="-10" width="34" height="90" rx="4" fill="${near}"/><path d="M5 0H28M5 8H28M5 16H28M5 24H28" stroke="#7cf9ff" stroke-width="3" stroke-dasharray="4 4"/></g>`).join('')
 const mill=(x,y,k)=>`<g transform="translate(${x},${y}) scale(${k})"><path d="M-2 0L-5 80H5L2 0" fill="#ffefdd"/><g class="rotor">${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M0 0L-4 -14L0 -47L3 -15Z" fill="#fffef0"/>`).join('')}<circle r="4" fill="#ff6c48"/></g></g>`
 const pine=(x,y,h)=>`<path d="M${x} ${y}l${-h*.35} ${h}h${h*.7}Z" fill="${base}"/>`
 const scene=[
 `<g transform="translate(394 152)"><path fill="#dddafa" d="M-33 0V43H33V0"/><path fill="#99a9ed" d="M8 0H33V43H8Z"/><path fill="#ff9779" d="M-35 0A35 35 0 0 1 35 0Z"/><path fill="#673f8b" d="M-10 0Q-10 -25 6 -34L17 -30Q2 -22 3 0Z"/><path d="M-6 -15L-36 -45" stroke="#132965" stroke-width="12"/><path d="M-42 -39L-30 -51" stroke="#ffca59" stroke-width="7"/><path d="M-37 0H37" stroke="#392f72" stroke-width="5"/><path d="M-21 17H20" stroke="#555aa4" stroke-dasharray="6 6" stroke-width="11"/></g>`,
 skyline+`<g transform="translate(387 104)"><path d="M-11 65L0 0L11 65M-7 44L9 59M7 44L-9 59" stroke="#f4e3ff" stroke-width="4" fill="none"/><circle r="6" fill="#ffbb57"/><path d="M-11 -10Q-21 0 -11 10M11 -10Q21 0 11 10M-19 -18Q-36 0 -19 18M19 -18Q36 0 19 18" fill="none" stroke="#9ffff4" stroke-width="3"/></g>`,
 mill(389,115,.95)+mill(220,154,.55)+mill(70,143,.7),
 `<g transform="translate(389 117)"><path d="M-13 0V26L-38 70Q-41 80 -30 80H30Q41 80 38 70L13 26V0Z" fill="#aafadf" stroke="#e8fffe" stroke-width="4"/><path d="M-18 42Q-8 36 0 42T18 42L34 73H-34Z" fill="#fc6c93"/><path d="M-20 1H20" stroke="white" stroke-width="7"/><g fill="#eaff93"><circle cy="-12" r="5"/><circle cx="-11" cy="-26" r="7"/><circle cx="6" cy="-42" r="4"/></g></g>`
 ][s]
 return `<svg class="scenery" viewBox="0 0 440 224" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${top}"/><stop offset=".5" stop-color="${mid}"/><stop offset=".83" stop-color="${light}"/></linearGradient><linearGradient id="shade"><stop stop-color="${top}" stop-opacity=".85"/><stop offset=".7" stop-color="${top}" stop-opacity="0"/></linearGradient></defs>
 <rect width="440" height="224" fill="url(#sky)"/><g fill="white">${dots}<path d="M240 30l3 9 10 3-10 3-3 10-3-10-10-3 10-3zM404 20l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></g>
 <g transform="translate(361 54) rotate(-23)"><circle r="32" fill="#ffdc8866"/><circle r="23" fill="#fff0b5"/>${s===0?'<ellipse rx="39" ry="7" stroke="#ffb355" stroke-width="5" fill="none"/><path d="M-22 -4A23 23 0 0 1 22 -4Z" fill="#fff0b5"/>':''}</g>
 <path d="M0 164L75 81L123 139L156 110L201 159L266 79L327 160L401 121L440 148V224H0Z" fill="${far}"/>
 <path d="M225 129L266 79L297 120L274 109L267 119L256 104Z" fill="#fff" opacity=".8"/>
 <path d="M0 171Q81 106 199 167T440 154V224H0Z" fill="${near}"/>${scene}
 <path d="M0 185Q100 154 201 201T440 174V224H0Z" fill="${base}"/>
 ${Array.from({length:21},(_,i)=>pine((i*71)%440,183+i%6*5,50)).join('')}
 <rect width="440" height="224" fill="url(#shade)"/></svg>`
}
function ota(mood='idle'){
 const happy=mood==='win',oops=mood==='oops'
 const eyes=[48,112].map((x,i)=>`<g transform="translate(${x},79)"><circle r="31" fill="#fffef1" stroke="#153658" stroke-width="5"/>${happy?'<path d="M-13 5Q0 -17 13 5" stroke="#17304c" stroke-width="7" fill="none" stroke-linecap="round"/>':`<g class="pupil" transform="translate(${i?-3:3} ${oops?5:0})"><ellipse rx="${oops?10:15}" ry="${oops?12:18}" fill="#142e51"/><circle cx="-4" cy="-7" r="5" fill="white"/><circle cx="6" cy="4" r="2.6" fill="#7adfff"/></g>`}</g>`).join('')
 const gear=[
 '<path d="M9 85C-8 -8 167 -8 151 85" fill="#acffff33" stroke="#e2faff" stroke-width="8"/><path d="M29 36Q47 15 83 16" stroke="white" stroke-width="5" stroke-linecap="round" fill="none"/>',
 '<path d="M11 70C10 -1 150 -1 149 70M80 24V9" stroke="#f4ceff" stroke-width="8" fill="none"/><circle cx="80" cy="9" r="8" fill="#ff8564"/>',
 '<path d="M19 48A61 43 0 0 1 141 48Z" fill="#ffbf23" stroke="#fff195" stroke-width="4"/><path d="M80 8V45M10 46H150" stroke="#ff9124" stroke-width="10" stroke-linecap="round"/>',
 '<path d="M28 34Q77 11 132 34L116 50L80 42L35 50Z" fill="white"/><circle cx="80" cy="32" r="16" fill="#fc6faf"/><path d="M80 22V42M70 32H90" stroke="white" stroke-width="6"/>'
 ][S]
 return `<svg class="ota ${mood}" viewBox="0 0 160 185" aria-hidden="true"><ellipse cx="80" cy="173" rx="56" ry="8" fill="#10275533"/><g class="bob"><path d="M47 164L38 171H60M113 164L122 171H100" fill="none" stroke="#ffa72b" stroke-width="11" stroke-linecap="round"/><path fill="#0ab59f" d="M17 76L14 23L52 38Q82 22 110 38L146 23L143 76V117Q141 165 80 166Q19 165 17 117Z"/><path d="M17 79Q18 32 80 32T143 79L130 125Q77 166 30 125Z" fill="#50eaca"/><ellipse cx="80" cy="131" rx="44" ry="33" fill="#ffffec"/><path d="${happy?'M33 115Q-8 75 4 111T40 137M127 115Q168 75 156 111T120 137':'M26 112Q0 112 13 151Q29 162 44 131M134 112Q160 112 147 151Q131 162 116 131'}" fill="#089b91"/>${gear}<g fill="#ff9c49"><rect x="4" y="65" width="17" height="37" rx="8"/><rect x="139" y="65" width="17" height="37" rx="8"/></g>${eyes}<path d="M65 103Q80 91 95 103L80 119Z" fill="#ff9c12"/><path d="M61 125L80 133L99 125V149L80 142L61 149Z" fill="#f95369"/><circle cx="80" cy="137" r="7" fill="#ffad3d"/>${oops?'<path d="M35 105q-12 17 0 17t0-17" fill="#4aabf5"/>':''}</g></svg>`
}
function pathHome(){
 const rows=course().slice(G*4,G*4+4),n=rows.find(x=>level(x.id)<3)||rows[0],t=total(),today=P.days[day()]||0,r=P.resume
 const completed=rows.reduce((v,x)=>v+level(x.id),0)
 const path=rows.map((x,i)=>`<button class="stop ${i%2?'east':''} ${level(x.id)===3?'cleared':x===n?'current':''}" onclick="lesson(${x.id})"><span class="coin">${level(x.id)===3?'✓':x.i+1}</span><span class="signboard">${x.t}<small>${'★'.repeat(level(x.id))}${'☆'.repeat(3-level(x.id))}</small></span></button>`).join('')
 const earned=completed===12
 paint(`<div class="grid courses">${subjects.map((s,i)=>`<button class="subject ${i===S?'on':''}" aria-pressed="${i===S}" onclick="change(${i})"><i style="background:${colors[i][0]}">${subjectArt[i]}</i>${s}</button>`).join('')}</div>
 <div class="hero vista">${nightSky(S)}<div class="heroWords"><div class="tag">${worlds[S]} · ${G+1}/13</div><h1>${t===156?'Cesta dokončena!':n.t}</h1><p>${grade(n.i)} · ${level(n.id)===3?'Opakování':'Lekce '+(level(n.id)+1)+'/3'}</p><button onclick="${t===156?'training()':'lesson('+n.id+')'}">${t===156?'Na zkoušku':t?'Pokračovat':'Začít s Otou'} ▶</button></div>${ota()}</div>
 ${r?`<button class="full pale" onclick="resume()">Dohrát · ${esc(r.title)} (${r.pos+1}/${r.tasks.length})</button>`:''}
 <div class="daily"><span>★</span><div class="grow"><div class="row between"><b>${today>=P.goals?'Cíl splněn!':'Denní cíl'}</b><b>${today} / ${P.goals}</b></div>${bar(today,P.goals)}</div><button class="chip" onclick="training()">↻ ${due().length} opak.</button></div>
 <div class="row between"><h2>Moje výprava</h2><select aria-label="Ročník" style="width:auto" onchange="chooseYear(+this.value)">${yearOptions(year(G))}</select></div>
 <select aria-label="Kapitola" onchange="G=+this.value;home()">${options(G)}</select>
 <div class="trail"><svg class="track" viewBox="0 0 320 450" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="trees" width="103" height="134" patternUnits="userSpaceOnUse"><path d="M6 76l12-27 12 27H24l10 15H3l10-15Z" fill="#286d9544"/><path d="M68 29l4 4 5-7m8 81 4 4 5-7" stroke="#fff9" stroke-width="3" fill="none"/></pattern></defs><rect width="320" height="450" fill="url(#trees)"/><path id="route" d="M65 45C65 105 255 75 255 136S65 169 65 228S255 257 255 316Q255 384 160 393" stroke="#fff9" stroke-width="20" fill="none" stroke-linecap="round"/><use href="#route" stroke-dasharray="5 13" style="filter:brightness(.85)"/></svg>
 ${path}<button class="treasure" onclick="treasure()">${earned?'🏅 Odměna kapitoly':'🎁 Truhla · '+completed+'/12'}</button></div>
 ${chapterIntro(G)}<div class="row between">${G?'<button onclick="G--;home()">← Zpět</button>':'<span></span>'}${G<12?'<button class="main" onclick="G++;home()">'+(year(G+1)===year(G)?'Další kapitola':'Další ročník')+' →</button>':'<button onclick="training()">Zkouška →</button>'}</div>
 <p class="muted">${subjects[S]} · ${t} ze 156 lekcí. Rozdělení do ročníků je orientační.</p>`,'home',0)
}
function treasure(){
 const rows=course().slice(G*4,G*4+4),remaining=12-rows.reduce((v,x)=>v+level(x.id),0)
 stopEffects();sound(remaining?'hint':'chest')
 paint(`<div class="podium ${remaining?'':'winner'}">${remaining?'':burst()}<div class="tag">${worlds[S]} · ${G+1}/13</div><div style="font-size:84px">${remaining?'🎁':'🏅'}</div><h1>${remaining?'Truhla čeká':'Odznak získán!'}</h1><h3>${chapter()[1]}</h3><p>${remaining?'Dokonči všechny tři lekce u každého ze čtyř témat. Zbývá dokončit '+remaining+' z 12 lekcí.':'Tahle kapitola je tvoje! Odznak najdeš ve svém profilu.'}</p></div><button class="main full" onclick="home()">Zpět na mapu</button>`,'treasure',0)
}
function collection(){
 const cards=PLAN.map((r,i)=>[0,1,2,3].every(k=>level(i*4+k)===3)?`<button class="item" onclick="change(${Math.floor(i/13)});G=${i%13};treasure()">🏅 ${r[1]}</button>`:'').filter(Boolean)
 return `<details class="panel"><summary>🏅 Sbírka odznaků · ${cards.length}/52</summary>${cards.join('')||'Za každou dokončenou kapitolu získáš jeden odznak.'}</details>`
}
function quizScene(z,x,t){
 const dots=z.tasks.map((item,i)=>`<i class="${item.checked?item.ok?'hit':'miss':i===z.pos?'here':''}"></i>`).join('')
 return `<div class="row levelmeter"><button class="flat" onclick="go(tab)">✕</button><div class="dots">${dots}</div><b>${z.pos+1}/${z.tasks.length}</b></div>
 <div class="stage">${nightSky(S)}${ota()}<div class="callout"><div class="tag">${subjects[S]}</div><strong>${x.t}</strong><div id="cheer">${z.combo>=2?'🔥 '+z.combo+' v řadě!':t.input?'Zkus to spočítat':z.pos?'Jdeme dál!':'Jdeme na to!'}</div></div></div>
 <div class="question"><div class="row between"><span class="tag">${t.input?'Napiš výsledek':'Vyber odpověď'}</span><button class="chip" onclick="voice(quiz.tasks[quiz.pos].q)">▷ Poslech</button></div><div class="quiz">${t.q}</div></div>`
}
function react(t){
 const area=document.querySelector('.stage')
 area.querySelector('.ota').outerHTML=ota(t.ok?'win':'oops')
 $('cheer').textContent=t.ok?(t.goal?'Cíl splněn!':t.combo>=3?'Parádní série!':['Výborně!','Skvělý zásah!','Přesně tak!'][quiz.pos%3]):'To zvládneme!'
 const here=document.querySelector('.dots .here')
 if(here)here.className=t.ok?'hit':'miss'
 if(t.ok&&!t.hint)area.insertAdjacentHTML('beforeend','<b class="floatScore">+5 ★</b>'+burst())
 window.scrollTo(0,0)
}
