// Procedural offline sound effects. Values are delay, initial/final Hz, duration, level and timbre.
let audioCtx, effectSeq=0, mixer, limiter
const effects={
 tap:[[0,645,174,.083,.19],[0,1850,640,.04,.06,'air'],[.01,328,124,.085,.1]],
 start:[[0,205,485,.18,.19,'triangle'],[.085,478,940,.26,.18],[.115,920,1890,.18,.06],[0,380,2520,.18,.095,'air']],
 flip:[[0,430,3100,.13,.16,'air'],[.05,827,350,.115,.115],[.09,325,154,.08,.105]],
 hint:[[0,390,839,.138,.18],[.083,705,1450,.19,.12],[.14,1460,1480,.29,.066]],
 right:[[0,390,758,.086,.2],[0,731,739,.178,.16],[.09,986,1112,.39,.225],[.092,2190,2224,.235,.075],[.09,3600,5300,.09,.08,'air']],
 combo:[[0,612,848,.146,.21],[.07,990,1155,.215,.18],[.16,1325,1500,.4,.18],[.16,740,750,.35,.15],[.19,3100,3000,.225,.054],[.18,1900,6800,.24,.13,'air']],
 wrong:[[0,348,226,.18,.24,'triangle'],[.113,256,115,.32,.28,'triangle'],[.12,516,238,.275,.093],[.235,125,179,.205,.135]],
 goal:[[0,310,795,.152,.19],[.093,885,1048,.23,.17],[.225,1280,1397,.43,.18],[.217,637,698,.46,.17],[.24,2830,2794,.32,.065],[.217,1420,4600,.28,.14,'air']],
 lab:[[0,160,590,.15,.23],[.102,490,1035,.148,.18],[.21,715,1510,.185,.16],[.29,1525,1550,.24,.08]],
 retry:[[0,458,323,.178,.17,'triangle'],[.122,342,520,.28,.15]],
 chest:[[0,230,78,.2,.29],[0,1450,290,.13,.26,'air'],[.095,530,3600,.32,.22,'air'],[.18,575,725,.48,.21],[.26,1445,1450,.42,.13],[.37,1820,1810,.39,.09],[.485,2180,2190,.28,.06]],
 finish:[]
}
function celebration(n){
 const cues=[]
 for(let i=0;i<n;i++){
  const t=.08+.26*i, f=[740,940,1220][i]
  cues.push([t,f*.56,f,.12,.19],[t+.026,f,f,.38,.175],[t+.028,f*2.03,f*2,.24,.07],[t,238,85,.12,.22],[t,2600,6200,.085,.15,'air'])
 }
 for(const [t,hz,d] of [[.85,390,.128],[1.006,522,.89]]){
  cues.push([t,230,71,.18,.24],[t,1200,5400,d*.8,.17,'air'])
  for(const [ratio,amp] of [[.5,.165],[1,.227],[1.5,.132],[2,.095],[3,.063],[4,.035],[5,.017]])
   cues.push([t,hz*ratio*.94,hz*ratio,d,amp,'brass'])
 }
 if(n===3)cues.push([1.13,1580,1590,.32,.083],[1.265,2120,2130,.34,.067],[1.4,2610,2620,.39,.047])
 return cues
}
const playing=new Set()
function stopEffects(){for(const node of playing)try{node.stop()}catch{}playing.clear()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopEffects()})
function effectMixer(ctx){
 if(mixer&&mixer.context===ctx)return mixer
 limiter=ctx.createDynamicsCompressor()
 limiter.threshold.value=-9;limiter.knee.value=6;limiter.ratio.value=8
 limiter.attack.value=.002;limiter.release.value=.105
 mixer=ctx.createGain();limiter.connect(mixer);mixer.connect(ctx.destination)
 return mixer
}
function sound(kind,n=3){
 effectSeq++
 if(P.sound===false||P.volume===0||document.hidden)return
 try{
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC)return
  if(!audioCtx||audioCtx.state==='closed')audioCtx=new AC()
  const ctx=audioCtx
  if(ctx.state!=='running'&&!ctx.startRendering)ctx.resume().catch(()=>{})
  const base=ctx.currentTime+.008, out=effectMixer(ctx)
  out.gain.value=(P.volume??65)/100
  const notes=kind==='finish'?celebration(n):effects[kind]
  for(const [delay,f1,f2,length,level,wave] of notes){
   const gain=ctx.createGain(),t=base+delay
   let src,tone
   if(wave==='air'){
    src=ctx.createBufferSource()
    src.buffer=ctx.createBuffer(1,Math.ceil(length*ctx.sampleRate),ctx.sampleRate)
    const samples=src.buffer.getChannelData(0)
    for(let i=0;i<samples.length;i++)samples[i]=2*Math.random()-1
    tone=ctx.createBiquadFilter();tone.type='bandpass';tone.Q.value=.75;src.connect(tone)
   }else{
    src=tone=ctx.createOscillator()
    if(wave==='triangle')src.type=wave
   }
   tone.frequency.setValueAtTime(f1,t)
   tone.frequency.exponentialRampToValueAtTime(f2,t+(wave==='brass' ? .022:length*.66))
   const a=gain.gain
   a.setValueAtTime(0,t);a.linearRampToValueAtTime(level,t+.004)
   a.linearRampToValueAtTime(level*.68,t+length*(wave==='brass' ? .61:.28))
   a.exponentialRampToValueAtTime(.0002,t+length)
   tone.connect(gain);gain.connect(limiter)
   playing.add(src);src.onended=()=>{playing.delete(src);src.disconnect();tone.disconnect();gain.disconnect()}
   src.start(t);src.stop(t+length+.005)
  }
 }catch(e){console.warn('Zvuk se nepodařilo přehrát',e)}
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
 return `<section class="panel"><div class="row between"><b>Zvukové efekty</b><button id="fxSwitch" data-silent role="switch" aria-checked="${P.sound!==false}" onclick="toggleFx(this)">${P.sound===false?'Vypnuto':'Zapnuto'}</button></div><p class="muted">Tlačítka, odpovědi a odměny. Předčítání zůstává samostatné.</p><label for="vol">Hlasitost · <b id="percent">${P.volume??65} %</b></label><input id="vol" type="range" min="0" max="100" step="5" value="${P.volume??65}" oninput="stopEffects();P.volume=+this.value;$('percent').textContent=this.value+' %'" onchange="save();sound('right')"><div class="grid"><button class="chip" data-silent onclick="sound('right')">✓ Správně</button><button class="chip" data-silent onclick="sound('wrong')">× Chyba</button><button class="chip" data-silent onclick="stopEffects();sound('combo')">🔥 Série</button><button class="chip" data-silent onclick="stopEffects();sound('chest')">🎁 Truhla</button></div><button class="full pale" data-silent onclick="stopEffects();sound('finish',3)">★ ★ ★ Přehrát vítězné tadá</button></section>`
}
function toggleFx(btn){
 P.sound=P.sound===false;save()
 btn.setAttribute('aria-checked',P.sound);btn.textContent=P.sound?'Zapnuto':'Vypnuto'
 if(P.sound)sound('tap');else stopEffects()
}
