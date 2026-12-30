const $=s=>document.querySelector(s),main=$('main'),dlg=$('dialog'),foot=$('footer')
const icons={plane:'M2 15L10 11 4 3 7 2 15 9 21 7Q25 7 22 10L16 13 14 22 11 23 11 15 5 18 2 15Z',sound:'M3 9H7L12 5V19L7 15H3Z M16 8Q20 12 16 16 M19 5Q26 12 19 19',off:'M3 9H7L12 5V19L7 15H3Z M16 9L22 15 M22 9L16 15',full:'M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15',play:'M6 4L20 12 6 20Z',help:'M9 9A3 3 0 1 1 13 12L12 14 M12 17v.5 M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12',bag:'M4 21V9Q4 5 9 5H15Q20 5 20 9V21Z M9 5V2H15V5 M8 20V13H16V20',head:'M3 15V11A9 9 0 1 1 21 11V15 M3 13H7V20H4Q3 20 3 18Z M21 13H17V20H20Q21 20 21 18Z'}
const icon=k=>'<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="'+(['plane','play'].includes(k)?'currentColor':'none')+'"><path d="'+icons[k]+'"/></svg>'
const btn=(label,action,c='',title='')=>'<button title="'+title+'" class="'+c+'" onclick="'+action+'">'+label+'</button>'
foot.remove()
const rand=n=>Math.floor(Math.random()*n),broken=rand(3),missing=3+rand(2),move=Math.random()<.5
let step=0,locked=false,muted=false,slow=false,playing=new Audio(),serial=0
const bed=new Audio()
bed.loop=true
let enabled=true,place=-1
function adjust(){
 bed.volume=playing.paused?.32:.065
 document.body.classList.toggle('talking',!playing.paused)
}
for(const event of ['playing','pause','ended'])playing.addEventListener(event,adjust)
function syncBed(){
 if(!enabled||muted||place<0||document.hidden){bed.pause();return}
 adjust()
 bed.play().catch(()=>{})
}
function updatePlace(n){
 if(place===n)return
 const bg=$('#bg')
 bg.dataset.place=n
 bg.classList.remove('arrive');void bg.offsetWidth;bg.classList.add('arrive')
 place=n
 if(n<0){bed.pause();return}
 const file='scene'+[0,1,0,2,3,3][n]+'.mp3'
 if(bed.getAttribute('src')!==file)bed.src=file
 syncBed()
}
function switchBed(){enabled=!enabled;syncBed();nav()}
document.addEventListener('visibilitychange',syncBed)

const checked=new Set(),log=[],wrong={},points=['冷氣','電視','檯燈','枕頭','瓶裝水','電話']
const coords=[[82,13],[8,32],[96,53],[78,60],[8,74],[93,70]]
script.forEach((r,k)=>r.id=k)
script[25].correct=broken
script[27].correct=missing-3
if(!move)script.splice(29,2,{id:40,n:5,q:extra[9],z:'維修完成！測試後設備恢復正常。',a:[extra[10]]})
script.splice(13,0,{id:33,n:2,q:extra[12],z:'如實說明需要申報的物品。',a:[extra[13],extra[14]],h:'你的行李有牛肉乾，請主動告知。'})
const details={18:'先確認押金何時退還。',29:'先確認換房會不會加價。',0:'BR 198　台北 ✈ 東京成田　｜　6 月 15 日',8:'JL 802　Hong Kong　03　　BR 198　Taipei　05　　SQ 632　Singapore　07',9:'行李條存根　BR 198　｜　請核對旅行資料',12:'行李清單　衣服、牙刷、牛肉乾',33:'牛肉乾仍在行李內，請據實申報。',14:'模擬練習，實際規定請以日本海關及動植物檢疫公告為準。',16:'Metro Inn Tokyo　·　Alex Chen　·　Single　·　4 nights',17:'Metro Inn Tokyo　·　Alex Chen　·　Single　·　4 nights',24:'房卡　805',28:'備品已送達　·　維修人員檢查中',31:'家人的訊息　「平安到了嗎？一切還好嗎？」'}
const every=Object.keys(tracks)
function stop(){++serial;playing.onended=null;playing.pause()}
function speak(id,manual=true){
 stop();if(muted&&!manual)return
 if(muted){muted=false;syncBed();nav()}
 const s=serial;playing.src='tokyo/'+id+'.mp3';playing.playbackRate=slow?.72:1;playing.preservesPitch=true
 playing.play().catch(()=>{if(s===serial)$('#toast').textContent='請按喇叭重播'})
}
const sound=x=>btn(icon('sound'),'speak('+tracks[x]+')','round','試聽')
function nav(){
 $('#brand').innerHTML=btn(icon('plane')+' 選集',"location.href='./'")
 $('nav').innerHTML=btn(icon('bag')+' 旅行資料','bag()','trip')+btn(enabled?'環境音 開':'環境音 關','switchBed()')+btn(slow?'0.72×':'1×','speed()','','切換語速')+btn(icon(muted?'off':'sound'),'muted=!muted;stop();syncBed();nav()','round','聲音')+btn(icon('help'),'help()','round','玩法')
}
function speed(){slow=!slow;nav();if(!playing.paused)playing.playbackRate=slow?.72:1;else if(step<script.length)speak(tracks[script[step].q])}
function modal(html){dlg.innerHTML=html+'<p>'+btn('關閉','dlg.close()')+'</p>';dlg.showModal()}
function help(){modal('<h2>東京第一晚</h2>按「中文提示」可同時查看題目和選項的中文。環境音可獨立關閉。點喇叭試聽，點英文句子作答。計分題以第一次選擇為準，答錯可重試。右上方可切換語速、查看旅行資料。<p>客房內點擊加號找兩個問題，接著點電話。電話接通後先聽英文，再視需要展開字幕。</p>')}
function bag(){
 let n=script[step]?.n??6
 modal('<h2>Alex Chen　 /　旅行資料</h2>護照　台灣　·　獨自觀光<p>BR 198　台北 → 東京　6/15</p>回程　東京 → 台北　6/19<p>行李　深藍色行李箱　#198012</p><hr>Metro Inn Tokyo　·　單人房<p>6/15 – 6/19　四晚　含早餐</p>'+(n>=4?'房卡　'+(move&&log.some(l=>l.id===30)?807:805):'')+'<p>'+notes()+'</p><div class="row wrap">'+chapters.slice(0,n).map(x=>'<span class=stamp>✓ '+x+'</span>').join('')+'</div>')
}
function notes(){return [broken,missing].filter(j=>checked.has(j)).map(j=>points[j]+(j<3?'故障':'不足')).join('　·　')}
function scene(n){$('#bg').style.backgroundImage='url(tokyo/'+n+'.jpg)'}
function intro(){
 nav();scene(7)
 main.innerHTML='<small>EP. 02　 /　 BR 198</small><h1>Welcome to<br><em>Tokyo</em></h1><h3>東京第一晚</h3>'+btn(icon('play')+'開始旅程','start()','primary')
}
function start(){document.body.className='play';render()}
function inspect(j){
 if(j===5){
 if(!checked.has(broken)||!checked.has(missing)){$('#hint').textContent='先找出故障設備和缺少的備品，再聯絡櫃檯。';return}
 if(locked)return
 choose(0);return
 }
 checked.add(j);let x=extra[j===broken||j===missing?j+3:8]
 room();$('#hint').innerHTML='<div class=row>'+sound(x)+x+'</div>';speak(tracks[x])
}
function room(){
 main.innerHTML='<div id=room>'+coords.map(([x,y],j)=>'<button class="hot '+(checked.has(j)?'done':'')+'" style="top:'+y+'%;left:'+x+'%" title="'+points[j]+'" aria-label="'+points[j]+'" onclick="inspect('+j+')">'+(checked.has(j)?'✓':j===5?'☎':'+')+'</button>').join('')+'</div><section id=inspect><div class=row>'+sound(script[step].q)+'<b>805　找出兩個問題 '+Number(checked.has(broken)+checked.has(missing))+'/2</b></div><div id=hint>點選加號檢查設備和備品，再點電話聯絡櫃檯。</div><div>'+notes()+'</div><article></article><div id=msg></div></section>'
}
function render(){
 locked=false;stop();$('#toast').textContent=''
 if(step>=script.length)return finish()
 const {n,q,a,h,z,id}=script[step]
 $('#hud').innerHTML='<span>0'+(n+1)+' / 06</span>　'+chapters[n]+'　'+(step+1)+' / '+script.length
 updatePlace(n);scene(id===0?7:id===22?8:id===13?6:id===31?7:n)
 if(n===4){room();speak(tracks[q],false);return}
 let order=a.map((_,k)=>k)
 for(let j=order.length-1;j>0;j--){let k=rand(j+1);[order[k],order[j]]=[order[j],order[k]]}
 const phone=n===5&&id!==31
 const headline=phone?'<span class=wave><i style="--lag:-66ms"></i><i style="--lag:-355ms"></i><i style="--lag:-30ms"></i><i style="--lag:-486ms"></i><i style="--lag:-133ms"></i><i style="--lag:-666ms"></i><i style="--lag:-479ms"></i></span>　'+btn('英文字幕',"document.querySelector('#sub').toggleAttribute('hidden')")+'<p id=sub hidden>'+q+'</p>':q
 let clue=details[id]||(phone?'805　｜　'+notes():'')
 main.innerHTML='<div id=desk>'+clue+'</div><section><div class="row spread wrap"><label>'+(phone?'通話中　·　櫃檯':chapters[n])+'</label><div class=row>'+sound(q)+btn('中文提示',"document.querySelector('#zh').toggleAttribute('hidden')")+'</div></div><h2>'+headline+'</h2><p id=zh hidden>'+z+'</p><article>'+order.map(j=>'<div class=option>'+sound(a[j])+btn(a[j]+choiceGloss(1,id,j),'choose('+j+')')+'</div>').join('')+'</article><div role=status id=msg></div></section>'
 papers(id);if(phone){const row=document.createElement("div");row.innerHTML=btn(icon("sound")+extra[2]+'<span class=gloss>可以請您再說一次嗎？</span>',"repeatCall()");$("article").before(row)}
 speak(tracks[q],false)
}
function choose(j){
 if(locked)return
 const t=script[step],x=t.a[j];speak(tracks[x],false)
 if(t.h&&j!==(t.correct??0)){
 wrong[t.id]??=x
 $('#msg').textContent=t.h+'　請再試一次。';return
 }
 locked=true;log.push({id:t.id,x})
 if(t.id===20&&j){script[step+1].q=extra[j-1];script[step+1].z=j===1?'網路密碼在房卡套上。':'上午十一點退房。'}
 $('article').innerHTML='<div class="row spread wrap"><b>✓ '+x+'</b>'+btn(t.id===31?'查看成果':'繼續','nextStep()','primary')+'</div>'
 $('#msg').textContent=t.n!==script[step+1]?.n?'取得印章　·　'+chapters[t.n]:''
 if(t.n===4)$('#room').style.display='none'
}
function nextStep(){if(locked){step++;render()}}
function finish(){
 updatePlace(-1);scene(7);$('#hud').textContent='完成六關　 /　東京'
 const total=script.filter(t=>t.h).length
 const result='首次答對 '+(total-Object.keys(wrong).length)+' / '+total+' 題'
 const solution=move?'Room change · 805 → 807':'Repair completed · 805'
 let report='Front Desk Request Log\nMetro Inn Tokyo · 805\n'+log.filter(l=>[25,26,27].includes(l.id)).map(l=>l.x).join('\n')+'\n'+solution+'\n'+result
 const review=log.map(({id,x},k)=>'<p>'+(wrong[id]?'再練習　'+script[k].h:'')+'</p><div class=row>'+sound(script[k].q)+script[k].q+'</div><div class=row style="color:aquamarine">'+sound(x)+x+'</div>').join('')
 main.innerHTML='<section><small>EP. 02　 /　 TOKYO</small><h2>Front Desk Request Log</h2>'+report.split('\n').slice(1).join('<br>')+'<p class="row wrap">'+btn('下載學習紀錄','save()','primary')+btn('再玩一次','location.reload()')+btn('回選集',"location.href='./'")+'</p><details><summary>重聽全部對話與訂正</summary><div id=summary>'+review+'</div></details></section>'
 window.save=()=>{let a=document.createElement('a');a.download='Tokyo-Report.txt';a.href=URL.createObjectURL(new Blob(['\ufeff'+report+'\n\n'+log.map(({id,x},k)=>[script[k].q,wrong[id]?'首次選擇 '+wrong[id]+'　'+script[k].h:'',x].filter(Boolean).join('\n')).join('\n\n')],{type:'text/plain'}));a.click()}
}
intro()
function repeatCall(){
 const original=tracks[script[step].q]
 speak(tracks[extra[2]])
 const token=serial
 playing.onended=()=>{playing.onended=null;if(token===serial)speak(original)}
}
function papers(id){
 const table={
 1:['請選出入境審查官要求的證件。','護照','行李條','房卡'],
 6:['找出可以證明你會離開日本的文件。','6/19 東京飛台北','6/15 台北飛東京','飯店確認信'],
 13:['把需要檢查的物品交給檢查人員。','牛肉乾','牙刷','衣服'],
 16:['打開可以查詢訂房姓名的文件。','訂房確認信','行李條','登機證']}
 if(!table[id])return
 const [title,...items]=table[id]
 const holder=document.createElement('div')
 holder.id='papers'
 const list=items.slice()
 const first=rand(3)
 list.push(...list.splice(0,first))
 holder.innerHTML='<p>'+title+'</p><div class="row wrap">'+list.map(x=>btn(x,'present('+items.indexOf(x)+')')).join('')+'</div>'
 $('article').hidden=true;$('article').style.display='none'
 $('article').before(holder)
}
function present(n){
 if(n){$('#msg').textContent='再看看物品和問題是否相符。';return}
 $('#papers').remove();$('article').hidden=false;$('article').style.display='grid';$('#msg').textContent='✓ 已找到物品，請選擇英文回覆。'
}
