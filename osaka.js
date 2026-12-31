const clips={"145_0": ["Enjoy panoramic views from the top of Osaka Castle.", "145", 0, 35492], "145_1": ["The collection includes thousands of tiny figurines.", "145", 35492, 70984], "145_2": ["This green island is a cultural oasis.", "145", 70984, 106476], "145_3": ["Look for sculptures among the roses.", "145", 106476, 141968], "145_4": ["You can smell sizzling skewers in Shinsekai.", "145", 141968, 177460], "145_5": ["This street is charmingly stuck in the past.", "145", 177460, 212952], "145_6": ["Meet the stars of blockbuster movies at the park.", "145", 212952, 248444], "145_7": ["Book your express pass in advance.", "145", 248444, 283936], "145_8": ["Find the helmet that protected a warrior's head.", "145", 283936, 319428], "145_9": ["Find the fan that kept people cool.", "145", 319428, 354920], "145_10": ["Find the scroll that shows a map.", "145", 354920, 390412], "145_11": ["Welcome aboard! We're heading to Shin-Osaka.", "145", 390412, 425904], "145_12": ["Our next stop is Namba.", "145", 425904, 461396], "145_13": ["Our next stop is Morinomiya.", "145", 461396, 496888], "145_14": ["Our next stop is Nakanoshima.", "145", 496888, 532380], "145_15": ["Our next stop is Shinsekai.", "145", 532380, 567872], "145_16": ["Our next stop is Osaka Bay.", "145", 567872, 603364], "171_0": ["Let's explore Osaka! Can you collect five stamps in two days?", "171", 0, 35492], "171_1": ["Every street in Osaka offers tasty new bites.", "171", 35492, 70984], "171_2": ["Namba is the dynamic heart of Osaka.", "171", 70984, 106476], "171_3": ["The running man is the unofficial mascot of this area.", "171", 106476, 141968], "171_4": ["For a more intimate setting, try the quiet alley.", "171", 141968, 177460], "171_5": ["Look out the window! Can you spot Mount Fuji?", "171", 177460, 212952], "171_6": ["I need a seat by the window, please.", "171", 212952, 248444], "171_7": ["The machine took my money, but it didn't work.", "171", 248444, 283936], "171_8": ["Can we get a refund, please?", "171", 283936, 319428], "171_9": ["Which neighborhood would you recommend, and why?", "171", 319428, 354920], "172_0": ["Pour the batter into all three molds.", "172", 0, 35492], "172_1": ["Put a piece of octopus in each one.", "172", 35492, 70984], "172_2": ["Turn the balls over when they're ready.", "172", 70984, 106476], "172_3": ["Add sauce to all three balls.", "172", 106476, 141968], "172_4": ["Which tool can you use to water the roses?", "172", 141968, 177460], "172_5": ["Water only the plant with dry soil.", "172", 177460, 212952], "172_6": ["Remove the wilted leaf, please.", "172", 212952, 248444], "172_7": ["Move the claw, then press the button to grab a prize.", "172", 248444, 283936], "172_8": ["We close in two hours. Plan your rides carefully.", "172", 283936, 319428], "172_9": ["Would you like six pieces or eight?", "172", 319428, 354920], "172_10": ["Would you like to try again for free?", "172", 354920, 390412], "172_11": ["Which station are you going to?", "172", 390412, 425904], "bg0": ["", "bg", 0, 35492], "bg1": ["", "bg", 35492, 105256], "bg2": ["", "bg", 105256, 175020], "bg3": ["", "bg", 175020, 244784], "bg4": ["", "bg", 244784, 314548], "bg5": ["", "bg", 314548, 384312]};
'use strict'
const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog')
const places=['Shin-Osaka 新大阪','Namba 難波','Morinomiya 森之宮','Nakanoshima 中之島','Shinsekai 新世界','Osaka Bay 大阪灣區']
const tasks=['新幹線序章','自己做章魚燒','大阪城尋寶','玫瑰園小幫手','復古夾娃娃機','海灣樂園挑戰']
const bounds=[0,0,4,6,8,10,12],times=['09:00','13:00','17:00','09:00','14:00']
const quiz=`bites|flights|sights|nights|0|街頭小吃|能夠品嚐的東西。|a bite to eat 指吃點東西。
silent|dynamic|fragile|hollow|1|充滿活力的|想想人潮和閃亮的招牌。|dynamic 描述充滿活力的地方。
passenger|customer|mascot|merchant|2|吉祥物|這個形象代表整個街區。|unofficial mascot 指非官方吉祥物。
intimate|crowded|violent|noisy|0|溫馨私密的|找出符合寧靜小巷的形容詞。|an intimate setting 指適合談心的環境。
narrow|blurry|panoramic|gloomy|2|全景的|站在高處可以看得很廣。|panoramic views 指開闊的全景。
weapons|figurines|vehicles|costumes|1|公仔模型|小型收藏品，通常有人物造型。|a figurine 是一尊小雕像。
desert|factory|tunnel|oasis|3|綠洲|在繁忙城市中能讓人放鬆的綠地。|a cultural oasis 比喻文化綠洲。
sculptures|factories|highways|warehouses|0|雕塑|在公園中欣賞的立體藝術品。|sculptures 常用石頭或金屬製作。
noodles|skewers|pastries|salads|1|串燒、串炸|食物穿在竹籤上。|sizzling 描寫食物滋滋作響。
angrily|charmingly|nervously|clumsily|1|迷人地|老街的復古氣氛很吸引人。|stuck in the past 表示彷彿停留在過去。
amateur|forgotten|blockbuster|boring|2|大賣座的|想想票房很高的電影。|a blockbuster movie 是賣座大片。
advance|public|danger|vain|0|提前|在出發以前先預訂。|in advance 是事先、提前。`.split('\n').map((s,j)=>{let t=s.split('|'),key=j<4?'171_'+(j+1):'145_'+(j-4);return {options:t.slice(0,4),ans:+t[4],word:t[t[4]],zh:t[5],hint:t[6],why:t[7],key,line:clips[key][0]}})
let outing=0, money=10000,phone=100,stamps=[],items=[],log=[],first={},tries={},practice=[],zone=0,q=0,stage=0,screen='',boost=false,eventUsed=false,paid=false,arrival=null,photo=false,action='',lastVoice='',running=0
const btn=(label,call,cls='')=>'<button class="'+cls+'" onclick="'+call+'">'+label+'</button>',go=(l,c)=>btn(l,c,'go'),pic=n=>'<div class="scene" style="background-position:'+(n%2*100)+'% '+(Math.floor(n/2)*50)+'%"></div>'
const day=()=>outing<3?1:2, clock=()=>times[Math.min(outing,4)],cash=()=>money.toLocaleString('en-US')
function spend(n,reason){if(money<n)return false;money-=n;log.push(reason+' −¥'+n);return true}
function add(name){if(!items.includes(name))items.push(name)}
const banks={},urls={},voice=new Audio(),bg=new Audio()
let sound=true,env=true,motion=!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,seq=0,channel=-1,duck=false
async function loadBank(n){const r=await fetch('os'+n+'.mp3');if(!r.ok)throw Error(n);return r.arrayBuffer()}
async function clip(id){if(urls[id])return urls[id];let [,n,a,b]=clips[id];banks[n] ||= loadBank(n).catch(e=>{delete banks[n];throw e});let data=await banks[n];return urls[id] ||=URL.createObjectURL(new Blob([data.slice(a,b)],{type:'audio/mpeg'}))}
function level(){bg.volume=channel===0?(duck ? .11 : .32):(duck ? .065 : .24);bg.muted=!env||!sound||document.hidden}
function stop(){seq++;voice.pause();window.speechSynthesis?.cancel();duck=false;level()}
async function speak(id,speed=1){
 lastVoice=id;stop();if(!sound||!id||document.hidden)return
 const token=seq;duck=true;level()
 const end=()=>{if(token===seq){duck=false;level()}}
 try{let url=await clip(id);if(token!==seq)return;voice.src=url;voice.playbackRate=speed;voice.preservesPitch=true;voice.onended=end;await voice.play()}
 catch{if(token!==seq)return;if(window.speechSynthesis){let u=new SpeechSynthesisUtterance(clips[id][0]);u.rate=speed;u.lang='en-US';u.onend=end;u.onerror=end;window.speechSynthesis.speak(u)}else end()}
}
async function sceneSound(n){if(channel===n&&!bg.paused)return;bg.pause();channel=n;if(n<0||!sound||!env)return
 try{let u=await clip('bg'+n);if(channel!==n||!env||!sound)return;bg.loop=n>0;bg.src=u;level();await bg.play()}catch{}}
function sayControls(id){return '<div class="row">'+btn('▶ 重聽',"speak('"+id+"')",'sm')+btn('慢速 0.75×',"speak('"+id+"',.75)",'sm')+'</div>'}
function toggles(){document.body.classList.toggle('still',!motion);for(let [sel,val,word] of [['audio',sound,'聲音'],['env',env,'環境音'],['motion',motion,'動態']]){$('#'+sel).textContent=word+(val?'開':'關');$('#'+sel).setAttribute('aria-pressed',String(val))}level()}
$('#audio').onclick=()=>{sound=!sound;stop();toggles();if(sound){sceneSound(channel);if(lastVoice)speak(lastVoice)}}
$('#env').onclick=()=>{env=!env;toggles();if(env)sceneSound(channel)}
$('#motion').onclick=()=>{motion=!motion;toggles()}
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').textContent='裝置不支援'}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();level()})
function modal(html){dialog.innerHTML='<div class="bar"><small>ENGLISH PASSPORT　/　04</small>'+btn('關閉','dialog.close()','sm')+'</div>'+html;dialog.showModal();dialog.scrollTop=0}
$('#bag').onclick=()=>modal('<h2>旅行背包</h2>'+hud()+'<p>印章　'+(stamps.map(n=>places[n]).join(' → ')||'尚未集章')+'</p><p>收藏　'+(items.join(' ・ ')||'空背包')+'</p><hr>支出紀錄（遊戲幣）<p>'+log.join('<br>')+'</p><p>活動紀錄<br>'+practice.join('<br>')+'</p><small>只計 12 題講義首答。離開或重新整理會重來，完成後請先下載紀錄。</small>')
function hud(){return '<div class="bar clock"><small>DAY 0'+day()+'　'+clock()+'</small><b>¥'+cash()+'</b><span>電量 '+phone+'%</span><span>集章 '+stamps.length+'/5</span></div>'}
function page(html,name){stop();lastVoice='';screen=name;running++;main.innerHTML=html;scrollTo(0,0)}
function panel(body,name='task'){page(hud()+'<div class="layout"><aside><div class="view">'+pic(zone)+'<div><small>OSAKA　 /　0'+zone+'</small><h1>'+places[zone]+'</h1></div></div><div class="stamp">'+tasks[zone]+'</div><p class="sub">背景為情境示意圖，票價、營業時間及交通皆為遊戲設定。<br>操作失誤可重試，英文只計首次作答。</p></aside><div class="panel">'+body+'<div id="msg" role="status"></div></div></div>',name)}
function msg(s,ok=false){let m=$('#msg');m.className=ok?'alert':'paper';m.innerHTML=s;m.scrollIntoView({block:'nearest'})}
function intro(){page('<div class="cover">'+pic(1)+'<div><span class="seal">EP. 04　大阪自由行</span><h1>Exploring<br><em>Osaka</em></h1><p>兩天一夜，五枚街區印章。帶著一萬日圓，自己決定下一站。</p><div class="row">'+go('領取車票　→','ticket()')+btn('▶ 聽任務',"speak(\'171_0\')")+'</div></div></div>','intro')}
function ticket(step=0){
 const id=step?'171_6':'172_11'
 panel('<small>PROLOGUE　/　東京站　'+(step+1)+' of 2</small><h2>'+clips[id][0]+'</h2>'+sayControls(id)+'<div class="paper">TOKYO　→　新大阪<br>新幹線套票已付款，車資不列入零用金。</div><div class="stack">'+(step?['Aisle seat','Window seat','Middle seat']:['Shin-Osaka','Shinagawa','Shin-Yokohama']).map((x,j)=>btn(x,'seat('+step+','+j+')')).join('')+'</div>');speak(id)
}
function seat(s,j){if(s!==j)return msg(s?'window 指窗戶，請選靠窗座位。':'找出「新大阪」的英文站名。');if(!s)return ticket(1);add('新幹線車票 12A');train(0)}
function train(n){
 if(arrival)return
 const ride={n};arrival=ride;let from=stamps.length?places[stamps[stamps.length-1]]:n?places[0]:'Tokyo 東京'
 page('<section class="panel rail"><div class="bar"><small>'+(n?'OSAKA　/　LOCAL':'TOKYO　/　SHINKANSEN')+'</small>'+btn('略過 ›','land(arrival)','sm')+'</div><h2>'+from+' → '+places[n]+'</h2><div class="view">'+pic(n)+(n?'':'<div id="fuji">'+go('◎ 拍富士山','shoot()')+'</div>')+'</div><svg viewBox="0 0 640 92"><path d="M0 73H640" stroke="#b9cfdf" stroke-width="6"/><g class="train"><path d="M0 0H121 Q151 1 175 36 Q176 41 160 41H0Z" fill="#fff7df"/><path d="M0 30H165" stroke="#00887c" stroke-width="7"/><path d="M127 5h10l18 15h-28zM8 6h23v14H8zM40 6h23v14H40zM72 6h23v14H72z" fill="#163755"/><circle cx="20" cy="42" r="4"/><circle cx="139" cy="42" r="4"/></g></svg><p>'+clips['145_'+(11+n)][0]+'</p><small>行程示意 · 省略轉乘及沿途車站</small></section>','rail')
 sceneSound(0);speak('145_'+(11+n));ride.timer=setTimeout(()=>land(ride),n?4900:6500)
}
function shoot(){photo=true;add('富士山照片');$('#fuji').innerHTML='<b class="paper">✓ 已拍攝</b>'}
function land(r){if(!r||r!==arrival)return;clearTimeout(r.timer);arrival=null;zone=r.n;sceneSound(zone||-1);if(!zone)return map();q=bounds[zone];question()}
function map(){
 sceneSound(-1);zone=0;outing=stamps.length
 page(hud()+'<small>FREE EXPLORATION　/　自由規劃</small><h2>'+ (stamps.length===3?'第二天早安！選擇下一站':'想先去哪裡？')+'</h2><p class="sub">第一天任選三區，第二天完成另兩區。每趟交通費 ¥300，可改搭免費接駁車。各區場景為代表照片。</p><div class="grid">'+places.slice(1).map((p,j)=>{let n=j+1,d=stamps.includes(n);return '<button class="card '+(d?'done':'')+'" onclick="choose('+n+')">'+pic(n)+'<span class="pin">'+(d?'✓ 已集章 · 回顧':'Q'+(bounds[n]+1)+'–'+bounds[n+1])+'</span><b>'+p+'</b><span>'+tasks[n]+'</span></button>'}).join('')+'<div class="panel"><small>TRAVEL TIP</small><h3>小小導遊</h3>說出你想去的下一站和原因。<br>I want to visit … because …<br><br>每站完成後可收集英文句型。</div></div>','map')
}
function choose(n){
 if(stamps.includes(n))return modal('<h2>'+places[n]+'</h2>'+words(n))
 zone=n;let event=stamps.length===1&&!eventUsed
 if(event){eventUsed=true;let z=Math.floor(Math.random()*3);let t=[['It’s raining! What do you need?','An umbrella','A swimsuit','雨傘'],['My phone is almost dead. Can I borrow …?','A charger','A fork','行動電源'],['This train is going the wrong way!','Let’s check the map.','Let’s go to sleep.','地鐵圖']][z];panel('<small>突發事件　/　不計分</small><h2>'+t[0]+'</h2><div class="stack">'+btn(t[2],"msg(\'再看看天氣、電量或方向的線索。\')")+btn(t[1],'resolveEvent('+z+')')+'</div>');return}
 route()
}
function resolveEvent(z){add(['借用雨傘','借用行動電源','地鐵圖'][z]);if(z===1)phone=100;route()}
function route(){panel('<small>ROUTE　/　行前決定</small><h2>'+places[zone]+'</h2><p>請選交通方式。付費搭車可獲得一張車票，免費接駁需用手機出示乘車碼。</p><div class="stack">'+btn('Local train　¥300','depart(true)')+btn('Free shuttle　電量 −10%','depart(false)')+btn('回到地圖','map()')+'</div>')}
function depart(pay){if(pay){if(!spend(300,'電車'))return msg('可以改搭免費接駁。');add(places[zone]+' 車票')}else if(phone<10){phone=100;return msg('免費充電完成，請再選一次。')}else phone-=10;train(zone)}
function question(){
 const t=quiz[q],blank=t.line.replace(t.word,'<span class="blank">______</span>')
 panel('<div class="bar"><small>W15　/　講義 Q'+(q+1)+'　延伸聽選</small><span>'+(q-bounds[zone]+1)+' / '+(bounds[zone+1]-bounds[zone])+'</span></div><h2 lang="en">'+blank+'</h2>'+sayControls(t.key)+'<div class="stack" id="choices">'+t.options.map((x,j)=>btn('<span class="gold">'+('ABCD'[j])+'</span>　'+x,'answer('+j+')')).join('')+'</div>'+btn('中文提示','msg(quiz[q].hint)','sm'),'quiz')
 speak(t.key)
}
function answer(j){
 if(screen!=='quiz')return
 let t=quiz[q];first[q]??=j;tries[q]=(tries[q]||0)+1
 if(j!==t.ans)return msg('再聽一次。'+t.hint)
 screen='answered';$('#choices').innerHTML='<p class="alert">✓ '+t.word+'　'+t.zh+'<br>'+t.why+'</p>'+go(q+1===bounds[zone+1]?'進入實作任務':'下一題','nextQ()');$('#msg').innerHTML='';$('#msg').className=''
}
function nextQ(){if(screen!=='answered')return;if(++q<bounds[zone+1])return question();stage=0;brief(0)}
function words(n){return quiz.slice(bounds[n],bounds[n+1]).map((t,j)=>'<p>Q'+(bounds[n]+1+j)+'　<b>'+t.word+'</b>　'+t.zh+'<br>'+t.line+'</p>').join('')}
const missions=[null,
[['拍照請求','Ask a visitor to take your photo by the canal.','Could you take a picture of me?','Could I take a picture of you?','你要請對方拍你，留意 me 和 you。'],['口味選擇','Your friend does not want mayo. Order for both of you.','Two orders without mayo, please.','Two orders with extra mayo, please.','without 表示不要加。']],
[['選擇樓層','Where should we go for a view of the whole city?','Let’s go up to the observation deck.','Let’s go down to the basement.','能看到整個城市的地方通常在高處。'],['館內禮儀','The sign says “No flash.” What can we do?','Turn off the flash first.','Turn up the brightness of the flash.','留意 flash 指閃光燈。']],
[['問路','The roses are across the bridge. Where should we go?','Let’s cross the bridge.','Let’s stay on this side.','across 在另一邊。'],['園藝協作','A gardener asks for help. What can you say?','What would you like me to do?','What would you like to eat?','問對方需要你做什麼。']],
[['串炸點餐','Order two skewers to go.','Two skewers to take away, please.','A table for two, please.','to go 是外帶。'],['找零機','This machine only takes coins. You have a bill.','Can I get some change?','Can I pay with this bill here?','change 在這裡指零錢。']],
[['相約碰面','Meet at the entrance, not the exit. Where do you wait?','At the main gate.','By the way out.','找進場的地方。'],['遊樂設施限制','The minimum height is 120 cm. A visitor is 115 cm tall.','Let’s choose another ride.','Let’s get in line for this ride.','minimum 是最低要求。']]]
function brief(j){
 if(j===2){[null,orderFood,castle,garden,arcade,bay][zone]();return}
 let [name,line,a,b,hint]=missions[zone][j],opts=Math.random()<.5?[a,b]:[b,a]
 panel('<small>TRAVEL TALK　/　口說暖身 '+(j+1)+' of 2</small><h2>'+name+'</h2><p class="big">'+line+'</p><p class="sub">先讀情境，自己試著說出回答，再選出合適的英文。這部分不計分。</p><div id="pair" class="stack">'+opts.map(x=>btn(x,'chat('+j+','+(x===a)+')')).join('')+'</div>')
}
function chat(j,right){
 let m=missions[zone][j]
 if(!right)return msg(m[4])
 $('#pair').innerHTML='<div class="alert">✓ '+m[2]+'</div>'+go(j?'開始實作':'下一段對話','brief('+(j+1)+')')
 $('#msg').className='';$('#msg').innerHTML=''
}
const soloTasks=[null,
 ['向攤販點八顆章魚燒。把例句中的 six 換成 eight，說出完整句子。','請給我六顆章魚燒，好嗎？','Could I have eight pieces, please?'],
 ['回想剛才的四件展品，用 The ___ shows a map. 回答。','哪一件展品上畫著地圖？想想哪件展品可以捲起來。','The scroll shows a map.'],
 ['園丁正在種花。把 water（澆水）換成 plant（種植），主動提出幫忙。','我可以幫你澆花嗎？','Can I help you plant the flowers?'],
 ['機台吃了你的錢。先讀例句，再遮住例句，試著向店員說明問題並求助。','機台吃了我的錢。可以幫我嗎？','The machine took my money. Could you help me?'],
 ['這次提前訂的是飯店房間。把 tickets 換成 hotel room，說出完整句子。','我們事先訂好了票。','We booked our hotel room in advance.']]
function soloCard(line){
 const [task,hint,example]=soloTasks[zone]
 return '<div class="paper"><b>個人口說挑戰</b><p>'+task+'</p><details open><summary style="cursor:pointer;padding:10px 0">'+(zone===2?'英文問題':'英文例句')+'（點一下可收合）</summary><b lang="en">'+line+'</b></details><details><summary style="cursor:pointer;padding:12px 0">中文提示</summary>'+hint+'</details><details><summary style="cursor:pointer;padding:12px 0">說完後，查看參考答案</summary><b lang="en">'+example+'</b></details></div>'
}
function stamp(item,line){
 if(stamps.includes(zone))return
 stamps.push(zone);add(item);practice.push(places[zone]+' · '+line);phone=Math.max(0,phone-15)
 panel('<small>STAMP　/　'+stamps.length+' OF 5</small><h2>✓ '+item+'</h2>'+soloCard(line)+words(zone)+go(stamps.length===5?'查看我的結局':stamps.length===3?'回飯店休息，明天繼續':'回地圖選下一站','afterStamp()'),'stamp')
}
function afterStamp(){if(screen!=='stamp')return;if(stamps.length===3){phone=100;add('飯店充電完成')}if(stamps.length===5)return result();map()}
function promptBox(title,id,content){panel('<small>MISSION　/　不計入英文首答</small><h2>'+title+'</h2><p>'+clips[id][0]+'</p>'+sayControls(id)+content);speak(id)}
function orderFood(){promptBox('道頓堀章魚燒','172_9','<div class="stack">'+btn('Six, please.　6 顆 ¥500','payFood(500)')+btn('Eight, please.　8 顆 ¥650','payFood(650)')+btn('Just a sample, please.　免費試做','cook()')+'</div>')}
let bill=0
function payFood(v){if(money<1000)return msg('可選免費試做。');bill=v;panel('<h2>Here is ¥1,000.</h2><p>餐費 ¥'+v+'，應該找回多少錢？</p><div class="two">'+[350,450,500,650].map(x=>btn('¥'+x,'change('+x+')')).join('')+'</div>')}
function change(v){if(v+bill!==1000)return msg('從 1,000 減去餐費，再試一次。');spend(bill,'章魚燒');add('章魚燒外帶盒');cook()}
let food,tool,heat,burns=0
function cook(){food=[0,0,0];stage=0;heat=[];cookStep()}
function cookStep(){
 tool=-1
 if(stage===4)return stamp('章魚燒達人','Could I have six pieces, please?')
 promptBox('章魚燒教室　'+(stage+1)+'/4','172_'+stage,'<p class="sub">先選工具或食材，再逐一點三個烤模。顯示「可翻」時用竹籤，太慢會烤焦，可免費重做。</p><div class="two">'+['Batter 麵糊','Octopus 章魚','Pick 竹籤','Sauce 醬汁'].map((t,n)=>btn(t,'pick('+n+')')).join('')+'</div><div class="pan">'+[0,1,2].map(n=>btn('','fillPan('+n+')')).join('')+'</div><div id="heat" aria-live="polite"></div>')
 if(stage===2){heat=food.map((x,n)=>Date.now()+1700+n*1300);let tag=running;function tick(){if(tag!==running)return;paintPan();setTimeout(tick,180)}tick()}else paintPan()
}
function pick(n){tool=n;document.querySelectorAll('.two button').forEach((b,j)=>{b.classList.toggle('go',j===n);b.setAttribute('aria-pressed',String(n===j))});msg(n===stage?'✓ 已選取，請點烤模。':'再聽提示，找出現在要用的工具。',n===stage)}
function paintPan(){document.querySelectorAll('.pan button').forEach((b,j)=>{
 let f=food[j],d=Date.now()-heat[j],t=stage===2&&f===2?(d<0?'加熱中':d>11000?'焦了':'可翻'):''
 if(b.dataset?.status===f+t)return;if(b.dataset)b.dataset.status=f+t;b.innerHTML=(f?'<i class="'+(f>=3?'turn ':'')+(f===4?'sauce':'')+'">'+(f===2?'🐙':'')+'</i>':'')+'<span>'+(t||(f>stage?'✓':j+1))+'</span>';b.setAttribute('aria-label','烤模 '+(j+1)+' '+t)
})}
function fillPan(j){
 if(tool!==stage)return msg('先選擇符合指令的食材或工具。')
 if(food[j]>stage)return
 if(stage===2){let d=Date.now()-heat[j];if(d<0)return msg('還在加熱，等「可翻」出現。');if(d>11000){burns++;heat[j]=Date.now()+1000;return msg('這顆烤焦了！店員換了新的一顆，等一下再翻。')}}
 food[j]++;paintPan();if(food.every(x=>x>stage)){stage++;if(stage===3){document.querySelectorAll(".pan button,.two button").forEach(b=>b.disabled=true);let tag=++running;setTimeout(()=>{if(tag===running)cookStep()},650)}else cookStep()}
}
const exhibits=[
'<path fill="#f47262" d="M32 54 3 24Q32-7 61 24Z"/><path fill="#fff2cf" d="M3 24Q32-7 61 24L56 29Q32 3 8 29Z"/><path stroke="#ffdb95" d="M32 58 4 24M32 54 16 14M32 54V9M32 54 48 14M32 58 60 24"/><circle cx="32" cy="54" r="4" fill="#ffd68b"/>',
'<path fill="#ffedbd" d="M11 9H49Q58 9 57 18H50V48Q50 56 43 56H9Q15 52 15 47V18H6Q5 9 11 9Z"/><path fill="#d69e52" d="M6 18Q6 5 15 11V18ZM6 47H41Q39 55 46 56H12Q6 56 6 47Z"/><path stroke="#936335" d="M23 21H42M23 28H38M23 35H42"/>',
'<path fill="#6589a8" d="M13 28Q14 5 32 5T51 28L60 49 46 55 41 35H23L18 55 4 49Z"/><path fill="#162c46" d="M11 27H53L58 35H6Z"/><path stroke="#ffdb86" d="M10 39 19 42M54 39 45 42M8 45 18 49M56 45 46 49"/><path fill="#ffca63" d="M32 21Q17 18 9 6 13 25 32 29 51 25 55 6 47 18 32 21Z"/><circle cx="32" cy="23" r="5" fill="#f57155"/>',
'<path fill="none" stroke="#fff0cb" stroke-width="3" d="M20 18Q14 13 20 7M32 18Q26 13 32 7M44 18Q38 13 44 7"/><path fill="#e5f5ff" d="M7 29Q10 47 23 50V55H41V50Q54 47 57 29Z"/><ellipse cx="32" cy="29" rx="25" ry="7" fill="#9cce61" stroke="#ffefd6"/><path stroke="#277887" d="M14 42Q32 50 50 42"/>'
]
function exhibitIcon(j){return '<svg aria-hidden="true" width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="#102537" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+exhibits[j]+'</svg>'}
function castle(){
 if(stage===3)return stamp('大阪城尋寶徽章','Which object shows a map?')
 promptBox('找出展品　'+(stage+1)+'/3','145_'+(8+stage),'<p class="sub">聽用途，找出符合描述的物品。</p><div class="two">'+['Fan','Scroll','Helmet','Cup'].map((x,j)=>btn(exhibitIcon(j)+x,'relic('+j+')')).join('')+'</div>')
}
function relic(j){if(j!==[2,0,1][stage])return msg(['保護頭部。','使人涼快。','上面畫著地圖。'][stage]);stage++;castle()}
function garden(){
 if(stage===3){panel('<h2>選一朵花，製作明信片</h2><div class="two">'+['🌹 Rose','🌻 Sunflower'].map((x,j)=>btn(x,'flower('+j+')')).join('')+'</div>');return}
 let opt=[['🪣 Watering can','✂ Scissors','🧤 Gloves'],['🌷 A · wet soil','🌹 B · dry soil','🌻 C · wet soil'],['🌿 A · new leaf','🍃 B · healthy leaf','🍂 C · wilted leaf']][stage]
 promptBox('河畔園藝站　'+(stage+1)+'/3','172_'+(4+stage),'<div class="stack">'+opt.map((x,j)=>btn('<span class="garden">'+x.split(' ')[0]+'</span> '+x.slice(x.indexOf(' ')),'plant('+j+')')).join('')+'</div>')
}
function plant(j){if(j!==stage)return msg(['找澆水的工具。','找土壤乾燥的那一盆。','找已經枯萎的葉子。'][stage]);stage++;garden()}
function flower(j){let f=j?'🌻 Sunflower':'🌹 Rose';add(f+' 明信片');panel('<div class="paper"><small style="color:#16505a">POSTCARD FROM NAKANOSHIMA</small><h2>'+f+'</h2><p>Dear Mia,<br>Here is a '+(j?'sunflower':'rose')+' from Osaka. Wish you were here!</p></div>'+go('放進背包','stamp(\'中之島園藝家\',\'Can I help you water the flowers?\')'))}
let cx=5,cy=1,swing=0,velocity=0,drop=false,miss=0
const prizes=[[2,1,'🐙','章魚'],[7,0,'🐕','柴犬'],[5,2,'🏯','大阪城']]
function arcade(){promptBox('機台吃幣了！','171_7','<p>先聽語音描述，再請店員協助。</p><div class="stack">'+btn('Could you check the machine, please?','repair()')+btn('Can I check into my room?',"msg('這是飯店入住的說法。')")+btn("I'd like a table for two.","msg('這是在餐廳訂位。')")+'</div>')}
function repair(){promptBox('店員的提議','172_10','<div class="stack">'+btn('Yes, please!　免費重玩','claw()')+btn('Could I get a refund?　退費並試用教學機','refund()')+'</div>')}
function refund(){add('退幣收據');promptBox('退幣成功','171_8','<p>原投幣已退還，不扣預算。可以免費練習。</p>'+go('試用教學機','claw()'))}
function claw(){
 cx=5;cy=1;drop=false;velocity=swing=0
 promptBox('新世界夾物挑戰','172_7','<svg viewBox="0 0 360 270" aria-label="三排獎品與移動機械爪"><rect x="1" y="1" width="358" height="268" rx="20" fill="#07182c" stroke="#96f7db"/><path d="M14 26H346" stroke="#ffca74" stroke-width="7"/>'+[0,1,2].map(j=>'<path d="M18 '+(138+j*46)+'h324" stroke="#6f8ea8" stroke-dasharray="4 5"/>').join('')+prizes.map(([x,y,emoji],j)=>'<text id="pr'+j+'" x="'+(30+x*30)+'" y="'+(148+y*46)+'" font-size="30" text-anchor="middle">'+emoji+'</text>').join('')+'<circle id="aim" r="21" fill="none" stroke="#ffca74" stroke-width="3"/><g id="crane"><path d="M0 0V32" stroke="white" stroke-width="3"/><g id="jaw" stroke="#89f4d4" fill="none" stroke-width="5"><path d="M0 30L-19 44L-13 60M0 30L19 44L13 60"/></g></g></svg><div id="pos"></div><div class="two">'+btn('← Left','move(-1,0)')+btn('Right →','move(1,0)')+btn('↑ Forward','move(0,-1)')+btn('↓ Back','move(0,1)')+'</div><p></p>'+go('Drop & Grab　放下爪子','grab()')+'<p class="sub">把圓圈移到獎品上，等爪子擺穩再抓。免費重試。</p>')
 let tag=running,prev=performance.now()
 function frame(now){if(tag!==running||drop)return;let dt=Math.min(.04,(now-prev)/1000);prev=now;velocity+=(-64*swing-6*velocity)*dt;swing+=velocity*dt;if(!motion)swing=velocity=0;drawArm(0);requestAnimationFrame(frame)}frame(prev)
}
function drawArm(d){let x=30+cx*30,y=138+cy*46
 $('#aim').setAttribute('cx',x);$('#aim').setAttribute('cy',y)
 $('#crane').setAttribute('transform','translate('+x+' 26)')
 $('#jaw').setAttribute('transform','translate('+swing+' '+d+')')
 $('#crane path').setAttribute('d','M0 0L'+swing+' '+(d+32))
 $('#pos').textContent='位置　'+(cx+1)+' 欄 / 第 '+(cy+1)+' 排　'+(Math.abs(swing)>6?'擺動中':'已對準此格')
}
function move(x,y){if(drop)return;let old=cx;cx=Math.max(0,Math.min(10,cx+x));cy=Math.max(0,Math.min(2,cy+y));velocity-=90*(cx-old);drawArm(0)}
function grab(){
 if(drop)return;drop=true;let t=performance.now(),tag=running,sel=prizes.findIndex(p=>p[1]===cy&&Math.abs((p[0]-cx)*30-swing)<13)
 function loop(now){if(tag!==running)return;let a=motion?Math.min(1,(now-t)/1450):1,dist=66+cy*46,d=dist*(a<.5?4*a*a:1-4*(a-.5)**2);drawArm(d)
 if(sel>=0&&a>.5)$('#pr'+sel).setAttribute('transform','translate(0 '+(d-dist)+')')
 if(a<1)return requestAnimationFrame(loop)
 if(sel>=0){let p=prizes[sel];msg('夾到了！ '+p[2]+' '+p[3]+'　'+go('Release 放入背包','release('+sel+')'),true)}
 else{miss++;claw();msg('差一點！可試著移到第 3 欄、第 2 排。'+(miss>=2?btn('輔助對準','assist()'):''))}
 }requestAnimationFrame(loop)
}
function assist(){if(drop)return;cx=2;cy=1;swing=velocity=0;drawArm(0)}
function release(j){stamp(prizes[j][3]+' 玩偶','The machine took my money. Could you help me?')}
let mins=120,ridden=[],pass=-1,plan=[]
const rides=[['Roller Coaster',90,1500,'🎢'],['Haunted House',45,800,'👻'],['Water Ride',60,1000,'🌊'],['Ferris Wheel',15,0,'🎡']]
function bay(){promptBox('海灣樂園　預訂通關券','172_8','<p>挑戰在 120 分鐘內玩至少兩項。時間含排隊及搭乘，可預購一張券，指定設施縮短至 15 分鐘。</p><div class="stack">'+rides.slice(0,3).map(([r,t,p,e],j)=>btn(e+' '+r+' · '+t+' min<br><span class="price">Express　¥'+p+'</span>','book('+j+')')).join('')+go('不加購，正常排隊','book(-1)')+'</div><small>原創樂園，時間與價格皆為遊戲設定。</small>')}
function book(j){if(j>=0){if(!spend(rides[j][2],'快速通關券'))return msg('預算不足，請選正常排隊。');add('Express Pass')}pass=j;mins=120;ridden=[];park()}
function park(){panel('<small>OSAKA BAY　/　剩餘 '+mins+' 分鐘</small><h2>搭乘 '+ridden.length+' / 2 項</h2><div class="stack">'+rides.map(([r,t,p,e],j)=>ridden.includes(j)?'<div>✓ '+e+' '+r+'</div>':btn(e+' '+r+' · '+(pass===j?'Express 15':t)+' min','ride('+j+')')).join('')+'</div>'+(ridden.length>=2?go('完成樂園行程','leavePark()'):'<p>選擇兩項，不要超過剩餘時間。</p>'))}
function ride(j){let cost=j===pass?15:rides[j][1];if(cost>mins)return msg('時間不夠了，試試短一點的設施。');mins-=cost;ridden.push(j);park()}
function leavePark(){plan=ridden.map(j=>rides[j][0]);practice.push(plan.join(' → '));stamp('海灣樂園票根','We booked our tickets in advance.')}
const score=()=>quiz.filter((t,j)=>first[j]===t.ans).length
function badges(){let b=[];if(score()>=11)b.push('Osaka Master 大阪達人');if(money>=8000)b.push('Smart Traveler 精打細算旅行家');if(items.includes('章魚燒外帶盒')||stamps[0]===1)b.push('Food Explorer 美食探索家');if([2,3].includes(stamps[0]))b.push('Culture Hunter 文化探索家');if(plan.length>=3||stamps[0]>=4)b.push('Adventure Lover 冒險玩家');return b}
function result(){
 sceneSound(-1);let b=badges()
 page('<div class="layout"><div><div class="view">'+pic(stamps[0])+'<div><small>OSAKA　/　5 STAMPS</small><h2>'+b[0]+'</h2></div></div><div class="stamp">'+stamps.map(n=>places[n]).join(' → ')+'</div><p>成就依首站、消費與設施數決定，首答至少 11 題正確另得大阪達人。</p><p>'+b.join('<br>')+'</p></div><div class="panel"><small>TRAVEL GUIDEBOOK　/　W15</small><h2>首答 '+score()+' / 12　·　'+Math.round(score()/12*100)+'%</h2><p>旅費餘額 ¥'+cash()+'　·　收藏 '+items.length+' 件</p><p>'+clips['171_9'][0]+'</p>'+sayControls('171_9')+'<label>用兩句英文寫下你推薦的地點和理由<textarea id="note" maxlength="500" rows="4" placeholder="I recommend … because …&#10;You can …"></textarea></label><div class="row">'+go('下載學習紀錄','save()')+btn('回顧訂正','review()')+'</div><hr><div class="row"><a href="index.html">回選集</a>'+btn('再玩一次','location.reload()','sm')+'</div><p class="sub">紀錄儲存在自己的裝置，請在離開前下載。</p></div></div>','result')
 speak('171_9')
}
function review(){modal('<h2>聽力回顧</h2>'+quiz.map((t,j)=>'<details><summary>'+(first[j]===t.ans?'✓':'△ 訂正')+' Q'+(j+1)+'　'+t.word+'</summary>'+t.line+'<p>第一次選擇 '+t.options[first[j]]+'<br>'+t.zh+' · '+t.why+'</p>'+sayControls(t.key)+'</details>').join(''))}
function save(){
 let text=['English Passport 04 · Exploring Osaka / W15','班級 ______ 姓名 ______','首答 '+score()+'/12　集章 5/5',badges().join(' · '),stamps.map(n=>places[n]).join(' → '),'餘額 ¥'+money,log.join('、'),items.join('、'),...practice,'My recommendation', $('#note').value,...quiz.map((t,j)=>'Q'+(j+1)+' '+(first[j]===t.ans?'✓':'訂正')+' 首答 '+t.options[first[j]]+'　作答 '+tries[j]+' 次\n'+t.line+'\n'+t.word+' '+t.zh+'　'+t.why)].join('\n')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/plain;charset=utf-8'}));a.download='Osaka-W15.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
toggles();intro()

