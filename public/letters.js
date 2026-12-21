// One row per letter: [letter, say it, sound hint, Hindi word, say it, meaning, picture, place]
// place: 0 = the word starts with the letter, 1 = it is inside, 2 = it is the dot in the word
const LESSONS = [
{"name":"First vowels","tip":"Vowels are called swar. The long ones really are longer, so stretch them out.","letters":[
["अ","a","like the a in about","अमीर","a-meer","rich","💰",0],
["आ","aa","like the a in father","आधा","aa-dhaa","half","🌓",0],
["इ","i","like the i in sit","इंसान","in-saan","human being","🧍",0],
["ई","ee","like the ee in tree","ईंट","eent","brick","🧱",0]]},
{"name":"More vowels","tip":"Look for the pairs: उ is short and ऊ is long.","letters":[
["उ","u","like the u in put","उठाना","u-thaa-naa","to pick up","🏋️",0],
["ऊ","oo","like the oo in moon","ऊपर","oo-par","up","⬆️",0],
["ऋ","ri","like the ri in ring","ऋतु","ri-tu","season","🍂",0],
["ए","e","like the ay in day, but shorter","एक","ek","one","1️⃣",0],
["ऐ","ai","like the a in cat","ऐनक","ai-nak","glasses","👓",0]]},
{"name":"Last vowels","tip":"On its own, अं says um. Inside a word the dot changes to suit the next letter, so in अंदर it sounds like n. The two dots in अः are a little puff of breath.","letters":[
["ओ","o","like the o in go","ओस","os","dew","💧",0],
["औ","au","close to the aw in saw","और","aur","and","➕",0],
["अं","um","like the um in umbrella","अंदर","un-dar","inside","📥",0],
["अः","ah","a, then a puff of breath","छः","chhah","six","6️⃣",1]]},
{"name":"The क family","tip":"Said at the back of the mouth. Hold a hand near your lips: ख and घ blow a puff of air, क and ग do not.","letters":[
["क","ka","like the k in skip","केला","ke-laa","banana","🍌",0],
["ख","kha","k with a puff of air","खाना","khaa-naa","food","🍛",0],
["ग","ga","like the g in go","गुस्सा","gus-saa","anger","😠",0],
["घ","gha","g with a puff of air","घर","ghar","house","🏠",0],
["ङ","nga","like the ng in sing","रंग","rang","colour","🎨",2]]},
{"name":"The च family","tip":"Said with the tongue flat against the roof of the mouth.","letters":[
["च","cha","like the ch in chat","चौकीदार","chau-kee-daar","guard","💂",0],
["छ","chha","ch with a big puff of air","छुट्टी","chhut-tee","holiday","🏖️",0],
["ज","ja","like the j in jam","जानवर","jaan-var","animal","🐘",0],
["झ","jha","j with a puff of air","झूठ","jhooth","a lie","🤥",0],
["ञ","nya","like the ny in canyon","पंजा","pan-jaa","paw","🐾",2]]},
{"name":"The ट family","tip":"Curl the tip of your tongue back to touch the roof of your mouth. English does not do this, so take it slowly.","letters":[
["ट","ta","t with a curled tongue","टमाटर","ta-maa-tar","tomato","🍅",0],
["ठ","tha","curled t with a puff of air","ठीक","theek","okay","👍",0],
["ड","da","d with a curled tongue","डाक","daak","post, or mail","✉️",0],
["ढ","dha","curled d with a puff of air","ढूँढना","dhoondh-naa","to look for","🔍",0],
["ण","na","n with a curled tongue","दक्षिण","dak-shin","south","🧭",1]]},
{"name":"The त family","tip":"Now touch the tongue to the back of your top teeth. त is softer than ट.","letters":[
["त","ta","soft t, tongue on your teeth","तस्वीर","tas-veer","picture","🖼️",0],
["थ","tha","like the th in thumb, but with a puff","थाली","thaa-lee","big plate","🍽️",0],
["द","da","close to the th in this","दरवाज़ा","dar-waa-zaa","door","🚪",0],
["ध","dha","soft d with a puff of air","धोना","dho-naa","to wash","🧼",0],
["न","na","like the n in nut","नाक","naak","nose","👃",0]]},
{"name":"The प family","tip":"Every one of these starts with your lips closed. Try them in a mirror.","letters":[
["प","pa","like the p in spin","पानी","paa-nee","water","💧",0],
["फ","pha","p with a puff of air","फटाफट","fa-taa-fat","quickly","⚡",0],
["ब","ba","like the b in bus","बंदर","ban-dar","monkey","🐒",0],
["भ","bha","b with a puff of air","भूत","bhoot","ghost","👻",0],
["म","ma","like the m in mum","मोर","mor","peacock","🦚",0]]},
{"name":"The य group","tip":"र is a quick tap of the tongue, like the r in Spanish pero.","letters":[
["य","ya","like the y in yes","योग","yog","yoga","🧘",0],
["र","ra","a quick tapped r","रोटी","ro-tee","flat bread","🫓",0],
["ल","la","like the l in love","लकड़ी","lak-ree","wood","🪵",0],
["व","va","between v and w","वापस","vaa-pas","back","🔙",0]]},
{"name":"The श group","tip":"श and ष sound the same to most Hindi speakers today. You learn which one to write word by word.","letters":[
["श","sha","like the sh in shop","शेर","sher","lion","🦁",0],
["ष","sha","sounds the same as श","षट्कोण","shat-kon","hexagon","⬢",0],
["स","sa","like the s in sun","सेब","seb","apple","🍎",0],
["ह","ha","like the h in hat","हीरो","hee-ro","hero","🦸",0]]},
{"name":"Joined and dotted letters","tip":"The first four are two letters joined together. The last two are ड and ढ with a dot, and the tongue flips forward.","letters":[
["क्ष","ksha","क and ष together","परीक्षा","pa-reek-shaa","exam","📝",1],
["त्र","tra","त and र together","त्रिशूल","tri-shool","trident","🔱",0],
["ज्ञ","gya","said like gya","ज्ञान","gyaan","knowledge","📚",0],
["श्र","shra","श and र together","श्रमिक","shra-mik","worker","👷",0],
["ड़","ra","a flipped r","पेड़","per","tree","🌳",1],
["ढ़","rha","a flipped r with a puff of air","सीढ़ी","see-rhee","stairs","🪜",1]]}
];
