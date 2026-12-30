const scenes=['我的房間','自由行規劃','機場報到','尋找登機門','登上飛機','機上服務']
const pa="May I have your attention, please? Passengers on flight B R one nine eight to Tokyo, your gate has changed from B twelve to A three. Please proceed to gate A three."
const tasks=`0|You won a free round-trip ticket to Tokyo!|你抽中了免費東京來回機票！|Claim my ticket
0|Why do you want to travel?|你為什麼想旅行？|I want to step out of my comfort zone.;I want to escape from my daily routine.;I want to learn about a new culture.;I want to connect with people around the world.;I want to create beautiful memories.
0|You’re going alone. What will you learn by taking care of yourself?|獨自照顧自己，可以培養什麼？|Independence;History;Cultural differences|自己完成事情就是「獨立」。
0|You see people take off their shoes indoors. What are you discovering?|你發現人們進屋會脫鞋，這是哪一類的發現？|Cultural differences;Exchange rates;Flight times|生活習俗會隨文化而不同。
1|You want to plan everything yourself. Which trip fits you?|自己決定所有行程，該選哪一種？|A self-guided tour;A group tour;A semi self-guided tour|semi 表示一半，這次要完全自己規劃。
1|When can you get good weather and fewer crowds between peak and off-season?|旺季和淡季之間，天氣好、人潮少的時段叫什麼？|Shoulder months;Peak season;Off-season|想想介於兩季之間的月份。
1|Book a flight to Tokyo and back. No transfers, please.|往返東京，中途不用轉機。|A round-trip ticket on direct flights;A one-way ticket;A round trip with a transfer|one-way 是單程，transfer 是轉機。
1|You have NT$15,000. Keep NT$6,000 for meals and travel. Book four nights near the subway with breakfast.|預算一萬五，保留六千。找近地鐵且含早餐的住宿，住四晚。|Metro Inn · NT$2,000 per night · near the subway · breakfast included;Park Hotel · NT$2,500 per night · near the subway · breakfast included;Hill Inn · NT$1,500 per night · no breakfast|四晚合計最多九千元，還要含早餐。
1|You have NT$1,000 left after planned expenses. How can you leave some wiggle room?|扣掉預計花費還有一千元，怎麼留緩衝資金？|Save it for unexpected expenses.;Spend it all on souvenirs.|wiggle room 是預留給臨時開支的空間。
1|Plan your first afternoon in Tokyo. What goes on your itinerary?|安排東京第一天下午的行程。|Visit a historic temple.;Try local food at a market.;Explore a famous landmark.
2|Three weeks later. Good morning! May I see your passport?|三週後。早安，可以看一下護照嗎？你想起護照還在車上。|I left my passport in the car!;I forgot my passport in the car!;I lost my suitcase!|說出遺留的具體地點時，用 left 加物品和地點。
2|Dad brought your passport back. Please hand it to me.|爸爸把護照送回來了，請遞給地勤。|Here you are.;Take!;Give you.|Take 聽起來像命令。遞東西時可以說 Here you go.
2|Do you have any bags to check?|有行李要托運嗎？請托運大行李箱。|I’d like to check this bag, please.;It’s a present for you!;No, just a carry-on.|地勤以為你要送生日禮物！托運要用 check。
2|And what about your backpack?|背包呢？你要帶它進客艙。|This is my carry-on bag.;Please check it too.;It’s a baggage tag.|隨身行李會跟你一起進客艙。
2|Do you have any fragile or valuable items inside your suitcase?|行李箱裡有易碎或貴重物品嗎？裡面只有衣物。|No, I only have clothes in there.;Yes, there’s a glass bottle.;I’d like to upgrade.|fragile 指容易破碎，valuable 指貴重。
2|Which seat would you like?|你希望方便起身走動，怎麼要求靠走道的位置？|I’d prefer an aisle seat, please.;I want a seat near the corridor.;I’d like a window seat.|座位之間的走道叫 aisle，s 不發音。
2|Business class costs extra. Would you like to upgrade?|升等商務艙要額外付費。請保留預備金。|No, thank you. I’ll stay in economy.;I’d like to upgrade to business class.|upgrade 表示升等，這次請留在經濟艙。
2|Here’s your boarding pass and baggage tag. Your gate is B twelve. Boarding starts at seven thirty.|這是登機證和行李條存根。B12 登機門，七點半開始登機。|Thank you. I’ll keep them together.
3|@|請聽廣播，選出航班。|BR 198;BR 189;CI 102|注意數字的先後順序。
3|@|這班飛機的目的地是哪裡？|Tokyo;New York;Taipei|聽聽航班號碼後面的地名。
3|@|廣播通知了什麼變化？|Gate change;Final call;Delayed|注意 changed from 這個片語。
3|@|你要往哪個登機門走？|Gate A3;Gate B12;Gate C2|登機證仍印著舊登機門，留意 to 後面的資訊。
4|Welcome aboard! May I see your boarding pass?|歡迎登機，請出示登機證。|Here you go.;Take!;This is my baggage tag.|請出示登機證，行李條是用來確認托運行李的。
4|You’re in eighteen C, on the aisle to your left. Find your seat.|你坐在左邊靠走道的 18C。|18C;18A;18B;18D;18E;18F|左邊從窗戶到走道是 A、B、C。
4|Please put your backpack under the seat in front of you.|請將背包放在前方座位底下。|Under the seat in front of me;In the aisle;On my lap|走道必須淨空，留意 under 的意思。
4|We’re ready for takeoff. Please fasten your seat belt.|準備起飛，請繫好安全帶。|Fasten my seat belt;Open the tray table;Stand up|fasten 表示繫緊。
5|Chicken or lasagna today?|今天要雞肉還是千層麵？|I’d like the roasted chicken with mashed potatoes, please.;I’d like the lasagna with rich tomato sauce, please.
5|Which dressing would you like?|想要哪一種沙拉醬？|Italian vinaigrette, please.;Ranch dressing, please.
5|Anything to drink with your meal?|用餐想配什麼飲料？|Could I have a can of ginger ale with ice?;Could I have some cranberry juice?;Hot black tea with lemon, please.;Could I have a Coke with no ice?
5|And for dessert?|甜點呢？|A chocolate chip cookie, please.;A strawberry yogurt cup, please.
5|Here you go. Enjoy your meal!|餐點到了，祝你用餐愉快！|Thank you so much!
5|You feel cold. Press the call button.|有點冷，按鈴請空服員來。|Call the flight attendant
5|How can I help you?|需要什麼協助？請索取毛毯。|Could I get a blanket? I feel a little cold.;Could I have some ice?;Could I check my bag?|blanket 是毛毯。
5|Of course, here you go.|當然，給你。|Thank you so much!
5|You’re welcome. We’ll be landing in Tokyo soon.|不客氣。即將降落東京。|View my flight report`.split('\n').map(s=>{let [n,q,z,a,h]=s.split('|');return {n:+n,q:q=='@'?pa:q,z,a:a.split(';'),h}})
