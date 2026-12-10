(()=> {
'use strict';
const frame=document.getElementById('legacyApp');
const copy={
it:{tutor:'🦉 Gufo Tutor',tutorText:'Un piccolo suggerimento per imparare con calma.',stories:'📚 Storie illustrate',memory:'🧠 Gioco delle coppie',say:'🎤 Prova a pronunciare',parent:'👨‍👩‍👧 Angolo famiglia · riepilogo',path:'🪜 Il mio percorso',read:'🔊 Ascolta la storia',start:'Inizia',check:'Controlla',again:'Nuova partita',listen:'Ascolta',unsupported:'Il riconoscimento vocale non è disponibile in questo browser. Puoi comunque ascoltare la parola.',privacy:'Riepilogo calcolato su questo dispositivo. Nessun dato viene inviato.'},
pl:{tutor:'🦉 Sowa podpowiada',tutorText:'Mała wskazówka, aby uczyć się spokojnie.',stories:'📚 Ilustrowane opowieści',memory:'🧠 Gra w pary',say:'🎤 Spróbuj wymówić',parent:'👨‍👩‍👧 Kącik rodziny · podsumowanie',path:'🪜 Moja ścieżka',read:'🔊 Posłuchaj opowieści',start:'Zacznij',check:'Sprawdź',again:'Nowa gra',listen:'Słuchaj',unsupported:'Rozpoznawanie mowy nie jest dostępne w tej przeglądarce. Możesz posłuchać słowa.',privacy:'Podsumowanie jest obliczane na tym urządzeniu. Żadne dane nie są wysyłane.'},
en:{tutor:'🦉 Owl Tutor',tutorText:'A little hint to help you learn calmly.',stories:'📚 Illustrated stories',memory:'🧠 Matching pairs',say:'🎤 Try saying it',parent:'👨‍👩‍👧 Family corner · summary',path:'🪜 My learning path',read:'🔊 Listen to the story',start:'Start',check:'Check',again:'New game',listen:'Listen',unsupported:'Speech recognition is not available in this browser. You can still listen to the word.',privacy:'Summary is calculated on this device. No data is sent.'}
};
const stories={
it:[
['🐿️🌳','La ghianda curiosa','Una piccola scoiattola trova una ghianda sotto una quercia. La porta nella sua tana e la pianta vicino al ruscello. Ogni giorno la annaffia. Dopo tanto tempo cresce una nuova quercia.','Che cosa pianta la scoiattola?','Una ghianda'],
['🚂🌈','Il trenino dei colori','Un trenino attraversa prati verdi, campi gialli e un ponte blu. A ogni fermata sale un colore nuovo. Alla fine il cielo sembra un arcobaleno.','Di che colore è il ponte?','Blu']],
pl:[
['🐿️🌳','Ciekawy żołądź','Mała wiewiórka znajduje żołądź pod dębem. Zanosi go do domu i sadzi blisko strumyka. Codziennie go podlewa. Po długim czasie wyrasta nowy dąb.','Co sadzi wiewiórka?','Żołądź'],
['🚂🌈','Kolorowy pociąg','Mały pociąg jedzie przez zielone łąki, żółte pola i niebieski most. Na każdej stacji wsiada nowy kolor. Na końcu niebo wygląda jak tęcza.','Jakiego koloru jest most?','Niebieski']],
en:[
['🐿️🌳','The Curious Acorn','A little squirrel finds an acorn under an oak tree. She plants it near a stream and waters it every day. After a long time, a new oak tree grows.','What does the squirrel plant?','An acorn'],
['🚂🌈','The Colour Train','A little train travels past green fields, yellow flowers and a blue bridge. A new colour joins at every stop. At the end, the sky looks like a rainbow.','What colour is the bridge?','Blue']]
};
const words={
it:[['🐱','gatto'],['🍎','mela'],['🌞','sole'],['🏠','casa']],
pl:[['🐱','kot'],['🍎','jabłko'],['🌞','słońce'],['🏠','dom']],
en:[['🐱','cat'],['🍎','apple'],['🌞','sun'],['🏠','house']]
};
function waitFrame(){
 let d;try{d=frame.contentDocument}catch(e){}
 if(!d||!d.body){setTimeout(waitFrame,250);return}
 if(d.getElementById('s41-panel'))return;
 const currentLanguage=()=>{const active=d.querySelector('.lang.active');return active?.dataset.lang||'it'};
 const t=k=>copy[currentLanguage()][k];
 const style=d.createElement('style');style.textContent=`
 #s41-panel{margin:14px 0;padding:16px;border-radius:22px;background:linear-gradient(135deg,#fff,#f2fffa);border:2px solid #d8f3e8;box-shadow:0 8px 22px #4e43851a}
 #s41-panel h2{margin:0 0 10px;font-size:20px;color:#493da9}
 .s41-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 .s41-btn{border:0;border-radius:15px;padding:12px;background:#f0edff;color:#493da9;font:700 14px system-ui;min-height:48px}
 .s41-box{margin-top:12px;background:#fff;border-radius:16px;padding:14px;border:1px solid #eeeafb}
 .s41-large{font-size:34px;text-align:center;margin:5px}
 .s41-muted{font-size:13px;color:#727895;line-height:1.45}
 .s41-answer{display:block;width:100%;text-align:left;margin:7px 0;padding:11px;border:1px solid #e8e3fb;border-radius:12px;background:#faf9ff;color:#29304b;font:600 14px system-ui}
 .s41-good{color:#16834f;font-weight:800}.s41-card{background:#f8f6ff;padding:10px;border-radius:13px;margin:7px 0}
 @media(max-width:420px){.s41-grid{grid-template-columns:1fr}}
 `;
 d.head.appendChild(style);
 const home=d.getElementById('home'); if(!home)return;
 const panel=d.createElement('section');panel.id='s41-panel';panel.innerHTML=`
 <h2>✨ Serie 4.1 · ${t('path')}</h2>
 <div class="s41-grid">
 <button class="s41-btn" data-open="tutor">${t('tutor')}</button>
 <button class="s41-btn" data-open="stories">${t('stories')}</button>
 <button class="s41-btn" data-open="memory">${t('memory')}</button>
 <button class="s41-btn" data-open="speech">${t('say')}</button>
 <button class="s41-btn" data-open="parent">${t('parent')}</button>
 <button class="s41-btn" data-open="path">${t('path')}</button>
 </div><div id="s41-content" class="s41-box" aria-live="polite"><p class="s41-muted">${t('tutorText')}</p></div>`;
 home.insertBefore(panel,home.firstChild);
 const content=panel.querySelector('#s41-content');
 function say(text){if(d.defaultView.speechSynthesis){d.defaultView.speechSynthesis.cancel();const u=new d.defaultView.SpeechSynthesisUtterance(text);u.lang={it:'it-IT',pl:'pl-PL',en:'en-GB'}[currentLanguage()];u.rate=.85;d.defaultView.speechSynthesis.speak(u)}}
 function tutor(){const hints={it:['Leggi tutta la frase prima di scegliere.','Cerca la parola che indica un’azione: spesso è un verbo.','Un nome indica una persona, un animale, un luogo o una cosa.','Rileggi la risposta: ha senso nella frase?'],pl:['Przeczytaj całe zdanie przed wyborem.','Poszukaj słowa oznaczającego czynność: to często czasownik.','Rzeczownik nazywa osobę, zwierzę, miejsce lub rzecz.','Przeczytaj odpowiedź jeszcze raz.'],en:['Read the whole sentence before choosing.','Look for the action word: it is often a verb.','A noun names a person, animal, place or thing.','Read your answer again. Does it make sense?']};content.innerHTML=`<h3>${t('tutor')}</h3><p>${t('tutorText')}</p>`+hints[currentLanguage()].map((x,i)=>`<div class="s41-card">💡 ${x}</div>`).join('')+`<p class="s41-muted">Suggerimenti semplici: non sostituiscono le spiegazioni dell'insegnante.</p>`}
 let storyIndex=0;
 function showStory(){const s=stories[currentLanguage()][storyIndex%stories[currentLanguage()].length];content.innerHTML=`<h3>${t('stories')}</h3><div class="s41-large">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p><button class="s41-btn" id="s41-read">${t('read')}</button><div class="s41-card"><b>${s[3]}</b><p>${s[4]}</p></div><button class="s41-btn" id="s41-next">➡️ ${t('again')}</button>`;content.querySelector('#s41-read').onclick=()=>say(s[1]+'. '+s[2]);content.querySelector('#s41-next').onclick=()=>{storyIndex++;showStory()}}
 let deck=[],flipped=[],matched=0,lock=false;
 function memory(){deck=words[currentLanguage()].flatMap((w,i)=>[{id:i,face:w[0]},{id:i,face:w[1]}]).sort(()=>Math.random()-.5);flipped=[];matched=0;lock=false;drawMemory()}
 function drawMemory(){content.innerHTML=`<h3>${t('memory')}</h3><p class="s41-muted">Trova le quattro coppie: un disegno e la parola corrispondente.</p><div class="s41-grid" id="s41-deck"></div><p id="s41-msg" class="s41-good"></p>`;const deckEl=content.querySelector('#s41-deck');deck.forEach((card,i)=>{const b=d.createElement('button');b.className='s41-btn';b.textContent=card.open||card.done?card.face:'❔';b.onclick=()=>flip(i);deckEl.appendChild(b)})}
 function flip(i){if(lock||deck[i].done||deck[i].open)return;deck[i].open=true;flipped.push(i);drawMemory();if(flipped.length===2){const [a,b]=flipped;if(deck[a].id===deck[b].id&&a!==b){deck[a].done=deck[b].done=true;matched++;flipped=[];drawMemory();if(matched===4)content.querySelector('#s41-msg').textContent='🌟 Bravissima! Hai trovato tutte le coppie!'}else{lock=true;setTimeout(()=>{deck[a].open=deck[b].open=false;flipped=[];lock=false;drawMemory()},850)}}}
 function speech(){const target=words[currentLanguage()][Math.floor(Math.random()*4)];content.innerHTML=`<h3>${t('say')}</h3><div class="s41-large">${target[0]}</div><p style="text-align:center;font-size:25px;font-weight:800">${target[1]}</p><div class="s41-grid"><button class="s41-btn" id="s41-listen">${t('listen')}</button><button class="s41-btn" id="s41-speak">🎤 ${t('check')}</button></div><p id="s41-result" class="s41-muted"></p><p class="s41-muted">Il riconoscimento dipende dal dispositivo e dalla lingua installata; è un aiuto per esercitarsi, non una valutazione perfetta della pronuncia.</p>`;content.querySelector('#s41-listen').onclick=()=>say(target[1]);content.querySelector('#s41-speak').onclick=()=>{const SR=d.defaultView.SpeechRecognition||d.defaultView.webkitSpeechRecognition;if(!SR){content.querySelector('#s41-result').textContent=t('unsupported');return}const rec=new SR();rec.lang={it:'it-IT',pl:'pl-PL',en:'en-GB'}[currentLanguage()];rec.onresult=e=>{const heard=e.results[0][0].transcript.toLocaleLowerCase().trim();content.querySelector('#s41-result').textContent=heard===target[1].toLocaleLowerCase()?'🌟 Ottimo! Il browser ha riconosciuto la parola.':'Hai detto: “'+heard+'”. Riprova con calma!'};rec.onerror=()=>content.querySelector('#s41-result').textContent='Microfono non disponibile o permesso non concesso.';rec.start()}}
 function parent(){let data={};try{data=JSON.parse(d.defaultView.localStorage.getItem('scuolaMagicaProgress')||'{}')}catch(e){}const doneCount=Object.values(data.done||{}).filter(Boolean).length;const st=Number(data.stars)||0;const at=Number(data.attempts)||0;const cc=Number(data.correctCount)||0;const by=data.byLang||{};content.innerHTML=`<h3>${t('parent')}</h3><div class="s41-card">⭐ Stelle totali: <b>${st}</b></div><div class="s41-card">📚 Missioni completate: <b>${doneCount}</b></div><div class="s41-card">🎯 Risposte corrette: <b>${at?Math.round(cc/at*100)+'%':'—'}</b></div><div class="s41-card">🇮🇹 ${by.it||0} · 🇵🇱 ${by.pl||0} · 🇬🇧 ${by.en||0} stelle per lingua</div><p class="s41-muted">${t('privacy')} Il riepilogo non è protetto da password: è una vista informativa per usare insieme l'app.</p>`}
 function path(){let data={};try{data=JSON.parse(d.defaultView.localStorage.getItem('scuolaMagicaProgress')||'{}')}catch(e){}const n=Number(data.stars)||0;const stages=[['🌱 Esploratrice','0',0],['🌼 Cercatrice di parole','10',10],['🦋 Costruttrice di frasi','25',25],['🏰 Maestra delle lingue','45',45]];content.innerHTML=`<h3>${t('path')}</h3><p>Ogni attività è un'occasione per esercitarsi. Non serve correre!</p>`+stages.map(s=>`<div class="s41-card">${n>=s[2]?'✅':'🔒'} <b>${s[0]}</b> · ${s[1]} stelle</div>`).join('')+`<p class="s41-muted">Le tappe sono motivazionali: puoi continuare a giocare anche senza sbloccarle tutte.</p>`}
 panel.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>({tutor,stories:showStory,memory,speech,parent,path}[b.dataset.open])());
 // Refresh translated labels when the learner changes language in the original app.
 d.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',()=>setTimeout(()=>{const active=panel.querySelector('[data-open="tutor"]');if(active)active.textContent=copy[currentLanguage()].tutor;panel.querySelector('[data-open="stories"]').textContent=copy[currentLanguage()].stories;panel.querySelector('[data-open="memory"]').textContent=copy[currentLanguage()].memory;panel.querySelector('[data-open="speech"]').textContent=copy[currentLanguage()].say;panel.querySelector('[data-open="parent"]').textContent=copy[currentLanguage()].parent;panel.querySelector('[data-open="path"]').textContent=copy[currentLanguage()].path},30)));
}
if(frame){frame.addEventListener('load',waitFrame);setTimeout(waitFrame,400)}
})();