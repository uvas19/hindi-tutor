/* The vowel signs (matras). Needs LESSONS from letters.js, and adds the last lesson to it.
   s: the sign, v: its vowel, say: how it sounds on क, eg: an example word from the lessons, how: where it goes */
const SIGNS=[
{s:'ा',v:'आ',say:'kaa',eg:'नाक',how:'It stands after the letter.'},
{s:'ि',v:'इ',say:'ki',eg:'किताब',how:'It is written before the letter, but you say it after.'},
{s:'ी',v:'ई',say:'kee',eg:'गीत',how:'It stands after the letter.'},
{s:'ु',v:'उ',say:'ku',eg:'दुकान',how:'It hangs under the letter.'},
{s:'ू',v:'ऊ',say:'koo',eg:'फूल',how:'It hangs under the letter.'},
{s:'ृ',v:'ऋ',say:'kri',eg:'',how:'It hangs under the letter.'},
{s:'े',v:'ए',say:'ke',eg:'केला',how:'It sits on top of the letter.'},
{s:'ै',v:'ऐ',say:'kai',eg:'पैसा',how:'Its two strokes sit on top of the letter.'},
{s:'ो',v:'ओ',say:'ko',eg:'मोर',how:'It stands after the letter, with one stroke on top.'},
{s:'ौ',v:'औ',say:'kau',eg:'खिलौना',how:'It stands after the letter, with two strokes on top.'},
{s:'ं',v:'अं',say:'kum',eg:'घंटी',how:'The dot sits on top. Inside a word, its sound changes to suit the next letter.'},
{s:'ः',v:'अः',say:'kah',eg:'छः',how:'The two dots stand after the letter, for a little puff of breath.'}];
/* the clips ka-0 (क) to ka-12 (कः) are in words.js */
const KA_SOUNDS=1;
/* the words in the reading step: short ones, each with a recording */
const READ=['नाक','चार','चाबी','गीत','पानी','किताब','दुकान','साबुन','फूल','जूता','केला','सेब','पैसा','मोर','रोटी','घोड़ा'];
LESSONS.push({name:'Vowel signs',signs:true,tip:'',letters:SIGNS.map(x=>['क'+x.s,x.say])});
