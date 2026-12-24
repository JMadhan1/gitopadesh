
/* ================= Check-in, 7-day paths, story cards, learning, reminder, install, anonymous counts ================= */
const FX={
en:{paths:'7-day paths',pathsLede:'One verse and one small action a day. Miss a day and nothing resets.',day:'Day',of:'of',done:'✓ Done for today',tomorrow:'Done for today. The next step opens tomorrow.',complete:'Path completed',again:'Start again',start:'Start',cont:'Continue',earlier:'Earlier days',
 lastStep:'Last time, this was your step:',ask:'Did you do it?',yes:'Yes, I did',later:'Not yet',hide:'Dismiss',well:'Well done. One real step matters more than many thoughts.',kept:'That is all right. It will wait for you.',
 ai:'AI reflection based on the Bhagavad Gītā',story:'📱 Story card',check:'This line came from your conversation. Read it before you share it.',shareImg:'📲 Share picture',dl:'⬇ Download',
 learn:'🧠 Learn it',learnH:'Learn this shloka',some:'Hide some words',all:'Hide all words',show:'Show all',listen:'🔊 Listen',know:'I know it',tap:'Tap a blank to peek.',learned:'Shlokas learned',
 remind:'⏰ Daily reminder',remindH:'Adds a repeating event to your calendar. Nothing is sent to us.',remindT:'Today’s shloka on Gitopadesh',install:'📲 Install app',ios:'To install: tap Share, then “Add to Home Screen”.',topics:'Read by life situation (in English)',counts:'We count which features are used as plain daily totals. Your words are never part of it.'},
hi:{paths:'7 दिन के मार्ग',pathsLede:'हर दिन एक श्लोक और एक छोटा कर्म। एक दिन छूटे तो कुछ नहीं मिटता।',day:'दिन',of:'/',done:'✓ आज का पूरा हुआ',tomorrow:'आज का पूरा हुआ। अगला कदम कल खुलेगा।',complete:'मार्ग पूरा हुआ',again:'फिर से शुरू करें',start:'शुरू करें',cont:'आगे बढ़ें',earlier:'पिछले दिन',
 lastStep:'पिछली बार आपका कदम यह था:',ask:'क्या आपने किया?',yes:'हाँ, किया',later:'अभी नहीं',hide:'हटाएँ',well:'बहुत अच्छा। एक सच्चा कदम अनेक विचारों से बड़ा है।',kept:'कोई बात नहीं। वह आपकी प्रतीक्षा करेगा।',
 ai:'भगवद्गीता पर आधारित AI चिंतन',story:'📱 स्टोरी कार्ड',check:'यह पंक्ति आपकी बातचीत से बनी है। साझा करने से पहले इसे पढ़ लें।',shareImg:'📲 चित्र साझा करें',dl:'⬇ डाउनलोड',
 learn:'🧠 कंठस्थ करें',learnH:'यह श्लोक याद करें',some:'कुछ शब्द छिपाएँ',all:'सब शब्द छिपाएँ',show:'सब दिखाएँ',listen:'🔊 सुनें',know:'याद हो गया',tap:'झाँकने के लिए खाली जगह दबाएँ।',learned:'याद किए श्लोक',
 remind:'⏰ रोज़ याद दिलाएँ',remindH:'आपके कैलेंडर में रोज़ का एक कार्यक्रम जुड़ता है। हमें कुछ नहीं भेजा जाता।',remindT:'गीतोपदेश पर आज का श्लोक',install:'📲 ऐप इंस्टॉल करें',ios:'इंस्टॉल करने के लिए: Share दबाएँ, फिर “Add to Home Screen”।',topics:'जीवन की स्थिति के अनुसार पढ़ें (अंग्रेज़ी में)',counts:'कौन-सी सुविधा कितनी बार उपयोग हुई, केवल इसकी रोज़ की गिनती रखी जाती है। आपके शब्द इसमें कभी नहीं होते।'},
te:{paths:'7 రోజుల మార్గాలు',pathsLede:'రోజుకు ఒక శ్లోకం, ఒక చిన్న పని. ఒక రోజు తప్పినా ఏదీ చెరిగిపోదు.',day:'రోజు',of:'/',done:'✓ ఈ రోజుది పూర్తయింది',tomorrow:'ఈ రోజుది పూర్తయింది. తదుపరి అడుగు రేపు తెరుచుకుంటుంది.',complete:'మార్గం పూర్తయింది',again:'మళ్లీ మొదలుపెట్టు',start:'మొదలుపెట్టు',cont:'కొనసాగించు',earlier:'గత రోజులు',
 lastStep:'పోయినసారి మీ అడుగు ఇది:',ask:'మీరు చేశారా?',yes:'అవును, చేశాను',later:'ఇంకా లేదు',hide:'తీసివేయి',well:'చాలా మంచిది. ఎన్నో ఆలోచనల కంటే ఒక నిజమైన అడుగు గొప్పది.',kept:'ఫర్వాలేదు. అది మీ కోసం వేచి ఉంటుంది.',
 ai:'భగవద్గీత ఆధారంగా AI చింతన',story:'📱 స్టోరీ కార్డ్',check:'ఈ వాక్యం మీ సంభాషణ నుండి వచ్చింది. పంచుకునే ముందు చదవండి.',shareImg:'📲 చిత్రాన్ని పంచుకో',dl:'⬇ డౌన్‌లోడ్',
 learn:'🧠 నేర్చుకో',learnH:'ఈ శ్లోకం నేర్చుకోండి',some:'కొన్ని పదాలు దాచు',all:'అన్ని పదాలు దాచు',show:'అన్నీ చూపు',listen:'🔊 విను',know:'నాకు వచ్చింది',tap:'చూడటానికి ఖాళీని నొక్కండి.',learned:'నేర్చుకున్న శ్లోకాలు',
 remind:'⏰ రోజూ గుర్తుచేయి',remindH:'మీ క్యాలెండర్‌లో రోజువారీ కార్యక్రమం చేరుతుంది. మాకు ఏమీ పంపబడదు.',remindT:'గీతోపదేశ్‌లో నేటి శ్లోకం',install:'📲 యాప్ ఇన్‌స్టాల్ చేయి',ios:'ఇన్‌స్టాల్ చేయడానికి: Share నొక్కి, “Add to Home Screen” ఎంచుకోండి.',topics:'జీవిత సందర్భాల వారీగా చదవండి (ఆంగ్లంలో)',counts:'ఏ సదుపాయం ఎన్నిసార్లు వాడారో రోజువారీ మొత్తాలు మాత్రమే లెక్కిస్తాం. మీ మాటలు అందులో ఎప్పుడూ ఉండవు.'}};
const fx=k=>(FX[lang]||FX.en)[k];
const dayKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function ev(e){try{fetch('/api/event',{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({e})}).catch(()=>{})}catch{}}
const showBox=html=>{$('#box').innerHTML=`<button class="x" id="xBtn" aria-label="Close">×</button>`+html;$('#modal').classList.add('show');$('#xBtn').onclick=closeM};

/* ---- "Did you do it?" : the last step Krishna gave, asked about on a later day ---- */
function renderCheckin(){
 const el=$('#checkin');if(!el)return;const s=store.get('gp_step',null);
 if(!s||s.done||s.d>=dayKey()||Date.now()-s.t>14*864e5){el.hidden=true;el.innerHTML='';return}
 el.hidden=false;
 el.innerHTML=`<small>${esc(fx('lastStep'))}</small><p>${esc(s.step)}</p><b>${esc(fx('ask'))}</b><div class="row"><button class="pill on" type="button" data-ci="yes">${esc(fx('yes'))}</button><button class="pill" type="button" data-ci="later">${esc(fx('later'))}</button><button class="pill" type="button" data-ci="hide">${esc(fx('hide'))}</button></div>`;
 el.onclick=e=>{const b=e.target.closest('[data-ci]');if(!b)return;const k=b.dataset.ci;
  if(k==='later'){s.d=dayKey();ev('step_later');toast(fx('kept'))}else{s.done=true;if(k==='yes'){ev('step_done');toast(fx('well'))}}
  store.set('gp_step',s);renderCheckin()};
}

/* ---- every finished answer: label it, offer a story card, remember the step ---- */
const _renderKrishna=renderKrishna;
renderKrishna=function(el,p,candIds,streaming){
 _renderKrishna(el,p,candIds,streaming);
 if(streaming||!el.dataset.fin||el.dataset.x)return;el.dataset.x=1;
 if(p.crisis||ss.get('crisis',0))return;
 const note=document.createElement('p');note.className='ai';note.textContent=fx('ai');el.appendChild(note);
 if(p.mode!=='TEACH')return;
 const vid=p.id&&byId[p.id]?p.id:candIds[0];
 if(p.sec.PATH){store.set('gp_step',{t:Date.now(),d:dayKey(),step:p.sec.PATH,done:false});renderCheckin()}
 const bar=el.querySelector('.actions:last-of-type');if(!bar||!byId[vid])return;
 const b=document.createElement('button');b.type='button';b.className='pill';b.textContent=fx('story');
 b.onclick=e=>{e.stopPropagation();openStory(vid,p.sec.SELF||'',lang)};bar.appendChild(b);
};

/* ---- 9:16 story card: a verse, plus (from an answer) Krishna's closing line. Never the seeker's words. ---- */
async function paintStory(cv,v,L,line){
 await loadVT(L);
 try{await Promise.all([document.fonts.load('400 40px "Tiro Devanagari Sanskrit"'),document.fonts.load('400 40px "Noto Serif Telugu"'),document.fonts.load('italic 500 40px "Newsreader"'),document.fonts.load('700 36px "Hanken Grotesk"')])}catch{}
 const x=cv.getContext('2d'),T=CARD_T[0],Lb=CARD_L[L]||CARD_L.en,W=1080,H=1920,serif='"Newsreader","Tiro Devanagari Sanskrit","Noto Serif Telugu",serif',sk='"Tiro Devanagari Sanskrit","Noto Serif Telugu",serif';
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,T.a);g.addColorStop(1,T.b);x.fillStyle=g;x.fillRect(0,0,W,H);
 x.strokeStyle=T.g;x.globalAlpha=.12;x.lineWidth=2;for(let r=80;r<1000;r+=60){x.beginPath();x.arc(W/2,H/2,r,0,7);x.stroke()}x.globalAlpha=1;
 x.lineWidth=3;x.strokeRect(40,40,W-80,H-80);x.textAlign='center';x.fillStyle=T.g;x.font=`400 90px ${sk}`;x.fillText(Lb.om,W/2,270);
 const fit=(text,font,size,min,maxH,gap)=>{let l;for(;;size-=2){x.font=font(size);l=wrap(x,text,W-200);if(l.length*size*gap<=maxH||size<=min)return{l,size}}};
 let y=380;
 const parts=shlokaFor(v,L).split(/(?<=[।॥])\s*/).map(t=>t.trim()).filter(Boolean);
 let size=54,sl;for(;;size-=2){x.font=`400 ${size}px ${sk}`;sl=parts.flatMap(t=>wrap(x,t,W-200));if(sl.length*size*1.65<=430||size<=30)break}
 x.fillStyle=T.g;sl.forEach(t=>{y+=size*1.65;x.fillText(t,W/2,y)});
 y+=60;x.fillRect(W/2-70,y,140,3);y+=30;
 const m=fit(shortMeaning(trFor(v,L),line?170:260),n=>`${L==='en'?'italic ':''}500 ${n}px ${serif}`,44,28,line?330:600,1.5);x.fillStyle=T.t;m.l.forEach(t=>{y+=m.size*1.5;x.fillText(t,W/2,y)});
 if(line){y+=80;const q=fit(line,n=>`500 ${n}px ${serif}`,52,28,Math.max(200,1580-y),1.45);x.fillStyle=T.g;q.l.forEach(t=>{y+=q.size*1.45;x.fillText(t,W/2,y)})}
 x.fillStyle=T.g;x.font=`400 34px ${sk}`;x.fillText(Lb.ref(v.chapter,v.verse),W/2,H-230);
 x.fillStyle=T.t;x.font='700 40px "Hanken Grotesk",sans-serif';x.fillText(SITE_HOST,W/2,H-160);
 if(line){x.fillStyle=T.m;x.font=`500 26px "Hanken Grotesk",${sk}`;x.fillText((FX[L]||FX.en).ai,W/2,H-100)}
}
async function openStory(vid,line,L){
 const v=byId[vid];if(!v)return;
 showBox(`<h3>${esc(fx('story'))}</h3>${line?`<p class="wm">${esc(fx('check'))}</p>`:''}<canvas id="storyCv" class="cardprev story" width="1080" height="1920"></canvas><div class="actions"><button class="go" id="stShare" type="button">${esc(fx('shareImg'))}</button><button class="pill" id="stDl" type="button">${esc(fx('dl'))}</button></div>`);
 const cv=$('#storyCv');await paintStory(cv,v,L,line);
 const name=`gitopadesh-story-${vid}.png`,save=()=>{const a=document.createElement('a');a.download=name;a.href=cv.toDataURL('image/png');a.click()};
 $('#stDl').onclick=()=>{ev('story');save()};
 $('#stShare').onclick=()=>{ev('story');cv.toBlob(async blob=>{const f=new File([blob],name,{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:'Gitopadesh'})}catch(e){if(e.name!=='AbortError')save()}}else save()},'image/png')};
}

/* ---- learn a shloka: listen, then recall it with words hidden ---- */
function openLearn(vid){
 const v=byId[vid];if(!v)return;
 const lines=clean(v).split(/\n+|(?<=।)\s+/).map(l=>l.trim().split(/\s+/).filter(Boolean)).filter(l=>l.length);
 showBox(`<h3>${esc(fx('learnH'))}</h3><span class="cite">${tx('Bhagavad Gītā')} ${vid}</span><div class="shloka" id="lw"></div><div class="translit">${esc(v.transliteration)}</div><p class="wm">${esc(fx('tap'))}</p>
 <div class="actions"><button class="pill" type="button" data-ln="listen">${esc(fx('listen'))}</button><button class="pill" type="button" data-ln="some">${esc(fx('some'))}</button><button class="pill" type="button" data-ln="all">${esc(fx('all'))}</button><button class="pill" type="button" data-ln="show">${esc(fx('show'))}</button><button class="go" type="button" data-ln="know">${esc(fx('know'))}</button></div><p class="wm" id="lCount"></p>`);
 const paint=mode=>{let i=0;$('#lw').innerHTML=lines.map(l=>l.map(w=>{const h=!/^[।॥]+$/.test(w)&&(mode==='all'||(mode==='some'&&i%2===1));i++;return `<span class="${h?'blank':''}">${esc(w)}</span>`}).join(' ')).join('<br>')};
 const count=()=>{const n=store.get('gp_learned',[]).length;$('#lCount').textContent=n?`${fx('learned')}: ${n}`:''};
 paint('show');count();
 $('#lw').onclick=e=>{const s=e.target.closest('.blank');if(s)s.classList.remove('blank')};
 $('#box').querySelector('.actions').onclick=e=>{const b=e.target.closest('[data-ln]');if(!b)return;const k=b.dataset.ln;
  if(k==='listen')reciteShloka(v);else if(k==='know'){const s=new Set(store.get('gp_learned',[]));s.add(vid);store.set('gp_learned',[...s]);ev('learn');count();paint('show')}else paint(k)};
}
const _openVerseFx=openVerse;
openVerse=function(i,focusCard){
 _openVerseFx(i,focusCard);const row=$('#vTeach')&&$('#vTeach').parentNode;if(!row)return;
 for(const[label,fn]of[[fx('learn'),()=>openLearn(i)],[fx('story'),()=>openStory(i,'',cardLang||lang)]]){const b=document.createElement('button');b.type='button';b.className='pill';b.textContent=label;b.onclick=fn;row.appendChild(b)}
};

/* ---- 7-day paths ---- */
let PATHS=[];
const pathState=()=>store.get('gp_paths',{});
function renderPaths(){
 const g=$('#pathGrid');if(!g)return;
 $('#paths h2').textContent=fx('paths');$('#paths .lede').textContent=fx('pathsLede');$('#topicsH').textContent=fx('topics');
 const nav=$('#navPaths');if(nav)nav.textContent=fx('paths');
 const st=pathState();
 g.innerHTML=PATHS.map(p=>{const n=(st[p.slug]||{}).n||0;return `<button type="button" class="vc pc" data-path="${p.slug}"><span class="t">${n>=7?'✓ '+esc(fx('complete')):n?`${esc(fx('day'))} ${n} ${fx('of')} 7`:'7 '+esc(fx('day'))}</span><span class="pt">${esc(p.title[lang])}</span><span class="e">${esc(p.intro[lang])}</span><span class="tag">${esc(n&&n<7?fx('cont'):fx('start'))}</span></button>`}).join('');
}
async function openPath(slug){
 const p=PATHS.find(x=>x.slug===slug);if(!p)return;await loadVT(lang);
 const s=pathState()[slug]||{n:0,last:''},doneToday=s.last===dayKey(),i=Math.min(6,doneToday||s.n>=7?Math.max(0,s.n-1):s.n),d=p.days[i],v=byId[d.v];
 const past=p.days.slice(0,i).map((x,k)=>`<p class="wm"><b>${esc(fx('day'))} ${k+1} · ${x.v}</b><br>${esc(x.a[lang])}</p>`).join('');
 showBox(`<h3>${esc(p.title[lang])}</h3><span class="cite">${esc(fx('day'))} ${i+1} ${fx('of')} 7 · ${tx('Bhagavad Gītā')} ${d.v}</span><div class="shloka">${esc(clean(v))}</div><p class="tr">${esc(v.translation)}</p><p class="act">${esc(d.a[lang])}</p>
 ${s.n>=7?`<p class="wm">✓ ${esc(fx('complete'))}</p><button class="pill" id="pAgain" type="button">${esc(fx('again'))}</button>`:doneToday?`<p class="wm">${esc(fx('tomorrow'))}</p>`:`<button class="go" id="pDone" type="button">${esc(fx('done'))}</button>`}
 <div class="actions" style="margin-top:14px"><button class="pill" id="pCard" type="button">${tx('🖼 Shloka card')}</button></div>${past?`<details><summary>${esc(fx('earlier'))}</summary>${past}</details>`:''}`);
 $('#pCard').onclick=()=>openVerse(d.v,true);
 const put=val=>{const all=pathState();all[slug]=val;store.set('gp_paths',all);renderPaths();openPath(slug)};
 const done=$('#pDone');if(done)done.onclick=()=>{ev(s.n?'path_day':'path_start');put({n:s.n+1,last:dayKey()})};
 const again=$('#pAgain');if(again)again.onclick=()=>put({n:0,last:''});
}
if($('#pathGrid'))$('#pathGrid').onclick=e=>{const b=e.target.closest('[data-path]');if(b)openPath(b.dataset.path)};
fetch('/paths.json').then(r=>r.json()).then(j=>{PATHS=j;renderPaths()}).catch(()=>{});

/* ---- daily reminder (a calendar event, so no account, server or permission) and install ---- */
function downloadReminder(time){
 const[h,m]=time.split(':').map(Number),d=new Date();d.setHours(h,m,0,0);if(d<new Date())d.setDate(d.getDate()+1);
 const p=n=>String(n).padStart(2,'0'),local=`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}T${p(h)}${p(m)}00`,url=`https://${SITE_HOST}/#daily`;
 const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Gitopadesh//Daily shloka//EN','BEGIN:VEVENT',`UID:daily-shloka@${SITE_HOST}`,`DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g,'')}`,`DTSTART:${local}`,'DURATION:PT5M','RRULE:FREQ=DAILY',`SUMMARY:${fx('remindT')}`,`DESCRIPTION:${url}`,`URL:${url}`,'BEGIN:VALARM','ACTION:DISPLAY',`DESCRIPTION:${fx('remindT')}`,'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.download='gitopadesh-daily.ics';a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);ev('reminder');
}
let installEvt=null;
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const isIOS=/iPhone|iPad|iPod/i.test(navigator.userAgent);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;renderRemind()});
addEventListener('appinstalled',()=>{ev('install');installEvt=null;renderRemind()});
function renderRemind(){
 const el=$('#remind');if(!el)return;const t=el.querySelector('input')?.value||'07:30';
 el.innerHTML=`<div class="actions"><input type="time" id="remTime" value="${t}" aria-label="${esc(fx('remind'))}"><button class="pill" type="button" id="remBtn">${esc(fx('remind'))}</button>${!standalone()&&(installEvt||isIOS)?`<button class="pill" type="button" id="instBtn">${esc(fx('install'))}</button>`:''}</div><p class="wm">${esc(fx('remindH'))}</p>`;
 $('#remBtn').onclick=()=>downloadReminder($('#remTime').value||'07:30');
 const i=$('#instBtn');if(i)i.onclick=async()=>{if(!installEvt){toast(fx('ios'));return}installEvt.prompt();await installEvt.userChoice;installEvt=null;renderRemind()};
}
if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});

/* ---- anonymous counts, ?ask= links from the topic pages, language changes ---- */
const _ask=ask;ask=function(t){if(String(t||'').trim())ev('ask');return _ask(t)};
document.addEventListener('click',e=>{if(e.target.closest('[data-sh]'))ev('share')},true);
{const f=store.get('gp_first',null),now=Date.now();
 if(!f)store.set('gp_first',{d:dayKey(),t:now,sent:false});
 else if(!f.sent&&f.d!==dayKey()&&now-f.t<8*864e5){ev('return_week');store.set('gp_first',{...f,sent:true})}}
{const q=new URLSearchParams(location.search).get('ask');
 if(q){$('#q').value=q.slice(0,300);autosize();window.history.replaceState(null,'',location.pathname);setTimeout(()=>$('#q').scrollIntoView({block:'center'}),300)}}
const _applyLangAll=applyLangAll;
applyLangAll=async function(){await _applyLangAll();$('#evNote').textContent=fx('counts');renderCheckin();renderPaths();renderRemind()};
