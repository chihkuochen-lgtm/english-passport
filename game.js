const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),foot=$('footer')
const icons={plane:'M2 15L10 11 4 3 7 2 15 9 21 7Q25 7 22 10L16 13 14 22 11 23 11 15 5 18 2 15Z',sound:'M3 9H7L12 5V19L7 15H3Z M16 8Q20 12 16 16 M19 5Q26 12 19 19',off:'M3 9H7L12 5V19L7 15H3Z M16 9L22 15 M22 9L16 15',full:'M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15',play:'M6 4L20 12 6 20Z',help:'M9 9A3 3 0 1 1 13 12L12 14 M12 17v.5 M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12',bag:'M4 21V9Q4 5 9 5H15Q20 5 20 9V21Z M9 5V2H15V5 M8 20V13H16V20',head:'M3 15V11A9 9 0 1 1 21 11V15 M3 13H7V20H4Q3 20 3 18Z M21 13H17V20H20Q21 20 21 18Z'}
const icon=k=>'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="'+(['plane','play'].includes(k)?'currentColor':'none')+'"><path d="'+icons[k]+'"/></svg>'
const btn=(label,action,c='',title='')=>'<button title="'+title+'" class="'+c+'" onclick="'+action+'">'+label+'</button>'
let i=-1,answers=[],miss={},slow=false,muted=false,player=new Audio(),startTime,limit,clock,tag='',historyText='',ambient,ctx,ready=false
$('#brand').innerHTML=icon('plane')+' English Passport'
function nav(){
$('nav').innerHTML=(i>=0?btn(icon('bag'),'bag()','','旅行背包'):'')+btn(icon(muted?'off':'sound'),'mute()','','聲音開關')+btn(icon('help'),'help()','','玩法')+(document.fullscreenEnabled?btn(icon('full'),'document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()','','全螢幕'):'')
}
function home(){
nav();main.innerHTML='<small>EP. 01　 /　 旅遊英語冒險</small><h1>My First<br><em>Flight</em></h1><h3>我的第一次海外自由行</h3>'+btn(icon('play')+'開始旅程','begin()','primary')
foot.innerHTML='<div id=route class=row>TPE <span id=line>'+icon('plane')+'</span> NRT</div><div class=row>'+icon('head')+' 建議戴上耳機　·　約 10–15 分鐘</div>'
}
function modal(s){dlg.innerHTML=s+'<p>'+btn('關閉','dlg.close()')+'</p>';dlg.showModal()}
function help(){modal('<h2>第一次自己搭飛機</h2>用滑鼠選擇英文句子或物品。喇叭可先試聽，點句子才送出。答錯可以重試，成績只計第一次作答，個人偏好不計分。<p>啟程前有 15 分鐘規劃旅行，逾時仍可繼續。點背包查看機票與印章。廣播可重播，也可查看逐字稿。</p>')}
let audioSequence=0
function stop(){audioSequence++;player.pause();window.speechSynthesis?.cancel()}
function mute(){muted=!muted;stop();if(ambient)ambient.gain.value=muted?0:.026;nav()}
function say(x,manual=false){
stop();if(muted){if(!manual)return;mute()}
const serial=audioSequence
const rate=slow?.72:1
player.src='audio/'+clips[x]+'.mp3?v=cast2'
player.preservesPitch=true
player.playbackRate=rate
player.play().catch(err=>{
 if(serial!==audioSequence||muted||err.name==='AbortError')return
 if(err.name==='NotSupportedError'&&window.speechSynthesis){
  const u=new SpeechSynthesisUtterance(x)
  u.lang='en-US'
  u.rate=rate
  speechSynthesis.speak(u)
 }else $('#toast').textContent='請點喇叭重播'
})
}
function chime(f=659){if(!ctx||muted)return;let o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;g.gain.value=.08;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.6);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.6)}
function begin(){
if(window.AudioContext){ctx=new AudioContext();let b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=b.getChannelData(0),v=0;for(let k=0;k<d.length;k++)d[k]=v=.97*v+.055*(Math.random()-.5);let a=ctx.createBufferSource();a.buffer=b;a.loop=true;ambient=ctx.createGain();ambient.gain.value=muted?0:.026;a.connect(ambient).connect(ctx.destination);a.start()}
document.body.className='play';foot.remove();i=0;nav();startTime=Date.now();clock=setInterval(tick,1000);render()}
function tick(){let s=900-Math.floor((Date.now()-startTime)/1000);if($('#timer'))$('#timer').textContent=s>0?Math.floor(s/60)+':'+String(s%60).padStart(2,0):'延長練習'}
function bag(){
let n=tasks[i]?.n??6
modal('<h2>我的旅行背包</h2><div class="row wrap">'+scenes.slice(0,n).map(s=>'<b class=stamp>✓ '+s+'</b>').join('')+'</div><p>護照　·　台灣</p>'+(i>6?'<p>BR 198　 TPE ✈ NRT　來回</p>':'')+(i>7?'<p>Metro Inn　4 晚　NT$8,000</p>':'')+(i>9?answers[9]:'')+(i>17?'<hr><h2>BR 198　 /　 18C</h2>台北 → 東京　登機時間 07:30<p>登機證 B12　'+(i>21?'更新為 A3':'以最新廣播為準')+'</p>行李條存根　#198012':'')+(i>29?'<hr>'+answers.slice(26,30).join('<br>'):'')+historyText)}
const cue={10:'翻遍背包才想起，護照還在車上。',12:'請把大行李箱送進貨艙。',13:'背包要帶上飛機。',14:'行李箱裡只有衣物。',15:'想方便走動，選靠走道的座位。',16:'保留預備金，不加價。',18:'航班號碼',19:'目的地',20:'航班狀態',21:'前往最新登機門',32:'機艙好冷，請索取毛毯。'}
function render(){
ready=false;$('#toast').textContent=''
if(i==tasks.length)return finish()
let {n,q,z,a,h}=tasks[i],listen=q===pa,scene=i==34?7:i==30&&answers[26].includes('chicken')?6:n
$('#bg').style.backgroundImage='url('+scene+'.jpg)'
$('#hud').innerHTML='0'+(n+1)+' / 06　'+scenes[n]+(n<2?'　<span id=timer></span>':'　'+(i+1)+' / '+tasks.length);tick()
let order=a.map((_,j)=>j)
if(i==23)order=[1,2,0,3,4,5];if(h&&i!=23)for(let k=order.length-1;k>0;k--){let j=Math.floor(Math.random()*(k+1));[order[j],order[k]]=[order[k],order[j]]}
if(i===10)clearInterval(clock);let controls=btn(icon('sound'),'say(tasks[i].q,true)','round','重播')+btn(slow?'0.72×':'1×','slow=!slow;this.textContent=slow?\'0.72×\':\'1×\';say(tasks[i].q,true)','','切換語速')+btn('中文提示','document.getElementById(\'zh\').toggleAttribute(\'hidden\')','','中文提示')
main.innerHTML='<section><div class="row spread wrap"><label>'+(cue[i]||['旅行護照','行程規劃','地勤人員','機場廣播','客艙','空服員'][n])+'</label><div class=row>'+controls+'</div></div><h2>'+(listen?'▮ ▎▍▏▍▮ ▎　'+btn('廣播逐字稿',"this.nextElementSibling.toggleAttribute('hidden')")+'<p hidden>'+q+'</p>':q)+'</h2><p id=zh hidden>'+z+'</p><article '+(i==23?'style="grid-template-columns:repeat(3,1fr)"':'')+'>'+order.map(j=>'<div class=option>'+btn(icon('sound'),'say(tasks[i].a['+j+'],true)','round','試聽')+btn(a[j]+choiceGloss(0,i,j),'choose('+j+')')+'</div>').join('')+'</article><div role=status id=msg></div></section>'
objects();if(listen&&i!=18)stop();else say(q)
if(tasks[i-1]?.n!==n){chime();if(n)historyText='<p>剛取得「'+scenes[n-1]+'」印章</p>'}
}
function choose(j){
if(ready)return
let {a,h}=tasks[i];say(a[j])
if(h&&j){miss[i]??=a[j];$('#msg').innerHTML='<p>'+h+'　請再試一次。</p>';return}
answers[i]=a[j];ready=true;chime(880)
$('article').innerHTML='<div class="row spread wrap"><b style="color:#81ffec">✓ '+a[j]+'</b>'+btn(i===34?'查看成果':'繼續','advance()','primary')+'</div>'
$('#msg').innerHTML=tasks[i+1]?.n!==tasks[i].n?'<p>已集章　✓ '+scenes[tasks[i].n]+'</p>':''
}
function advance(){if(ready){stop();i++;render()}}
function finish(){
clearInterval(clock);$('#bg').style.backgroundImage='url(7.jpg)';$('#hud').textContent='抵達東京　6 / 6'
let total=tasks.filter(t=>t.h).length,score=Math.round(100*(1-Object.keys(miss).length/total))
let report='BR 198　 TPE → NRT　 18C　 首答正確率 '+score+'%　｜　集章 6 / 6'
let lines=tasks.map((t,k)=>[t.q,miss[k]?'第一次選擇 '+miss[k]:'',answers[k]].filter(Boolean).join('\n')).join('\n\n')
main.innerHTML='<section><small>ENGLISH PASSPORT　 /　 EP. 01</small><h2>Welcome to Tokyo!</h2>'+report+'<p>'+answers[1]+'</p><div class="row wrap">'+btn('下載學習紀錄','downloadReport()','primary')+btn('重新出發','location.reload()')+'</div><h3 style="margin:15px 0">英文回顧</h3><div style="max-height:26vh;overflow:auto">'+tasks.map((t,k)=>'<p>'+(miss[k]?'再練習 · '+miss[k]+'<br>'+t.h:'')+'</p>'+btn(icon('sound')+answers[k],'say(answers['+k+'],true)')).join('')+'</div><p><a style="color:aquamarine" href="tokyo.html">前往第二集　入境審查與飯店入住</a></p></section>'
window.downloadReport=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+report+'\n'+scenes.join(' ✓ ')+' ✓\n\n'+lines],{type:'text/plain'}));a.download='English-Passport.txt';a.click()}
}
home();document.querySelector('#brand').onclick=()=>location.href='./';document.querySelector('#brand').style.cursor='pointer'
function objects(){
let obj={11:['護照','遞給地勤'],12:['行李箱','放上輸送帶'],22:['登機證','交給空服員'],24:['背包','放到前座下方'],30:['餐盤','打開餐桌'],31:['服務鈴','呼叫空服員']}[i]
if(!obj)return
let d=document.createElement('div');d.className='row wrap';d.innerHTML='<button draggable=true>'+icon('bag')+obj[0]+'</button><span style="border:1px dashed #7dfde9;padding:10px;border-radius:10px">拖到這裡或點物品 · '+obj[1]+'</span>'
let complete=()=>{chime();d.innerHTML='<p style="color:#81ffec">✓ '+obj[1]+'</p>'}
d.firstChild.onclick=complete;d.firstChild.ondragstart=e=>e.dataTransfer.setData('text/plain',obj[0]);d.lastChild.ondragover=e=>e.preventDefault();d.lastChild.ondrop=e=>{e.preventDefault();complete()}
$('section').prepend(d)
}
