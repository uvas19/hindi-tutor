// One row per letter: [letter, say it, sound hint, Hindi word, say it, meaning, picture, place]
// then four more words: [word, say it, meaning, picture, place, 1 if there is a recording (in words.js, as lesson-letter-w2 to w5)]
// place: 0 = the word starts with the letter, 1 = it is inside, 2 = it is the dot in the word
const LESSONS = [
{"name":"First vowels","tip":"Vowels are called swar. The long ones really are longer, so stretch them out.","letters":[
["अ","a","like the a in about","अमीर","a-meer","rich","💰",0,[
  ["अलमारी","al-maa-ree","cupboard","🗄️",0,1],
  ["अकेला","a-ke-laa","alone","👤",0,1],
  ["अस्पताल","as-pa-taal","hospital","🏥",0,1],
  ["अध्यापक","adh-yaa-pak","teacher","👩‍🏫",0,1]]],
["आ","aa","like the a in father","आधा","aa-dhaa","half","🌓",0,[
  ["आम","aam","mango","🥭",0,1],
  ["आदमी","aad-mee","man","👨",0,1],
  ["आग","aag","fire","🔥",0,1],
  ["आवाज़","aa-vaaz","sound, or voice","🔊",0,1]]],
["इ","i","like the i in sit","इंसान","in-saan","human being","🧍",0,[
  ["इमारत","i-maa-rat","building","🏢",0,1],
  ["इधर","i-dhar","over here","👇",0,1],
  ["इलाज","i-laaj","treatment","💊",0,1],
  ["इंतज़ार","in-ta-zaar","waiting","⏳",0,1]]],
["ई","ee","like the ee in tree","ईंट","eent","brick","🧱",0,[
  ["ईद","eed","the festival of Eid","🌙",0,1],
  ["ईख","eekh","sugar cane","🎋",0,1],
  ["ईमेल","ee-mel","email","📧",0,1],
  ["ईमानदार","ee-maan-daar","honest","🤝",0,1]]]]},
{"name":"More vowels","tip":"Look for the pairs: उ is short and ऊ is long.","letters":[
["उ","u","like the u in put","उठाना","u-thaa-naa","to pick up","🏋️",0,[
  ["उपहार","up-haar","present","🎁",0,1],
  ["उड़ना","ur-naa","to fly","🕊️",0,1],
  ["उतरना","u-tar-naa","to get down","⤵️",0,1],
  ["उत्तर","ut-tar","answer","💬",0,1]]],
["ऊ","oo","like the oo in moon","ऊपर","oo-par","up","⬆️",0,[
  ["ऊँचा","oon-chaa","high","🏔️",0,1],
  ["ऊबना","oob-naa","to get bored","😑",0,1],
  ["ऊँट","oont","camel","🐫",0,1],
  ["ऊन","oon","wool","🧶",0,1]]],
["ऋ","ri","like the ri in ring","ऋतु","ri-tu","season","🍂",0,[
  ["ऋषि","ri-shi","wise man, or sage","🧘‍♂️",0,1],
  ["ऋण","rin","loan","💸",0,1],
  ["ऋषिकेश","ri-shi-kesh","a town on the river Ganga","🏞️",0,1],
  ["ऋतुराज","ri-tu-raaj","spring, king of the seasons","🌸",0,1]]],
["ए","e","like the ay in day, but shorter","एक","ek","one","1️⃣",0,[
  ["एकाध","e-kaadh","one or two","✌️",0,1],
  ["एड़ी","e-ree","heel","🦶",0,1],
  ["एकता","ek-taa","unity","🤝",0,1],
  ["एशिया","e-shi-yaa","Asia","🌏",0,1]]],
["ऐ","ai","like the a in cat","ऐनक","ai-nak","glasses","👓",0,[
  ["ऐसा","ai-saa","like this","👌",0,1],
  ["ऐश","aish","luxury","🛋️",0,1],
  ["ऐरावत","ai-raa-vat","the white elephant in old stories","🐘",0,1],
  ["ऐलान","ai-laan","announcement","📢",0,1]]]]},
{"name":"Last vowels","tip":"On its own, अं says um. Inside a word the dot changes to suit the next letter, so in अंदर it sounds like n. The two dots in अः are a little puff of breath.","letters":[
["ओ","o","like the o in go","ओस","os","dew","💧",0,[
  ["ओला","o-laa","hailstone","🌨️",0,1],
  ["ओखली","okh-lee","bowl for pounding spices","🥣",0,1],
  ["ओढ़नी","orh-nee","long scarf","🧣",0,1],
  ["ओट","ot","cover, or shelter","🙈",0,1]]],
["औ","au","close to the aw in saw","और","aur","and","➕",0,[
  ["औरत","au-rat","woman","👩",0,1],
  ["औज़ार","au-zaar","tool","🔧",0,1],
  ["औषधि","au-sha-dhi","medicine","💊",0,1],
  ["औसत","au-sat","average","📊",0,1]]],
["अं","um","like the um in umbrella","अंदर","un-dar","inside","📥",0,[
  ["अंत","unt","end","🏁",0,1],
  ["अंग्रेज़ी","ung-re-zee","the English language","🔤",0,1],
  ["अंगूर","un-goor","grapes","🍇",0,1],
  ["अंडा","un-daa","egg","🥚",0,1]]],
["अः","ah","a, then a puff of breath","छः","chhah","six","6️⃣",1,[
  ["दुःख","dukh","sadness","😢",1,1],
  ["नमः","na-mah","a respectful greeting","🙏",1,1],
  ["प्रातः","praa-tah","early morning","🌅",1,1],
  ["पुनः","pu-nah","again","🔁",1,1]]]]},
{"name":"The क family","tip":"Said at the back of the mouth. Hold a hand near your lips: ख and घ blow a puff of air, क and ग do not.","letters":[
["क","ka","like the k in skip","केला","ke-laa","banana","🍌",0,[
  ["किताब","ki-taab","book","📖",0,1],
  ["कमरा","kam-raa","room","🛏️",0,1],
  ["कहानी","ka-haa-nee","story","📜",0,1],
  ["काला","kaa-laa","black","⚫",0,1]]],
["ख","kha","k with a puff of air","खाना","khaa-naa","food","🍛",0,[
  ["खिड़की","khir-kee","window","🖼️",0,1],
  ["खिलौना","khi-lau-naa","toy","🧸",0,1],
  ["खोलना","khol-naa","to open","🔓",0,1],
  ["ख़ुशी","khu-shee","happiness","😊",0,1]]],
["ग","ga","like the g in go","गुस्सा","gus-saa","anger","😠",0,[
  ["गाय","gaay","cow","🐄",0,1],
  ["गाड़ी","gaa-ree","car","🚗",0,1],
  ["गीत","geet","song","🎵",0,1],
  ["गली","ga-lee","lane","🏘️",0,1]]],
["घ","gha","g with a puff of air","घर","ghar","house","🏠",0,[
  ["घोड़ा","gho-raa","horse","🐎",0,1],
  ["घंटी","ghan-tee","bell","🔔",0,1],
  ["घड़ी","gha-ree","watch, or clock","⌚",0,1],
  ["घास","ghaas","grass","🌿",0,1]]],
["ङ","nga","like the ng in sing","रंग","rang","colour","🎨",2,[
  ["जंगल","jan-gal","jungle","🌳",2,1],
  ["गंगा","gan-gaa","the river Ganga","🏞️",2,1],
  ["तंग","tang","narrow, or tight","↔️",2,1],
  ["ढंग","dhang","way of doing something","💡",2,1]]]]},
{"name":"The च family","tip":"Said with the tongue flat against the roof of the mouth.","letters":[
["च","cha","like the ch in chat","चौकीदार","chau-kee-daar","guard","💂",0,[
  ["चाबी","chaa-bee","key","🔑",0,1],
  ["चार","chaar","four","4️⃣",0,1],
  ["चावल","chaa-val","rice","🍚",0,1],
  ["चिड़िया","chi-ri-yaa","bird","🐦",0,1]]],
["छ","chha","ch with a big puff of air","छुट्टी","chhut-tee","holiday","🏖️",0,[
  ["छाता","chhaa-taa","umbrella","☂️",0,1],
  ["छूना","chhoo-naa","to touch","☝️",0,1],
  ["छूटना","chhoot-naa","to get left behind","🚉",0,1],
  ["छपना","chhap-naa","to be printed","📰",0,1]]],
["ज","ja","like the j in jam","जानवर","jaan-var","animal","🐘",0,[
  ["जूता","joo-taa","shoe","👞",0,1],
  ["जेब","jeb","pocket","👖",0,1],
  ["जल्दी","jal-dee","quickly","🏃",0,1],
  ["जगाना","ja-gaa-naa","to wake someone up","⏰",0,1]]],
["झ","jha","j with a puff of air","झूठ","jhooth","a lie","🤥",0,[
  ["झगड़ा","jhag-raa","quarrel","😠",0,1],
  ["झूमना","jhoom-naa","to sway","🌾",0,1],
  ["झेंपना","jhemp-naa","to feel shy","😳",0,1],
  ["झेलना","jhel-naa","to put up with","😣",0,1]]],
["ञ","nya","like the ny in canyon","पंजा","pan-jaa","paw","🐾",2,[
  ["कंजूस","kan-joos","miser","💰",2,1],
  ["पंजाब","pan-jaab","Punjab, land of five rivers","🌾",2,1],
  ["मंजन","man-jan","tooth powder","😁",2,1],
  ["अंजीर","an-jeer","fig","🌳",2,1]]]]},
{"name":"The ट family","tip":"Curl the tip of your tongue back to touch the roof of your mouth. English does not do this, so take it slowly.","letters":[
["ट","ta","t with a curled tongue","टमाटर","ta-maa-tar","tomato","🍅",0,[
  ["टिकट","ti-kat","ticket","🎟️",0,1],
  ["टहलना","ta-hal-naa","to stroll","🚶",0,1],
  ["टकराना","tak-raa-naa","to bump into","💥",0,1],
  ["टूटना","toot-naa","to break","💔",0,1]]],
["ठ","tha","curled t with a puff of air","ठीक","theek","okay","👍",0,[
  ["ठंड","thand","cold weather","⛄",0,1],
  ["ठहरना","tha-har-naa","to wait, or stop","✋",0,1],
  ["ठगना","thag-naa","to trick someone","🃏",0,1],
  ["ठंडा","than-daa","cold to touch","❄️",0,1]]],
["ड","da","d with a curled tongue","डाक","daak","post, or mail","✉️",0,[
  ["डिब्बा","dib-baa","box","📦",0,1],
  ["डॉक्टर","dok-tar","doctor","👩‍⚕️",0,1],
  ["डाल","daal","branch","🌿",0,1],
  ["डरना","dar-naa","to be afraid","😨",0,1]]],
["ढ","dha","curled d with a puff of air","ढूँढना","dhoondh-naa","to look for","🔍",0,[
  ["ढाई","dhaa-ee","two and a half","🕝",0,1],
  ["ढीला","dhee-laa","loose","👖",0,1],
  ["ढेर","dher","heap","⛰️",0,1],
  ["ढकना","dhak-naa","to cover","🧺",0,1]]],
["ण","na","n with a curled tongue","दक्षिण","dak-shin","south","🧭",1,[
  ["कारण","kaa-ran","reason","❓",1,1],
  ["उदाहरण","u-daa-ha-ran","example","💡",1,1],
  ["साधारण","saa-dhaa-ran","ordinary","😐",1,1],
  ["वर्णन","var-nan","description","🗣️",1,1]]]]},
{"name":"The त family","tip":"Now touch the tongue to the back of your top teeth. त is softer than ट.","letters":[
["त","ta","soft t, tongue on your teeth","तस्वीर","tas-veer","picture","🖼️",0,[
  ["ताला","taa-laa","lock","🔒",0,1],
  ["तीन","teen","three","3️⃣",0,1],
  ["ताली","taa-lee","a clap","👏",0,1],
  ["तबला","tab-laa","tabla drums","🥁",0,1]]],
["थ","tha","like the th in thumb, but with a puff","थाली","thaa-lee","big plate","🍽️",0,[
  ["थैला","thai-laa","cloth bag","👜",0,1],
  ["थकना","thak-naa","to get tired","😩",0,1],
  ["थामना","thaam-naa","to hold on to","🤝",0,1],
  ["थानेदार","thaa-ne-daar","police officer","👮",0,1]]],
["द","da","close to the th in this","दरवाज़ा","dar-waa-zaa","door","🚪",0,[
  ["दूध","doodh","milk","🥛",0,1],
  ["दस","das","ten","🔟",0,1],
  ["दोस्त","dost","friend","👫",0,1],
  ["दुकान","du-kaan","shop","🏪",0,1]]],
["ध","dha","soft d with a puff of air","धोना","dho-naa","to wash","🧼",0,[
  ["धोबी","dho-bee","washerman","🧺",0,1],
  ["धूल","dhool","dust","💨",0,1],
  ["धन्यवाद","dhan-ya-vaad","thank you","🙏",0,1],
  ["धुलना","dhul-naa","to be washed","👕",0,1]]],
["न","na","like the n in nut","नाक","naak","nose","👃",0,[
  ["नदी","na-dee","river","🏞️",0,1],
  ["नमक","na-mak","salt","🧂",0,1],
  ["नहाना","na-haa-naa","to have a bath","🛁",0,1],
  ["नाचना","naach-naa","to dance","💃",0,1]]]]},
{"name":"The प family","tip":"Every one of these starts with your lips closed. Try them in a mirror.","letters":[
["प","pa","like the p in spin","पानी","paa-nee","water","💧",0,[
  ["पैसा","pai-saa","money","💵",0,1],
  ["पहिया","pa-hi-yaa","wheel","🚲",0,1],
  ["पुराना","pu-raa-naa","old","🏚️",0,1],
  ["पकाना","pa-kaa-naa","to cook","🍳",0,1]]],
["फ","pha","p with a puff of air","फटाफट","fa-taa-fat","quickly","⚡",0,[
  ["फल","phal","fruit","🍎",0,1],
  ["फूल","phool","flower","🌸",0,1],
  ["फ़ोटो","fo-to","photo","📷",0,1],
  ["फँसना","phans-naa","to get stuck","🕸️",0,1]]],
["ब","ba","like the b in bus","बंदर","ban-dar","monkey","🐒",0,[
  ["बिल्ली","bil-lee","cat","🐈",0,1],
  ["बस","bas","bus","🚌",0,1],
  ["बादल","baa-dal","cloud","☁️",0,1],
  ["बारिश","baa-rish","rain","🌧️",0,1]]],
["भ","bha","b with a puff of air","भूत","bhoot","ghost","👻",0,[
  ["भाई","bhaa-ee","brother","👦",0,1],
  ["भारत","bhaa-rat","India","🇮🇳",0,1],
  ["भागना","bhaag-naa","to run away","🏃",0,1],
  ["भूख","bhookh","hunger","😋",0,1]]],
["म","ma","like the m in mum","मोर","mor","peacock","🦚",0,[
  ["मगर","ma-gar","crocodile","🐊",0,1],
  ["मीठा","mee-thaa","sweet","🍬",0,1],
  ["माला","maa-laa","garland","📿",0,1],
  ["महल","ma-hal","palace","🏰",0,1]]]]},
{"name":"The य group","tip":"र is a quick tap of the tongue, like the r in Spanish pero.","letters":[
["य","ya","like the y in yes","योग","yog","yoga","🧘",0,[
  ["यात्रा","yaa-traa","journey","🧳",0,1],
  ["याद","yaad","memory","💭",0,1],
  ["योजना","yoj-naa","plan","🗺️",0,1],
  ["यहाँ","ya-haan","here","📍",0,1]]],
["र","ra","a quick tapped r","रोटी","ro-tee","flat bread","🫓",0,[
  ["रात","raat","night","🌙",0,1],
  ["राजा","raa-jaa","king","👑",0,1],
  ["रोना","ro-naa","to cry","😭",0,1],
  ["रेडियो","re-di-yo","radio","📻",0,1]]],
["ल","la","like the l in love","लकड़ी","lak-ree","wood","🪵",0,[
  ["लहसुन","lah-sun","garlic","🍲",0,1],
  ["लिखना","likh-naa","to write","✍️",0,1],
  ["लोग","log","people","👥",0,1],
  ["लाठी","laa-thee","walking stick","👴",0,1]]],
["व","va","between v and w","वापस","vaa-pas","back","🔙",0,[
  ["वह","vah","that, he or she","👉",0,1],
  ["वजह","va-jah","reason","❓",0,1],
  ["विचार","vi-chaar","idea","💡",0,1],
  ["व्यायाम","vyaa-yaam","exercise","🤸",0,1]]]]},
{"name":"The श group","tip":"श and ष sound the same to most Hindi speakers today. You learn which one to write word by word.","letters":[
["श","sha","like the sh in shop","शेर","sher","lion","🦁",0,[
  ["शहर","sha-har","city","🏙️",0,1],
  ["शोर","shor","noise","📢",0,1],
  ["शादी","shaa-dee","wedding","💒",0,1],
  ["शनिवार","sha-ni-vaar","Saturday","📅",0,1]]],
["ष","sha","sounds the same as श","षट्कोण","shat-kon","hexagon","⬢",0,[
  ["कष्ट","kasht","trouble, or pain","😣",1,1],
  ["वर्ष","varsh","year","📆",1,1],
  ["विषय","vi-shay","subject","📚",1,1],
  ["संतोष","san-tosh","feeling content","😌",1,1]]],
["स","sa","like the s in sun","सेब","seb","apple","🍎",0,[
  ["सात","saat","seven","7️⃣",0,1],
  ["साबुन","saa-bun","soap","🧼",0,1],
  ["सूरज","soo-raj","sun","☀️",0,1],
  ["समोसा","sa-mo-saa","samosa","🥟",0,1]]],
["ह","ha","like the h in hat","हीरो","hee-ro","hero","🦸",0,[
  ["हाथ","haath","hand","✋",0,1],
  ["हवाई जहाज़","ha-vaa-ee ja-haaz","aeroplane","✈️",0,1],
  ["होटल","ho-tal","hotel","🏨",0,1],
  ["हज़ार","ha-zaar","a thousand","🔢",0,1]]]]},
{"name":"Joined and dotted letters","tip":"The first four are two letters joined together. The last two are ड and ढ with a dot, and the tongue flips forward.","letters":[
["क्ष","ksha","क and ष together","परीक्षा","pa-reek-shaa","exam","📝",1,[
  ["पक्षी","pak-shee","bird","🐦",1,1],
  ["अक्षर","ak-shar","letter","🔤",1,1],
  ["कक्षा","kak-shaa","class","🏫",1,1],
  ["क्षमा","ksha-maa","forgiveness","🤗",0,1]]],
["त्र","tra","त and र together","त्रिशूल","tri-shool","trident","🔱",0,[
  ["छात्र","chhaat-ra","student","👩‍🎓",1,1],
  ["पत्र","pat-ra","letter you post","✉️",1,1],
  ["यात्री","yaat-ree","traveller","🧳",1,1],
  ["सत्रह","sat-rah","seventeen","🔢",1,1]]],
["ज्ञ","gya","said like gya","ज्ञान","gyaan","knowledge","📚",0,[
  ["विज्ञान","vig-yaan","science","🔬",1,1],
  ["ज्ञानी","gyaa-nee","wise person","🦉",0,1],
  ["आज्ञा","aag-yaa","permission, or order","☑️",1,1],
  ["यज्ञ","yag-ya","fire ceremony","🔥",1,1]]],
["श्र","shra","श and र together","श्रमिक","shra-mik","worker","👷",0,[
  ["श्री","shree","Mr","👔",0,1],
  ["परिश्रम","pa-ri-shram","hard work","💪",1,1],
  ["श्रोता","shro-taa","listener","👂",0,1],
  ["श्रीलंका","shree-lan-kaa","Sri Lanka","🇱🇰",0,1]]],
["ड़","ra","a flipped r","पेड़","per","tree","🌳",1,[
  ["सड़क","sa-rak","road","🛣️",1,1],
  ["कपड़ा","kap-raa","cloth","👕",1,1],
  ["खड़ा","kha-raa","standing","🕴️",1,1],
  ["पहाड़","pa-haar","mountain","⛰️",1,1]]],
["ढ़","rha","a flipped r with a puff of air","सीढ़ी","see-rhee","stairs","🪜",1,[
  ["पढ़ना","parh-naa","to read","📖",1,1],
  ["चढ़ना","charh-naa","to climb","🧗",1,1],
  ["टेढ़ा","te-rhaa","crooked","〰️",1,1],
  ["बढ़ना","barh-naa","to grow","🌱",1,1]]]]}
];
