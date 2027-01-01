// Short synthesized UI sounds. No audio files, network or speech API needed.
let audioCtx, effectSeq=0
const effects={
 tap:[[0,830,305,.067,.067],[.003,340,128,.08,.048]],
 start:[[0,285,520,.12,.075],[.08,520,825,.165,.058]],
 flip:[[0,270,920,.068,.043],[.045,1120,440,.056,.038]],
 hint:[[0,680,715,.18,.042],[.045,1390,1440,.22,.022]],
 right:[[0,540,705,.135,.083],[.085,978,1050,.245,.07],[.09,1975,2105,.14,.026]],
 combo:[[0,610,860,.12,.077],[.066,1000,1180,.166,.064],[.148,1490,1520,.23,.048],[.19,2260,2310,.19,.014]],
 wrong:[[0,330,225,.145,.09,'triangle'],[.11,215,132,.185,.085,'triangle'],[.116,440,260,.18,.024]],
 goal:[[0,450,860,.11,.08],[.084,900,1100,.17,.069],[.19,1100,1500,.32,.068],[.24,2220,2270,.3,.024]],
 lab:[[0,310,820,.135,.084],[.09,828,1330,.235,.072],[.18,1630,1710,.18,.032]],
 retry:[[0,475,365,.19,.059],[.135,385,490,.25,.056]],
 finish:[]
}
// Each star has a glassy strike. A short two-part brass-like burst closes the animation.
function celebration(n){
 const cues=[]
 for(let i=0;i<n;i++){
  const t=.08+.26*i, f=[740,940,1220][i]
  cues.push([t,f*.72,f,.17,.082],[t+.026,f,f,.38,.05],[t+.028,f*2.03,f*2,.24,.028],[t,210,90,.105,.07])
 }
 for(const [t,hz,d] of [[.85,390,.128],[1.006,522,.72]]){
  for(const [ratio,amp] of [[.5,.075],[1,.104],[1.5,.055],[2,.043],[3,.023],[4,.01]])
   cues.push([t,hz*ratio*.95,hz*ratio,d,amp,'brass'])
 }
 if(n===3)cues.push([1.13,1580,1590,.32,.034],[1.245,2120,2130,.34,.027],[1.36,2610,2620,.31,.017])
 return cues
}
const playing=new Set()
function stopEffects(){for(const node of playing)try{node.stop()}catch{}playing.clear()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopEffects()})
function sound(kind,n=3){
 effectSeq++
 if(P.sound===false||P.volume===0||document.hidden)return
 try{
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC)return
  if(!audioCtx||audioCtx.state==='closed')audioCtx=new AC()
  const ctx=audioCtx
  if(ctx.state!=='running')ctx.resume().catch(()=>{})
  const base=ctx.currentTime+.008
  const notes=kind==='finish'?celebration(n):effects[kind]
  for(const [delay,f1,f2,length,level,wave] of notes){
   const osc=ctx.createOscillator(),gain=ctx.createGain(),t=base+delay
   if(wave==='triangle')osc.type=wave
   osc.frequency.setValueAtTime(f1,t)
   osc.frequency.exponentialRampToValueAtTime(f2,t+(wave==='brass' ? 0.022 : length*.58))
   gain.gain.setValueAtTime(0,t)
   gain.gain.linearRampToValueAtTime(level*(P.volume??65)/65,t+.006)
   if(wave==='brass')gain.gain.linearRampToValueAtTime(level*(P.volume??65)/85,t+length*.55)
   gain.gain.exponentialRampToValueAtTime(.0001,t+length)
   osc.connect(gain);gain.connect(ctx.destination)
   playing.add(osc);osc.onended=()=>{playing.delete(osc);osc.disconnect();gain.disconnect()}
   osc.start(t);osc.stop(t+length+.01)
  }
 }catch(e){/* Lessons still work if the device has no available audio output. */}
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button,summary')
 if(!button||button.disabled||button.matches('[data-silent],button[type=submit]'))return
 const id=effectSeq
 const cue=button.matches('summary,nav button,.subject')?'flip':'tap'
 setTimeout(()=>{if(id===effectSeq)sound(cue)},0)
},true)
function labResult(ok){
 const w=$('win')
 if(ok&&!w.textContent&&w.dataset.tried)sound('lab')
 w.dataset.tried='1'
 w.textContent=ok?'✓ Výzva splněna!':''
}
function soundControls(){
 return `<section class="panel"><div class="row between"><b>Zvukové efekty</b><button id="fxSwitch" data-silent role="switch" aria-checked="${P.sound!==false}" onclick="toggleFx(this)">${P.sound===false?'Vypnuto':'Zapnuto'}</button></div><p class="muted">Tlačítka, odpovědi a odměny. Předčítání zůstává samostatné.</p><label for="vol">Hlasitost · <b id="percent">${P.volume??65} %</b></label><input id="vol" type="range" min="0" max="100" step="5" value="${P.volume??65}" oninput="P.volume=+this.value;$('percent').textContent=this.value+' %'" onchange="save();sound('right')"><div class="grid"><button class="chip" data-silent onclick="sound('right')">✓ Správně</button><button class="chip" data-silent onclick="sound('wrong')">× Chyba</button></div><button class="full pale" data-silent onclick="stopEffects();sound('finish',3)">★ ★ ★ Přehrát vítězné tadá</button></section>`
}
function toggleFx(btn){
 P.sound=P.sound===false;save()
 btn.setAttribute('aria-checked',P.sound);btn.textContent=P.sound?'Zapnuto':'Vypnuto'
 if(P.sound)sound('tap');else stopEffects()
}
