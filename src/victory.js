function medalCount(z,pass){
 if(!pass)return 0
 if(z.correct===z.tasks.length&&!z.hints)return 3
 return z.correct*5>=z.tasks.length*4&&(!z.hints||z.correct===z.tasks.length)?2:1
}
function rankOf(id,l){return P.medals?.[id*3+l]||0}
function medalsTotal(s){return Object.entries(P.medals||{}).reduce((n,[k,v])=>n+(Math.floor(Number(k)/156)===s?v:0),0)}
function personalBest(id,l){
 const n=rankOf(id,l)
 return n?`<span class="bestStars" aria-label="Nejlepší výsledek ${n} ze 3">${'★'.repeat(n)}${'☆'.repeat(3-n)}</span>`:''
}
function burst(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return ''
 const palette=['#ffde54','#ff8a93','#75f9e4','#fff','#ba9eff','#6ccaff']
 return '<div class="confetti" aria-hidden="true">'+Array.from({length:44},(_,i)=>
 `<i style="left:${(i*47)%101}%;background:${palette[i%6]};--delay:${(i*19)%47/100}s;--drift:${(i*13)%79-39}px;--life:${1.25+i%8/8}s"></i>`).join('')+'</div>'
}
function prizeStar(i,n){
 const lit=i<n
 return `<div class="prize ${lit?'lit':''}" style="--delay:${.08+i*.26}s"><svg viewBox="0 0 100 104" aria-hidden="true"><path fill="${lit?'#ce6904':'#192e70'}" transform="translate(0 6)" d="M50 4L65 32L97 38L74 62L79 94L50 80L21 94L26 62L3 38L35 32Z"/><path fill="${lit?'#ffcd32':'#45599c'}" stroke="${lit?'#ffef9f':'#7486c0'}" stroke-width="4" stroke-linejoin="round" d="M50 4L65 32L97 38L74 62L79 94L50 80L21 94L26 62L3 38L35 32Z"/>${lit?'<path fill="#fff094" d="M50 9L50 49L9 39L37 35Z"/><path fill="#f79419" d="M50 49L91 40L71 61L76 89L50 77Z"/><path d="M36 40L42 39L49 25" stroke="white" fill="none" stroke-width="5" stroke-linecap="round"/>':''}</svg></div>`
}
function victory(z,pass,pct,n){
 const won=z.tasks.some(t=>t.goal)
 const title=pass?(z.mode==='exam'?'Zkouška splněna!':'Úkol dokončen!'):'Ještě jeden pokus?'
 const msg=n===3?'Bez jediné chyby a bez nápovědy!':pass?'Pro tři hvězdy odpověz na vše správně bez pomoci.':'Na splnění potřebuješ '+Math.ceil(z.pos*(z.mode==='exam'?0.75:0.7))+' správných odpovědí.'
 return `<section class="podium ${pass?'winner':''}" aria-live="polite">
 ${pass?burst():''}<div class="tag">${esc(z.title)}${z.mode==='path'?' · Lekce '+(z.l+1):''}</div>
 <div class="trophies" role="img" aria-label="Získané hvězdy ${n} ze 3">${[0,1,2].map(i=>prizeStar(i,n)).join('')}</div>
 <div class="champ">${ota(pass?'win':'oops')}</div>
 <h1>${title}</h1><p>${msg}</p>
 <div class="scoreline"><div><strong>${z.correct} / ${z.pos}</strong>Správně</div><div><strong>${pct} %</strong>Úspěšnost</div><div><strong>+${z.stars} ★</strong>Body</div></div>
 ${won?'<div class="goalBadge">✓ Denní cíl splněn!</div>':''}</section>`
}
function nextAction(z,pass){
 if(z.mode!=='path')return ''
 if(!pass)return `<button class="main full" onclick="start(${z.id},${z.l})">Zkusit znovu ↻</button>`
 const next=z.l<2?`start(${z.id},${z.l+1})`:D[z.id].i<51?`lesson(${z.id+1})`:'training()'
 const reward=z.badge==null?'':`<button class="full treasure" onclick="G=${z.badge};treasure()">🎁 Otevřít truhlu s odznakem</button>`
 return `${reward}<button class="main full" onclick="${next}">${z.l<2?'Další lekce':D[z.id].i<51?'Další téma':'Maturitní trénink'} →</button>`
}
