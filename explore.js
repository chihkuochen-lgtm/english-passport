const towns=['Shibuya 澀谷','Shinjuku 新宿','Harajuku 原宿','Ueno 上野','Akihabara 秋葉原','Asakusa 淺草'], starts=[0,4,8,11,14,17,20], times=['09:00','10:30','12:00','14:00','16:30','18:00'], titles=['尋找拍攝角度','手機沒電了','一件特別的禮物','朋友的文化之旅','限定扭蛋任務','雷門前的約定']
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
let audio3=new Audio(),seq=0,clipUrl='',pack
const clips={"Good morning! Can you collect six postcards before dinner?": [0, 16028], "Find the pedestrian crossing. Where should we walk?": [16028, 28888], "On the zebra crossing": [28888, 36132], "In the bike lane": [36132, 41504], "On the train tracks": [41504, 47596], "What a spectacle! Hundreds of people are crossing at once. What do you see?": [47596, 67080], "A huge crowd": [67080, 72884], "An empty street": [72884, 78256], "A quiet garden": [78256, 84204], "For a view from above, head upstairs to the observation deck.": [84204, 101384], "↑ Go upstairs": [101384, 107188], "↓ Go downstairs": [107188, 113568], "→ Leave the building": [113568, 119516], "Let's unwind after our photo. Find somewhere quiet to sit.": [119516, 135688], "A quiet café": [135688, 141204], "A busy crossing": [141204, 147440], "A crowded dance floor": [147440, 154252], "Shinjuku is so dynamic! My phone just died. Ask someone for directions to the shrine.": [154252, 177912], "Excuse me, how do I get to the shrine?": [177912, 189476], "How much is this phone?": [189476, 196576], "What time does the store close?": [196576, 204684], "For good fortune, visit the shrine. Go straight to the store, then turn left.": [204684, 225176], "The shop beside the shrine is compact. Only four people fit inside.": [225176, 242500], "It's very small.": [242500, 248448], "It's very expensive.": [248448, 255548], "It's open all night.": [255548, 262216], "At night, light transforms this street. Which photo shows the change?": [262216, 280548], "The same street with glowing signs": [280548, 291392], "The same street at noon": [291392, 298492], "A different town at noon": [298492, 305736], "Looking for something creative? Our hand-painted shirts come in three sizes.": [305736, 328676], "Do you have this in a larger size?": [328676, 337936], "Can I check in here?": [337936, 344604], "Where is the train station?": [344604, 352568], "This design shows a sacred place. Which one is it?": [352568, 367300], "The shrine shirt": [367300, 372528], "The burger shirt": [372528, 377468], "The train shirt": [377468, 382264], "The white shirt has a black gate. That's a strong contrast. Keep at least five hundred yen for later.": [382264, 409668], "White · black gate ¥1,200": [409668, 418640], "White · black gate ¥1,800": [418640, 428332], "White · cream gate ¥900": [428332, 437304], "I love ancient art. Which place connects us to Japan's past?": [437304, 453764], "Tokyo National Museum · old art": [453764, 464896], "Toy shop · new games": [464896, 472572], "Food hall · lunch": [472572, 478520], "This bowl is part of our family's legacy. My grandfather made it by hand.": [478520, 500884], "A handmade bowl from the family": [500884, 510000], "A new plastic cup": [510000, 516956], "A train ticket": [516956, 521608], "We have just five minutes. Would you like a glimpse of Edo crafts?": [521608, 540948], "Yes, a quick look, please.": [540948, 550352], "Yes, a two-hour tour, please.": [550352, 559900], "I'd like to make a bowl all day.": [559900, 569016], "We're in Tokyo's tech capital! Find the shop that sells electronics.": [569016, 586772], "Gadgets and cameras": [586772, 594016], "Fresh fruit": [594016, 598668], "Shoes and bags": [598668, 604184], "Want a vintage game console charm? Insert exactly three hundred yen and turn the knob.": [604184, 627844], "Let's go east to Asakusa, where tradition still thrives. What can we find there?": [627844, 648480], "Traditional crafts still made today": [648480, 659612], "Only abandoned shops": [659612, 667000], "A closed airport": [667000, 673236], "Meet me at the entrance. Look for a huge red lantern under the gate.": [673236, 688400], "Kaminarimon · red lantern": [688400, 697516], "Tokyo Skytree · tall tower": [697516, 706920], "Ueno Park · trees": [706920, 712292], "Across the river, a tower rises above the surrounding buildings. Which landmark is it?": [712292, 733648], "Tokyo Skytree": [733648, 741468], "Shibuya Crossing": [741468, 748280], "Kaminarimon": [748280, 753940], "I like the peaceful vibe here. How would you describe it?": [753940, 767664], "It's calm and relaxing.": [767664, 775772], "It's loud and wild.": [775772, 781720], "It's stressful and busy.": [781720, 789684]}
function stopAudio(){seq++;audio3.pause();window.speechSynthesis?.cancel()}
async function recorded(s,rate,id){
if(!sound||id!==seq)return
try{
const [start,end]=clips[s]
pack ||=fetch('voice3.mp3').then(r=>{if(!r.ok)throw Error();return r.blob()})
const bank=await pack
if(id!==seq)return
if(clipUrl)URL.revokeObjectURL(clipUrl)
clipUrl=URL.createObjectURL(bank.slice(start,end,'audio/mpeg'))
audio3.src=clipUrl;audio3.playbackRate=rate/.9;await audio3.play()
$('#mute').textContent='聲音開'
}catch{if(id===seq){pack=null;$('#mute').textContent='請按重聽'}}
}
const speak=(s,rate=.9)=>{if(!sound)return
stopAudio();let id=seq;if(!window.speechSynthesis||!window.SpeechSynthesisUtterance||!speechSynthesis.getVoices().some(v=>v.lang.startsWith('en')))return recorded(s,rate,id)
speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(s.replace(/¥([\d,]+)/g,'$1 yen'));u.lang='en-US';u.rate=rate;let voices=speechSynthesis.getVoices().filter(v=>v.lang.startsWith('en'));if(voices.length)u.voice=voices[['Mia','Guide','Local','Clerk'].indexOf(data[i]?.[1])%voices.length]||voices[0];u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))recorded(s,rate,id)};speechSynthesis.speak(u)}
$('#mute').onclick=()=>{sound=!sound;stopAudio();$('#mute').textContent=sound?'聲音開':'聲音關';if(sound&&$('#line'))speak(data[i][2])}
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').textContent='裝置不支援'}}
function render(content){main.innerHTML='<div class="bar"><small>DAY 02　/　'+times[k]+'　 ·　 '+towns[k]+'</small><span>¥'+yen+'　 ▧ '+cards+' / 6</span></div><div class="layout"><div><div class="hero">'+pic(k)+'<div class="caption"><small>TOKYO　/　0'+(k+1)+'</small><h1>'+towns[k].split(' ')[0]+'</h1>'+titles[k]+'</div></div></div><div class="panel">'+content+'</div></div>';scrollTo(0,0)}
function intro(){render('<small>進階英文　·　W10–11　 /　 10–15 MIN</small><h1>Lost &amp; Found<br><em style="color:var(--mint)">in Tokyo</em></h1><p>東京第二天，剛在新房間醒來，手機就收到好友 Mia 的語音訊息。</p><div class="note">Mia　08:30<br>Good morning! Can you collect six postcards before dinner?</div><p>帶著 ¥2,000 出發。聽英文、看地圖，替朋友帶回一個復古吊飾。答錯可以重試，只計第一次選擇。</p><p class="muted">對應東京街區導覽學習單第 1–20 題。支援裝置朗讀與備用英文音檔，建議戴耳機。</p>'+btn('▶ 聽訊息',"speak('Good morning! Can you collect six postcards before dinner?')")+' '+btn('出發去澀谷　→','ask()','primary'))}
function ask(){done=false;coins=0;order=[0,1,2];for(let j=2;j;j--){let m=Math.floor(Math.random()*(j+1));[order[m],order[j]]=[order[j],order[m]]}
let [word,who,line,opts,hint,zh]=data[i]
render('<div class="bar"><small>'+who+'　/　講義 Q'+(i+1)+'</small><span>'+(i-starts[k]+1)+' / '+(starts[k+1]-starts[k])+'</span></div><h2 id="line" lang="en">'+line+'</h2><div class="row">'+btn('▶ 重聽','speak(data[i][2])','mini')+btn('慢速','speak(data[i][2],.65)','mini')+btn('英文字幕','toggleLine()','mini')+btn('中文提示','hint()','mini')+'</div><div id="help"></div><div id="choices" class="stack"></div><div id="feedback" role="status"></div>')
let out=$('#choices')
if(i===5)out.innerHTML='<small>教學示意圖　·　面朝 ↑ 出發</small><div class="route">'+['公園','書店','銀行','⛩ 神社','便利商店','車站','咖啡店','▲ 你','旅館'].map((v,n)=>'<div id="n'+n+'" class="'+(n===7?'here':'')+'">'+v+'</div>').join('')+'</div>'
if(i===5){out.innerHTML+='<div id="moves">從 ▲ 出發，依序點兩個方向。<div class="row">'+btn('← 左','move(-1)')+btn('↑ 直走','move(-3)')+btn('→ 右','move(1)')+btn('重設','resetMap()')+'</div></div>';steps=[];speak(line);return}
if(i===8)out.innerHTML='這件太小，請店員拿大一號。'
if(i===15)out.innerHTML='<div class="card" style="text-align:center"><b>CAPSULE　◉　復古吊飾</b><p class="big" id="amount">¥0</p>'+btn('＋ ¥100','insert(1)')+' '+btn('退幣','insert(-5)')+' '+btn('轉動旋鈕 ↻','spin()','primary')+'</div>'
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
function insert(n){coins=Math.max(0,Math.min(5,coins+n));$('#amount').textContent='¥'+coins*100}
function spin(){answer(coins===3?0:1,'¥'+coins*100)}
function answer(n,custom){if(done)return;stopAudio()
let [word,who,line,opts,hint,zh]=data[i],a=opts.split(';'),fb=$('#feedback')
if(!records[i])records[i]={ok:n===0,first:custom||a[n]}

if(n){fb.innerHTML='<div class="note">再試一次　·　'+hint+'</div>';if(i===15)insert(-5);fb.scrollIntoView({block:"nearest"});return}
done=true;if(i===10)yen-=1200;if(i===15)yen-=300
$('#choices').innerHTML=(i===5?$('#choices').innerHTML.split('<div id="moves">')[0]:'')+'<div class="note ok">✓ '+a[0]+'<br><b>'+word+'</b><br>'+zh+'</div>'
if(i===2)fb.innerHTML=btn('◎ 按快門，拍下澀谷','snap()','primary')
else if(i===15){toy=['🚗 Mini car','🤖 Robot','🎮 Vintage console'][Math.floor(Math.random()*3)];trade()}
else fb.innerHTML=(i===10?'<p>已付款 ¥1,200，剩下 ¥800。</p>':'')+forward()
fb.scrollIntoView({block:'nearest'})
}
function forward(){return btn(i+1===starts[k+1]?'領取明信片　→':'下一步　→','advance()','primary')}
function snap(){shot=true;$('.hero').classList.add('flash');$('#feedback').innerHTML='<p>✓ 澀谷照片已放進旅行手冊。</p>'+forward()}
function trade(){$('#feedback').innerHTML='<span class="ball">'+toy.split(' ')[0]+'</span><p>'+toy+'　·　餘額 ¥'+yen+'</p>'+(toy.startsWith('🎮')?'找到指定吊飾！ '+forward():'<p>隔壁旅客有復古遊戲機。你會怎麼開口交換？</p>'+btn('Would you like to trade?','swap()','primary')+' '+btn('May I check out?','tradeHint()')+'<p id=swapHint></p>')}
function tradeHint(){$('#swapHint').textContent='check out 是退房，找表示「交換」的動詞。'}
function swap(){toy='🎮 Vintage console';trade()}
function vocab(j){return data.slice(starts[j],starts[j+1]).map((d,n)=>'<div>Q'+(starts[j]+n+1)+'　'+d[0]+'</div>').join('')}
function advance(){if(i+1===starts[k+1]){cards=k+1;render('<small>POSTCARD　'+cards+' / 6　 ·　已集章 ✓</small><div class="card"><h2>'+towns[k]+'</h2>'+vocab(k)+'<hr><b>'+['Where can I get a good view?','How do I get to the shrine?','Do you have this in a larger size?','A quick look, please.','Would you like to trade?','What is the vibe like?'][k]+'</b><br>'+['哪裡視野好？','去神社怎麼走？','這件有大一號嗎？','請讓我快速看看。','想交換嗎？','這裡氣氛如何？'][k]+'</div><p></p>'+btn(k===5?'完成旅遊手冊':'前往 '+towns[k+1],'nextTown()','primary'))}else{i++;ask()}}
function nextTown(){if(k===5){finish();return}k++;i++;ask()}
function modal(s){dlg.innerHTML='<div class="bar"><b>English Passport　/　03</b>'+btn('關閉','dlg.close()','mini')+'</div>'+s;dlg.showModal();dlg.scrollTop=0}
function journey(){return '<div class="route">'+towns.map((t,j)=>btn((j+1)+' '+t.split(' ')[1]+(j<cards?' ✓':''),'showCity('+j+')')).join('')+'</div><div id="cityInfo"></div>'}
function showCity(j){$('#cityInfo').innerHTML=pic(j)+'<p>'+towns[j]+'　'+times[j]+' · '+titles[j]+'</p>'+(j<cards?vocab(j):'完成任務後解鎖單字卡')}
$('#book').onclick=()=>modal('<h2>旅行手冊　¥'+yen+'</h2><p>行程示意圖 · 依時間順序</p>'+journey()+towns.map((t,j)=>'<div class="row"><div class="thumb">'+pic(j)+'</div><div>'+times[j]+'　'+t+'<br>'+(j<cards?'✓ 已集章':j===k?'● 所在地':'○ 尚未到達')+'</div></div>'+(j<cards?'<details><summary>複習單字</summary>'+vocab(j)+'</details>':'<hr>')).join('')+'<p>'+(shot?'✓ 澀谷照片　':'')+toy+'</p><p>▷ 試聽選項，點句子送出。只有講義任務計分。重新整理會重新開始。</p>')
const score=()=>records.filter(x=>x.ok).length
function finish(){render('<small>TRAVEL GUIDEBOOK　/　完成六關</small><h2>Tokyo, in my words</h2><p>首答正確 '+score()+' / 20　 ·　 '+score()*5+'%　 ·　明信片 6 張</p><label>最喜歡的街區<select id="fav">'+towns.map((t,j)=>'<option value="'+j+'">'+t+'</option>').join('')+'</select></label><label>寫一句英文分享原因<textarea maxlength=240 id="note" placeholder="I like Ueno because I love art."></textarea></label><div class="row">'+btn('下載學習紀錄','save()','primary')+btn('訂正與再練習','review()')+'</div><hr><a href="index.html">回選集</a>　'+btn('再玩一次','location.reload()','mini'))}
function report(){return records.map((r,j)=>'Q'+(j+1)+' '+data[j][0]+'　'+(r.ok?'✓':'需複習')+'\n'+data[j][2]+'\n首答：'+r.first+'　正解：'+data[j][3].split(';')[0]+'\n'+data[j][5]).join('\n\n')}
function save(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFFEnglish Passport 03 · 進階英文 W10–11\n姓名：________ 班級：________\n首答 '+score()+'/20　集章 6/6　餘額 ¥'+yen+'\n'+towns.join(' → ')+'\n最喜歡：'+towns[$('#fav').value]+'\n'+$('#note').value+'\n\n'+report()],{type:'text/plain;charset=utf-8'}));a.download='Tokyo-Day2.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function review(){modal('<h2>回顧首答 · 點題目再練習</h2>'+records.map((r,j)=>'<details><summary>'+(r.ok?'✓':'△ 訂正')+' Q'+(j+1)+' '+data[j][0]+'</summary>'+data[j][2]+btn('▶','speak(data['+j+'][2])','mini')+'<p>首答：'+r.first+'</p><div class="stack">'+data[j][3].split(';').map((a,n)=>btn(a,'retry('+j+','+n+')')).reverse().join('')+'</div><p id="r'+j+'"></p></details>').join(''))}
function retry(j,n){$('#r'+j).textContent=n?data[j][4]:'✓ '+data[j][5]}
intro()
