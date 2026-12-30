const chapters=['入境審查','提領行李','海關申報','飯店入住','探索客房','電話求助']
const script=`0|Welcome to Tokyo! Follow the signs to enter Japan.|抵達成田機場，要往入境大廳走。|Arrivals;Departures;International transfers|Arrivals 是抵達，Departures 是出發。
0|Next, please! May I see your passport?|輪到你了，請出示護照。|Here you are.;Here’s my baggage tag.;Take!|遞出護照時用禮貌的 Here you are.
0|What’s the purpose of your visit?|請說明這次來日本的目的。|I’m here for sightseeing.;I’m here on business.;I’m here to study.|你此行是觀光，想想 sightseeing 的意思。
0|Are you traveling alone?|你獨自旅行嗎？|Yes, I’m traveling by myself.;No, I’m with my parents.;For five days.|by myself 表示自己一個人。
0|How long will you be staying in Japan?|你會在日本停留多久？|For five days.;At Metro Inn Tokyo.;On June nineteenth.|從 6 月 15 日到 19 日共五天四夜。
0|Where will you be staying?|這幾天住哪裡？|I’ll be staying at Metro Inn Tokyo.;I’ll be here for five days.;I live in Taiwan.|請查看旅行資料裡的住宿名稱。
0|Do you have a return ticket?|你有回程機票嗎？|Yes, here’s my ticket back to Taipei.;No, I only have a one-way ticket.;Here’s my hotel reservation.|return ticket 是回程機票。
0|Everything looks good. Enjoy your stay!|審查完成。|Thank you!
1|Find your flight on the baggage claim screen.|核對航班，前往對應行李轉盤。|Belt five;Belt three;Belt seven|找從台北抵達的 BR 198。
1|Which suitcase has your tag number?|對照旅行資料中的行李條。|Navy blue · 198012;Black · 198021;Navy blue · 198102|顏色相同也可能拿錯，請逐位核對編號。
1|Excuse me, is this black bag yours?|有旅客拿著黑色行李箱問你。|No, mine is navy blue.;Yes, that’s mine.;I’m flying to Tokyo.|mine 在這裡指我的行李箱。
2|Did you pack your bags yourself?|行李是你自己整理的嗎？|Yes, I packed them myself.;No, a stranger packed them.;It’s my first trip.|你在出發前親手整理了行李。
2|Are you carrying any fresh fruit or meat products?|請根據行李內的物品如實回答。|Yes, I have some beef jerky.;No, I’m only carrying clothes.;Yes, I have fresh apples.|beef jerky 是牛肉乾，屬於肉製品。
2|We need to inspect the meat product. Can you show it to me?|請交給檢查人員確認。|Of course. Here it is.;I’ll leave it in my bag.;Can I skip the inspection?|主動出示物品，交由檢查人員處理。
2|You can’t bring this item in. Please leave it with us.|本情境中物品不得攜入，請交給檢查人員。|I understand. Thank you for your help.
3|Good evening! Welcome to Metro Inn Tokyo. How can I help you?|晚上好，抵達飯店要辦理入住。|I’d like to check in, please.;I’d like to check out, please.;I’d like to check this bag.|check out 是退房，check a bag 是托運。
3|Do you have a reservation?|訂房是用哪個名字？|Yes, under the name Chen.;No, I need a room.;I booked a table for two.|查看手機上的訂房確認信。
3|I have a single room for three nights. Is that right?|櫃檯說單人房三晚，請核對資料。|Actually, I booked four nights.;Yes, three nights is right.;I booked a double room.|確認信是 4 nights。用 Actually 禮貌更正。
3|You’re right. Four nights. We require a refundable deposit of five thousand yen.|確認押金何時退還。|When will I get my deposit back?;Is breakfast included?;Where is the elevator?|refundable deposit 是可退還的押金。
3|We’ll return it at check-out. Would you like to pay by card or in cash?|退房時退還押金，請自選付款方式。|By card, please.;In cash, please.
3|Is there anything else you’d like to know?|選擇你想問的飯店資訊。|Is breakfast included?;What’s the Wi-Fi password?;What time is check-out?
3|Breakfast is included. It’s served from seven to ten.|早餐已包含，上午七點至十點供應。|Thanks for letting me know.
3|Here’s your key card. Room eight oh five, on the eighth floor.|拿到房卡了，選擇電梯樓層。|Eighth floor;Fifth floor;Third floor|805 在八樓。
4|Check the room. Find a broken appliance and one missing item.|檢查客房，找出一件故障的設備與一項缺少的備品，再點電話。|Call the front desk
5|Good evening, front desk. May I have your room number?|晚安，請問你的房號？|Hi, this is room eight oh five.;This is room eight fifty.;I’m on the fifth floor.|核對房卡，805 的 0 可以念 oh。
5|What seems to be the problem?|請描述剛才發現的設備故障。|The air conditioner isn’t working.;The TV isn’t working.;The lamp isn’t working.|回想你剛才檢查的設備。
5|I’m sorry about that. How can we help?|禮貌要求派人檢修。|Could you send someone to fix it, please?;Fix it now!;Could I check in?|Could you…? 可以禮貌地提出請求。
5|We can send someone up in ten minutes. Do you need anything else?|十分鐘後派人上樓。還需要什麼備品？|Could you send up another pillow, please?;Could you send up some bottled water, please?;Could I get another key card?|核對客房檢查紀錄，說出缺少的備品。
5|Of course. Our staff will be there shortly.|房務人員送達備品，維修人員正在檢查設備。|Thank you. I really appreciate it!
5|We can’t fix it tonight. Would you like to change rooms?|今晚無法修好，先確認換房是否加價。|Is there any extra charge?;What’s the Wi-Fi password?;When is breakfast?|extra charge 是額外費用。
5|There’s no extra charge. Room eight oh seven is ready.|不用加價，807 號房已準備好。|Great! Could someone help me move my luggage?;That sounds good. I can move my bags myself.
5|Your new key is ready. Have a good night!|換房完成，收到家人詢問是否平安抵達的訊息。|I arrived safely and solved a problem at the hotel by myself!`.split('\n').map(l=>{let [n,q,z,a,h]=l.split('|');return {n:+n,q,z,a:a.split(';'),h}})
const extra=['The Wi-Fi password is on your key card holder.','Check-out is at eleven in the morning.','Could you repeat that, please?','The air conditioner won’t turn on.','The TV screen stays black.','The lamp won’t light up.','I asked for two pillows, but there’s only one.','There’s no bottled water.','Everything looks fine here.','We’ve fixed it! Is it working now?','Yes, it works perfectly. Thank you!','Could you send someone to help with my bags?','Do you have anything to declare?','I have some beef jerky to declare.','I have nothing to declare.','I’m not sure. Could you help me check?']
