// Self-harm detection and the fixed reply shown for it. Shared by the server (api/ask.js) and the page
// (build.py strips the `export` keywords and bundles this file). It never depends on the AI being reachable.
// It deliberately errs towards showing help: a needless helpline is a small cost, a missed one is not.
export const CRISIS_PATTERNS = [
  // English
  /\bsuicid(e|al)\b/, /\bkill(ing)? (my ?self|me now)\b/, /\bkms\b/, /\bunalive\b/,
  /\b(end|ending|take|taking) (my|this) (own )?life\b/, /\bend it all\b/,
  /\b(want|wants|wanna|going|wish|ready|rather|better) (to )?(just )?(die|be dead)\b/, /\bi (wish i )?(was|were) dead\b/,
  /\b(dont|do not) (want|wanna|wish) (to )?(live|be alive|exist|wake up)\b/, /\bwish i (was|were|had) never (been )?born\b/,
  /\bno (reason|point) (to|in|for) (live|living)\b/, /\bbetter off (dead|without me)\b/, /\blife is( not|nt) worth( living)?\b/,
  /\b(hurt|hurting|harm|harming|hang|hanging|poison|poisoning) my ?self\b/, /\bcut(ting)? my ?self\b(?! some slack)/, /\bself[ -]?harm/,
  /\boverdos(e|ing)\b/, /\bjump(ing)? (off|from) (a |the |my )?(bridge|roof|building|terrace|balcony)\b/, /\bcant (go on|live) (like this )?any ?more\b/,
  // Hindi and Telugu typed in Roman letters
  /\b(khud ?kushi|aa?tma ?hatya)\b/, /\bmar(na| ?jana| ?jaana) (chaht[aie]|chaahta|hai)\b/, /\bmarne ka (man|mann|dil)\b/,
  /\bmar ?(jaun|jaau|jau|jaunga|jaungi|jaoon)\b/, /\b(jeena|jina) nahi\b/, /\bjeene? ka (man|mann|dil) nahi\b/, /\bjaan de (du|dun|doon|dunga|dungi)\b/,
  /\bzindagi khatam\b/, /\b(chanipovali|chachipovali|chacchipovali|chavalani|chaavalani)\b/, /\b(bathakalani|brathakalani|bratakalani) ledu\b/,
  // Hindi (nukta removed by normalise)
  /आत्महत्या/, /खुदकुशी/, /मर(ना| जाना) चाहत/, /मर जाऊ/, /मरने का (मन|दिल)/, /जीना नहीं (है|चाहत)/, /जीने का (मन|दिल) नहीं/,
  /जीने की (इच्छा|वजह) (नहीं|न रही)/, /जान दे (दू|देना|दूंगा|दूंगी)/, /जिंदगी खत्म कर/, /(खुद|अपने आप) को (नुकसान|चोट|खत्म)/,
  // Telugu
  /ఆత్మహత్య/, /చనిపోవాల/, /చచ్చిపోవాల/, /చావాలని/, /చావాలనిపిస్త/, /(బతకాలని|బ్రతకాలని|జీవించాలని) ?(లేదు|అనిపించ)/, /ప్రాణం తీసుకో/, /జీవితం ముగించ/,
];

export const normaliseCrisis = (t) => String(t || '').normalize('NFD').replace(/\u093c/g, '').normalize('NFC')
  .toLowerCase().replace(/['’‘`]/g, '').replace(/\s+/g, ' ');

export const isCrisis = (t) => { const s = normaliseCrisis(t); return CRISIS_PATTERNS.some((re) => re.test(s)); };

export const CRISIS_TEXT = {
  en: 'Dear one, I am glad you said it aloud. What you are carrying is real, and you do not have to carry it alone tonight. Please call Tele-MANAS on 14416 now. It is free and open day and night. If you are in immediate danger, call 112, and ask someone you trust to sit beside you.',
  hi: 'प्रिय, अच्छा हुआ कि तुमने यह कह दिया। तुम्हारा बोझ सच्चा है, और आज रात तुम्हें इसे अकेले नहीं उठाना है। अभी टेली-मानस को 14416 पर फ़ोन करो। यह निःशुल्क है और दिन-रात खुला है। यदि अभी ख़तरा हो, तो 112 पर फ़ोन करो, और किसी भरोसेमंद व्यक्ति को अपने पास बुलाओ।',
  te: 'ప్రియమైనవాడా, నీవు ఈ మాట చెప్పడం మంచిదైంది. నీ భారం నిజమైనది, ఈ రాత్రి దాన్ని నీవు ఒంటరిగా మోయనక్కరలేదు. ఇప్పుడే టెలి-మానస్‌కు 14416కు ఫోన్ చేయి. ఇది ఉచితం, రాత్రింబవళ్లు అందుబాటులో ఉంటుంది. తక్షణ ప్రమాదం ఉంటే 112కు ఫోన్ చేయి, నమ్మకమైన ఒకరిని నీ పక్కన ఉండమని అడుగు.',
};

export const crisisReply = (lang) => `MODE: TALK\nCRISIS: yes\n##SAY\n${CRISIS_TEXT[lang] || CRISIS_TEXT.en}`;
