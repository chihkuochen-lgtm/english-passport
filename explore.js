const towns=['Shibuya 澀谷','Shinjuku 新宿','Harajuku 原宿','Ueno 上野','Akihabara 秋葉原','Asakusa 淺草'], starts=[0,4,8,11,14,16,20], times=['09:00','10:30','12:00','14:00','16:30','18:00'], titles=['尋找拍攝角度','手機沒電了','一件特別的禮物','朋友的文化之旅','限定扭蛋任務','雷門前的約定']
const data=`pedestrian 行人|Mia|Find the pedestrian crossing. Where should we walk?|On the zebra crossing;In the bike lane;On the train tracks|要找行人走的地方，注意斑馬線。
spectacle 壯觀景象|Mia|What a spectacle! Hundreds of people are crossing at once. What do you see?|A huge crowd;An empty street;A quiet garden|注意 hundreds of people。|好壯觀！幾百人同時過馬路。你看到了什麼？
observation 觀察、觀景|Guide|For a view from above, head upstairs to the observation deck.|↑ Go upstairs;↓ Go downstairs;→ Leave the building|from above 是從上方看。|想從高處看，就上樓到觀景台。
unwind 放鬆|Mia|Let's unwind after our photo. Find somewhere quiet to sit.|A quiet café;A busy crossing;A crowded dance floor|想坐下來休息，哪裡比較安靜？|拍完照後放鬆一下，找個安靜的地方坐。
dynamic 充滿活力的|Mia|Shinjuku is so dynamic! My phone just died. Ask someone for directions to the shrine.|Excuse me, how do I get to the shrine?;How much is this phone?;What time does the store close?|問「如何到達」可用 How do I get to ...?|新宿真有活力！我的手機沒電了，問問神社怎麼走。
fortune 好運|Local|For good fortune, visit the shrine. Go straight to the store, then turn left.|↑ 直走，再 ← 左轉;↑ 直走，再 → 右轉;← 左轉，再 ↑ 直走|從下方出發，先到便利商店。|去神社祈福吧。直走到商店，再左轉。
compact 小巧的|Local|The shop beside the shrine is compact. Only four people fit inside.|It's very small.;It's very expensive.;It's open all night.|只能容納四個人，描述的是什麼？|神社旁的小店只容得下四人。
transforms 改變樣貌|Mia|At night, light transforms this street. Which photo shows the change?|The same street with glowing signs;The same street at noon;A different town at noon|留意 at night 和 light。|夜晚燈光改變了街景，哪張照片呈現這個變化？
creative 有創意的|Clerk|Looking for something creative? Our hand-painted shirts come in three sizes.|Do you have this in a larger size?;Can I check in here?;Where is the train station?|這件太小了，請詢問大一號。|想找有創意的東西嗎？手繪上衣有三種尺寸。
sacred 神聖的|Clerk|This design shows a sacred place. Which one is it?|The shrine shirt;The burger shirt;The train shirt|請挑選代表宗教場所的圖案。|這個設計畫的是神聖的地方，哪一件呢？
contrast 對比|Clerk|The white shirt has a black gate. That's a strong contrast. Keep at least five hundred yen for later.|White · black gate ¥1,200;White · black gate ¥1,800;White · cream gate ¥900|錢包有兩千日圓。留五百元，還要符合黑白圖案。|白底黑色鳥居對比鮮明。記得至少留下五百日圓。
connects 連結|Mia|I love ancient art. Which place connects us to Japan's past?|Tokyo National Museum · old art;Toy shop · new games;Food hall · lunch|找和過去及古代藝術有關的地方。|我喜歡古代藝術，哪裡能讓我們認識日本的過去？
legacy 文化傳承|Guide|This bowl is part of our family's legacy. My grandfather made it by hand.|A handmade bowl from the family;A new plastic cup;A train ticket|grandfather 與 by hand 是線索。|這個碗是家族傳承的一部分，是祖父親手做的。
glimpse 短暫一瞥|Guide|We have just five minutes. Would you like a glimpse of Edo crafts?|Yes, a quick look, please.;Yes, a two-hour tour, please.;I'd like to make a bowl all day.|只剩五分鐘，選符合時間的活動。|只剩五分鐘，想快速看看江戶工藝嗎？
capital 重鎮|Mia|We're in Tokyo's tech capital! Find the shop that sells electronics.|Gadgets and cameras;Fresh fruit;Shoes and bags|tech 是 technology 的簡稱。|來到東京的科技重鎮了，找一家電子商品店。
vintage 復古的|Clerk|Want a vintage game console charm? Insert exactly three hundred yen and turn the knob.|¥300;¥100;¥500|一枚硬幣一百日圓。|想要復古遊戲機吊飾嗎？投入剛好三百日圓，再轉動旋鈕。
thrives 蓬勃發展|Mia|Let's go east to Asakusa, where tradition still thrives. What can we find there?|Traditional crafts still made today;Only abandoned shops;A closed airport|still 表示今天依然看得到。|往東到淺草吧，傳統文化依然興盛。那裡有什麼？
entrance 入口|Mia|Meet me at the entrance. Look for a huge red lantern under the gate.|Kaminarimon · red lantern;Tokyo Skytree · tall tower;Ueno Park · trees|注意 gate 和 lantern。|入口見，找門下的大紅燈籠。
surrounding 周遭的|Mia|Across the river, a tower rises above the surrounding buildings. Which landmark is it?|Tokyo Skytree;Shibuya Crossing;Kaminarimon|找比附近建築物更高的塔。|河對岸有一座塔，高過周圍的建築，是哪個地標？
vibe 氣氛|Mia|I like the peaceful vibe here. How would you describe it?|It's calm and relaxing.;It's loud and wild.;It's stressful and busy.|peaceful 形容令人平靜的氣氛。|我喜歡這裡平和的氣氛，你會怎麼形容？`.split('\n').map(l=>l.split('|'))
data[0][5]='找行人穿越道，我們應該走哪裡？'
const $=s=>document.querySelector(s), main=$('main'), dlg=$('dialog'), btn=(s,fn,c='')=>'<button class="'+c+'" onclick="'+fn+'">'+s+'</button>',esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'), pic=i=>'<div class="photo" style="background-position:'+(i%2*100)+'% '+(Math.floor(i/2)*50)+'%"></div>'
let i=0,k=0,yen=2000,records=[],cards=0,sound=true,coins=0,toy='',shot=false,selected=0,note='',order=[],done=false
const clips={"Good morning! Can you collect six postcards before dinner?": ["Mia", 0, 26252], "Find the pedestrian crossing. Where should we walk?": ["Mia", 26252, 49648], "What a spectacle! Hundreds of people are crossing at once. What do you see?": ["Mia", 49648, 89004], "Let's unwind after our photo. Find somewhere quiet to sit.": ["Mia", 89004, 118448], "Shinjuku is so dynamic! My phone just died. Ask someone for directions to the shrine.": ["Mia", 118448, 157972], "At night, light transforms this street. Which photo shows the change?": ["Mia", 157972, 188424], "I love ancient art. Which place connects us to Japan's past?": ["Mia", 188424, 218876], "We're in Tokyo's tech capital! Find the shop that sells electronics.": ["Mia", 218876, 248992], "Let's go east to Asakusa, where tradition still thrives. What can we find there?": ["Mia", 248992, 285996], "Meet me at the entrance. Look for a huge red lantern under the gate.": ["Mia", 285996, 320480], "Across the river, a tower rises above the surrounding buildings. Which landmark is it?": ["Mia", 320480, 356980], "I like the peaceful vibe here. How would you describe it?": ["Mia", 356980, 387264], "For a view from above, head upstairs to the observation deck.": ["Guide", 0, 28604], "This bowl is part of our family's legacy. My grandfather made it by hand.": ["Guide", 28604, 65776], "We have just five minutes. Would you like a glimpse of Edo crafts?": ["Guide", 65776, 101100], "For good fortune, visit the shrine. Go straight to the store, then turn left.": ["Local", 0, 35660], "The shop beside the shrine is compact. Only four people fit inside.": ["Local", 35660, 68464], "Looking for something creative? Our hand-painted shirts come in three sizes.": ["Clerk", 0, 30116], "This design shows a sacred place. Which one is it?": ["Clerk", 30116, 57376], "The white shirt has a black gate. That's a strong contrast. Keep at least five hundred yen for later.": ["Clerk", 57376, 106308], "Want a vintage game console charm? Insert exactly three hundred yen and turn the knob.": ["Clerk", 106308, 146504], "On the zebra crossing": ["Player", 0, 15500], "In the bike lane": ["Player", 15500, 28816], "On the train tracks": ["Player", 28816, 44316], "A huge crowd": ["Player", 44316, 55784], "An empty street": ["Player", 55784, 67420], "A quiet garden": ["Player", 67420, 78720], "↑ Go upstairs": ["Player", 78720, 88004], "↓ Go downstairs": ["Player", 88004, 98296], "→ Leave the building": ["Player", 98296, 109596], "A quiet café": ["Player", 109596, 120896], "A busy crossing": ["Player", 120896, 132364], "A crowded dance floor": ["Player", 132364, 146184], "Excuse me, how do I get to the shrine?": ["Player", 146184, 172100], "How much is this phone?": ["Player", 172100, 187264], "What time does the store close?": ["Player", 187264, 205788], "It's very small.": ["Player", 205788, 217256], "It's very expensive.": ["Player", 217256, 229228], "It's open all night.": ["Player", 229228, 242544], "The same street with glowing signs": ["Player", 242544, 261404], "The same street at noon": ["Player", 261404, 277408], "A different town at noon": ["Player", 277408, 293748], "Do you have this in a larger size?": ["Player", 293748, 316640], "Can I check in here?": ["Player", 316640, 332476], "Where is the train station?": ["Player", 332476, 348648], "The shrine shirt": ["Player", 348648, 359948], "The burger shirt": ["Player", 359948, 371752], "The train shirt": ["Player", 371752, 383052], "White · black gate ¥1,200": ["Player", 383052, 403760], "White · black gate ¥1,800": ["Player", 403760, 424636], "White · cream gate ¥900": ["Player", 424636, 445512], "Tokyo National Museum · old art": ["Player", 445512, 464708], "Toy shop · new games": ["Player", 464708, 481888], "Food hall · lunch": ["Player", 481888, 496044], "A handmade bowl from the family": ["Player", 496044, 514400], "A new plastic cup": ["Player", 514400, 527548], "A train ticket": ["Player", 527548, 538680], "Yes, a quick look, please.": ["Player", 538680, 554684], "Yes, a two-hour tour, please.": ["Player", 554684, 571192], "I'd like to make a bowl all day.": ["Player", 571192, 593748], "Gadgets and cameras": ["Player", 593748, 605216], "Fresh fruit": ["Player", 605216, 614500], "Shoes and bags": ["Player", 614500, 626472], "Traditional crafts still made today": ["Player", 626472, 642140], "Only abandoned shops": ["Player", 642140, 653944], "A closed airport": ["Player", 653944, 665412], "Kaminarimon · red lantern": ["Player", 665412, 678896], "Tokyo Skytree · tall tower": ["Player", 678896, 695740], "Ueno Park · trees": ["Player", 695740, 709392], "Tokyo Skytree": ["Player", 709392, 718676], "Shibuya Crossing": ["Player", 718676, 728464], "Kaminarimon": ["Player", 728464, 736908], "It's calm and relaxing.": ["Player", 736908, 750056], "It's loud and wild.": ["Player", 750056, 764044], "It's stressful and busy.": ["Player", 764044, 777360]}
const banks={},cache={}
let ctx,bedGain,bedSource,street=-1,bedEnabled=true,ticket=0,photoFx=true
const voice=new Audio()
const soundBtn=$('#mute'),bedBtn=$('#ambient')
function mixLevel(talking){
 if(!bedGain)return
 bedGain.gain.setTargetAtTime(sound&&bedEnabled&&!ride&&!document.hidden?(talking ? .075 : .36):0,ctx.currentTime,talking ? .035 : .28)
}
function activate(){
 if(!sound)return
 try{
 if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();bedGain=ctx.createGain();bedGain.gain.value=0;bedGain.connect(ctx.destination)}
 if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 if(!ride&&bedEnabled&&street!==k)playStreet(k)
 }catch{bedBtn.textContent='環境音不支援'}
}
async function fetchTrack(name){
 const r=await fetch('streets/'+name+'.mp3')
 if(!r.ok)throw Error(name)
 return r.arrayBuffer()
}
async function playStreet(num){
 street=num
 try{
 cache.city ||=fetchTrack('city').then(b=>ctx.decodeAudioData(b))
 const buf=await cache.city
 if(street!==num)return
 if(!bedEnabled||!sound){street=-1;return}
 const node=ctx.createBufferSource(),gain=ctx.createGain(),now=ctx.currentTime
 node.buffer=buf;node.loop=true;node.loopStart=num*12+.025;node.loopEnd=num*12+11.975
 node.connect(gain);gain.connect(bedGain)
 gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(1,now+.7)
 node.start(0,node.loopStart)
 if(bedSource){bedSource.gain.gain.setTargetAtTime(0,now,.14);bedSource.node.stop(now+.65)}
 bedSource={node,gain};mixLevel(talking)
 }catch{street=-1;delete cache.city;bedBtn.textContent='重試環境音'}
}
let talking=false
function stopAudio(){
 ++ticket;voice.pause();window.speechSynthesis?.cancel();talking=false;mixLevel(false)
}
function finishVoice(id){if(ticket===id){talking=false;mixLevel(false)}}
function fallback(s,rate,id){
 if(id!==ticket||!sound)return
 if(window.speechSynthesis){
 const u=new SpeechSynthesisUtterance(s);u.lang='en-US';u.rate=rate;u.pitch=1.09
 u.onend=()=>finishVoice(id);u.onerror=()=>{if(ticket===id){finishVoice(id);soundBtn.textContent='請按重聽'}}
 speechSynthesis.speak(u)
 }else{finishVoice(id);soundBtn.textContent='請按重聽'}
}
async function speak(s,rate=.9){
 if(!sound)return
 activate();stopAudio();const id=ticket;talking=true;mixLevel(true)
 const clip=clips[s]
 if(!clip)return fallback(s,rate,id)
 const [name,a,b]=clip
 try{
 banks[name] ||=fetchTrack(name).catch(e=>{delete banks[name];throw e})
 const bytes=await banks[name]
 if(id!==ticket)return
 if(!cache[s])cache[s]=URL.createObjectURL(new Blob([bytes.slice(a,b)],{type:'audio/mpeg'}))
 voice.src=cache[s];voice.playbackRate=rate/.9;voice.preservesPitch=true
 voice.onended=()=>finishVoice(id)
 await voice.play()
 if(id===ticket)soundBtn.textContent='聲音開'
 }catch{fallback(s,rate,id)}
}
function fx(which){
 if(!sound||!bedEnabled||!ctx||!bedSource)return
 const [offset,duration]=[[72,1.5],[74,1.65],[76,3.8],[80,1.8]][which]
 const a=ctx.createBufferSource(),g=ctx.createGain();g.gain.value=.45
 a.buffer=bedSource.node.buffer;a.connect(g);g.connect(ctx.destination);a.start(0,offset+.02,duration)
}
soundBtn.onclick=()=>{sound=!sound;syncRide();stopAudio();soundBtn.textContent=sound?'聲音開':'聲音關';if(sound){activate();if($('#line')&&!done)speak(data[i][2])}}
bedBtn.onclick=()=>{bedEnabled=!bedEnabled;syncRide();bedBtn.textContent=bedEnabled?'環境音開':'環境音關';if(bedEnabled&&!ride){street=-1;activate()}mixLevel(talking)}
$('#motion').onclick=()=>{photoFx=!photoFx;document.body.classList.toggle('still',!photoFx);document.body.classList.toggle('motionOn',photoFx);$('#motion').textContent=photoFx?'動態開':'動態關'}
document.addEventListener('visibilitychange',()=>{syncRide();if(document.hidden)stopAudio();mixLevel(false)})
function scenery(){
 const zone=$('.hero')
 zone.classList.add('zone'+k)
 zone.insertAdjacentHTML('beforeend','<div class="air" aria-hidden="true">'+Array.from({length:10},(_,j)=>'<i style="--x:'+((j*37+4)%100)+'%;--d:-'+(j*1.39)+'s;--t:'+(7+j%5)+'s"></i>').join('')+'</div>')
 if(ctx&&street!==k)activate()
}
if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)document.getElementById('motion').click()
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').textContent='裝置不支援'}}
function render(content){main.innerHTML='<div class="bar"><small>DAY 02　/　'+times[k]+'　 ·　 '+towns[k]+'</small><span>¥'+yen+'　 ▧ '+cards+' / 6</span></div><div class="layout"><div><div class="hero">'+pic(k)+'<div class="caption"><small>TOKYO　/　0'+(k+1)+'</small><h1>'+towns[k].split(' ')[0]+'</h1>'+titles[k]+'</div></div></div><div class="panel">'+content+'</div></div>';scenery();scrollTo(0,0)}
function intro(){render('<small>進階英文　·　W10–11　 /　 10–15 MIN</small><h1>Exploring<br><em style="color:var(--mint)">Tokyo</em></h1><p>東京第二天，剛在新房間醒來，手機就收到好友 Kai 的語音挑戰。Mia 已在澀谷等你！</p><div class="note">Kai　08:30<br>Good morning! Can you collect six postcards before dinner?</div><p>帶著 ¥2,000 出發。聽英文、看地圖，替朋友帶回一個復古吊飾。答錯可以重試，只計第一次選擇。</p><p class="muted">對應東京街區導覽學習單第 1–20 題。戴上耳機聽街區聲景。點「環境音」可單獨關閉背景及音效。</p>'+btn('▶ 聽訊息',"speak('Good morning! Can you collect six postcards before dinner?')")+' '+btn('出發去澀谷　→','ask()','primary'))}
function ask(){done=false;coins=0;order=[0,1,2];for(let j=2;j;j--){let m=Math.floor(Math.random()*(j+1));[order[m],order[j]]=[order[j],order[m]]}
let [word,who,line,opts,hint,zh]=data[i]
render('<div class="bar"><small>'+who+'　/　講義 Q'+(i+1)+'</small><span>'+(i-starts[k]+1)+' / '+(starts[k+1]-starts[k])+'</span></div><h2 id="line" lang="en">'+line+'</h2><div class="row">'+btn('▶ 重聽','speak(data[i][2])','mini')+btn('慢速','speak(data[i][2],.65)','mini')+btn('英文字幕','toggleLine()','mini')+btn('中文提示','hint()','mini')+'</div><div id="help"></div><div id="choices" class="stack"></div><div id="feedback" role="status"></div>')
let out=$('#choices')
if(i===5)out.innerHTML='<small>教學示意圖　·　面朝 ↑ 出發</small><div class="route">'+['公園','書店','銀行','⛩ 神社','便利商店','車站','咖啡店','▲ 你','旅館'].map((v,n)=>'<div id="n'+n+'" class="'+(n===7?'here':'')+'">'+v+'</div>').join('')+'</div>'
if(i===5){out.innerHTML+='<div id="moves">從 ▲ 出發，依序點兩個方向。<div class="row">'+btn('← 左','move(-1)')+btn('↑ 直走','move(-3)')+btn('→ 右','move(1)')+btn('重設','resetMap()')+'</div></div>';steps=[];speak(line);return}
if(i===8)out.innerHTML='這件太小，請店員拿大一號。'
if(i===15)out.innerHTML='<div class="card capsule"><b>CAPSULE　◉　復古吊飾</b><p class="big" id="amount" aria-live="polite">¥0</p><div class="coin-actions">'+btn('＋ 投入 ¥100','insert(1)')+' '+btn('退幣','insert(-5)')+' '+btn('轉動旋鈕 ↻','spin()','primary')+'</div></div>'
else out.innerHTML+=order.map((n,j)=>'<div class="answer">'+btn('<b>'+'ABC'[j]+'</b>'+opts.split(';')[n],'answer('+n+')')+btn('▷','speak(data[i][3].split(\';\')['+n+'])','mini')+'</div>').join('')
speak(line)}
let steps=[]
function resetMap(){steps=[];mark(7)}
function mark(pos){document.querySelectorAll('.route div').forEach(x=>x.classList.remove('here'));$('#n'+pos).classList.add('here')}
function move(d){
if(steps.length===2)resetMap()
steps.push(d)
let pos=7+steps.reduce((a,b)=>a+b,0)
if(steps.length===1||steps[0]!==d||d===-3)mark(pos)
if(steps.length===2){let good=steps[0]===-3&&d===-1
answer(good?0:1,steps.map(x=>x===-3?'↑':x===1?'→':'←').join(' '))
if(!good){$('#feedback').innerHTML+='<p>請從起點重新走兩步。</p>';resetMap()}}
}
function toggleLine(){let el=$('#line');el.hidden=!el.hidden}
function hint(){$('#help').innerHTML='<p class="note">'+data[i][5]+'</p>'}
function insert(n){if(n>0&&coins<5)fx(1);coins=Math.max(0,Math.min(5,coins+n));$('#amount').textContent='¥'+coins*100}
function spin(){answer(coins===3?0:1,'¥'+coins*100)}
function answer(n,custom){if(done)return;stopAudio()
let [word,who,line,opts,hint,zh]=data[i],a=opts.split(';'),fb=$('#feedback')
if(!records[i])records[i]={ok:n===0,first:custom||a[n]}

if(n){fb.innerHTML='<div class="note">再試一次　·　'+hint+'</div>';if(i===15)insert(-5);fb.scrollIntoView({block:"nearest"});return}
done=true;if(i===10)yen-=1200;if(i===15){yen-=300;fx(2)}
$('#choices').innerHTML=(i===5?$('#choices').innerHTML.split('<div id="moves">')[0]:'')+'<div class="note ok">✓ '+a[0]+'<br><b>'+word+'</b><br>'+zh+'</div>'
if(i===2)fb.innerHTML=btn('◎ 按快門，拍下澀谷','snap()','primary')
else if(i===15){toy=['🚗 Mini car','🤖 Robot','🎮 Vintage console'][Math.floor(Math.random()*3)];trade()}
else fb.innerHTML=(i===10?'<p>已付款 ¥1,200，剩下 ¥800。</p>':'')+forward()
fb.scrollIntoView({block:'nearest'})
}
function forward(){return btn(i+1===starts[k+1]?'領取明信片　→':'下一步　→','advance()','primary')}
function snap(){fx(0);shot=true;$('.hero').classList.add('flash');$('#feedback').innerHTML='<p>✓ 澀谷照片已放進旅行手冊。</p>'+forward()}
function trade(){$('#feedback').innerHTML='<span class="ball">'+toy.split(' ')[0]+'</span><p>'+toy+'　·　餘額 ¥'+yen+'</p>'+(toy.startsWith('🎮')?'找到指定吊飾！ '+forward():'<p>隔壁旅客有復古遊戲機。你會怎麼開口交換？</p>'+btn('Would you like to trade?','swap()','primary')+' '+btn('May I check out?','tradeHint()')+'<p id=swapHint></p>')}
function tradeHint(){$('#swapHint').textContent='check out 是退房，找表示「交換」的動詞。'}
function swap(){toy='🎮 Vintage console';trade()}
function vocab(j){return data.slice(starts[j],starts[j+1]).map((d,n)=>'<div>Q'+(starts[j]+n+1)+'　'+d[0]+'</div>').join('')}
function advance(){stopAudio();if(i+1===starts[k+1]){cards=k+1;fx(3);render('<small>POSTCARD　'+cards+' / 6　 ·　已集章 ✓</small><div class="card"><h2>'+towns[k]+'</h2>'+vocab(k)+'<hr><b>'+['Where can I get a good view?','How do I get to the shrine?','Do you have this in a larger size?','A quick look, please.','Would you like to trade?','What is the vibe like?'][k]+'</b><br>'+['哪裡視野好？','去神社怎麼走？','這件有大一號嗎？','請讓我快速看看。','想交換嗎？','這裡氣氛如何？'][k]+'</div><p></p>'+btn(k===5?'完成旅遊手冊':'前往 '+towns[k+1],'nextTown()','primary'))}else{i++;ask()}}
let ride=null
const railAudio=new Audio(railClips[0]),announcement=new Audio()
function syncRide(){
 railAudio.muted=!sound||!bedEnabled||document.hidden
 announcement.muted=!sound||document.hidden
}
function nextTown(){
 if(ride||!done||cards!==k+1)return
 if(k===5){finish();return}
 stopAudio()
 const dest=k+1, name=towns[dest].split(' ')[0],run={dest}
 ride=run;mixLevel(false)
 const skyline=Array.from({length:24},(_,j)=>{
 const h=26+(j*37)%83
 return '<rect x="'+j*32+'" y="'+(173-h)+'" width="30" height="'+h+'" fill="url(#windows)"/>'
 }).join('')
 const train='<g stroke="#092840" stroke-width="2"><rect x="0" y="0" width="108" height="40" rx="8" fill="#f6faf5"/><path d="M1 29H107" stroke="#07877c" stroke-width="6"/><path d="M12 39h84" stroke-width="5"/><g fill="#082944"><circle cx="17" cy="42" r="4"/><circle cx="91" cy="42" r="4"/><rect x="7" y="6" width="18" height="14" rx="2"/><rect x="32" y="6" width="15" height="14" rx="2"/><rect x="54" y="6" width="15" height="14" rx="2"/><path d="M82 6h16l5 14H82Z"/></g><circle cx="102" cy="34" r="3" fill="#ffdb69" stroke="none"/></g>'
 main.innerHTML='<section class="ride"><div class="bar"><small>DAY 02　/　TOKYO　·　街區移動</small>'+btn('略過轉場 ›','arrive(ride)','mini')+'</div><p class="muted">NEXT STOP　下一站</p><h1>'+towns[dest]+'</h1><svg aria-hidden="true" viewBox="0 0 640 205" width="100%"><defs><linearGradient id="sky" x2="0%" y2="100%"><stop stop-color="'+(dest<4?'#4188b3':'#383c79')+'"/><stop offset="1" stop-color="#ffc18d"/></linearGradient><pattern id="windows" width="12" height="16" patternUnits="userSpaceOnUse"><rect width="12" height="16" fill="#224463"/><rect x="3" y="5" width="5" height="5" fill="#ffdfa1" opacity=".55"/></pattern></defs><rect width="640" height="205" fill="url(#sky)"/><circle cx="514" cy="67" r="32" fill="#ffe5ab"/><g opacity=".75" class="blocks">'+skyline+'</g><path d="M0 169H640V205H0" fill="#112d47"/><path d="M0 171H640" stroke="#dbf3fd" stroke-width="4"/><g class="train">'+train+'</g></svg><div class="stops">'+towns.map((t,j)=>'<span class="'+(j===k?'origin':j===dest?'target':'')+'">'+(j===k?'●':j===dest?'◎':'·')+'<br>'+t.split(' ')[1]+'</span>').join('')+'</div><div class="bar"><b>'+towns[k]+'</b> → <b>'+towns[dest]+'</b></div><h2 lang="en">Our next stop is '+name+'!</h2><small>遊戲行程示意，沿途車站及轉乘已省略</small></section>'
 scrollTo(0,0)
 announcement.src=railClips[dest];syncRide()
 railAudio.currentTime=0;railAudio.volume=.32
 railAudio.play().catch(()=>{})
 run.call=setTimeout(()=>{if(ride===run)announcement.play().catch(()=>{})},880)
 run.timer=setTimeout(()=>arrive(run),4900)
}
function arrive(run){
 if(!run||ride!==run)return
 clearTimeout(run.timer);clearTimeout(run.call)
 railAudio.pause();announcement.pause();ride=null
 k=run.dest;i=starts[k];ask()
}

function modal(s){dlg.innerHTML='<div class="bar"><b>English Passport　/　03</b>'+btn('關閉','dlg.close()','mini')+'</div>'+s;dlg.showModal();dlg.scrollTop=0}
function journey(){return '<div class="route">'+towns.map((t,j)=>btn((j+1)+' '+t.split(' ')[1]+(j<cards?' ✓':''),'showCity('+j+')')).join('')+'</div><div id="cityInfo"></div>'}
function showCity(j){$('#cityInfo').innerHTML=pic(j)+'<p>'+towns[j]+'　'+times[j]+' · '+titles[j]+'</p>'+(j<cards?vocab(j):'完成任務後解鎖單字卡')}
$('#book').onclick=()=>modal('<h2>旅行手冊　¥'+yen+'</h2><p>行程示意圖 · 依時間順序</p>'+journey()+towns.map((t,j)=>'<div class="row"><div class="thumb">'+pic(j)+'</div><div>'+times[j]+'　'+t+'<br>'+(j<cards?'✓ 已集章':j===k?'● 所在地':'○ 尚未到達')+'</div></div>'+(j<cards?'<details><summary>複習單字</summary>'+vocab(j)+'</details>':'<hr>')).join('')+'<p>'+(shot?'✓ 澀谷照片　':'')+toy+'</p><p>▷ 試聽選項，點句子送出。只有講義任務計分。重新整理會重新開始。</p>')
const score=()=>records.filter(x=>x.ok).length
function finish(){stopAudio();render('<small>TRAVEL GUIDEBOOK　/　完成六關</small><h2>Tokyo, in my words</h2><p>首答正確 '+score()+' / 20　 ·　 '+score()*5+'%　 ·　明信片 6 張</p><label>最喜歡的街區<select id="fav">'+towns.map((t,j)=>'<option value="'+j+'">'+t+'</option>').join('')+'</select></label><label>寫一句英文分享原因<textarea maxlength=240 id="note" placeholder="I like Ueno because I love art."></textarea></label><div class="row">'+btn('下載學習紀錄','save()','primary')+btn('訂正與再練習','review()')+'</div><hr><a href="index.html">回選集</a>　'+btn('再玩一次','location.reload()','mini'))}
function report(){return records.map((r,j)=>'Q'+(j+1)+' '+data[j][0]+'　'+(r.ok?'✓':'需複習')+'\n'+data[j][2]+'\n首答：'+r.first+'　正解：'+data[j][3].split(';')[0]+'\n'+data[j][5]).join('\n\n')}
function save(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFFEnglish Passport 03 · 進階英文 W10–11\n姓名：________ 班級：________\n首答 '+score()+'/20　集章 6/6　餘額 ¥'+yen+'\n'+towns.join(' → ')+'\n最喜歡：'+towns[$('#fav').value]+'\n'+$('#note').value+'\n\n'+report()],{type:'text/plain;charset=utf-8'}));a.download='Tokyo-Day2.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function review(){modal('<h2>回顧首答 · 點題目再練習</h2>'+records.map((r,j)=>'<details><summary>'+(r.ok?'✓':'△ 訂正')+' Q'+(j+1)+' '+data[j][0]+'</summary>'+data[j][2]+btn('▶','speak(data['+j+'][2])','mini')+'<p>首答：'+r.first+'</p><div class="stack">'+data[j][3].split(';').map((a,n)=>btn(a,'retry('+j+','+n+')')).reverse().join('')+'</div><p id="r'+j+'"></p></details>').join(''))}
function retry(j,n){$('#r'+j).textContent=n?data[j][4]:'✓ '+data[j][5]}
intro()

