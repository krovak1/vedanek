// Short synthesized UI sounds. No audio files, network or speech API needed.
let audioCtx, effectSeq=0
const effects={
 tap:[[0,650,395,.062,.047]],
 right:[[0,550,850,.12,.064],[.072,945,1120,.16,.048]],
 wrong:[[0,310,175,.18,.069],[.08,203,150,.12,.035]],
 finish:[[0,470,820,.20,.052],[.09,770,1230,.23,.044],[.18,1360,1520,.23,.026]],
 goal:[[0,570,910,.12,.05],[.075,930,1140,.13,.05],[.2,1160,1450,.26,.04],[.22,1700,1750,.25,.018]],
 lab:[[0,420,1080,.18,.052],[.095,1180,1260,.15,.035]],
 retry:[[0,360,330,.18,.049],[.09,440,380,.16,.032]]
}
function sound(kind){
 effectSeq++
 if(P.sound===false||P.volume===0||document.hidden)return
 try{
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC)return
  if(!audioCtx||audioCtx.state==='closed')audioCtx=new AC()
  const ctx=audioCtx
  if(ctx.state!=='running')ctx.resume().catch(()=>{})
  for(const [delay,f1,f2,length,level] of effects[kind]){
   const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+delay+.004
   osc.frequency.setValueAtTime(f1,t)
   osc.frequency.exponentialRampToValueAtTime(f2,t+length*.78)
   gain.gain.setValueAtTime(0,t)
   gain.gain.linearRampToValueAtTime(level*(P.volume??65)/65,t+.006)
   gain.gain.exponentialRampToValueAtTime(.0001,t+length)
   osc.connect(gain);gain.connect(ctx.destination)
   osc.onended=()=>{osc.disconnect();gain.disconnect()}
   osc.start(t);osc.stop(t+length+.01)
  }
 }catch(e){/* Lessons still work if the device has no available audio output. */}
}
document.addEventListener('click',e=>{
 const button=e.target.closest('button,summary')
 if(!button||button.disabled||button.matches('[data-silent],button[type=submit]'))return
 const id=effectSeq
 queueMicrotask(()=>{if(id===effectSeq)sound('tap')})
},true)
function labResult(ok){
 const w=$('win')
 if(ok&&!w.textContent&&w.dataset.tried)sound('lab')
 w.dataset.tried='1'
 w.textContent=ok?'✓ Výzva splněna!':''
}
function soundControls(){
 return `<section class="panel"><div class="row between"><b>Zvukové efekty</b><button id="fxSwitch" data-silent role="switch" aria-checked="${P.sound!==false}" onclick="toggleFx(this)">${P.sound===false?'Vypnuto':'Zapnuto'}</button></div><p class="muted">Tlačítka, odpovědi a odměny. Předčítání zůstává samostatné.</p><label for="vol">Hlasitost · <b id="percent">${P.volume??65} %</b></label><input id="vol" type="range" min="0" max="100" step="5" value="${P.volume??65}" oninput="P.volume=+this.value;$('percent').textContent=this.value+' %'" onchange="save();sound('right')"><div class="grid"><button class="chip" data-silent onclick="sound('right')">✓ Správně</button><button class="chip" data-silent onclick="sound('wrong')">× Chyba</button></div></section>`
}
function toggleFx(btn){
 P.sound=P.sound===false;save()
 btn.setAttribute('aria-checked',P.sound);btn.textContent=P.sound?'Zapnuto':'Vypnuto'
 if(P.sound)sound('tap')
}
