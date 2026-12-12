(function(){
const $=s=>document.querySelector(s);
const view=$('#view'), frame=$('#frame');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ferr=(o,k)=>o&&o[k]?`<span class="ferr" id="${k}-e" role="alert">${o[k]}</span>`:'',fai=(o,k)=>o&&o[k]?'aria-invalid="true" aria-describedby="'+k+'-e"':'';
/* ---------- Requests (8 Dec 2026) ----------
   The website collects requests; it never takes payment. Every form posts to /api/request, a Vercel function that
   emails info@hajeela.com (see api/request.js). Success is shown ONLY when that call answers {ok:true}.
   Anywhere else (a preview, no email key yet, offline) the form says plainly that nothing was sent. */
const REQ_TO='info@hajeela.com',REQ_WA='+20 127 711 3337';
const REQ_NEXT=[['Now','Your request is with the Hajeela team. Nothing is booked or paid yet.'],['Soon','We check availability and get back to you by email or WhatsApp with the details.'],['Then','If it all works for you, we arrange payment with you directly. Nothing is paid on the website.'],['Confirmed','Your places are confirmed only when we tell you so.']];
async function sendRequest(kind,subject,rows,o){o=o||{};const payload={kind,subject,rows:rows.map(r=>[String(r[0]),String(r[1]==null?'':r[1])]),name:o.name||'',email:o.email||'',phone:o.phone||'',attachment:o.attachment||null,page:location.pathname,hp:o.hp||''};
  state.lastReq={subject,rows:payload.rows};
  const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),20000);
  try{const r=await fetch('/api/request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:ctl.signal});
    let j=null;try{j=await r.json()}catch(e){}
    if(!r.ok||!j||j.ok!==true)throw new Error((j&&j.error)||('status '+r.status));return j}
  finally{clearTimeout(tm)}}
function reqText(){const q=state.lastReq;return q?q.subject+'\n\n'+q.rows.map(r=>r[0]+': '+r[1]).join('\n'):''}
function reqFail(){const q=state.lastReq||{subject:'Hajeela request',rows:[]};return `<div class="notice bad reveal reqfail" role="alert"><b>Your request didn't send.</b><span>Nothing reached us, so please try again in a moment. If it still won't go, email it to <b>${REQ_TO}</b> or WhatsApp us on <b>${REQ_WA}</b>.</span>
  <div class="row"><a class="btn sm" href="mailto:${REQ_TO}?subject=${encodeURIComponent(q.subject)}&body=${encodeURIComponent(reqText())}">Email it instead</a><button class="btn ghost sm" data-copyreq="1">Copy my request</button></div></div>`}
const val=id=>{const e=document.getElementById(id);return e?String(e.value||'').trim():((state.fv||{})[id]||'').trim()};
const okEmail=v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
window.HJ={get state(){return state},sendRequest,reqFail,okEmail,REQ_TO};
const N=(n,t)=>`<span class="n"><b>${n}</b>${t}</span>`;
const NP=t=>`<p class="note-p">${t}</p>`;
var CAP={'/img/trips/aswan/peace-sign-at-philae.webp':'Peace signs at Philae Temple','/img/trips/aswan/philae-pylon.webp':'Isis and Horus carved at Philae','/img/trips/aswan/boats-at-the-marina.webp':'The boats across to Philae','/img/trips/aswan/into-the-temple.webp':'Walking into the heart of Philae Temple','/img/trips/aswan/abu-simbel-group.webp':'At Ramses II’s feet, Abu Simbel','/img/trips/aswan/high-dam-monument.webp':'The Friendship Monument at the High Dam','/img/trips/aswan/lake-nasser-from-above.webp':'Lake Nasser from the High Dam','/img/trips/aswan/lotus-ring.webp':'Inside the Friendship Monument’s lotus','/img/trips/aswan/mirror-selfie.webp':'A mirror selfie at the market stalls','/img/trips/aswan/lunch-facing-the-nile.webp':'Lunch facing the Nile','/img/trips/aswan/crocodile-sign.webp':'Mind the crocodiles: a Nile warning','/img/trips/aswan/nubian-doorstep.webp':'A doorstep break in the Nubian village','/img/trips/aswan/wall-of-names.webp':'A painted Nubian door and names','/img/trips/aswan/blue-stairs-group.webp':'All smiles on the blue Nubian stairs','/img/trips/aswan/blue-nubian-house.webp':'A blue Nubian house with stars','/img/trips/aswan/botanical-island-palms.webp':'Under the palms on Botanical Island','/img/trips/aswan/nile-boat-canopy.webp':'On the Nile, under a painted canopy','/img/trips/aswan/welcome-to-high-dam.webp':'Welcome to the High Dam','/img/trips/aswan/sunset-heissa.webp':'Sunset on Heissa Island','/img/trips/aswan/philae-columns.webp':'Philae’s columns, open to the sky','/img/trips/aswan/friends-on-the-roof.webp':'Friends on a painted Nubian roof','/img/trips/aswan/kendaka-mural.webp':'A Nubian mural in the village'};
Object.assign(CAP,{'/img/exp/snow/suited-up-for-the-slopes.webp':'Suited up for the slopes','/img/exp/snow/a-group-hug-in-the-snow.webp':'A group hug in the snow','/img/exp/snow/three-friends-up-top.webp':'Three friends up top','/img/exp/snow/walking-into-the-blue-hour.webp':'Walking into the blue hour','/img/exp/snow/on-top-of-the-ridge.webp':'On top of the ridge','/img/exp/snow/sitting-in-fresh-snow.webp':'Sitting in fresh snow','/img/exp/snow/jagged-peaks-at-dusk.webp':'Jagged peaks at dusk','/img/exp/snow/snowflakes-and-selfies.webp':'Snowflakes and selfies','/img/exp/snow/a-village-under-snow.webp':'A village under snow','/img/exp/snow/the-slope-below-the-peak.webp':'The slope below the peak','/img/exp/snow/the-flag-and-the-ski-lift.webp':'The flag and the ski lift','/img/exp/snow/three-friends-at-sunset.webp':'Three friends at sunset','/img/trips/white-desert/stars-over-camp.webp':'Stars over camp','/img/trips/white-desert/silhouettes-at-sunset.webp':'Walking into the White Desert sunset','/img/trips/white-desert/a-kick-on-the-chalk.webp':'A kick on the white chalk','/img/trips/fayoum-lake/on-the-4x4-roof.webp':'Up on the 4x4 roof','/img/trips/fayoum-lake/boat-in-the-reeds.webp':'A fishing boat in the reeds','/img/trips/fayoum-lake/the-lake-through-the-reeds.webp':'The lake through the reeds','/img/trips/fayoum-lake/reeds-in-the-wind.webp':'Reeds in the wind by the lake','/img/exp/boat/all-smiles-at-the-rail.webp':'All smiles at the rail','/img/exp/boat/friends-in-a-row-on-deck.webp':'Friends in a row on deck','/img/exp/boat/the-whole-crew-on-deck.webp':'The whole crew, garlands on','/img/exp/boat/looking-out-at-the-islands.webp':'Looking out at the islands','/img/exp/camping/chef-with-pan-and-oil.webp':'Tonight’s chef, pan in hand','/img/exp/camping/our-guide-tells-a-story.webp':'Our Bedouin guide tells a story','/img/exp/camping/coffee-on-the-camp-table.webp':'Coffee on the camp table','/img/exp/camping/kettle-on-the-rug.webp':'The kettle on the rug','/img/exp/camping/tea-at-the-low-table.webp':'Tea at the low table','/img/exp/camping/four-by-four-under-the-clouds.webp':'Parked on the dune, under the clouds','/img/exp/camping/a-walk-at-last-light.webp':'A walk at last light','/img/exp/camping/long-shadows-above-the-oasis.webp':'Long shadows above the oasis','/img/exp/stargazing/a-tent-glowing-under-the-stars.webp':'A tent glowing under the stars','/img/exp/stargazing/more-stars-than-you-can-count.webp':'More stars than you can count','/img/exp/stargazing/our-4x4-under-the-stars.webp':'Our 4x4 under the stars','/img/exp/stargazing/by-the-fire.webp':'Sitting by the fire','/img/exp/stargazing/camp-under-the-moon.webp':'Setting up camp under the moon','/img/exp/stargazing/moonrise-over-the-dune.webp':'Moonrise over the dune','/img/exp/camping/camp-at-sunset.mp4':'Camp at sunset','/img/exp/camping/camp-at-sunset.webp':'Camp at sunset','/img/exp/camping/watching-the-sun-go-down.webp':'Watching the sun go down','/img/exp/camping/tents-in-the-haze.webp':'Our tents in the morning haze','/img/exp/camping/tents-and-cars-at-dusk.webp':'Tents and cars at dusk','/img/exp/camping/out-the-window.webp':'Out the window, wind in her hair','/img/exp/camping/two-friends-on-a-dune.webp':'Two friends on a dune','/img/exp/camping/sunset-over-the-dunes.webp':'Sunset over the dunes','/img/exp/camping/a-4x4-on-the-sand.webp':'A 4x4 on the sand','/img/exp/camping/climbing-the-big-dune.webp':'Climbing the big dune','/img/exp/camping/parked-below-the-cliffs.webp':'Parked below the cliffs','/img/exp/camping/a-boat-by-the-lake.webp':'A painted boat by the lake','/img/exp/camping/two-4x4s-ready-to-go.webp':'Two 4x4s, ready to go','/img/exp/hiking/silhouettes-at-sunset.webp':'Almost at the top, just before sunset','/img/exp/hiking/scrambling-up-the-rock.webp':'Hands on the rock, one step at a time','/img/exp/hiking/coming-down-at-sunrise.webp':'Coming down as the sun comes up','/img/exp/hiking/into-the-canyon.webp':'Into the canyon together','/img/exp/hiking/up-the-ridge.webp':'Up the last stretch of the ridge','/img/exp/hiking/canyon-with-our-guide.webp':'With our Bedouin guide','/img/exp/hiking/sandstone-and-acacia.webp':'Sandstone walls and a lone acacia','/img/exp/hiking/a-narrow-sandstone-pass.webp':'A narrow sandstone pass','/img/exp/hiking/boulders-on-the-trail.webp':'Boulders all along the trail','/img/exp/hiking/the-bay-from-above.webp':'The bay from above','/img/exp/hiking/the-lagoon-from-the-trail.webp':'A lagoon below the trail','/img/exp/hiking/shade-at-the-end.webp':'Shade at the end of the walk','/img/exp/boat/sunset-on-the-top-deck.webp':'Sunset from the top deck','/img/exp/boat/selfie-with-garlands.webp':'Garlands on, selfie time','/img/exp/boat/floats-off-the-back.webp':'Floats off the back of the boat','/img/exp/boat/jumping-in-from-the-back.webp':'Everyone at the back, ready to jump','/img/exp/boat/watermelon-float.webp':'A watermelon float and blue water','/img/exp/boat/the-captain.webp':'Our captain, always laughing','/img/exp/boat/golden-hour-on-deck.webp':'Golden hour on deck','/img/exp/boat/hat-on-looking-out.webp':'Hat on, looking out at the coast','/img/exp/boat/laughing-in-the-sun.webp':'Laughing in the sun','/img/exp/boat/glow-party-on-deck.webp':'A glow party on deck at night','/img/exp/boat/come-aboard.webp':'Come aboard','/img/exp/boat/garlands-and-laughter.webp':'Garlands and laughter','/img/exp/culture/lebanese-mezze.webp':'A whole table of Lebanese mezze','/img/exp/culture/gyros-to-go.webp':'Gyros to go, Greek street food','/img/exp/culture/seven-vegetable-couscous.webp':'Couscous with seven vegetables','/img/exp/culture/moroccan-small-plates.webp':'Small plates, Moroccan style','/img/exp/culture/melon-slush-on-the-beach.webp':'A melon slush on the beach','/img/exp/culture/bread-from-the-fire.webp':'Bread fresh from the fire','/img/exp/culture/warm-kunafa.webp':'Kunafa, still warm','/img/exp/culture/seafood-risotto.webp':'Seafood risotto, saffron yellow','/img/exp/culture/warm-bowl-cold-day.webp':'A warm bowl on a cold day','/img/exp/culture/makanek.webp':'Makanek in pomegranate molasses','/img/exp/culture/eggs-and-cucumber.webp':'Brunch: eggs, cucumber and labneh','/img/exp/culture/shrimp-linguine.webp':'Shrimp linguine','/img/exp/snorkelling/pink-sky-snorkeller.webp':'Mask on, pink sky above','/img/exp/snorkelling/zodiac-to-the-reef.webp':'Zodiac out to the reef','/img/exp/snorkelling/just-under-the-surface.webp':'Just under the surface','/img/exp/snorkelling/coral-and-butterflyfish.webp':'A butterflyfish over the coral','/img/exp/snorkelling/divers-below-the-reef.webp':'The reef, and divers below you','/img/exp/snorkelling/thumbs-up-underwater.webp':'Thumbs up from the blue','/img/exp/diving/suited-up-on-deck.webp':'Suited up on deck, about to go in','/img/exp/diving/waving-from-the-sand.webp':'Waving hello from the sand','/img/exp/diving/instructor-beside-you.webp':'An instructor right beside you','/img/exp/diving/finding-your-rhythm.webp':'Finding your rhythm in the blue','/img/exp/diving/down-the-line.webp':'Down the line, breath by breath','/img/exp/diving/hovering-over-the-sand.webp':'Hovering over the sand','/img/exp/diving/butterflyfish-on-the-reef.webp':'Masked butterflyfish on the reef','/img/exp/diving/back-up-by-the-boat.webp':'Back up by the boat','/img/exp/diving/clownfish-in-the-anemone.webp':'Clownfish at home in their anemone','/img/exp/diving/over-the-coral-garden.webp':'Gliding over the coral garden','/img/exp/diving/sun-rays-and-coral.webp':'Sun rays over a coral wall','/img/exp/diving/hi-from-the-reef.webp':'Saying hi from the reef'});
const EXPPH={snow:{hero:['suited-up-for-the-slopes','a-group-hug-in-the-snow','three-friends-up-top'].map(x=>'/img/exp/snow/'+x+'.webp'),mom:['walking-into-the-blue-hour','three-friends-at-sunset','sitting-in-fresh-snow'].map(x=>'/img/exp/snow/'+x+'.webp'),gal:['jagged-peaks-at-dusk','snowflakes-and-selfies','a-village-under-snow','on-top-of-the-ridge','the-flag-and-the-ski-lift','the-slope-below-the-peak'].map(x=>'/img/exp/snow/'+x+'.webp')},stargazing:{hero:['a-tent-glowing-under-the-stars','more-stars-than-you-can-count','our-4x4-under-the-stars'].map(x=>'/img/exp/stargazing/'+x+'.webp'),mom:['by-the-fire','camp-under-the-moon','moonrise-over-the-dune'].map(x=>'/img/exp/stargazing/'+x+'.webp')},camping:{hero:['camp-at-sunset.mp4','watching-the-sun-go-down.webp','tents-in-the-haze.webp'],mom:['chef-with-pan-and-oil.webp','our-guide-tells-a-story.webp','out-the-window.webp'],gal:['tea-at-the-low-table.webp','coffee-on-the-camp-table.webp','four-by-four-under-the-clouds.webp','kettle-on-the-rug.webp','a-walk-at-last-light.webp','sunset-over-the-dunes.webp']},hiking:{hero:['silhouettes-at-sunset','scrambling-up-the-rock','coming-down-at-sunrise'],mom:['into-the-canyon','up-the-ridge','canyon-with-our-guide'],gal:['sandstone-and-acacia','a-narrow-sandstone-pass','boulders-on-the-trail','the-bay-from-above','the-lagoon-from-the-trail','shade-at-the-end']},boat:{hero:['sunset-on-the-top-deck','selfie-with-garlands','floats-off-the-back'],mom:['the-whole-crew-on-deck','jumping-in-from-the-back','watermelon-float'],gal:['golden-hour-on-deck','all-smiles-at-the-rail','looking-out-at-the-islands','glow-party-on-deck','come-aboard','friends-in-a-row-on-deck']},culture:{hero:['lebanese-mezze','gyros-to-go','seven-vegetable-couscous'],mom:['moroccan-small-plates','melon-slush-on-the-beach','bread-from-the-fire'],gal:['warm-kunafa','seafood-risotto','warm-bowl-cold-day','makanek','eggs-and-cucumber','shrimp-linguine']},snorkelling:{hero:['zodiac-to-the-reef','pink-sky-snorkeller','thumbs-up-underwater'].map(x=>'/img/exp/snorkelling/'+x+'.webp'),mom:['just-under-the-surface','coral-and-butterflyfish','divers-below-the-reef'].map(x=>'/img/exp/snorkelling/'+x+'.webp')},diving:{hero:['sun-rays-and-coral','suited-up-on-deck','clownfish-in-the-anemone'],mom:['instructor-beside-you','finding-your-rhythm','hi-from-the-reef'],gal:['waving-from-the-sand','butterflyfish-on-the-reef','back-up-by-the-boat','hovering-over-the-sand','down-the-line','over-the-coral-garden']}};[EXPPH.diving].forEach(o=>Object.keys(o).forEach(k=>o[k]=o[k].map(x=>'/img/exp/diving/'+x+'.webp')));Object.keys(EXPPH.camping).forEach(k=>EXPPH.camping[k]=EXPPH.camping[k].map(x=>'/img/exp/camping/'+x));Object.keys(EXPPH.hiking).forEach(k=>EXPPH.hiking[k]=EXPPH.hiking[k].map(x=>'/img/exp/hiking/'+x+'.webp'));Object.keys(EXPPH.boat).forEach(k=>EXPPH.boat[k]=EXPPH.boat[k].map(x=>'/img/exp/boat/'+x+'.webp'));Object.keys(EXPPH.culture).forEach(k=>EXPPH.culture[k]=EXPPH.culture[k].map(x=>'/img/exp/culture/'+x+'.webp'));
const pcapT=(t,w)=>t?`<figcaption class="pcap"><i style="background:var(--c-${w})">${wicon(w,13)}</i><span>${t}</span></figcaption>`:'';
const ARW=(d,c)=>`<svg class="arw ${c||''}" viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" transform="rotate(${{e:0,ne:-45,w:180}[d]||0} 50 50)" d="M14 44C14 40 17 38 21 38H58L46 26C43 23 43 18 46 15C49 12 54 12 57 15L84 43C88 47 88 53 84 57L57 85C54 88 49 88 46 85C43 82 43 77 46 74L58 62H21C17 62 14 59 14 55Z"/></svg>`;
const pcap=(src,w)=>CAP[src]?`<figcaption class="pcap"><i style="background:var(--c-${w})">${wicon(w,13)}</i><span>${CAP[src]}</span></figcaption>`:'';
var PH_EAGER=0;(function(){var io='IntersectionObserver' in window&&new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){v.preload='auto';var p=v.play();p&&p.catch(function(){})}else v.pause()})},{rootMargin:'200px'});function scan(){document.querySelectorAll('video[data-lazyvid]:not([data-obs])').forEach(function(v){v.dataset.obs=1;io?io.observe(v):(v.autoplay=true,v.play())})}new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',scan)})();var PHL={"PHOTO · FONDUE AFTER THE LAST RUN": "/img/exp/culture/warm-bowl-cold-day", "PHOTO · THE TOP DECK JUMP": "/img/exp/boat/jumping-in-from-the-back", "PHOTO · DINNER ON THE FIRE": "/img/exp/camping/chef-with-pan-and-oil", "PHOTO · FETEER FROM A CLAY OVEN": "/img/exp/culture/bread-from-the-fire", "PHOTO · FLOATING OVER THE REEF": "/img/exp/snorkelling/just-under-the-surface", "PHOTO · FIRST LIGHT OVER WADI EL RAYAN": "/img/memories/people/above-wadi-el-rayan", "PHOTO · TEA WITH OUR BEDOUIN HOSTS": "/img/trips/fayoum/tea-with-our-hosts", "PHOTO · THE SECOND DIVE AT RAS MOHAMMED": "/img/exp/diving/waving-from-the-sand", "PHOTO · A HOT LUNCH AFTER A COLD MORNING": "/img/exp/culture/warm-bowl-cold-day", "PHOTO · FONDUE AT THE END OF THE DAY": "/img/exp/culture/warm-bowl-cold-day", "PHOTO · A CABIN FIRE AFTER THE LAST RUN": "/img/exp/snow/a-village-under-snow", "PHOTO · FRESH SNOW ON THE CEDARS": "/img/exp/snow/the-flag-and-the-ski-lift", "PHOTO · THE FIRST SNOWFALL OF THE TRIP": "/img/exp/snow/snowflakes-and-selfies", "PHOTO · THE FIRST RUN OF THE DAY": "/img/exp/snow/the-slope-below-the-peak", "PHOTO · TORCHLIGHT AT 2 AM": "/img/created/st-catherine/02", "PHOTO · TORCHES OFF": "/img/trips/fayoum-day/fire-torches", "PHOTO · THE FIRST BREATH UNDERWATER": "/img/trips/sea-extra/first-breath-descent", "PHOTO · A TEAM ON A DUNE": "/img/journal/hajeela-5/team-at-golden-hour", "PHOTO · A SKY FULL OF STARS ON THE WAY UP": "/img/exp/stargazing/more-stars-than-you-can-count", "PHOTO · NIGHT ON THIS TRIP": "/img/exp/stargazing/more-stars-than-you-can-count", "PHOTO · SUNRISE ON THIS TRIP": "/img/created/st-catherine/03", "PHOTO · THE SUMMIT AT SUNRISE": "/img/created/st-catherine/01", "PHOTO · TEA WITH OUR BEDOUIN GUIDES": "/img/exp/hiking/canyon-with-our-guide", "PHOTO · SNORKELLING OVER THE SHARK AND YOLANDA REEFS": "/img/trips/ras-mohamed/reef-from-the-surface", "PHOTO · SUNSET FROM THE TOP DECK": "/img/exp/boat/sunset-on-the-top-deck", "PHOTO · A QUIET BEACH STOP THAT'S ONLY REACHABLE BY BOAT": "/img/exp/hiking/the-bay-from-above", "THE MOMENT · BEDOUIN TEA HALFWAY UP": "/img/exp/camping/kettle-on-the-rug", "THE MOMENT · A HOT LUNCH AFTER A COLD MORNING": "/img/exp/culture/warm-bowl-cold-day", "THE MOMENT · THE FIRST SWIM IN CLEAR AEGEAN WATER": "/img/exp/boat/floats-off-the-back", "THE MOMENT · THE FIRST LIGHT AT THE TOP, WITH NEW FRIENDS": "/img/created/st-catherine/02", "THE MOMENT · THE FIRST SNOWFALL OF THE TRIP": "/img/exp/snow/snowflakes-and-selfies", "ILLUSTRATION · PACKING FOR A WEEKEND ON A BOAT": "/img/exp/boat/come-aboard", "ILLUSTRATION · YOUR FIRST DIVE, STEP BY STEP": "/img/exp/diving/suited-up-on-deck", "ILLUSTRATION · THE DESERT NIGHT LIST": "/img/exp/stargazing/a-tent-glowing-under-the-stars", "ILLUSTRATION · ASKING YOUR PARENTS ABOUT AN OVERNIGHT TRIP": "/img/exp/camping/tents-in-the-haze", "ILLUSTRATION · COMING ON YOUR OWN": "/img/memories/people/laughing-on-deck", "ILLUSTRATION · HOW MUCH POCKET MONEY DO YOU NEED?": "/img/trips/aswan/mirror-selfie", "PHOTO · FRIENDS ON A BOAT": "/img/exp/boat/friends-in-a-row-on-deck", "PORTRAIT · OUR NUBIAN HOST": "/img/trips/aswan/blue-nubian-house", "PORTRAIT · LUKAS": "/img/exp/snow/jagged-peaks-at-dusk", "PHOTO · LUKAS, YOUR LOCAL": "/img/exp/snow/jagged-peaks-at-dusk", "PORTRAIT · SALMA": "/img/exp/hiking/the-bay-from-above", "PHOTO · SALMA, YOUR LOCAL": "/img/exp/hiking/the-bay-from-above", "PORTRAIT · AM FARES": "/img/trips/fayoum/am-fares", "PHOTO · AM FARES": "/img/trips/fayoum/am-fares", "PORTRAIT · ELENI": "/img/created/greece/03", "PHOTO · ELENI, YOUR LOCAL": "/img/created/greece/03", "PORTRAIT · CAPTAIN MIDO": "/img/trips/hurghada/boat-under-way", "PHOTO · CAPTAIN MIDO, YOUR LOCAL": "/img/trips/hurghada/boat-under-way", "PHOTO · CAPTAIN MIDO": "/img/trips/hurghada/boat-under-way", "PORTRAIT · RIMA": "/img/exp/snow/a-village-under-snow", "PHOTO · RIMA, YOUR LOCAL": "/img/exp/snow/a-village-under-snow", "PORTRAIT · MOSTAFA": "/img/trips/marsa-alam/lagoon-in-the-rocks", "PHOTO · MOSTAFA, YOUR LOCAL": "/img/trips/marsa-alam/lagoon-in-the-rocks", "PORTRAIT · CAPTAIN HANY": "/img/trips/ras-mohamed/boat-on-the-reef", "PHOTO · CAPTAIN HANY, YOUR LOCAL": "/img/trips/ras-mohamed/boat-on-the-reef", "PHOTO · CAPTAIN HANY": "/img/trips/ras-mohamed/boat-on-the-reef", "PORTRAIT · YOUSSEF": "/img/trips/siwa/palm-fibre-arch", "PHOTO · YOUSSEF": "/img/trips/siwa/garden-and-pots", "PORTRAIT · MOUSA": "/img/created/st-catherine/06", "PHOTO · MOUSA, YOUR LOCAL": "/img/created/st-catherine/06", "PHOTO · MOUSA": "/img/created/st-catherine/06", "PORTRAIT · ANNA": "/img/created/alps/03", "PHOTO · ANNA, YOUR LOCAL": "/img/created/alps/03", "PORTRAIT · HAMADA": "/img/destinations/dakhla-kharga", "PHOTO · HAMADA, YOUR LOCAL": "/img/destinations/dakhla-kharga", "PHOTO · HAMADA": "/img/destinations/dakhla-kharga", "PHOTO · SHEIKH SALEM": "/img/created/st-catherine/04", "PHOTO · OM HASSAN": "/img/trips/fayoum/breakfast-table", "HERO · DESTINATION FILM OR PHOTO OF AUSTRIA · TYROL": "/img/exp/snow/walking-into-the-blue-hour", "FILM · AUSTRIA · TYROL, 8 SEC LOOP": "/img/exp/snow/three-friends-at-sunset", "HERO · DESTINATION FILM OR PHOTO OF DAHAB": "/img/exp/snorkelling/zodiac-to-the-reef", "FILM · DAHAB, 8 SEC LOOP": "/img/destinations/dahab", "HERO · DESTINATION FILM OR PHOTO OF GREECE · THE ISLANDS": "/img/created/greece/06", "FILM · GREECE · THE ISLANDS, 8 SEC LOOP": "/img/created/greece/05", "HERO · DESTINATION FILM OR PHOTO OF HURGHADA": "/img/exp/boat/the-whole-crew-on-deck", "FILM · HURGHADA, 8 SEC LOOP": "/img/trips/hurghada/boat-under-way", "HERO · DESTINATION FILM OR PHOTO OF LEBANON · CEDARS & FARAYA": "/img/created/lebanon/01", "FILM · LEBANON · CEDARS & FARAYA, 8 SEC LOOP": "/img/created/lebanon/01", "HERO · DESTINATION FILM OR PHOTO OF MARSA ALAM": "/img/trips/marsa-alam/spinner-dolphins", "FILM · MARSA ALAM, 8 SEC LOOP": "/img/trips/marsa-alam/sea-turtle-wide", "HERO · DESTINATION FILM OR PHOTO OF RAS MOHAMMED": "/img/trips/ras-mohamed/boat-on-the-reef", "FILM · RAS MOHAMMED, 8 SEC LOOP": "/img/trips/ras-mohamed/freediver-rising", "HERO · DESTINATION FILM OR PHOTO OF SIWA": "/img/trips/siwa/salt-lakes", "HERO · DESTINATION FILM OR PHOTO OF ST CATHERINE": "/img/created/st-catherine/03", "FILM · ST CATHERINE, 8 SEC LOOP": "/img/created/st-catherine/05", "HERO · DESTINATION FILM OR PHOTO OF SWITZERLAND · THE ALPS": "/img/created/alps/03", "FILM · SWITZERLAND · THE ALPS, 8 SEC LOOP": "/img/created/alps/05", "FILM · WHITE DESERT, 8 SEC LOOP": "/img/trips/white-desert/silhouettes-at-sunset", "PHOTO · CHALET DINNERS": "/img/exp/culture/warm-bowl-cold-day", "PHOTO · FRIENDLY VILLAGES AND WOODEN CHALETS": "/img/trips/austria/above-innsbruck", "PHOTO · THE VILLAGE AT NIGHT": "/img/exp/snow/walking-into-the-blue-hour", "PHOTO · DINNER ON CUSHIONS BY THE WATER": "/img/exp/camping/tea-at-the-low-table", "PHOTO · THE BLUE HOLE SNORKEL": "/img/exp/snorkelling/coral-and-butterflyfish", "PHOTO · THE CANYON WALK": "/img/exp/hiking/into-the-canyon", "PHOTO · THE REEF STARTS A FEW STEPS FROM THE SHORE": "/img/trips/dahab/dive-camp-on-the-shore", "PHOTO · YOUR FIRST WOBBLY RUN": "/img/trips/fayoum/sandboarding", "PHOTO · A TAVERN LUNCH BY THE HARBOUR": "/img/exp/culture/gyros-to-go", "PHOTO · SUNSET FROM THE DECK": "/img/created/greece/05", "PHOTO · SWIMMING OFF THE BOAT": "/img/created/greece/07", "PHOTO · WARM, CLEAR WATER": "/img/created/greece/06", "PHOTO · DOLPHINS ON THE WAY OUT": "/img/trips/marsa-alam-eid/dolphins", "PHOTO · EASY TO REACH, EVEN BY AIR": "/img/exp/boat/looking-out-at-the-islands", "PHOTO · SUNSET ON THE TOP DECK": "/img/exp/boat/sunset-on-the-top-deck", "PHOTO · SWIMMING OFF GIFTUN ISLAND": "/img/exp/boat/floats-off-the-back", "PHOTO · SNOW WITHIN A SHORT FLIGHT": "/img/created/lebanon/04", "PHOTO · SNOWSHOEING THROUGH THE CEDARS": "/img/exp/snow/the-flag-and-the-ski-lift", "PHOTO · SOUP IN A MOUNTAIN CABIN": "/img/created/lebanon/05", "PHOTO · QUIET REEFS WITH TURTLES AND SOMETIMES DUGONGS": "/img/trips/marsa-alam/lagoon-in-the-rocks", "PHOTO · STARS FROM THE CAMP": "/img/exp/stargazing/our-4x4-under-the-stars", "PHOTO · TURTLES AT ABU DABBAB": "/img/trips/marsa-alam/sea-turtle-wide", "PHOTO · JUMPING OFF THE TOP DECK": "/img/exp/boat/jumping-in-from-the-back", "PHOTO · LUNCH ON THE BOAT": "/img/trips/sea-extra/group-on-the-top-deck", "PHOTO · ONE OF THE BEST REEFS IN THE RED SEA": "/img/trips/ras-mohamed/anthias-on-the-reef", "PHOTO · THE SECOND SNORKEL STOP": "/img/trips/ras-mohamed/reef-from-the-surface", "PHOTO · DINNER IN THE DUNES": "/img/trips/fayoum-getaway/dinner-tent-tables", "PHOTO · SUNSET AT FATNAS ISLAND": "/img/trips/siwa/sunset-over-the-lake", "PHOTO · BREAKFAST IN THE BEDOUIN GARDEN": "/img/trips/fayoum/breakfast-table", "PHOTO · SUNRISE AT THE SUMMIT": "/img/created/st-catherine/03", "PHOTO · SUNRISE FROM THE TOP OF SINAI": "/img/created/st-catherine/01", "PHOTO · TEA AT THE HUT HALFWAY UP": "/img/exp/camping/kettle-on-the-rug", "PHOTO · A CHALET WITH A VIEW": "/img/created/alps/05", "PHOTO · REAL ALPINE PEAKS": "/img/exp/snow/on-top-of-the-ridge", "PHOTO · THE TRAIN RIDE UP": "/img/created/alps/06", "PHOTO · A LANDSCAPE LIKE NOWHERE ELSE IN EGYPT": "/img/trips/white-desert/a-kick-on-the-chalk", "PHOTO · DINNER COOKED ON THE FIRE": "/img/exp/camping/chef-with-pan-and-oil", "PHOTO · SLEEPING UNDER THE STARS": "/img/exp/stargazing/a-tent-glowing-under-the-stars", "PHOTO · SUNRISE OVER THE CHALK ROCKS": "/img/destinations/white-desert", "FILM · 8 SEC LOOP · YOUR FIRST WOBBLY RUN": "/img/memories/video/up-the-dunes.mp4", "PHOTO · EVERYONE FALLING OVER": "/img/trips/fayoum-jan/handstand-on-the-dunes", "PHOTO · THE CLIMB BACK UP": "/img/exp/camping/climbing-the-big-dune", "SANDBOARDING · FILM OR HERO PHOTO": "/img/trips/fayoum/sandboarding", "FILM OR PHOTO · DESERT": "/img/trips/fayoum-day/dune-ridge", "FILM OR PHOTO · NIGHT SKY": "/img/exp/stargazing/more-stars-than-you-can-count", "FILM OR PHOTO · OASIS": "/img/trips/siwa/salt-lakes", "FILM OR PHOTO · SEA": "/img/exp/boat/the-whole-crew-on-deck", "PHOTO · A PLACE": "/img/trips/fayoum-lake/boat-in-the-reeds", "PHOTO · HOW LONG": "/img/trips/fayoum-day/convoy-from-the-hood", "PHOTO · SOMETHING TO DO": "/img/exp/diving/waving-from-the-sand", "PHOTO · FLOATING IN SIWA'S SALT LAKES": "/img/trips/siwa/salt-lakes", "PHOTO · PIZZA ON THE BOAT, BETWEEN TWO ISLANDS": "/img/trips/sea-extra/white-night-on-the-boat", "PHOTO · SUNRISE FROM THE TOP OF MOUNT SINAI": "/img/created/st-catherine/01", "PHOTO · THE WHITE DESERT AFTER DARK": "/img/exp/stargazing/camp-under-the-moon", "PHOTO · WARM FETEER IN TUNIS VILLAGE": "/img/exp/culture/bread-from-the-fire", "PHOTO · A CLASS ON THE SUMMIT AT SUNRISE": "/img/exp/hiking/silhouettes-at-sunset", "PHOTO · A LEADERSHIP OFFSITE AT A DESERT CAMP": "/img/trips/fayoum-getaway/dinner-tent-tables", "PHOTO · A SCHOOL GROUP AT THE REEF": "/img/exp/snorkelling/zodiac-to-the-reef", "PHOTO · A TEAM LAUGHING ON A SANDBOARD": "/img/trips/fayoum/sandboarding", "ABROAD": "/img/created/greece/02", "DAY TRIPS": "/img/trips/fayoum-day/convoy-from-the-hood", "LONGER TRIPS": "/img/trips/aswan/abu-simbel-group", "WEEKENDS": "/img/exp/boat/the-whole-crew-on-deck", "PHOTO · THE CAMP AFTER DARK, ONE FIRE AND A LOT OF SKY": "/img/exp/stargazing/by-the-fire", "PHOTO · TEA AROUND THE FIRE WITH OUR HOSTS": "/img/trips/fayoum/tea-by-the-fire", "PHOTO · THE DECK AT SUNRISE, BEFORE ANYONE IS AWAKE": "/img/memories/last-light", "ASKING YOUR PARENTS ABOUT AN OVERNIGHT TRIP": "/img/exp/camping/tents-in-the-haze", "CASH": "/img/trips/aswan/mirror-selfie", "COLD NIGHTS": "/img/exp/stargazing/by-the-fire", "COMING ALONE?": "/img/memories/people/laughing-on-deck", "COMING ON YOUR OWN": "/img/memories/people/laughing-on-deck", "FIRST DIVE?": "/img/exp/diving/instructor-beside-you", "HOW MUCH POCKET MONEY DO YOU NEED?": "/img/trips/aswan/mirror-selfie", "ON THE BOAT": "/img/exp/boat/come-aboard", "PACKING FOR A WEEKEND ON A BOAT": "/img/exp/boat/come-aboard", "PARENTS ASKING?": "/img/exp/camping/tents-in-the-haze", "PHOTO · THE BAG, LAID OUT FLAT · SAND": "/img/trips/fayoum-day/roof-rack-break", "PHOTO · THE BAG, LAID OUT FLAT · SEA": "/img/exp/boat/come-aboard", "PHOTO · THE BAG, LAID OUT FLAT · SNOW": "/img/exp/snow/three-friends-up-top", "PHOTO · THE BAG, LAID OUT FLAT · SUMMIT": "/img/exp/hiking/up-the-ridge", "THE DESERT NIGHT LIST": "/img/exp/stargazing/a-tent-glowing-under-the-stars", "WHO ARE OUR BEDOUIN HOSTS?": "/img/trips/fayoum/am-fares", "YOUR FIRST DIVE, STEP BY STEP": "/img/exp/diving/suited-up-on-deck", "PHOTO · HOT CHOCOLATE AT THE TOP OF THE LIFT": "/img/trips/austria/coffee-in-a-cone", "PHOTO · TEA ON THE SHORE AFTER THE LAST SWIM": "/img/trips/dahab/dive-camp-on-the-shore", "FILM · 8 SEC LOOP · TEA ON THE SHORE AFTER THE LAST SWIM": "/img/exp/snorkelling/pink-sky-snorkeller", "FILM · 8 SEC LOOP · THE FIRST SWIM IN CLEAR AEGEAN WATER": "/img/created/greece/07", "HERO · GREEK ISLANDS BY BOAT": "/img/created/greece/01", "PHOTO · THE FIRST SWIM IN CLEAR AEGEAN WATER": "/img/created/greece/07", "FILM · 8 SEC LOOP · THE FIRST SNOWFALL OF THE TRIP": "/img/exp/snow/snowflakes-and-selfies", "HERO · LEBANON SNOW WEEKEND": "/img/exp/snow/a-group-hug-in-the-snow", "FILM · 8 SEC LOOP · THE FIRST LIGHT AT THE TOP, WITH NEW FRIENDS": "/img/created/st-catherine/02", "HERO · MOUNT SINAI SUNRISE CLIMB": "/img/created/st-catherine/01", "PHOTO · THE FIRST LIGHT AT THE TOP, WITH NEW FRIENDS": "/img/created/st-catherine/03", "FILM · 8 SEC LOOP · BEDOUIN TEA HALFWAY UP": "/img/exp/camping/kettle-on-the-rug", "HERO · ST CATHERINE THREE-PEAK TREK": "/img/created/st-catherine/05", "PHOTO · BEDOUIN TEA HALFWAY UP": "/img/exp/camping/tea-at-the-low-table", "FILM · 8 SEC LOOP · A HOT LUNCH AFTER A COLD MORNING": "/img/exp/culture/warm-bowl-cold-day", "HERO · THE SWISS ALPS": "/img/created/alps/03", "PHOTO · LUNCH AT A DESERT CAMP": "/img/trips/fayoum-getaway/dinner-tent-tables", "PHOTO · THE POTTERY STUDIOS OF TUNIS VILLAGE": "/img/trips/fayoum-getaway/pottery-wheel", "PHOTO · THE WHOLE CAMP LYING BACK TO WATCH THE STARS": "/img/exp/stargazing/more-stars-than-you-can-count", "PHOTO · A HAJEELA ON A DUNE": "/img/journal/hajeela-5/hajeela-on-a-dune", "PHOTO · THE FIRST TRIP": "/img/trips/fayoum/group-on-the-4x4", "TRIP CHAT": "/img/journal/hajeela-5/hajeela-on-a-dune", "TRIP DAY": "/img/trips/fayoum-day/convoy-from-the-hood", "YOUR DAY": "/img/trips/fayoum-day/convoy-from-the-hood", "BADGES AND LEVELS": "/img/memories/people/glow-night", "SHARED ALBUM": "/img/memories/people/floating-together"},PHR={"trip-greece-islands|PHOTO · IOS, WRITTEN ON THE OLD LANES": "/img/created/greece/03", "trip-greece-islands|PHOTO · ISLAND LANES AND A TERRACE LUNCH TOGETHER": "/img/created/greece/01", "trip-greece-islands|PHOTO · SUNSET OVER THE AEGEAN": "/img/created/greece/05", "trip-switzerland-alps|PHOTO · FRESH SNOW UP HIGH": "/img/exp/snow/on-top-of-the-ridge", "trip-switzerland-alps|PHOTO · OLD TOWNS BY THE LAKES": "/img/created/alps/03", "trip-switzerland-alps|PHOTO · OLD TOWN LANES LIT UP AT NIGHT": "/img/created/alps/01", "trip-austria-tyrol|PHOTO · COFFEE IN A CONE IN THE OLD TOWN": "/img/trips/austria/coffee-in-a-cone", "trip-austria-tyrol|PHOTO · SKI SCHOOL FOR FIRST-TIMERS": "/img/exp/snow/the-slope-below-the-peak", "trip-dahab|PHOTO · THE REEF A FEW STEPS FROM THE SHORE": "/img/exp/snorkelling/coral-and-butterflyfish", "trip-dahab|PHOTO · SNORKELLING AT THE BLUE HOLE": "/img/exp/snorkelling/just-under-the-surface", "trip-st-catherine|PHOTO · THROUGH THE CANYONS WITH BEDOUIN GUIDES": "/img/created/st-catherine/05", "trip-white-desert|PHOTO · DINNER COOKED ON THE FIRE AT CAMP": "/img/exp/camping/chef-with-pan-and-oil", "dest-st-catherine|PHOTO · TORCHES OFF": "/img/exp/stargazing/more-stars-than-you-can-count", "dest-white-desert|PHOTO · TORCHES OFF": "/img/exp/stargazing/camp-under-the-moon", "dest-lebanon|PHOTO · TORCHLIGHT AT 2 AM": "/img/exp/snow/walking-into-the-blue-hour", "dest-switzerland|PHOTO · TORCHLIGHT AT 2 AM": "/img/created/alps/01", "dest-austria|PHOTO · THE FIRST RUN OF THE DAY": "/img/exp/snow/the-slope-below-the-peak", "dest-switzerland|PHOTO · THE FIRST RUN OF THE DAY": "/img/exp/snow/on-top-of-the-ridge", "trip-greece-islands|PHOTO · SNORKELLING OVER THE SHARK AND YOLANDA REEFS": "/img/created/greece/07", "trip-greece-islands|PHOTO · SUNSET FROM THE TOP DECK": "/img/created/greece/05", "trip-greece-islands|PHOTO · A QUIET BEACH STOP THAT'S ONLY REACHABLE BY BOAT": "/img/created/greece/07", "dest-greece|PHOTO · FLOATING OVER THE REEF": "/img/created/greece/07", "dest-greece|PHOTO · THE TOP DECK JUMP": "/img/created/greece/06", "dest-greece|THE MOMENT · THE FIRST SWIM IN CLEAR AEGEAN WATER": "/img/created/greece/07", "dest-aswan|PHOTO · THE TOP DECK JUMP": "/img/trips/aswan/nile-boat-canopy", "dest-aswan|PHOTO · FETEER FROM A CLAY OVEN": "/img/trips/aswan/lunch-facing-the-nile", "dest-dahab|PHOTO · DINNER ON THE FIRE": "/img/exp/camping/tea-at-the-low-table", "exp-camping|THE MOMENT · BEDOUIN TEA HALFWAY UP": "/img/exp/camping/kettle-on-the-rug", "exp-hiking|THE MOMENT · A HOT LUNCH AFTER A COLD MORNING": "/img/exp/hiking/shade-at-the-end", "exp-hiking|THE MOMENT · THE FIRST SNOWFALL OF THE TRIP": "/img/exp/snow/on-top-of-the-ridge", "exp-snorkelling|THE MOMENT · THE FIRST SWIM IN CLEAR AEGEAN WATER": "/img/exp/snorkelling/just-under-the-surface", "trip-sinai-sunrise|PHOTO · AFTERNOON ON THIS TRIP": "/img/created/st-catherine/06", "trip-st-catherine|PHOTO · AFTERNOON ON THIS TRIP": "/img/created/st-catherine/04", "trip-dahab|PHOTO · THURSDAY NIGHT ON THIS TRIP": "/img/trips/dahab/dive-camp-on-the-shore", "trip-dahab|PHOTO · FRIDAY ON THIS TRIP": "/img/exp/snorkelling/zodiac-to-the-reef", "trip-dahab|PHOTO · SATURDAY ON THIS TRIP": "/img/exp/boat/looking-out-at-the-islands", "trip-hurghada|PHOTO · THURSDAY NIGHT ON THIS TRIP": "/img/trips/hurghada/boat-under-way", "trip-hurghada|PHOTO · FRIDAY ON THIS TRIP": "/img/trips/hurghada/snorkeller-in-the-bubbles", "trip-hurghada|PHOTO · SATURDAY ON THIS TRIP": "/img/exp/boat/the-whole-crew-on-deck", "trip-marsa-alam|PHOTO · THURSDAY NIGHT ON THIS TRIP": "/img/trips/marsa-alam/lagoon-in-the-rocks", "trip-marsa-alam|PHOTO · FRIDAY ON THIS TRIP": "/img/trips/marsa-alam/first-dive-together", "trip-marsa-alam|PHOTO · SATURDAY ON THIS TRIP": "/img/trips/marsa-alam/sea-turtle", "trip-ras-mohamed|PHOTO · THURSDAY NIGHT ON THIS TRIP": "/img/trips/ras-mohamed/boat-on-the-reef", "trip-ras-mohamed|PHOTO · FRIDAY ON THIS TRIP": "/img/trips/ras-mohamed/freediver-rising", "trip-ras-mohamed|PHOTO · SATURDAY ON THIS TRIP": "/img/trips/ras-mohamed/coral-table", "trip-greece-islands|PHOTO · DAY 1 ON THIS TRIP": "/img/created/greece/02", "trip-greece-islands|PHOTO · DAY 2 ON THIS TRIP": "/img/created/greece/06", "trip-greece-islands|PHOTO · DAY 3 ON THIS TRIP": "/img/created/greece/07", "trip-greece-islands|PHOTO · DAY 4 ON THIS TRIP": "/img/created/greece/04", "trip-greece-islands|PHOTO · DAY 5 ON THIS TRIP": "/img/created/greece/05", "trip-greece-islands|PHOTO · DAY 6 ON THIS TRIP": "/img/memories/people/athens-at-sunset", "trip-austria-tyrol|PHOTO · DAY 1 ON THIS TRIP": "/img/trips/austria/above-innsbruck", "trip-austria-tyrol|PHOTO · DAY 2 ON THIS TRIP": "/img/exp/snow/the-slope-below-the-peak", "trip-austria-tyrol|PHOTO · DAY 3 ON THIS TRIP": "/img/exp/snow/jagged-peaks-at-dusk", "trip-lebanon-cedars|PHOTO · DAY 1 ON THIS TRIP": "/img/created/lebanon/01", "trip-lebanon-cedars|PHOTO · DAY 2 ON THIS TRIP": "/img/created/lebanon/03", "trip-lebanon-cedars|PHOTO · DAY 3 ON THIS TRIP": "/img/created/lebanon/05", "trip-switzerland-alps|PHOTO · DAY 1 ON THIS TRIP": "/img/created/alps/03", "trip-switzerland-alps|PHOTO · DAY 2 ON THIS TRIP": "/img/exp/snow/on-top-of-the-ridge", "trip-switzerland-alps|PHOTO · DAY 3 ON THIS TRIP": "/img/created/alps/01", "trip-switzerland-alps|PHOTO · DAY 4 ON THIS TRIP": "/img/created/alps/05", "trip-switzerland-alps|PHOTO · DAY 5 ON THIS TRIP": "/img/created/alps/04", "trip-siwa|PHOTO · MORNING ON THIS TRIP": "/img/trips/siwa/palm-fibre-arch", "trip-siwa|PHOTO · MIDDAY ON THIS TRIP": "/img/trips/siwa/salt-lakes", "trip-siwa|PHOTO · EVENING ON THIS TRIP": "/img/trips/siwa/sunset-over-the-lake", "trip-white-desert|PHOTO · MORNING ON THIS TRIP": "/img/destinations/dakhla-kharga", "trip-white-desert|PHOTO · MIDDAY ON THIS TRIP": "/img/trips/white-desert/a-kick-on-the-chalk", "trip-white-desert|PHOTO · EVENING ON THIS TRIP": "/img/trips/white-desert/silhouettes-at-sunset", "trip-white-desert|PHOTO · DAY 1 ON THIS TRIP": "/img/destinations/dakhla-kharga", "trip-white-desert|PHOTO · DAY 2 ON THIS TRIP": "/img/trips/white-desert/a-kick-on-the-chalk", "trip-dahab|FILM · THE MOMENT, 8 SEC LOOP": "/img/exp/snorkelling/pink-sky-snorkeller", "trip-greece-islands|FILM · THE MOMENT, 8 SEC LOOP": "/img/created/greece/01", "trip-lebanon-cedars|FILM · THE MOMENT, 8 SEC LOOP": "/img/created/lebanon/02", "trip-sinai-sunrise|FILM · THE MOMENT, 8 SEC LOOP": "/img/created/st-catherine/02", "trip-st-catherine|FILM · THE MOMENT, 8 SEC LOOP": "/img/created/st-catherine/05", "trip-switzerland-alps|FILM · THE MOMENT, 8 SEC LOOP": "/img/exp/snow/three-friends-up-top", "trip-white-desert|FILM · THE MOMENT, 8 SEC LOOP": "/img/trips/white-desert/silhouettes-at-sunset", "trip-dahab|PHOTO · THE GROUP ON ARRIVAL": "/img/trips/sea-extra/group-on-the-top-deck", "trip-greece-islands|PHOTO · THE GROUP ON ARRIVAL": "/img/created/greece/01", "trip-lebanon-cedars|PHOTO · THE GROUP ON ARRIVAL": "/img/created/lebanon/01", "trip-sinai-sunrise|PHOTO · THE GROUP ON ARRIVAL": "/img/created/st-catherine/02", "trip-st-catherine|PHOTO · THE GROUP ON ARRIVAL": "/img/exp/hiking/up-the-ridge", "trip-switzerland-alps|PHOTO · THE GROUP ON ARRIVAL": "/img/exp/snow/three-friends-up-top", "trip-white-desert|PHOTO · THE GROUP ON ARRIVAL": "/img/exp/camping/two-friends-on-a-dune", "trip-austria-tyrol|PHOTO · THE LOCAL HOST": "/img/exp/snow/jagged-peaks-at-dusk", "trip-dahab|PHOTO · THE LOCAL HOST": "/img/destinations/dahab", "trip-greece-islands|PHOTO · THE LOCAL HOST": "/img/created/greece/03", "trip-lebanon-cedars|PHOTO · THE LOCAL HOST": "/img/created/lebanon/07", "trip-sinai-sunrise|PHOTO · THE LOCAL HOST": "/img/created/st-catherine/06", "trip-st-catherine|PHOTO · THE LOCAL HOST": "/img/exp/hiking/canyon-with-our-guide", "trip-switzerland-alps|PHOTO · THE LOCAL HOST": "/img/created/alps/02", "trip-white-desert|PHOTO · THE LOCAL HOST": "/img/exp/camping/our-guide-tells-a-story", "read-desert-night|HEADER ILLUSTRATION": "/img/exp/stargazing/by-the-fire", "read-first-dive|HEADER ILLUSTRATION": "/img/exp/diving/instructor-beside-you", "read-going-solo|HEADER ILLUSTRATION": "/img/memories/people/laughing-on-deck", "read-hosts|HEADER ILLUSTRATION": "/img/trips/fayoum/am-fares", "read-pack-boat|HEADER ILLUSTRATION": "/img/memories/whole-boat", "read-parents|HEADER ILLUSTRATION": "/img/exp/camping/tents-in-the-haze", "read-pocket-money|HEADER ILLUSTRATION": "/img/trips/aswan/mirror-selfie", "trip-switzerland-alps|PHOTO · FRESH SNOW ON THE CEDARS": "/img/created/alps/06"};
const PHALIAS={"JUMPING OFF THE TOP DECK TOGETHER": "JUMPING OFF THE TOP DECK, ALL AT ONCE", "ONE OF THE RED SEA’S BEST REEFS": "ONE OF THE BEST REEFS IN THE RED SEA", "TEA ON THE SHORE AFTER SWIMMING": "TEA ON THE SHORE AFTER THE LAST SWIM", "THE REEF STEPS FROM THE SHORE": "THE REEF A FEW STEPS FROM THE SHORE", "A BEDOUIN PARTY AT MIDNIGHT": "A BEDOUIN PARTY IN THE DESERT AT MIDNIGHT", "DESERT CAMP OR TUNIS VILLAGE": "CAMP IN THE DESERT, OR SLEEP IN TUNIS VILLAGE", "AT RAMSES II’S FEET, ABU SIMBEL": "AT THE FEET OF RAMSES II, ABU SIMBEL", "A BLUE NUBIAN HOUSE WITH STARS": "A NUBIAN HOUSE PAINTED BLUE, WITH STARS AND TRIANGLES", "INSIDE THE FRIENDSHIP MONUMENT’S LOTUS": "LOOKING UP THROUGH THE LOTUS OF THE FRIENDSHIP MONUMENT", "ON THE NILE, UNDER A PAINTED CANOPY": "ON THE NILE BY BOAT, UNDER A PAINTED CANOPY", "THE BOATS ACROSS TO PHILAE": "THE BOATS THAT TAKE YOU ACROSS TO PHILAE", "ISIS AND HORUS CARVED AT PHILAE": "ISIS AND HORUS CARVED INTO THE WALLS OF PHILAE", "A DOORSTEP BREAK IN THE NUBIAN VILLAGE": "A BREAK ON A DOORSTEP IN THE NUBIAN VILLAGE", "A PAINTED NUBIAN DOOR AND NAMES": "A PAINTED NUBIAN DOOR AND A WALL FULL OF VISITORS’ NAMES", "MIND THE CROCODILES: A NILE WARNING": "MIND THE CROCODILES: A WARNING SIGN ON THE NILE", "WALKING INTO THE WHITE DESERT SUNSET": "WALKING INTO THE SUNSET ON THE WHITE DESERT", "FIRST LIGHT AT THE TOP, WITH FRIENDS": "THE FIRST LIGHT AT THE TOP, WITH NEW FRIENDS", "STARS ALL THE WAY UP": "A SKY FULL OF STARS ON THE WAY UP", "HOT CHOCOLATE AT THE TOP": "HOT CHOCOLATE AT THE TOP OF THE LIFT", "INNSBRUCK FROM THE CABLE CAR": "THE VIEW OVER INNSBRUCK FROM THE CABLE CAR", "COFFEE IN A CONE, OLD TOWN": "COFFEE IN A CONE IN THE OLD TOWN", "DOWN THE LINE, BREATH BY BREATH": "DOWN THE LINE, ONE BREATH AT A TIME", "EVERYONE AT THE BACK, READY TO JUMP": "EVERYONE AT THE BACK, ABOUT TO JUMP IN", "THE WHOLE WADI AT LAST LIGHT": "THE WHOLE WADI, IN THE LAST OF THE SUN", "THE DECK AT SUNRISE, STILL QUIET": "THE DECK AT SUNRISE, BEFORE ANYONE IS AWAKE", "CAMP AFTER DARK: ONE FIRE, ENDLESS SKY": "THE CAMP AFTER DARK, ONE FIRE AND A LOT OF SKY", "LAKE NASSER FROM THE HIGH DAM": "LAKE NASSER FROM ABOVE, BY THE HIGH DAM", "PHILAE’S COLUMNS, OPEN TO THE SKY": "THE COLUMNS OF PHILAE, OPEN TO THE SKY", "FIRST LIGHT OVER THE MAGIC LAKE": "FIRST LIGHT OVER WADI EL RAYAN", "LEBANON & FARAYA": "LEBANON · CEDARS & FARAYA"};
function phPick(t){let k=String(t||'').toUpperCase().replace(/\s+/g,' ').trim();Object.keys(PHALIAS).forEach(n=>{if(k.includes(n))k=k.split(n).join(PHALIAS[n])});const r=(typeof intHash==='function'?intHash:(x=>x))(typeof curH==='function'?curH():'home');const v=PHR[r+'|'+k]||PHL[k];return v?(/\.mp4$/.test(v)?v:v+'.webp'):''}
/* phones get a 640px copy of each photo, bigger screens the full one (9 Dec 2026) */
const PCOL={"journal/hajeela-5/the-whole-wadi":"ae7f46","journal/hajeela-5/under-the-cliff":"b98a4e","journal/hajeela-5/from-the-ridge":"948373","journal/hajeela-5/team-by-the-frame":"a2968a","journal/hajeela-5/hajeela-on-a-dune":"aa9778","journal/hajeela-5/sunglasses-selfie":"746766","journal/hajeela-5/hajeela-is-5-cup":"987e68","journal/hajeela-5/team-at-golden-hour":"a79581","journal/hajeela-5/three-friends":"a89170","journal/hajeela-5/the-hug":"948673","journal/hajeela-5/pizza-after-dark":"42403b","trips/marsa-alam/sea-turtle-wide":"3d8e92","trips/marsa-alam/lagoon-in-the-rocks":"447281","trips/marsa-alam/spinner-dolphins":"1a5987","trips/marsa-alam/first-dive-together":"04889a","trips/marsa-alam/sea-turtle":"4b828b","trips/fayoum/at-the-wheel":"948173","trips/fayoum/dune":"c5a373","trips/fayoum/4x4s-and-drivers":"88796f","trips/fayoum/tea-by-the-fire":"7f797e","trips/fayoum/am-fares":"97867a","trips/fayoum/tunis-village-at-night":"434856","trips/fayoum/sandboarding":"cdad6f","trips/fayoum/group-on-the-4x4":"848fa1","trips/fayoum/group-above-the-lakes":"716d72","trips/fayoum/my-first-pot":"957c68","trips/fayoum/laughing-on-the-roof":"46748f","trips/fayoum/stop-in-the-sand":"a49d8c","trips/fayoum/bucket-hat-by-the-lake":"848690","trips/fayoum/breakfast-table":"58595d","trips/fayoum-jan/at-the-wheel":"90836d","trips/fayoum-jan/breakfast-in-tunis":"726452","trips/fayoum-jan/above-the-lake":"8e9292","trips/fayoum-jan/pottery-bowl":"a19484","trips/fayoum-jan/by-the-4x4":"757979","trips/fayoum-jan/window-on-the-lake":"929ca8","trips/fayoum-jan/hair-in-the-wind":"908d8c","trips/fayoum-jan/handstand-on-the-dunes":"918e8b","trips/fayoum-jan/first-pot":"938e82","trips/fayoum-jan/laughing-in-the-sun":"798cae","trips/austria/coffee-in-a-cone":"8a6f61","trips/austria/above-innsbruck":"7188b2","trips/ras-mohamed/reef-from-the-surface":"5c9494","trips/ras-mohamed/anthias-on-the-reef":"215e61","trips/ras-mohamed/boat-on-the-reef":"24aec0","trips/ras-mohamed/coral-table":"19787d","trips/ras-mohamed/freediver-rising":"366aba","trips/hurghada/reef-from-the-surface":"5c9494","trips/hurghada/boat-under-way":"4177a7","trips/hurghada/snorkeller-in-the-bubbles":"18788b","trips/hurghada/sergeant-fish":"3c8c92","trips/fayoum-lake/on-the-4x4-roof":"5c749b","trips/fayoum-lake/the-lake-through-the-reeds":"898f90","trips/fayoum-lake/boat-in-the-reeds":"7c8a94","trips/fayoum-lake/reeds-in-the-wind":"7c8383","trips/aswan/philae-columns":"867c6e","trips/aswan/wall-of-names":"8faab9","trips/aswan/lake-nasser-from-above":"7f8284","trips/aswan/crocodile-sign":"788899","trips/aswan/abu-simbel-group":"9b8069","trips/aswan/lunch-facing-the-nile":"667694","trips/aswan/high-dam-monument":"8c775e","trips/aswan/nile-boat-canopy":"75757d","trips/aswan/land-of-gold-gate":"6983a4","trips/aswan/kendaka-mural":"666867","trips/aswan/nubian-house-walls":"8193a4","trips/aswan/blue-stairs-group":"999faa","trips/aswan/nubian-doorstep":"927c72","trips/aswan/peace-sign-at-philae":"b7926f","trips/aswan/welcome-to-high-dam":"7d766a","trips/aswan/botanical-island-palms":"5c5841","trips/aswan/boats-at-the-marina":"727c87","trips/aswan/mirror-selfie":"7d7e7f","trips/aswan/blue-nubian-house":"5b7290","trips/aswan/sunset-heissa":"6d6c65","trips/aswan/friends-on-the-roof":"859fa8","trips/aswan/lotus-ring":"726d6b","trips/aswan/philae-pylon":"a38866","trips/aswan/welcome-steps":"6f8695","trips/aswan/into-the-temple":"786a59","trips/black-white-desert/sunset-walk":"626d78","trips/dahab/dive-camp-on-the-shore":"5d6b77","trips/sea-extra/heart-glasses-on-deck":"5f53a1","trips/sea-extra/first-breath-descent":"23649d","trips/sea-extra/divers-by-the-anchor":"3797d2","trips/sea-extra/resting-on-the-anchor":"3288c8","trips/sea-extra/white-night-on-the-boat":"535554","trips/sea-extra/glow-glasses-on-deck":"52286d","trips/sea-extra/ready-to-dive":"a89fa2","trips/sea-extra/ok-sign-at-the-anchor":"448cdb","trips/sea-extra/dinghy-to-the-reef":"5c6a79","trips/sea-extra/our-captain-laughing":"7291a8","trips/sea-extra/group-on-the-top-deck":"a3979b","trips/siwa/salt-lakes":"97acb8","trips/siwa/sunset-over-the-lake":"6a574f","trips/siwa/garden-and-pots":"909381","trips/siwa/life-is-sweet-sign":"6c664c","trips/siwa/sunflowers":"759d9e","trips/siwa/palm-fibre-arch":"6f7364","trips/marsa-alam-eid/dolphins":"3489bf","trips/white-desert/a-kick-on-the-chalk":"2e8093","trips/white-desert/silhouettes-at-sunset":"626d78","trips/white-desert/stars-over-camp":"111113","trips/fayoum-getaway/sea-of-dunes":"7b7063","trips/fayoum-getaway/dune-ridge-convoy":"7a6752","trips/fayoum-getaway/sunset-dinner-path":"927f6a","trips/fayoum-getaway/dinner-tent-tables":"827871","trips/fayoum-getaway/pottery-wheel":"876e59","trips/fayoum-getaway/4x4-from-above":"bb7e56","trips/fayoum-getaway/convoy-on-the-dunes":"a47d5c","trips/fayoum-day/4x4s-on-the-ridge":"789a96","trips/fayoum-day/tea-by-the-fire":"7f797e","trips/fayoum-day/roof-rack-break":"717a8c","trips/fayoum-day/fire-torches":"3a1a07","trips/fayoum-day/footprints-on-the-ridge":"979579","trips/fayoum-day/laughing-on-the-roof":"46748f","trips/fayoum-day/dune-ridge":"c5a372","trips/fayoum-day/looking-back-at-the-cars":"b6a98e","trips/fayoum-day/convoy-from-the-hood":"7f8b8c","created/greece/06":"736e60","created/greece/05":"6d6755","created/greece/01":"938076","created/greece/04":"696465","created/greece/07":"808d99","created/greece/03":"4c473e","created/greece/02":"9fa8af","created/lebanon/06":"707b7c","created/lebanon/05":"7e6a4d","created/lebanon/01":"a19c9d","created/lebanon/04":"8c939a","created/lebanon/07":"838073","created/lebanon/03":"aab0b5","created/lebanon/02":"9b9792","created/alps/06":"7c8c97","created/alps/05":"8695a3","created/alps/01":"523d2a","created/alps/04":"7e7363","created/alps/03":"7c8996","created/alps/02":"7f767b","created/st-catherine/06":"6e6363","created/st-catherine/05":"5f5454","created/st-catherine/01":"808490","created/st-catherine/04":"8d7154","created/st-catherine/07":"a3918d","created/st-catherine/03":"6d686f","created/st-catherine/02":"6e7c8e","destinations/hurghada":"6a88aa","destinations/lebanon":"8c939a","destinations/ras-mohammed":"3f768e","destinations/fayoum":"706250","destinations/white-desert":"626d78","destinations/greece":"726d60","destinations/dakhla-kharga":"928063","destinations/marsa-alam":"1b64bc","destinations/dahab":"1b97c2","destinations/switzerland":"7188b2","destinations/siwa":"90adb9","destinations/austria":"6c83a8","destinations/st-catherine":"7b6d65","memories/going-up":"0779b5","memories/last-light":"886f59","memories/sea-breeze":"a79a8e","memories/floating-break":"8597a0","memories/our-captain":"607a8f","memories/back-on-deck":"797370","memories/whole-boat":"8c8b8f","memories/friends-in-the-sand":"877764","memories/first-dive":"045e83","memories/video/at-the-high-dam":"91795f","memories/video/sitting-in-the-snow":"688ec2","memories/video/ski-rail":"8ba1bd","memories/video/marshmallows-by-the-fire":"3a291c","memories/video/at-the-pottery-wheel":"a5998a","memories/video/up-the-dunes":"9f917f","memories/people/athens-at-sunset":"87959a","memories/people/above-wadi-el-rayan":"7d8286","memories/people/flowers-on-board":"ad908f","memories/people/laughing-on-deck":"71788c","memories/people/through-the-canyon":"1b59a6","memories/people/floating-together":"356381","memories/people/glow-night":"1164b6","exp/culture/warm-kunafa":"856d55","exp/culture/eggs-and-cucumber":"948c66","exp/culture/warm-bowl-cold-day":"7b674c","exp/culture/shrimp-linguine":"857054","exp/culture/lebanese-mezze":"7d6b4f","exp/culture/bread-from-the-fire":"97887b","exp/culture/gyros-to-go":"7a7062","exp/culture/moroccan-small-plates":"645b5f","exp/culture/seafood-risotto":"8b7e56","exp/culture/makanek":"726250","exp/culture/melon-slush-on-the-beach":"938c82","exp/culture/seven-vegetable-couscous":"a9733c","exp/hiking/shade-at-the-end":"777b77","exp/hiking/up-the-ridge":"78858b","exp/hiking/coming-down-at-sunrise":"667386","exp/hiking/into-the-canyon":"a3938a","exp/hiking/scrambling-up-the-rock":"5e6b7d","exp/hiking/the-bay-from-above":"949ea0","exp/hiking/boulders-on-the-trail":"89796e","exp/hiking/silhouettes-at-sunset":"6d8c9b","exp/hiking/the-lagoon-from-the-trail":"79939c","exp/hiking/sandstone-and-acacia":"8a7876","exp/hiking/a-narrow-sandstone-pass":"a37871","exp/hiking/canyon-with-our-guide":"a88980","exp/snow/suited-up-for-the-slopes":"806571","exp/snow/a-group-hug-in-the-snow":"a89fa4","exp/snow/jagged-peaks-at-dusk":"678ac8","exp/snow/three-friends-up-top":"418bc5","exp/snow/snowflakes-and-selfies":"92908e","exp/snow/the-slope-below-the-peak":"8895aa","exp/snow/three-friends-at-sunset":"6e819b","exp/snow/walking-into-the-blue-hour":"6880ac","exp/snow/on-top-of-the-ridge":"5c779c","exp/snow/the-flag-and-the-ski-lift":"929da7","exp/snow/a-village-under-snow":"8a9299","exp/snow/sitting-in-fresh-snow":"6088c8","exp/boat/floats-off-the-back":"4a98b1","exp/boat/sunset-on-the-top-deck":"919db2","exp/boat/friends-in-a-row-on-deck":"817780","exp/boat/jumping-in-from-the-back":"a5a3a8","exp/boat/the-captain":"7291a8","exp/boat/hat-on-looking-out":"a09c9f","exp/boat/watermelon-float":"4e92a0","exp/boat/the-whole-crew-on-deck":"927e7c","exp/boat/glow-party-on-deck":"0f0729","exp/boat/laughing-in-the-sun":"79757d","exp/boat/garlands-and-laughter":"8b7a7d","exp/boat/selfie-with-garlands":"a98774","exp/boat/golden-hour-on-deck":"c0b1a7","exp/boat/looking-out-at-the-islands":"848995","exp/boat/all-smiles-at-the-rail":"6e718a","exp/boat/come-aboard":"9f9b9e","exp/diving/suited-up-on-deck":"7e7a77","exp/diving/hi-from-the-reef":"4b7082","exp/diving/back-up-by-the-boat":"3f687a","exp/diving/clownfish-in-the-anemone":"3a5a34","exp/diving/waving-from-the-sand":"3d8cdf","exp/diving/hovering-over-the-sand":"0789cc","exp/diving/over-the-coral-garden":"0c7c9c","exp/diving/butterflyfish-on-the-reef":"219e9f","exp/diving/instructor-beside-you":"0176b9","exp/diving/down-the-line":"0564c5","exp/diving/sun-rays-and-coral":"1e7594","exp/diving/finding-your-rhythm":"037eae","exp/snorkelling/divers-below-the-reef":"145e5f","exp/snorkelling/zodiac-to-the-reef":"5c6a79","exp/snorkelling/just-under-the-surface":"246b7e","exp/snorkelling/pink-sky-snorkeller":"abadd1","exp/snorkelling/coral-and-butterflyfish":"0e3f49","exp/snorkelling/thumbs-up-underwater":"0e5576","exp/camping/long-shadows-above-the-oasis":"89795c","exp/camping/kettle-on-the-rug":"839090","exp/camping/climbing-the-big-dune":"b09b88","exp/camping/camp-at-sunset":"7a6b59","exp/camping/out-the-window":"7e899d","exp/camping/two-4x4s-ready-to-go":"8c8377","exp/camping/tea-at-the-low-table":"7191af","exp/camping/our-guide-tells-a-story":"999288","exp/camping/coffee-on-the-camp-table":"6e879e","exp/camping/chef-with-pan-and-oil":"7a93ad","exp/camping/tents-and-cars-at-dusk":"968d7e","exp/camping/tents-in-the-haze":"a69882","exp/camping/parked-below-the-cliffs":"767472","exp/camping/sunset-over-the-dunes":"887c6a","exp/camping/a-walk-at-last-light":"6c675d","exp/camping/watching-the-sun-go-down":"9c8561","exp/camping/two-friends-on-a-dune":"949081","exp/camping/four-by-four-under-the-clouds":"a29f99","exp/camping/a-4x4-on-the-sand":"7e8992","exp/camping/a-boat-by-the-lake":"818587","exp/stargazing/by-the-fire":"483328","exp/stargazing/camp-under-the-moon":"1b1714","exp/stargazing/a-tent-glowing-under-the-stars":"272626","exp/stargazing/our-4x4-under-the-stars":"272a30","exp/stargazing/more-stars-than-you-can-count":"151a24","exp/stargazing/moonrise-over-the-dune":"171713"};
const pcol=s=>{const k=String(s||'').replace(/^img\//,'').replace(/(-640|-1080)?\.(webp|mp4)$/,'');return PCOL[k]?';background-color:#'+PCOL[k]:''};
const AV=(s,sz)=>/\.webp$/.test(s||'')&&!/-(640|1080)\.webp$/.test(s)?`<source type="image/avif" srcset="${s.replace(/\.webp$/,'-640.avif')} 640w, ${s.replace(/\.webp$/,'-1080.avif')} 1080w, ${s.replace(/\.webp$/,'.avif')} 1600w" sizes="${sz||'(max-width:700px) 90vw, 50vw'}">`:'';
const SS=(s,sz)=>/\.webp$/.test(s||'')&&!/-(640|1080)\.webp$/.test(s)?` srcset="${s.replace(/\.webp$/,'-640.webp')} 640w, ${s.replace(/\.webp$/,'-1080.webp')} 1080w, ${s} 1600w" sizes="${sz||'(max-width:700px) 90vw, 50vw'}"`:'';
/* Speed (10 Dec 2026): on the first page load, the first photo loads alone at high priority; every other photo waits (src held in data-dsrc) until it has arrived, or 2.5 s at most. After that, photos load as before. */
const PH_GATE={open:false,first:0},PH_BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
function phSwap(e){const p=e.closest('picture')||e;p.querySelectorAll('[data-dsrc],[data-dsrcset]').forEach(x=>{if(x.dataset.dsrcset!=null){x.setAttribute('srcset',x.dataset.dsrcset);x.removeAttribute('data-dsrcset')}if(x.dataset.dsrc!=null){x.setAttribute('src',x.dataset.dsrc);x.removeAttribute('data-dsrc')}})}
const PH_IO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){PH_IO.unobserve(e.target);phSwap(e.target)}}),{rootMargin:'1600px 0px'}):null;/* 12 Dec 2026: start loading photos further ahead of the scroll */
function phRelease(root){(root||document).querySelectorAll('img[data-dsrc]').forEach(i=>{if(i.loading==='lazy'&&PH_IO)PH_IO.observe(i);else phSwap(i)})}
function phOpen(){if(PH_GATE.open)return;PH_GATE.open=true;phRelease()}
const ph_=(t,h,src)=>(src=src||phPick(t))&&/\.mp4$/.test(src)?`<div class="ph ph-img ph-vid" style="min-height:${h||140}px${pcol(src)}"><video src="${src}" poster="${src.replace(/\.mp4$/,'.webp')}" muted loop playsinline preload="none" data-lazyvid aria-label="${String(CAP[src]||t).replace(/"/g,'&quot;')}"></video></div>`:src?`<div class="ph ph-img" style="min-height:${h||140}px${pcol(src)}"><picture>${AV(src)}<img src="${src}"${SS(src)} alt="${String(CAP[src]||t).replace(/^(Hero|Photo|Film)[^·:]*[·:]\s*/,'').replace(/"/g,'&quot;')}" loading="${PH_EAGER-->0?(PH_GATE.open||PH_GATE.first?'eager':(PH_GATE.first=1,'eager" fetchpriority="high" data-lcp="1')):'lazy'}" decoding="async"></picture></div>`:`<div class="ph" style="min-height:${h||140}px"><span>${t}</span></div>`;
const ph=(t,h,src)=>{const x=ph_(t,h,src);if(PH_GATE.open||!/<picture>/.test(x)||/data-lcp="1"/.test(x))return x;return x.replace(/<(source|img)\b([^>]*)>/g,(m,tag,a)=>'<'+tag+a.replace(/ srcset="/,' data-dsrcset="').replace(/ src="/,' src="'+PH_BLANK+'" data-dsrc="')+'>')};
/* Real photos (Hania, 6 Dec 2026). Trip photos in order: hero, moments, gallery. */
const F_='/img/trips/fayoum-day/';
const SEAP=(dir,names,o)=>{const L=names.map(x=>'/img/trips/'+dir+'/'+x+'.webp'),c=i=>L[i%L.length];return {hero:c(0),card:c(o.card||0),mom:[0,1,2,3].map(i=>c(i+1)),gal:[0,1,2,3,4,5].map(i=>c(i))}};
const PSEA={'ras-mohamed':SEAP('ras-mohamed',['boat-on-the-reef','../sea-extra/group-on-the-top-deck','../sea-extra/dinghy-to-the-reef','../sea-extra/ready-to-dive','../sea-extra/our-captain-laughing','../sea-extra/divers-by-the-anchor','coral-table','../sea-extra/ok-sign-at-the-anchor','anthias-on-the-reef','../sea-extra/first-breath-descent','freediver-rising','../sea-extra/resting-on-the-anchor','reef-from-the-surface'],{}),'hurghada':SEAP('hurghada',['boat-under-way','../sea-extra/white-night-on-the-boat','../sea-extra/heart-glasses-on-deck','snorkeller-in-the-bubbles','../sea-extra/glow-glasses-on-deck','sergeant-fish','reef-from-the-surface'],{}),'marsa-alam':SEAP('marsa-alam',['sea-turtle','spinner-dolphins','first-dive-together','lagoon-in-the-rocks'],{})};
const PIMG={trip:{'fayoum-day':{hero:F_+'convoy-from-the-hood.webp',card:F_+'convoy-from-the-hood.webp',mom:['laughing-on-the-roof','4x4s-on-the-ridge','looking-back-at-the-cars','tea-by-the-fire'].map(x=>F_+x+'.webp'),gal:['footprints-on-the-ridge','roof-rack-break','dune-ridge','fire-torches','tea-by-the-fire','4x4s-on-the-ridge'].map(x=>F_+x+'.webp')}},dest:{lebanon:'/img/created/lebanon/04.webp','st-catherine':'/img/created/st-catherine/05.webp',greece:'/img/created/greece/02.webp',switzerland:'/img/created/alps/05.webp',aswan:'/img/trips/aswan/friends-on-the-roof.webp','white-desert':'/img/trips/black-white-desert/sunset-walk.webp',fayoum:F_+'footprints-on-the-ridge.webp','ras-mohammed':'/img/trips/ras-mohamed/boat-on-the-reef.webp',hurghada:'/img/trips/hurghada/boat-under-way.webp','marsa-alam':'/img/trips/marsa-alam/sea-turtle-wide.webp'}};
Object.assign(PIMG.trip,PSEA);{const a=x=>'/img/trips/aswan/'+x+'.webp';PIMG.trip['aswan-eid']={hero:a('blue-stairs-group'),card:a('abu-simbel-group'),mom:['sunset-heissa','peace-sign-at-philae','abu-simbel-group','blue-nubian-house'].map(a),gal:['mirror-selfie','boats-at-the-marina','philae-pylon','nubian-doorstep','wall-of-names','crocodile-sign'].map(a)};PIMG.dest.aswan=a('blue-nubian-house');PIMG.dhero={aswan:['lake-nasser-from-above','philae-columns','lunch-facing-the-nile'].map(a)};PIMG.dgalA=['high-dam-monument','botanical-island-palms','welcome-to-high-dam','friends-on-the-roof','kendaka-mural','nile-boat-canopy'].map(a)}PIMG.trip['fayoum-jan']={hero:'/img/trips/fayoum-jan/above-the-lake.webp',card:'/img/trips/fayoum-jan/handstand-on-the-dunes.webp',mom:['/img/trips/fayoum-jan/handstand-on-the-dunes.webp','/img/trips/fayoum-day/dune-ridge.webp','/img/trips/fayoum-jan/laughing-in-the-sun.webp','/img/trips/fayoum-day/tea-by-the-fire.webp'],gal:['/img/trips/fayoum-jan/first-pot.webp','/img/trips/fayoum-jan/breakfast-in-tunis.webp','/img/trips/fayoum-jan/pottery-bowl.webp','/img/trips/fayoum-jan/window-on-the-lake.webp','/img/trips/fayoum-jan/hair-in-the-wind.webp','/img/trips/fayoum-jan/above-the-lake.webp']};PIMG.trip['fayoum-day']=Object.assign({},PIMG.trip['fayoum-day'],{card:F_+'fire-torches.webp'});
const timg=(id,k,i)=>{const p=PIMG.trip[id];if(!p)return '';const v=p[k];return Array.isArray(v)?(v[i||0]||''):(v||'')};
{const S_='/img/trips/siwa/',sw=['salt-lakes','sunset-over-the-lake','garden-and-pots','palm-fibre-arch','sunflowers','life-is-sweet-sign'].map(x=>S_+x+'.webp');PIMG.trip.siwa={hero:sw[0],card:sw[0],mom:[sw[0],sw[1],sw[2],sw[3]],gal:[sw[1],sw[2],sw[3],sw[4],sw[5],sw[0]]};PIMG.dest.siwa=sw[0];PIMG.dgal={fayoum:['/img/trips/fayoum-jan/above-the-lake.webp','/img/trips/fayoum-jan/window-on-the-lake.webp','/img/trips/fayoum-jan/first-pot.webp','/img/trips/fayoum-jan/handstand-on-the-dunes.webp','/img/trips/fayoum-jan/at-the-wheel.webp','/img/trips/fayoum-jan/by-the-4x4.webp'],siwa:[sw[1],sw[0],sw[2],sw[3],sw[5],sw[4]]}}
{const DH='/img/trips/dahab/dive-camp-on-the-shore.webp',AT='/img/trips/austria/above-innsbruck.webp';PIMG.dest.dahab=DH;PIMG.dest.austria=AT;PIMG.trip.dahab=Object.assign({},PIMG.trip.dahab||{},{hero:DH,card:DH});PIMG.trip['austria-tyrol']=Object.assign({},PIMG.trip['austria-tyrol']||{},{hero:AT,card:AT});{const CC='/img/trips/austria/coffee-in-a-cone.webp',t=PIMG.trip['austria-tyrol'];t.mom=[AT,CC].concat((t.mom||[]).filter(x=>x!==AT&&x!==CC)).slice(0,Math.max(2,(t.mom||[]).length));t.gal=[CC,AT].concat((t.gal||[]).filter(x=>x!==AT&&x!==CC))}if(PIMG.trip.dahab.gal)PIMG.trip.dahab.gal=[DH].concat(PIMG.trip.dahab.gal.slice(1));if(PIMG.trip['austria-tyrol'].gal)PIMG.trip['austria-tyrol'].gal=[AT].concat(PIMG.trip['austria-tyrol'].gal.slice(1))}
PIMG.trip['white-desert']=Object.assign({},PIMG.trip['white-desert']||{},{hero:'/img/trips/white-desert/silhouettes-at-sunset.webp',card:'/img/trips/white-desert/a-kick-on-the-chalk.webp',mom:['/img/trips/white-desert/a-kick-on-the-chalk.webp','/img/trips/white-desert/stars-over-camp.webp','/img/trips/white-desert/silhouettes-at-sunset.webp']});PIMG.dest['white-desert']='/img/trips/white-desert/silhouettes-at-sunset.webp';PIMG.dhero=PIMG.dhero||{};PIMG.dhero['white-desert']=['/img/trips/white-desert/silhouettes-at-sunset.webp','/img/trips/white-desert/a-kick-on-the-chalk.webp','/img/trips/white-desert/stars-over-camp.webp'];PIMG.dhero.fayoum=['/img/trips/fayoum-lake/boat-in-the-reeds.webp','/img/trips/fayoum-lake/on-the-4x4-roof.webp','/img/trips/fayoum-lake/reeds-in-the-wind.webp'];if(PIMG.dgal&&PIMG.dgalA)PIMG.dgal.aswan=PIMG.dgalA;const dimg=id=>PIMG.dest[id]||'';

/* ---------- Booking rules (the four open decisions) ---------- */
const RULES={
 avail:{label:'01 Availability',opts:[['live','Live availability'],['request','Request to book'],['hybrid','Hybrid']]},
 pay:{label:'02 Payment',opts:[['full','Full payment'],['deposit','Deposit, balance later'],['both','Both, by trip']]},
 prop:{label:'03 Custom proposals',opts:[['link','Proposal + payment link'],['call','We call first'],['both','Both, by enquiry']]},
 cur:{label:'04 Currency',opts:[['egp','EGP only'],['multi','EGP + USD/EUR']]}
};

/* ---------- Data ---------- */
const ORDER=['sand','sea','summit','snow'];
const WORLDS={
  sand:{name:'Sand',line:"Fayoum, Siwa, the White Desert and beyond. Sandboarding, springs, campfires and very clear skies.",short:"Dunes, oases and nights that go quiet."},
  sea:{name:'Sea',line:"The Red Sea from the deck of a boat. Island hopping, snorkelling and, if you'd like, your first dive.",short:"Boats, reefs and islands you can swim to."},
  summit:{name:'Summit',line:"Sinai's peaks with local Bedouin guides. Steady climbs, early starts and views that are worth both.",short:"Early starts, steady climbs, wide views."},
  snow:{name:'Snow',line:"Lebanon's cedars and slopes, and the Alps of Switzerland and Austria. Snowshoes, fondue, fireplaces and very good hot chocolate.",short:"Slopes, cedars and warm cabins."}
};
const DESTS=[
 {id:'fayoum',n:'Fayoum',w:'sand',l:'Dunes, a lake and a pottery village, two hours from Cairo.'},
 {id:'aswan',n:'Aswan',w:'sand',l:'The Nile at its slowest, Nubian villages in colour, and desert right up to the water.'},
 {id:'siwa',n:'Siwa',w:'sand',l:'Springs, salt lakes and an old mud-brick town on the edge of the Great Sand Sea.'},
 {id:'white-desert',n:'White Desert',w:'sand',l:'Chalk rocks that turn silver at night, and a camp under the stars.'},
 {id:'ras-mohammed',n:'Ras Mohammed',w:'sea',l:"One of the Red Sea's oldest protected reefs, seen from a boat."},
 {id:'dahab',n:'Dahab',w:'sea',l:'A slow bay town where the reef starts a few steps from the shore.'},
 {id:'hurghada',n:'Hurghada',w:'sea',l:'Island hopping and long days on the water.'},
 {id:'marsa-alam',n:'Marsa Alam',w:'sea',l:'Quieter reefs further south, for your first proper dive.'},
 {id:'st-catherine',n:'St Catherine & Mount Sinai',w:'summit',l:"Egypt's highest peaks, climbed with Bedouin guides."},
 {id:'lebanon',n:'Lebanon & Faraya',w:'snow',l:'Snow under the cedars, an hour from the sea. Our nearest snow.'},
 {id:'switzerland',n:'Switzerland · The Alps',w:'snow',l:'Big peaks, villages and fondue. A trip we have run before.'},
 {id:'austria',n:'Austria · Tyrol',w:'snow',l:'Slopes, wooden chalets and warm evenings. A trip we have run before.'},
 {id:'greece',n:'Greece · The islands',w:'sea',l:'Island hopping across clear water. A trip we have run before.'}
];
const EXPINFO={
 diving:['Slow breathing, bright fish, total quiet.',3,['The first breath underwater','A turtle drifting past','Tea on deck after'],'Never tried? An instructor stays right beside you.'],
 snorkelling:['Face in the water, fish everywhere.',1,['Floating over the reef','Spotting a clownfish','Jumping in off the boat'],'If you can swim, you can do this.'],
 boat:['Sun, music, and jumping off the top deck.',1,['The top deck jump','Lunch between two islands','Sunset on the way back'],'Nothing to learn. Just show up.'],
 sandboarding:['Like snowboarding, but warm, and you laugh more.',2,['Your first wobbly run','Everyone falling over','The climb back up'],'Everybody falls. That is the point.'],
 camping:['A fire, a sky full of stars, no signal.',2,['Dinner on the fire','Sleeping under the stars','Tea at sunrise'],'We bring the tents and the beds.'],
 hiking:['Steady steps, big views, legs you are proud of.',4,['Torchlight at 2 am','Tea at the halfway hut','Sunrise at the top'],'Go at your own pace. A guide stays at the back.'],
 stargazing:['Lie back. Look up. Go quiet.',1,['Torches off','The Milky Way, properly','A guide naming the stars'],'Bring a warm layer.'],
 culture:['Old streets, warm bread, people with stories.',1,['Feteer from a clay oven','A workshop older than your grandparents','Tea with a host'],'Come hungry.'],
 snow:['Fresh snow, warm layers, hot chocolate after.',3,['The first run of the day','Chalet dinners','Snow under the cedars'],'Lessons and gear are sorted for you.'],
};
const PACK={sea:['Swimsuit and a towel','Reef-safe sunscreen','A hat and sunglasses','A light layer for the boat','Your ID','Motion sickness tablets, just in case'],
 sand:['Closed shoes you do not mind filling with sand','A warm layer for the night','A scarf for wind and sun','A torch or headlamp','Your ID','A power bank'],
 summit:['Proper walking shoes','Warm layers, gloves and a hat','A headlamp','A small backpack and water','Your ID','Snacks for the climb'],
 snow:['Warm layers, not one thick one','Waterproof boots','Gloves and a hat','Sunglasses, snow is bright','Your passport for trips abroad','A flask for hot drinks']};
const CLIM={sea:['Warm and sunny','Sea 22 to 28°C'],sand:['Hot days, cold nights','Dry desert air'],summit:['Cold before sunrise','Thin mountain air'],snow:['Cold and bright','Snow from December to March']};
const MON=['J','F','M','A','M','J','J','A','S','O','N','D'];
const DINFO={
 fayoum:{best:[9,10,11,0,1,2,3],bestWhy:'Cool mornings for the dunes. Summer is too hot by 10 am.',local:['Am Fares','Bedouin host, Fayoum · with us since 2011','The desert is generous with people who slow down. Sit, drink your tea, then we go.'],g:4,so:5,gs:'An easy first trip on your own: one day, a friendly bus, home by night.',
  pros:['Two hours from Cairo, back the same night','Sandboarding, a lake and a pottery village in one day','Gentle enough for a first trip'],cons:['An early start, around 6 am','Busy on Fridays in winter','Very little shade on the dunes'],
  learn:['How to stand up on a sandboard, and fall well','How a pot is thrown, with your own hands on the clay','Why there are whale fossils in a desert'],loved:[['Sandboarding at Wadi El Rayan',88],['Lunch by the lake',81],['The pottery studios',74]],n:[2140,96,95,2018]},
 aswan:{best:[10,11,0,1,2,3],bestWhy:'Warm, dry winter days. Summer is far too hot.',local:['Our Nubian host','West Aswan','Eat first, then talk. The Nile is not going anywhere.'],g:4,so:4,gs:'A good long weekend to join on your own: boat days and long dinners are made for a group.',
  pros:['Philae and Abu Simbel in one long weekend','Painted Nubian villages, by boat on the Nile','Easy pace, warm in winter'],cons:['A long trip: an overnight train or a flight','Busy over Eid','Hot by midday, even in March'],
  learn:['A few words of Nubian','How the High Dam changed the river','How Philae was moved, stone by stone, to its island'],loved:[['Sunset on Heissa Island',90],['The Nubian village',87],['Abu Simbel',85]],n:[0,0,0,2027]},
 siwa:{best:[9,10,11,1,2,3],bestWhy:'Warm days, cool nights. The date harvest is in October.',local:['Youssef','Siwan guide, born in Shali','Do not rush here. Siwa only shows itself to people who sit down.'],g:5,so:4,gs:'Best shared: the drive is long and the evenings are made for a group around a fire.',
  pros:['Salt lakes you float in without trying','A culture and language of its own','Proper quiet, and very dark skies'],cons:['A long road: about nine hours each way','Simple rooms, patchy signal','Not a trip to squeeze into two days'],
  learn:['A few words of Siwi','How dates and olives shaped an oasis','How to read the stars with a Bedouin guide'],loved:[['Floating in the salt lake',93],['Sunset at Fatnas island',86],['Dinner in the dunes',82]],n:[860,41,97,2019]},
 'white-desert':{best:[9,10,11,0,1,2],bestWhy:'Nights are cold but clear. Moonless weekends are the best for stars.',local:['Hamada','Bedouin camp host','The desert is not empty. You just have to switch your torch off.'],g:5,so:4,gs:'Come with friends or come alone: by the second tea around the fire it is one group.',
  pros:['A landscape like nowhere else in Egypt','The clearest night sky you will see','One night is enough to feel far away'],cons:['Camping: no showers, a shared tent or the open sky','Cold after dark in winter','A lot of time in the car'],
  learn:['How chalk and wind made the rock shapes','How to set up a Bedouin camp','How to find north without a phone'],loved:[['Sleeping under the stars',95],['Dinner cooked on the fire',89],['Sunrise over the chalk rocks',84]],n:[1320,58,98,2018]},
 'ras-mohammed':{best:[2,3,4,8,9,10],bestWhy:'Calm water and warm sea. Winter is windier on the boat.',local:['Captain Hany','Boat captain, 20 years on this reef','If you see a turtle, do not chase it. Wait. It will come and look at you.'],g:5,so:5,gs:'Works either way. On a boat everyone ends up sharing the same deck and the same lunch.',
  pros:['One of the Red Sea’s best reefs','You only need to be able to swim','Everything happens from the boat'],cons:['A very early drive from Cairo','Can be choppy on windy days','Other boats at the popular spots'],
  learn:['How to snorkel properly, and equalise','Which fish are which','Why this reef has been protected since 1983'],loved:[['Jumping off the top deck',91],['The second snorkel stop',87],['Lunch on the boat',79]],n:[3050,124,96,2017]},
 dahab:{best:[2,3,4,9,10],bestWhy:'Warm enough to swim, cool enough to sleep. Easter and October are perfect.',local:['Salma','Dive instructor and Dahab local','People come for a weekend and call me a year later to ask about rent.'],g:4,so:5,gs:'The easiest place in Egypt to arrive alone. The whole town is set up for it.',
  pros:['The reef starts a few steps from the shore','A slow, friendly town','Sea and mountains in one weekend'],cons:['A long overnight drive','Windy some weeks','It is hard to leave'],
  learn:['A first try at freediving or diving','How Bedouin tea is really made','How to do nothing, properly'],loved:[['The Blue Hole snorkel',90],['Dinner on cushions by the water',88],['The canyon walk',72]],n:[2480,102,97,2017]},
 hurghada:{best:[3,4,5,8,9,10],bestWhy:'Long sunny days on the water. July and August are hot but the sea fixes that.',local:['Captain Mido','Island-hopping captain','I know where the dolphins have breakfast. I am not telling you until we are there.'],g:5,so:3,gs:'Better with your people: it is a boat, music and island days kind of trip.',
  pros:['Easy to reach, even by air','Islands with soft sand and clear water','Great for celebrations'],cons:['A busy resort town on land','Popular islands get crowded','Less wild than the south'],
  learn:['How to snorkel from a boat','A little about reading the wind','How to cook fish the way the crew does'],loved:[['Swimming off Giftun island',89],['Sunset on the top deck',85],['Dolphins on the way out',68]],n:[1960,77,94,2018]},
 'marsa-alam':{best:[3,4,5,9,10],bestWhy:'Calm, warm water for a first dive. Winter mornings are chilly.',local:['Mostafa','Dive guide, grew up on this coast','Everybody is nervous for the first breath. Then nobody wants to come up.'],g:4,so:5,gs:'Lovely on your own: a first dive is something you share with whoever is next to you.',
  pros:['Quiet reefs with turtles and sometimes dugongs','Patient instructors for first-timers','Far fewer boats'],cons:['The longest drive on our list','Very little to do after dark','Diving costs more than snorkelling'],
  learn:['Your first real dive, step by step','How to stay calm and breathe slowly','How to spot a turtle before anyone else'],loved:[['The first breath underwater',94],['Turtles at Abu Dabbab',90],['Stars from the camp',77]],n:[740,36,98,2020]},
 'st-catherine':{best:[2,3,4,8,9,10],bestWhy:'Clear and cool. In winter the summit can be below zero, sometimes with snow.',local:['Mousa','Jebeliya Bedouin mountain guide','Walk slowly. The mountain has been here a long time, it will wait for you.'],g:5,so:4,gs:'Better as a group: you set off at 2 am, and it helps to have people to climb with.',
  pros:['Sunrise from the top of Sinai','Guided by the Bedouin who live here','A real sense of having earned it'],cons:['You start at 2 am','Cold and steep near the top','Sore legs the next day'],
  learn:['How to pace a climb','The story of the monastery and its library','Which mountain herbs go in the tea'],loved:[['Sunrise at the summit',97],['Tea at the hut halfway up',83],['Breakfast in the Bedouin garden',80]],n:[1680,71,96,2018]},
 'lebanon':{best:[11,0,1,2],bestWhy:'Snow is most reliable from late December to early March.',local:['Rima','Mountain guide from Faraya','Come for the snow, stay for the soup. Someone in the village always has a pot on.'],g:5,so:4,gs:'Great with friends: cabins, snowball fights and long dinners.',
  pros:['Snow within a short flight','Cedar forests under snow','Warm villages and very good food'],cons:['Snow depends on the winter','Cold mornings','Check travel advice before booking'],
  learn:['How to walk on snow in snowshoes','Why the cedar is on the flag','How to build a fire that lasts'],loved:[['Snowshoeing through the cedars',91],['Soup in a mountain cabin',87],['The first snowfall of the trip',80]],n:[180,24,96,2025]},
 'switzerland':{best:[11,0,1,2],bestWhy:'Deep snow and clear days from January to March.',local:['Anna','Alpine guide','Slow down. The mountain is not going anywhere, and neither is the fondue.'],g:5,so:3,gs:'A trip for a group: shared chalets and shared meals.',
  pros:['Real Alpine peaks','Trains that go almost anywhere','Fondue in the snow'],cons:['The most expensive trip we run','Needs a passport and visa checks','Long travel day'],
  learn:['How to read a trail map in the Alps','How fondue is really eaten','How to layer for a day in the cold'],loved:[['The train ride up',93],['A chalet with a view',89],['Fondue after the last run',85]],n:[96,32,94,2023]},
 'austria':{best:[11,0,1,2],bestWhy:'Powder season runs from January to March.',local:['Lukas','Ski host in Tyrol','Take the long way down. The views are better, and so is the cocoa.'],g:5,so:3,gs:'Easy to enjoy in a group, whatever your level.',
  pros:['Friendly villages and wooden chalets','Slopes for every level','Warm evenings after cold days'],cons:['Needs a passport and visa checks','Early starts for the best snow','Cold hands, warm hearts'],
  learn:['How to ride a chairlift without panic','A few words of Austrian German','How to stay warm all day'],loved:[['The first run of the day',90],['Chalet dinners',88],['The village at night',84]],n:[84,30,95,2024]},
 'greece':{best:[4,5,8,9],bestWhy:'Warm sea and fewer crowds in May, June, September and October.',local:['Eleni','Skipper, born on the island','Drop anchor wherever it looks good. It almost always is.'],g:5,so:4,gs:'Perfect for a group on one boat.',
  pros:['Warm, clear water','A new island every day','Long lunches by the sea'],cons:['A flight and a ferry','Needs a passport and visa checks','Busy in August'],
  learn:['How to read the wind from a boat','How to order lunch in Greek','How to swim off a boat safely'],loved:[['Swimming off the boat',94],['A tavern lunch by the harbour',88],['Sunset from the deck',86]],n:[110,28,96,2024]}
};
const EXPIMG={hiking:'/img/created/st-catherine/05.webp',snow:'/img/created/lebanon/03.webp',diving:'/img/trips/marsa-alam/first-dive-together.webp',snorkelling:'/img/exp/snorkelling/thumbs-up-underwater.webp',boat:'/img/trips/ras-mohamed/boat-on-the-reef.webp',camping:'/img/trips/fayoum-day/fire-torches.webp',culture:'/img/trips/fayoum-day/tea-by-the-fire.webp',sandboarding:'/img/trips/fayoum/sandboarding.webp',stargazing:'/img/exp/stargazing/a-tent-glowing-under-the-stars.webp'};
const EXPS=[['diving','Diving'],['snorkelling','Snorkelling'],['boat','Boat days'],['sandboarding','Sandboarding'],['camping','Camping'],['hiking','Hiking'],['stargazing','Stargazing'],['culture','Culture & food'],['snow','Snow & skiing']];
const KINDS=[['day','Day trips','Back in Cairo by night.'],['weekend','Weekends','Two or three days, leaving Thursday.'],['long','Longer trips','Four days or more.'],['abroad','Abroad','Coming soon.']];
const LEVELS=['','Gentle','Easy going','Active','Challenging','Demanding'];
/* 8 Dec 2026: no 1-to-5 ratings anywhere. Pace is said in plain words, only where it helps you choose. */
const PACE=['','Relaxed. No fitness needed.','Easy going. A little walking.','Active. Time on your feet or in the water.','A proper effort. Early starts and steady climbs.','Big days. Long climbs, so good fitness helps.'];
const MET=['Effort','Early starts','Time in water','Comfort'];
const TRATE={'lebanon-cedars':[2,3,3,1],'switzerland-alps':[3,4,4,2],'austria-tyrol':[3,4,4,2],'greece-islands':[1,2,4,1],'ras-mohamed':[2,3,3,1],'dahab':[2,3,3,1],'marsa-alam':[3,4,3,2],'hurghada':[1,2,4,1],'fayoum-day':[3,3,3,1],'fayoum-jan':[3,3,3,1],'aswan-eid':[2,3,2,3],'white-desert':[2,4,2,2],'siwa':[2,4,3,1],'sinai-sunrise':[4,4,2,3],'st-catherine':[5,5,2,4]};
const RLAB=['Physical effort','Adventure level','Comfort level','Experience required'];
const RTAG=['','Beginner friendly','Beginner friendly','Some experience helps','For returning explorers','For seasoned explorers'];
function expNeed(t){const e=TRATE[t.id][3],W=WORLDS[t.w].name,wb=n=>`<span class="bdg">${sym(t.w,18)}${n>1?n+' × ':''}${W} badge</span>`,ab=`<span class="bdg"><i>▲</i>Adventure</span>`;
  if(e<=2)return {need:'',line:e===1?'No badge needed. This can be your very first Hajeela trip.':'No badge needed. Good if you have been on any group trip before.'};
  if(e===3)return {need:wb(1),line:`One ${W} badge helps: any ${W} trip with us earns it.`};
  if(e===4)return {need:wb(1)+ab,line:`Best after one ${W} trip and one Adventure trip with us.`};
  return {need:wb(2)+ab,line:`Best after two ${W} trips and one Adventure trip with us.`}}
function rateBlock(t){const r=TRATE[t.id],x=expNeed(t),first=TRIPS.filter(o=>o.w===t.w&&o.id!==t.id&&TRATE[o.id][3]<=2).sort((a,b)=>TRATE[a.id][3]-TRATE[b.id][3])[0];
  return `<div class="rate"><div class="row between"><span class="eyebrow">What you're signing up for</span><span class="pill">${RTAG[r[3]]}</span></div>
  ${r.map((v,i)=>`<div class="meter" style="grid-template-columns:150px 1fr 44px"><span>${RLAB[i]}</span><span class="bar"><i style="width:${v*20}%"></i></span><span class="mono" style="white-space:nowrap">${v} / 5</span></div>`).join('')}
  <div style="display:grid;gap:8px;border-top:1px solid var(--line-2);padding-top:12px"><span class="mono muted">Experience, in Hajeela badges</span>
  ${x.need?`<div class="rq"><span class="small muted">Good to have</span>${x.need}</div>`:''}
  <div class="rq"><span class="small muted">You collect</span>${badgesOf(t)}</div>
  <p class="small muted" style="margin:0">${x.line}${x.need?' No badge yet? Message us and we will talk it through'+(first?', or start here:':'.'):''}</p>
  ${x.need&&first?`<div><a href="#trip-${first.id}" class="bl btn sm" data-go="trip-${first.id}">${first.t}</a></div>`:''}</div>
  <span class="mono muted" style="font-size:.66rem">Illustrative scoring. Real ratings are set per trip against clear criteria.</span></div>`}
const D=(d,left,few)=>({d,left,few:!!few});
const TRIPS=[
 {id:'ras-mohamed',w:'sea',dest:'ras-mohammed',b:'Classic',t:'Ras Mohammed island hopping',kind:'weekend',dur:3,lvl:3,m:[2,3,5,2],price:7900,av:'live',dep:true,exps:['snorkelling','diving','boat'],dates:[D('2026-12-03',6),D('2026-12-17',0),D('2027-01-07',11)],mo:['Dec','Jan']},
 {id:'dahab',w:'sea',dest:'dahab',b:'Classic',t:'Dahab reef & desert weekend',kind:'weekend',dur:3,lvl:2,m:[2,2,4,2],price:6900,av:'live',dep:true,exps:['snorkelling','diving','camping'],dates:[D('2026-12-10',9),D('2027-01-14',14)],mo:['Dec','Jan']},
 {id:'marsa-alam',w:'sea',dest:'marsa-alam',b:'Adventurer',t:'Marsa Alam first-dive weekend',kind:'weekend',dur:4,lvl:4,m:[3,4,5,2],price:9500,av:'request',dep:true,exps:['diving','boat'],dates:[D('2026-12-09',null),D('2027-01-13',null)],mo:['Dec','Jan']},
 {id:'hurghada',w:'sea',dest:'hurghada',b:'Classic',t:'Hurghada boat weekend',kind:'weekend',dur:3,lvl:2,m:[1,2,4,1],price:6400,av:'live',dep:false,exps:['boat','snorkelling'],dates:[D('2026-12-10',4),D('2027-01-28',16)],mo:['Dec','Jan']},
 {id:'fayoum-day',w:'sand',dest:'fayoum',b:'Classic',t:'New Year\'s Bedouin party in Fayoum',kind:'weekend',dur:2,lvl:2,m:[3,3,0,1],price:null,durLabel:'1 or 2 nights',optQ:'How long do you want to stay?',opts:[['Back to Cairo after the countdown',null],['One night at camp in the desert, back Fri 1 Jan',null],['Two nights in Tunis Village, back Sat 2 Jan',null]],av:'live',dep:false,exps:['sandboarding','stargazing','camping','culture'],dates:[D('2026-12-31',20,1)],mo:['Dec']},
 {id:'fayoum-jan',w:'sand',dest:'fayoum',b:'Classic',t:'Fayoum day trip',kind:'day',dur:1,lvl:2,m:[3,3,0,1],price:3300,av:'live',dep:false,exps:['sandboarding','stargazing','culture'],dates:[D('2027-01-08',22),D('2027-01-29',25)],mo:['Jan']},
 {id:'aswan-eid',w:'sand',dest:'aswan',b:'Classic',t:'Eid in Aswan',kind:'long',dur:4,lvl:2,m:[2,3,2,3],price:18900,av:'live',dep:false,exps:['boat','culture'],dates:[D('2027-03-10',11)],mo:['Mar']},
 {id:'white-desert',w:'sand',dest:'white-desert',b:'Uncharted',t:'White Desert camp night',kind:'weekend',dur:2,lvl:3,m:[2,3,0,4],price:4200,av:'request',dep:false,exps:['camping','stargazing'],dates:[D('2026-12-03',null),D('2027-01-07',null)],mo:['Dec','Jan']},
 {id:'siwa',w:'sand',dest:'siwa',b:'Uncharted',t:'Siwa, four slow days',kind:'long',dur:4,lvl:2,m:[2,2,2,2],price:8200,av:'request',dep:true,exps:['culture','camping'],dates:[D('2027-01-28',null),D('2027-03-09',null)],mo:['Jan','Mar']},
 {id:'sinai-sunrise',w:'summit',dest:'st-catherine',b:'Adventurer',t:'Mount Sinai sunrise climb',kind:'weekend',dur:3,lvl:4,m:[4,5,0,3],price:5600,av:'live',dep:true,exps:['hiking','stargazing'],dates:[D('2026-12-10',7),D('2027-04-22',18)],mo:['Dec','Apr']},
 {id:'st-catherine',w:'summit',dest:'st-catherine',b:'Adventurer',t:'St Catherine three-peak trek',kind:'long',dur:4,lvl:5,m:[5,5,0,4],price:8800,av:'request',dep:true,exps:['hiking','camping'],dates:[D('2027-01-07',null),D('2027-05-14',null)],mo:['Jan','May']},
 {id:'lebanon-cedars',w:'snow',dest:'lebanon',b:'Snow chaser',t:'Lebanon snow weekend',kind:'long',dur:4,lvl:2,m:[2,3,2,1],price:14500,av:'live',dep:true,exps:['snow','hiking'],dates:[D('2027-01-28',12),D('2027-03-10',20)],mo:['Jan','Mar']},
 {id:'switzerland-alps',w:'snow',dest:'switzerland',b:'Snow chaser',t:'The Swiss Alps',kind:'long',dur:7,lvl:3,m:[3,4,3,3],price:68000,av:'request',dep:true,exps:['snow','hiking'],dates:[D('2027-02-06',null)],mo:['Feb']},
 {id:'austria-tyrol',w:'snow',dest:'austria',b:'Snow chaser',t:'Tyrol, Austria',kind:'long',dur:6,lvl:3,m:[3,4,3,3],price:59000,av:'request',dep:true,exps:['snow'],dates:[D('2027-02-20',null)],mo:['Feb']},
 {id:'greece-islands',w:'sea',dest:'greece',b:'Classic',t:'Greek islands by boat',kind:'long',dur:6,lvl:1,m:[1,2,4,1],price:46000,av:'request',dep:true,exps:['boat','snorkelling'],dates:[D('2027-05-16',null)],mo:['May']}
];
const _MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],_DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
/* B2 (10 Dec 2026): today is the real date in Cairo, never a hard-coded one. Past departures are dropped once, here, so every list uses the same dates. */
function cairoToday(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
const TODAY_K=+cairoToday().replace(/-/g,'');
/* B3 (10 Dec 2026): dates in the data are full ISO dates (YYYY-MM-DD), so the year is never guessed. x.iso is the date, x.s the short label ('Thu 3 Dec'), x.d the label with the end day, in the same format as before ('Thu 3 to Sat 5 Dec'). */
TRIPS.forEach(t=>t.dates.forEach(x=>{x.iso=x.d;const p=x.iso.split('-').map(Number),st=new Date(p[0],p[1]-1,p[2],12),ty=+cairoToday().slice(0,4);x.y=p[0];x.k=p[0]*10000+p[1]*100+p[2];x.s=_DN[st.getDay()]+' '+p[2]+' '+_MN[p[1]-1];x.d=x.s;if(t.dur>1){const e=new Date(p[0],p[1]-1,p[2]+t.dur-1,12);x.d=_DN[st.getDay()]+' '+p[2]+(e.getMonth()===p[1]-1?'':' '+_MN[p[1]-1])+' to '+_DN[e.getDay()]+' '+e.getDate()+' '+_MN[e.getMonth()]}if(t.durLabel)x.d=x.s}));
TRIPS.forEach(t=>{t.dates=t.dates.filter(x=>x.k>=TODAY_K)});

const TRIPX={'fayoum-jan':{
  pop:['Sandboarding at sunset','A 4x4 safari through the desert','Dinner, a bonfire and the stars'],
  incl:[['Transport','From Cairo and back'],['Tickets','National park entry'],['4x4 safari','Through the desert'],['Sandboarding','On the dunes at sunset'],['Camping gear','For the evening in the desert'],['Meals','Breakfast and dinner'],['Host','With you the whole trip']],
  notIncl:'Pottery and pocket money',
  exp:[['Morning','We leave Cairo at 8 am. Breakfast at 11 in Tunis Village, and pottery if you would like to try the wheel (not included in the price).','/img/trips/fayoum/breakfast-table.webp'],
    ['Afternoon','The Fayoum lakes, then a 4x4 safari into the desert. Sandboarding as the sun goes down.','/img/trips/fayoum/sandboarding.webp'],
    ['Evening','Dinner in the desert, a bonfire with marshmallows, and the stars. Then back to Cairo.','/img/trips/fayoum-day/tea-by-the-fire.webp']]},
'fayoum-day':{
  pop:['Sandboarding at sunset','A Bedouin party at midnight','Home after midnight, or stay 1 or 2 nights'],
  stay:'Your choice: back to Cairo after the countdown, one night at camp in the desert, or two nights in Tunis Village.',nights:null,
  add:[['An hour on a quad bike',600],['Your pot fired and delivered',250]],
  exp:[['Thu 31 Dec · Morning','We leave Cairo at 8 am. Breakfast at 11 in Tunis Village, and pottery if you would like to try the wheel.','/img/trips/fayoum/my-first-pot.webp'],
    ['Thu 31 Dec · Afternoon','The Fayoum lakes, then 4x4s out into the desert. Sandboarding as the sun goes down.','/img/trips/fayoum-day/4x4s-on-the-ridge.webp'],
    ['Thu 31 Dec · Night','Dinner in the desert, a bonfire with marshmallows, and the stars. Then a Bedouin party in the desert to count down to midnight together. After the countdown, the same-night group heads back to Cairo. Everyone else sleeps at camp in the desert or in Tunis Village.','/img/trips/fayoum-day/fire-torches.webp'],
    ['Fri 1 Jan · Morning','The first sunrise of the year and breakfast. The camp group heads back to Cairo at 11 am. Staying two nights? You stay on in Tunis Village until Sat 2 Jan, and we send the plan for those days with your quote.','/img/trips/fayoum/breakfast-table.webp']]},
'aswan-eid':{
  pop:['Philae Temple, with an optional kayak around the island','The temples of Ramses II and Queen Nefertari at Abu Simbel','The Nubian village, by boat on the Nile'],
  stay:'Three nights in a hotel in Aswan.',
  incl:[['Stay','Three nights in a hotel in Aswan'],['Breakfast','Every morning'],['All the trips','Philae, the High Dam, Abu Simbel, Heissa Island and the Nile boat to the Nubian village'],['Host','With you the whole trip']],
  notIncl:'Transport to and from Aswan, lunch and dinner, pocket money',
  priceNote:'Includes your stay, breakfast and all the trips. Transport to Aswan and other meals are not included.',
  transport:'Meet at Aswan train station',nights:'3 nights',noExpect:true,
  exp:[['Day 1 · Philae Temple','We meet you at the train station and head to the hotel to check in and rest. In the afternoon, Philae Temple, one of the most famous sights in Aswan. Optional: an hour by kayak around the old and new Philae temples. The evening is yours.','/img/trips/aswan/into-the-temple.webp'],
    ['Day 2 · The High Dam and the old city','The High Dam, the Egyptian-Russian Friendship Monument for the view, the Nubian Museum, and the Unfinished Obelisk. Then a walk through Aswan market and lunch at El Dokka. An early night before Abu Simbel.','/img/trips/aswan/lotus-ring.webp'],
    ['Day 3 · Abu Simbel and Heissa Island','An early start to Abu Simbel and the great temples of Ramses II and Queen Nefertari. Back to the hotel to rest, then out to Heissa Island, home to one of the oldest Nubian villages, for sunset.','/img/trips/aswan/abu-simbel-group.webp'],
    ['Day 4 · The Nile and Nubia','A day on the Nile by boat: the gardens of Botanical Island, the Tombs of the Nobles, and the colourful Nubian village. Then home, with Aswan still on your mind.','/img/trips/aswan/nile-boat-canopy.webp']]}};
Object.assign(TRIPX,{"greece-islands": {"one": "Six days in the Greek islands in late spring: warm, clear water, swims in quiet coves, island villages and long sunsets over the Aegean.", "pop": ["Ios, written on the old lanes", "Island lanes and a terrace lunch together", "Sunset over the Aegean"], "exp": [["Day 1 · Athens", "Fly in from Cairo and meet the group in Athens. A first dinner together and an early night.", "/img/memories/people/athens-at-sunset.webp"], ["Day 2 · Out to the islands", "The ferry out to the islands, check in, and the first swim of the trip.", "/img/created/greece/02.webp"], ["Day 3 · Coves and swims", "A day around the island: quiet coves, long swims and lunch by the water.", "/img/created/greece/06.webp"], ["Day 4 · Island time", "A free morning, then a walk through the old village and up for the view.", "/img/created/greece/03.webp"], ["Day 5 · Beaches and a last sunset", "A beach day, then everyone together for sunset and a long last dinner.", "/img/created/greece/05.webp"], ["Day 6 · Home", "A slow breakfast, then back to Athens and the flight home.", "/img/created/greece/07.webp"]], "learn": ["A few words of Greek for the taverna", "How to read a ferry timetable", "Which island you'll want to come back to"], "buy": ["Olive oil and honey from a village shop", "Handmade leather sandals", "This trip's Hajeela pin, to start your collection"], "stay": "Five nights in Athens and small island guesthouses, shared twin rooms. Private rooms on request.", "transport": "Flights and ferries, confirmed with your quote", "pocket": [["Coffee and snacks", 0], ["Souvenirs", 0], ["Tips", 0]]}, "switzerland-alps": {"one": "A week in the Swiss Alps in February: old towns by the lakes, mountain trains, fresh snow and warm chalets, with time on the slopes for every level.", "pop": ["Fresh snow up high", "Old towns by the lakes", "Old town lanes lit up at night"], "exp": [["Day 1 · Arrive", "Fly in from Cairo, take the train to the old town by the lake, and a first walk together.", "/img/created/alps/03.webp"], ["Day 2 · Up into the snow", "A mountain train up into the snow, the first view of the peaks, and an easy first day.", "/img/exp/snow/on-top-of-the-ridge.webp"], ["Day 3 · On the slopes", "Ski or snowboard lessons for beginners, open slopes for everyone else, hot chocolate at the top.", "/img/exp/snow/the-slope-below-the-peak.webp"], ["Day 4 · Snow day", "Sledging, snowshoes or a winter walk, then fondue in a mountain restaurant.", "/img/exp/snow/sitting-in-fresh-snow.webp"], ["Day 5 · Lakes and old towns", "Back down to the lakes for an old town, a boat ride or a museum, at your own pace.", "/img/created/alps/05.webp"], ["Day 6 · A last day up high", "One last day in the mountains, and a farewell dinner together.", "/img/exp/snow/three-friends-at-sunset.webp"], ["Day 7 · Home", "Breakfast, the train to the airport, and the flight home.", "/img/created/alps/01.webp"]], "learn": ["How to layer for a full day in the snow", "How to stop on skis, or at least try", "How Swiss trains run to the minute"], "buy": ["Swiss chocolate for everyone at home", "Wool socks you will not want to take off", "A Hajeela Snow pin"], "stay": "Six nights in small hotels and mountain chalets, shared rooms or private.", "transport": "Flights and trains, confirmed with your quote"}, "austria-tyrol": {"one": "Six days in Tyrol: Innsbruck below the peaks, a cable car into the snow, slopes for beginners and pros, and warm evenings in mountain huts.", "pop": ["Coffee in a cone, old town", "Ski school for first-timers", "Innsbruck from the cable car"], "exp": [["Day 1 · Innsbruck", "Fly in from Cairo, check in, and walk the old town together.", "/img/trips/austria/coffee-in-a-cone.webp"], ["Day 2 · Up the mountain", "The cable car up above the city for the first snow and the big view.", "/img/trips/austria/above-innsbruck.webp"], ["Day 3 · On the slopes", "Ski or snowboard school for beginners, open runs for everyone else.", "/img/exp/snow/the-slope-below-the-peak.webp"], ["Day 4 · Snow day", "Sledging, a winter walk or more time on the slopes, then dinner in a mountain hut.", "/img/exp/snow/sitting-in-fresh-snow.webp"], ["Day 5 · Up high at dusk", "A last afternoon up high to watch the peaks turn blue, and a farewell dinner.", "/img/exp/snow/jagged-peaks-at-dusk.webp"], ["Day 6 · Home", "Breakfast and the flight home.", "/img/exp/snow/walking-into-the-blue-hour.webp"]], "learn": ["How to layer for a full day in the snow", "How to stop on skis, or at least try", "A few words of German for the mountain hut"], "buy": ["Tyrolean cheese and speck", "Wool socks you will not want to take off", "A Hajeela Snow pin"], "stay": "Five nights in a hotel in Innsbruck, shared rooms or private.", "transport": "Flights and transfers, confirmed with your quote"}, "lebanon-cedars": {"exp": [["Day 1 · Into the mountains", "Fly in from Cairo, drive up to the mountains and settle into the cabin.", "/img/created/lebanon/04.webp"], ["Day 2 · The cedars", "Snowshoe through the cedars with a local guide, soup at the top.", "/img/exp/snow/the-flag-and-the-ski-lift.webp"], ["Day 3 · Faraya slopes", "A day on the slopes in Faraya: lessons for first-timers, open runs for everyone else.", "/img/exp/snow/the-slope-below-the-peak.webp"], ["Day 4 · Home", "A slow morning, one last walk in the snow, then the flight home.", "/img/created/lebanon/02.webp"]]}, "white-desert": {"pocket": [["Snacks", 0], ["Souvenirs", 0], ["Tips", 0]], "one": "A night in the White Desert: chalk rock shapes like nowhere else in Egypt, dinner cooked on the fire, and a sky full of stars.", "pop": ["Sunset over the chalk rocks", "Dinner cooked on the fire at camp", "Sleeping under the stars"], "exp": [["Day 1 · Into the White Desert", "An early start from Cairo. By the afternoon we are among the chalk rocks by 4x4, in time for sunset and dinner at camp.", "/img/destinations/dakhla-kharga.webp"], ["Night · Under the stars", "The fire, sweet tea and a sky full of stars. Tents for sleeping, or a mattress outside if you prefer.", "/img/exp/stargazing/more-stars-than-you-can-count.webp"], ["Day 2 · Sunrise and home", "Sunrise over the chalk, breakfast at camp, a last drive through the desert, and back to Cairo by night.", "/img/trips/white-desert/a-kick-on-the-chalk.webp"]], "learn": ["How the wind carved the chalk shapes", "How to find north without a phone", "How Bedouin tea is made"], "add": [["A warm sleeping bag", 0], ["A private tent", 0]], "buy": ["Dates from the Bahariya oasis", "A scarf for the wind and the sand", "This trip's Hajeela pin, to start your collection"], "stay": "One night at a desert camp: shared tents, or a mattress under the stars."}, "siwa": {"one": "Four slow days in Siwa: floating in the salt lakes, palm gardens and springs, sunset over the lake, and a night among the dunes.", "pop": ["Floating in Siwa's salt lakes", "Sunset over the lake", "Dinner in the dunes"], "exp": [["Day 1 · Into Siwa", "The long road west to the oasis. Check in, mint tea, and a first sunset.", "/img/trips/siwa/sunset-over-the-lake.webp"], ["Day 2 · Salt lakes and springs", "Float in the salt lakes, then a dip in a spring among the palm gardens.", "/img/trips/siwa/salt-lakes.webp"], ["Day 3 · Into the dunes", "4x4s into the Great Sand Sea, sandboarding, and dinner among the dunes.", "/img/exp/camping/a-4x4-on-the-sand.webp"], ["Day 4 · The old town and home", "The old mud-brick town, the date market, and the road home.", "/img/trips/siwa/garden-and-pots.webp"]], "learn": ["How to float without trying", "How Siwan houses are built from salt and mud", "How to tell a good date from a great one"], "add": [["A private room", 0], ["A sunset 4x4 drive", 0]], "buy": ["Siwan dates and olive oil", "Siwan embroidery", "Palm-weave baskets"], "stay": "Three nights at an eco-lodge in the oasis, shared rooms."}, "dahab": {"one": "A weekend in Dahab: reefs a few steps from the shore, the Blue Hole and the canyon, and tea on cushions by the water.", "pop": ["The reef steps from the shore", "Snorkelling at the Blue Hole", "Tea on the shore after swimming"], "exp": [["Thursday night", "We leave Cairo in the evening and drive through Sinai. You wake up by the sea in Dahab.", "/img/trips/dahab/dive-camp-on-the-shore.webp"], ["Friday", "The Blue Hole and the reefs nearby: snorkel, try a dive, or just float. Dinner on cushions by the water.", "/img/exp/snorkelling/coral-and-butterflyfish.webp"], ["Saturday", "The canyon in the morning, a last swim, and back in Cairo by night.", "/img/exp/hiking/into-the-canyon.webp"]], "stay": "Two nights in a guesthouse by the sea, shared twin rooms. Private rooms on request."}, "hurghada": {"one": "A boat weekend in Hurghada: island hopping to Giftun, swims off the boat, dolphins if we're lucky, and sunset on the top deck.", "pop": ["Swimming off Giftun island", "Sunset on the top deck", "Dolphins on the way out"], "exp": [["Thursday night", "We leave Cairo after work. You wake up in Hurghada, by the sea.", "/img/trips/hurghada/boat-under-way.webp"], ["Friday", "A full day on the boat: island stops, snorkelling, lunch on board and music on the top deck.", "/img/trips/hurghada/snorkeller-in-the-bubbles.webp"], ["Saturday", "A slower morning, a last swim, and back in Cairo by night.", "/img/exp/boat/the-whole-crew-on-deck.webp"]]}, "marsa-alam": {"one": "Four days in Marsa Alam for your first dives: quiet reefs, turtles at Abu Dabbab, and instructors who keep it calm.", "pop": ["Turtles at Abu Dabbab", "The first breath underwater", "Stars from the camp"], "exp": [["Day 1 · Down the coast", "We leave Cairo and head down the coast to Marsa Alam. Check in and a first swim.", "/img/trips/marsa-alam/lagoon-in-the-rocks.webp"], ["Day 2 · Your first dive", "Theory in the morning, then your first dive with an instructor right beside you.", "/img/trips/marsa-alam/first-dive-together.webp"], ["Day 3 · Turtles at Abu Dabbab", "Snorkel or dive with the turtles in the bay, and a night under the stars.", "/img/trips/marsa-alam/sea-turtle.webp"], ["Day 4 · Home", "A last swim, and the road home.", "/img/trips/marsa-alam/spinner-dolphins.webp"]], "stay": "Three nights at a dive camp by the sea, shared twin rooms. Private rooms on request."}, "ras-mohamed": {"stay": "Two nights by the sea in Sharm, shared twin rooms. Private rooms on request.", "one": "Island hopping in Ras Mohammed: one of the Red Sea's oldest protected reefs, swims off the boat, and lunch on deck.", "pop": ["One of the Red Sea’s best reefs", "Jumping off the top deck", "Lunch on the boat"], "exp": [["Thursday night", "We leave Cairo after work and drive to Sharm. You wake up by the sea.", "/img/trips/ras-mohamed/boat-on-the-reef.webp"], ["Friday", "The boat into the national park: two snorkel stops, an intro dive for anyone who wants one, and lunch on deck.", "/img/trips/ras-mohamed/freediver-rising.webp"], ["Saturday", "A slower morning, one last swim, and back in Cairo by night.", "/img/trips/ras-mohamed/coral-table.webp"]]}, "st-catherine": {"one": "Four days trekking the high mountains around St Catherine with Bedouin guides: quiet valleys, garden tea stops, nights at camp and Mount Sinai at sunrise.", "pop": ["Sunrise from the top of Mount Sinai", "Bedouin tea halfway up", "Through the canyons with Bedouin guides"], "exp": [["Day 1 · Into Sinai", "We leave Cairo and reach St Catherine by the afternoon. Settle in and meet our Bedouin guides.", "/img/created/st-catherine/06.webp"], ["Day 2 · The high mountains", "A full day on the trail through the valleys, tea in Bedouin gardens, and a night at camp.", "/img/created/st-catherine/05.webp"], ["Day 3 · Summit day", "A night start for the summit, sunrise at the top, and a slow walk down.", "/img/created/st-catherine/01.webp"], ["Day 4 · Home", "Breakfast, a last look at the mountains, and the road home.", "/img/created/st-catherine/02.webp"]]}, "sinai-sunrise": {"exp": [["Night", "We start the climb by torchlight with a local guide.", "/img/exp/stargazing/more-stars-than-you-can-count.webp"], ["Sunrise", "The top, sweet tea, and a long quiet look around.", "/img/created/st-catherine/03.webp"], ["Afternoon", "Rest at camp, a Bedouin dinner and an early night.", "/img/created/st-catherine/06.webp"]]}});
const TONE={'fayoum-day':'Pottery in Tunis Village, the Fayoum lakes, 4x4s and sandboarding at sunset, then a Bedouin party in the desert to count down to midnight. Head home after the countdown, sleep at camp in the desert, or stay two nights in Tunis Village.','aswan-eid':'Four days in Aswan over Eid: Philae Temple, the temples of Abu Simbel, sunset on Heissa Island, and a Nile boat to the Nubian village.','fayoum-jan':'Breakfast in Tunis Village, the Fayoum lakes, a 4x4 safari and sandboarding at sunset, then dinner in the desert, a bonfire and the stars.'};
const CPI=["<path fill=\"currentColor\" d=\"M50 86C40 79 14 62 12 39C10 22 22 11 35 13C43 14 48 20 50 27C53 18 60 11 70 11C84 12 92 25 89 41C86 61 61 78 50 86Z\"/>", "<path fill=\"currentColor\" d=\"M34 15C41 15 46 21 46 27C46 34 40 39 34 39C27 39 22 33 22 27C22 20 28 15 34 15Z\"/><path fill=\"currentColor\" d=\"M12 86C11 68 18 46 34 45C49 44 57 64 56 86C50 89 18 89 12 86Z\"/><path fill=\"currentColor\" d=\"M70 26C76 26 80 31 80 36C80 42 75 46 70 46C64 46 60 41 60 36C60 30 65 26 70 26Z\"/><path fill=\"currentColor\" d=\"M58 86C58 72 62 53 71 52C81 51 89 69 89 86C82 89 64 89 58 86Z\"/>", "<path fill=\"currentColor\" d=\"M51 11C66 11 77 23 76 39C75 55 63 66 50 68C37 67 25 56 24 40C24 24 36 11 51 11Z\"/><path fill=\"currentColor\" d=\"M44 69C47 67 53 67 56 69C55 73 52 76 50 77C48 76 45 73 44 69Z\"/><path fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"5\" d=\"M50 78C43 84 57 88 50 95\"/>", "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M50 92C43 81 20 63 21 40C22 22 35 9 51 10C67 11 79 24 78 41C77 63 57 80 50 92ZM50 29C44 29 40 34 40 40C40 46 45 50 50 50C56 50 60 46 60 40C60 34 56 29 50 29Z\"/>", "<path fill=\"currentColor\" d=\"M16 79C16 73 30 70 46 70C62 70 76 73 76 79C76 86 62 90 46 90C30 90 16 86 16 79Z\"/><path fill=\"currentColor\" d=\"M20 62C20 56 33 53 47 53C61 53 72 56 72 62C72 68 61 71 47 71C33 71 20 68 20 62Z\" transform=\"translate(-1 -2)\"/><path fill=\"currentColor\" d=\"M18 45C18 39 31 36 45 36C59 36 70 39 70 45C70 51 59 54 45 54C31 54 18 51 18 45Z\" transform=\"translate(3 -4)\"/><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M78 8C88 8 95 16 95 26C95 36 88 43 78 43C68 43 61 36 61 26C61 16 68 8 78 8ZM78 17C73 17 70 21 70 26C70 31 73 35 78 35C83 35 86 31 86 26C86 21 83 17 78 17Z\"/>"];
const byId=id=>TRIPS.find(x=>x.id===id);
const destOf=id=>DESTS.find(d=>d.id===id);

const DEST={
 sea:{one:"Two days on a boat in one of the Red Sea's oldest protected reefs. Swim, snorkel, try a dive, or just watch the water from the deck.",
   pop:['Snorkelling over the Shark and Yolanda reefs',"A quiet beach stop that's only reachable by boat",'Sunset from the top deck'],
   exp:[['Thursday night','We leave Cairo after work and sleep on the bus. You wake up by the sea.'],['Friday',"Breakfast, then the boat. First swim before ten. An intro dive for anyone who'd like one, and lunch on board."],['Saturday','A slower morning, one last island, lunch on deck. Back in Cairo by 10 pm.']],
   learn:['How to clear your mask and equalise your ears','How to enjoy a reef without touching it',"The names of the fish you'll keep seeing"],
   add:[['Intro dive with an instructor',1200],['Underwater photos',450],['Private room',900]],
   buy:["Reef-safe sunscreen, if you didn't pack it",'Spices and dried hibiscus from the old market',"This trip's Hajeela pin, to start your collection"],
   stay:'Two nights in a sea-view guesthouse, shared twin rooms. Private rooms on request.',
   pocket:[['Snacks and coffee',300],['Souvenirs',400],['Tips for the boat crew',150]]},
 sand:{one:"A morning on the dunes, an afternoon at the pottery wheels in Tunis village, and sunset over the lake.",
   pop:['Sandboarding at Wadi El Rayan','The pottery studios of Tunis village','Lunch at a desert camp'],
   exp:[['Morning','Pickup at 7:00 from Tagamoa. Coffee on the bus.'],['Midday','Sandboarding, at your own pace. Lunch at camp.'],['Evening','Pottery, sunset over the lake, back in Cairo by 9 pm.']],
   learn:['How to stand up on a sandboard','How to shape a pot on a wheel','How to find north without a phone'],
   add:[['An hour on a quad bike',600],['Your pot fired and delivered',250],['Stay the night at camp',1500]],
   buy:['Handmade pottery from Tunis village','Dates and local honey','Palm-weave baskets'],
   stay:'Day trip, or a Bedouin-style camp with shared tents for overnight trips.',
   pocket:[['Snacks',150],['Pottery and souvenirs',300],['Tips',100]]},
 summit:{one:"A night climb up Mount Sinai with a Bedouin guide, timed so you reach the top as the sun comes up.",
   pop:['The summit at sunrise','Tea with our Bedouin guides','Stars all the way up'],
   exp:[['Night','We start the climb by torchlight with a local guide.'],['Sunrise','The top, sweet tea, and a long quiet look around.'],['Afternoon','Rest at camp, a Bedouin dinner and an early night.']],
   learn:['How to pace yourself on a long climb','How Bedouin tea is made','How to find three constellations'],
   add:[['A camel for the first stretch',500],['Warm layer rental',200],['An extra night in St Catherine',1100]],
   buy:['Herbs and tea from the Bedouin market','Hand-stitched Sinai embroidery','Thick socks for the climb'],
   stay:'An eco-lodge in St Catherine village, shared rooms.',
   pocket:[['Snacks and tea',200],['Souvenirs',350],['Tips for the guides',200]]},
 snow:{one:"A snowy weekend in Lebanon, or a bigger trip to the Alps: slopes, cedars and warm cabins, with people who have done it before.",
   pop:['Fresh snow on the cedars','A cabin fire after the last run','Fondue at the end of the day'],
   exp:[['Day 1','Fly in, drive up to the mountains and settle into the cabin.'],['Day 2','Snowshoe through the cedars with a local guide, soup at the top.'],['Day 3','A slow morning, one last walk in the snow, then home.']],
   learn:['How to walk on snow in snowshoes','Why the cedar is on the flag','How to layer for a full day in the cold'],
   add:[['Ski or snowboard lesson',900],['Private cabin for your group',2400],['Photographer for a day',600]],
   buy:['Local honey and thyme from the village','Wool socks you will not want to take off','A Hajeela Snow pin'],
   stay:'Warm mountain cabins and small chalets, shared rooms or private.',
   pocket:[['Hot drinks and snacks',250],['Souvenirs',300],['Tips',150]]}
};

const PLAY={
 sea:{verb:'deeper',label:'Depth',steps:['Surface','6 m','12 m','18 m','24 m','30 m'],end:n=>`You reached ${['the surface','6 m','12 m','18 m','24 m','30 m'][n]}.`,
  qs:[["Ras Mohammed became Egypt's first national park in which year?",['1983','1995','2004'],0,'It was declared a protected area in 1983, and the reefs have been protected ever since.'],
   ['The Yolanda wreck at Ras Mohammed was carrying what when it sank?',['Bathroom fittings','Cars','Tea'],0,'It sank in 1980 with a cargo of toilets and baths, which you can still see on the reef.'],
   ['On a dive, what do you do to stop your ears hurting?',['Equalise','Hold your breath','Swim faster'],0,'You gently equalise the pressure as you go down. Your instructor shows you how before you get in.'],
   ['Clownfish make their homes in what?',['Sea anemones','Coral caves','Seagrass'],0,"They live among the anemone's tentacles, which protect them."],
   ['Hurghada sits on the coast of which sea?',['The Red Sea','The Mediterranean','The Dead Sea'],0,'The Red Sea, home to more than a thousand kinds of fish.']]},
 sand:{verb:'closer to camp',label:'Dune safari to camp',steps:['Tarmac ends','Tyres down','First big dune','The ridge','Camp lights','Camp'],end:n=>`You ${['are still where the tarmac ends','got as far as the tyre stop','made it over the first big dune','reached the ridge','can see the camp lights','reached the camp'][n]}.`,
  qs:[['Before the dunes, your driver lets air out of the tyres. Why?',['Softer tyres float on top of the sand','It saves fuel','It makes the car faster'],0,'Lower pressure spreads the weight, so the car rides on the sand instead of digging in.'],
   ['The car is heading for Wadi El Rayan. Which governorate are you in?',['Fayoum','Matrouh','Giza'],0,"Fayoum, about two hours from Cairo. It's where most people try sandboarding for the first time."],
   ['You cross a valley full of fossils. Fossils of what?',['Whales','Dinosaurs','Crocodiles'],0,"Whales. Wadi Al-Hitan was once under the sea, and it's now a UNESCO site."],
   ['The sun has gone and there is no signal. Which star did desert travellers steer by?',['The North Star','The Evening Star','The Dog Star'],0,'The North Star barely moves, so it always shows which way is north.'],
   ['You can see the fire. One last question from your host: what does hajeela mean?',['A trip taken for the joy of it','A long caravan route','A desert camp'],0,"Hajeela is the Bedouin word for a trip taken for the joy of it: no mission, no fixed destination, just the joy of going together and finding out what's ahead."]]},
 summit:{verb:'higher',label:'Altitude',steps:['The base','The monastery',"Elijah's Basin",'The steps','The last ridge','The summit'],end:n=>`You reached ${['the base','the monastery',"Elijah's Basin",'the steps','the last ridge','the summit, 2,285 m'][n]}.`,
  qs:[['What is the highest mountain in Egypt?',['Mount Catherine','Mount Sinai','Gebel Elba'],0,'Mount Catherine, at about 2,629 m. Mount Sinai is its neighbour.'],
   ['Roughly how high is Mount Sinai?',['2,285 m','1,200 m','3,400 m'],0,'About 2,285 m. Most people reach the top in around three hours.'],
   ['The Steps of Repentance to the summit number about how many?',['3,750','750','10,000'],0,'About 3,750 stone steps, cut by monks.'],
   ['Which monastery sits at the foot of Mount Sinai?',["St Catherine's","St Anthony's","St Simeon's"],0,"St Catherine's, one of the oldest working monasteries in the world."],
   ['When do you usually start the climb to see sunrise?',['Around 2 am','Around 6 am','The evening before'],0,'Around 2 am, by torchlight, so you reach the top as the light comes up.']]},
 snow:{verb:'up the slope',label:'Up the slope',steps:['The valley','The lift','The tree line','The ridge','The last slope','The cabin'],end:n=>`You reached ${['the valley','the lift','the tree line','the ridge','the last slope','the cabin, with the fire lit'][n]}.`,
  qs:[['Which Swiss dish is melted cheese, shared from one pot?',['Fondue','Falafel','Feteer'],0,'Fondue: a pot of melted cheese and a long fork for everyone.'],
   ['Which tree is on the flag of Lebanon?',['The cedar','The olive','The palm'],0,'The cedar, which grows high in the snow-covered mountains.'],
   ['Which famous Swiss peak is shaped like a pyramid?',['The Matterhorn','Mount Sinai','Mont Blanc'],0,'The Matterhorn, on the border with Italy.'],
   ['Which Lebanese village is best known for skiing?',['Faraya','Byblos','Tyre'],0,'Faraya, about an hour from Beirut, with a ski area called Mzaar.'],
   ['Which of these countries does NOT have Alps?',['Lebanon','Austria','Switzerland'],0,'Lebanon has mountains, but the Alps run through Austria, Switzerland and others.']]}
};

/* questions get harder as you go */
(o=>{for(const w in o)PLAY[w].qs=o[w].map(i=>PLAY[w].qs[i])})({sea:[4,3,2,0,1],sand:[0,1,2,3,4],summit:[3,0,4,1,2],snow:[0,1,2,3,4]});
const DIFF=['Warm-up','Easy','Getting harder','Hard','Expert'];
const STORY={
 sea:{title:'Two days on the Red Sea',open:'You are on the boat. Five scenes, one question in each. Get it right and the story takes you deeper.',
  beats:['It is 7 am. The boat pulls out of the marina in Hurghada, the tea is already going round, and the captain turns to you with the first question of the day.',
   'Mask on, you roll off the back of the boat. A few metres down, a flash of orange darts back into its home and watches you from inside.',
   'You follow your guide down the reef wall. The water turns a deeper blue, and your ears start to complain.',
   'Day two. The boat turns north toward the tip of Sinai, and your guide points at the headland ahead.',
   'The last dive. A shape rises out of the blue below you: a ship, lying on the reef where it went down.'],
  win:'You surface to the whole boat cheering. Tea is waiting on deck.'},
 sand:{title:'Dune safari to camp',open:'The camp is somewhere past those dunes. Five questions stand between you and the fire.',
  beats:['The tarmac ends beside a lake. Your driver steps out, kneels by the front wheel and smiles at you.',
   'Tyres soft, engine on. The first dunes rise ahead and someone in the back asks where exactly we are.',
   'The car drops into a wide, quiet valley. Shapes in the rock look like bones.',
   'From the ridge the light goes fast. Phones show nothing. Your driver points up instead.',
   'A small orange dot in the dark. Your host is already walking out to meet the car.'],
  win:'You made it to camp. The fire is lit, the tea is poured, and there is a mat with your name on it.'},
 summit:{title:'The night climb',open:'It is the middle of the night at the foot of the mountain. Five scenes, one question in each. Get it right and you climb.',
  beats:['It is 2 am and properly cold. You switch on your torch next to old stone walls at the foot of the mountain.',
   'Your Bedouin guide points past your summit to a darker shape against the stars, even higher than where you are going.',
   'At a tea hut halfway up, someone warming their hands asks why on earth you all set off so early.',
   'The air is thinner now. A friend behind you asks how much higher this mountain actually goes.',
   'The path ends. In the torchlight a staircase of stone begins, cut by hand a long time ago.'],
  win:'The sky turns pink, then gold. You are at the top, and so is everyone you climbed with.'},
 snow:{title:'Up to the mountain cabin',open:'You are standing at the foot of a snowy mountain. Five scenes, one question in each. Get it right and you go higher, until the cabin lights come into view.',
  beats:['The valley is quiet and cold, and the snow squeaks under your boots. First, something warm in the café.',
   'A lift takes you above the village, swinging gently past the first pines.',
   'You reach the tree line, where the trees thin out and the cedars and pines are heavy with snow.',
   'The ridge is bright and windy, and a guide points to a peak far across the valley.',
   'The last slope is steep and slow. Somewhere above, a window glows.'],
  win:'Fire lit, soup on, snow falling outside. The first hot chocolate is on us.'}
};
const FAVS=[
 {w:'sand',k:'Fav moment',t:'First light over the Magic Lake',c:"Early, before the heat, the dunes go quiet and gold. Some people sandboard. Some just sit and watch. Either way, breakfast is waiting at the bottom.",trip:'fayoum-day'},
 {w:'sea',k:'Fav moment',t:'The second dive at Ras Mohammed',c:"The first time under, you're thinking about your breathing. The second time, you look around. That's when the reef opens up, and most people come up asking when they can go again.",trip:'ras-mohamed'},
 {w:'sand',k:'Fav people',t:'Tea with our Bedouin hosts',c:"A fire, sweet tea and stories told in a dialect older than the road in. No show and no stage. It's where our name comes from, so it's part of every desert trip we run.",trip:'white-desert'},
 {w:'summit',k:'Fav moment',t:'Sunrise from the top of Mount Sinai',c:"You start in the dark, torch in hand, walking next to people you met that evening. By the time the light comes up, you're not strangers anymore.",trip:'sinai-sunrise'},
 {w:'sand',k:'Fav corner',t:"Floating in Siwa's salt lakes",c:"Turquoise water so salty you can't sink. Lie back, look up and let the quiet do the rest.",trip:'siwa'},
 {w:'sea',k:'Fav taste',t:'Pizza on the boat, between two islands',c:"Somewhere between swims, someone asks who's hungry. We make it on board, one tray at a time, with the sea still drying on your shoulders.",trip:'hurghada'},
 {w:'sand',k:'Fav taste',t:'Warm feteer in Tunis village',c:"Baked in a clay oven and eaten straight away with honey, right next to the pottery wheels. Order a second one. You'll want it.",trip:'fayoum-day'},
 {w:'sand',k:'Fav corner',t:'The White Desert after dark',c:"The chalk rocks turn silver under the moon, and the stars go all the way down to the ground. Bring a warm layer. You'll want to stay up.",trip:'white-desert'}
];
const READS=[
 {id:'hajeela-5',tag:'From the team',t:'Hajeela turned 5',s:'A happy day in Wadi Degla Protectorate, and pizza from Nadim, the newest member of our team.',mins:2,img:'/img/journal/hajeela-5/the-whole-wadi.webp'},
 {id:'pack-boat',tag:'How to pack',t:'Packing for a weekend on a boat',s:"What to bring, what to leave, and what's already on board.",mins:4,img:'/img/exp/boat/hat-on-looking-out.webp'},
 {id:'first-dive',tag:'First-time tips',t:'Your first dive, step by step',s:'What happens before, during and after, so nothing surprises you.',mins:5,img:'/img/exp/diving/sun-rays-and-coral.webp'},
 {id:'desert-night',tag:'How to pack',t:'The desert night list',s:"It gets colder than you think. Here's what keeps you warm.",mins:3,img:'/img/exp/camping/watching-the-sun-go-down.webp'},
 {id:'pocket-money',tag:'Money',t:'How much pocket money do you need?',s:'Real numbers for every destination type.',mins:4,img:'/img/trips/aswan/mirror-selfie.webp'},
 {id:'parents',tag:'First-time tips',t:'Asking your parents about an overnight trip',s:"What we share with families: who's hosting, where you'll sleep and our safety plan.",mins:4,img:'/img/exp/camping/tents-in-the-haze.webp'},
 {id:'hosts',tag:'Places & people',t:'Who are our Bedouin hosts?',s:'The families we travel with in Fayoum, Siwa and Sinai.',mins:5,img:'/img/trips/fayoum/am-fares.webp'}
];
const LW=[
 {name:'Coptic Christmas',start:'2027-01-07',days:['off','we','we'],note:'Thursday holiday + weekend'},
 {name:'Revolution & Police Day',start:'2027-01-28',days:['off','we','we'],note:'25 Jan is a Monday; usually moved to Thursday'},
 {name:'Eid al-Fitr',start:'2027-03-09',days:['off','off','off','we','we'],note:'Estimated, depends on the moon sighting',est:true},
 {name:'Sinai Liberation Day',start:'2027-04-22',days:['off','we','we'],note:'25 Apr is a Sunday; usually moved to Thursday'},
 {name:'Labour Day & Sham El Nessim',start:'2027-04-30',days:['we','we','bridge','off'],note:'Take Sunday off and you have four days'},
 {name:'Arafat Day & Eid al-Adha',start:'2027-05-14',days:['we','off','off','off','off','off'],note:'Estimated, depends on the moon sighting',est:true},
 {name:'Islamic New Year',start:'2027-06-03',days:['off','we','we'],note:'Estimated; likely moved to Thursday',est:true},
 {name:'30 June Revolution',start:'2027-07-01',days:['off','we','we'],note:'30 Jun is a Wednesday; usually moved to Thursday'},
 {name:"Prophet's Birthday",start:'2027-08-12',days:['off','we','we'],note:'Estimated; likely moved to Thursday',est:true},
 {name:'Armed Forces Day',start:'2027-10-07',days:['off','we','we'],note:'6 Oct is a Wednesday; usually moved to Thursday'}
];
/* Find your travel match: each card is a real Hajeela photo (8 Dec 2026). pos keeps the people in frame on any screen. */
const CARDS=[
 {t:'Waking up on a boat, with the sea right outside',w:'sea',img:'/img/memories/back-on-deck.webp',pos:'50% 65%',alt:'Friends sitting on the deck of a boat above the sea'},
 {t:'Sliding down a dune at sunrise',w:'sand',img:'/img/trips/fayoum-day/dune-ridge.webp',pos:'50% 50%',alt:'A golden dune ridge in the Fayoum desert'},
 {t:'A 2 am start for a sunrise at the top',w:'summit',img:'/img/created/st-catherine/02.webp',pos:'50% 55%',alt:'Watching the sunrise from the top of a mountain in Sinai'},
 {t:'A whole day out on the slopes',w:'snow',img:'/img/exp/snow/a-group-hug-in-the-snow.webp',pos:'50% 65%',alt:'Friends in ski suits hugging in the snow'},
 {t:'A first dive, with an instructor beside you',w:'sea',img:'/img/trips/marsa-alam/first-dive-together.webp',pos:'50% 60%',alt:'Divers underwater together in clear blue water'},
 {t:"A night under more stars than you've ever seen",w:'sand',img:'/img/memories/video/marshmallows-by-the-fire.webp',pos:'50% 20%',alt:'Toasting marshmallows over a fire at night in the desert'},
 {t:'A long trail with a guide who knows every stone',w:'summit',img:'/img/created/st-catherine/05.webp',pos:'50% 50%',alt:'Walking through a narrow canyon in Sinai'},
 {t:'A walk in fresh snow as the light turns blue',w:'snow',img:'/img/exp/snow/walking-into-the-blue-hour.webp',pos:'50% 60%',alt:'Two people walking across fresh snow below the mountains at dusk'}
];
const cardPh=c=>`<div class="ph ph-img swipe-ph"><picture>${AV(c.img)}<img src="${c.img}"${SS(c.img)} alt="${c.alt.replace(/"/g,'&quot;')}" decoding="async" style="object-position:${c.pos}" draggable="false"></picture></div>`;
const RESULTS={
 Classic:{w:'sea',trip:'ras-mohamed',line:"You're happiest by the water: mornings on a boat, a reef below you and the sea right outside. Here's one to start with."},
 Adventurer:{w:'summit',trip:'sinai-sunrise',line:"You'd rather earn the view. Early starts and long trails sound good to you."},
 Uncharted:{w:'sand',trip:'white-desert',line:"You want quiet places few people reach: open desert, a fire at night and nothing but stars."},
 'Snow chaser':{w:'snow',trip:'lebanon-cedars',line:'For you, the best days are cold, bright and ended by something warm.'},
 /* 11 Dec 2026: liking nearly every card gives a mixed result, not the last mood liked. Line drafted by Dev; Copy to confirm. */
 'All-rounder':{w:null,line:"Sea, sand, summit or snow: you'd say yes to all of it. Here's one of each to start with."}
};
const PLANS=[
 ['friends','A getaway with friends','Your group, your dates, your kind of trip.'],
 ['private','A private adventure','Just you and the people you choose. Nothing shared.'],
 ['family','A family trip','An easy pace, rooms that work for families, and something for every age.'],
 ['celebration','A special celebration','A bachelorette, a birthday, a senior trip. Planned around the moment.'],
 ['honeymoon','A honeymoon','Just the two of you. Quiet places and no group.'],
 ['different','Something completely different',"Tell us the idea in a sentence. We'll take it from there."]
];
const OCCASIONS=['Bachelorette','Bachelors','Birthday','Senior trip','Graduation','Anniversary','Something else'];

/* ---------- Pieces ---------- */
const RATE={USD:1/48.5,EUR:1/52.5};
/* 12 Dec 2026: a trip can carry its own wording in place of 'Price on request' (priceLabel) */
/* 12 Dec 2026: a trip can carry its own length wording (durLabel), e.g. '1 or 2 nights' */
function tdur(t){return t.durLabel||(t.dur===1?'1 day':t.dur+' days')}
function tlabel(t){return (t&&t.priceLabel)||'Price on request'}
function tprice(t){return t.price==null?tlabel(t):money(t.price)}
function money(egp){
  if(egp==null||isNaN(egp))return 'Price on request';
  const s=`${Math.round(egp).toLocaleString()} EGP`;
  if(state.rules.cur==='multi'&&state.cur!=='EGP'){const v=Math.round(egp*RATE[state.cur]);return `${state.cur==='USD'?'$':'€'}${v.toLocaleString()} <span class="muted small">(${s})</span>`}
  return s;
}
/* 8 Dec 2026: no online payments. Every trip is request to book; Hajeela confirms and arranges payment by hand. */
function availOf(t){return 'request'}
function depositOK(t){return false}
function fullOK(t){return state.rules.pay!=='deposit'}
const WICON={"sand":{"vb":"0 0 147 200","d":"M57.82 195.02c-8.59 -8.86 -4.87 -28.11 -4.73 -39.2 0.08 -6.25 3 -23.74 -1.56 -28.55 -2.53 -2.66 -8.56 -2.85 -14.97 -2.26 -9.5 0.88 -17.56 4.52 -27.04 0.54 -11.08 -4.67 -9.26 -24.66 -9.48 -34.19 -0.08 -3.2 -0.39 -14.29 2.93 -27.31 0.92 -3.63 2.31 -7.37 5.23 -9.72 4.96 -3.97 11.37 -3.33 14.2 -0.99 4 3.31 5.26 8.32 6.61 18.01 1.05 7.68 -0.24 24.86 11.4 24.29 15.69 -0.77 14.13 -18.6 13.13 -29.95 -1.17 -13.26 -2.21 -26.6 -1.52 -39.93 0.54 -10.41 3.18 -21.09 14.3 -24.8 8.36 -2.79 18.48 0.63 23.19 8.14 7.45 11.89 5.26 29.68 6.86 43.06 0.9 7.51 -1.03 19.64 7.78 22.9 4.85 1.8 12.14 1.91 14.18 -3.92 1.38 -3.92 0.3 -8.71 0.28 -12.79 -0.04 -4.62 0.19 -9.24 0.32 -13.86 0.3 -10.68 1.63 -13.36 2.95 -15.19 0.72 -0.98 3.41 -4.69 8.1 -5.45 6.58 -1.07 11.65 4.5 12.24 5.35 2.69 3.92 3.56 8.79 4.13 13.51 1.35 11.13 0.95 19.59 0.8 26.41 -0.15 6.93 0.42 14.45 -2.01 21.17 -2.16 5.98 -7.17 10.73 -13.23 12.63 -7.28 2.29 -14.76 4.54 -22.18 4.54 -4.46 0 -8.52 0.97 -9.28 5.86 -2.31 14.96 -2.37 26.63 -3.39 41.74 -0.68 10.08 0.78 23.65 -2.28 32.94 -4.12 12.51 -28.26 15.83 -36.86 7.11 -0.03 -0.03 -0.06 -0.06 -0.09 -0.09Z"},"sea":{"vb":"0 0 182 200","d":"M181.68 65.17c-0.92 13.04 -5.12 25.93 -12.2 37.06 -6.53 10.27 -16.66 18.04 -28.95 19.76 -8.98 1.26 -20.59 -1.05 -25.83 -9.12 -4.33 -6.68 -6.11 -17.49 -1.82 -24.61 1.01 -1.68 2.92 -2.89 4.7 -2.33 4.59 1.46 4.83 8.09 7.19 11.76 5.49 8.54 15.25 3.15 18.97 -4.39 2.46 -4.99 2.78 -11.05 1.44 -16.52 -1.83 -7.44 -6.66 -15 -13.09 -18.51 0 0 -9.2 -5.07 -20.67 -3.23 -27.3 4.38 -40.21 34.71 -32.24 62.03 8.5 29.11 32.15 47.55 58.66 53.12 7.73 1.63 15.6 2.39 23.46 2.69 6.8 0.27 14.49 1.32 18.05 8.69 1.77 3.67 1.94 8.09 -0.22 11.63 -4.83 7.91 -18.08 6.29 -25.57 6.5 -18.32 0.48 -36.68 0.27 -55.04 0.04 -3.93 -0.05 -7.88 -0.1 -11.81 -0.13 -11.71 -0.15 -23.42 -0.23 -35.13 -0.06 -1.09 0.02 -2.19 0.02 -3.28 0.04 -6.31 -0.06 -12.64 -0.19 -18.95 -0.6 -7.09 -0.55 -17.77 -5.22 -22.85 -11.03 -15.07 -17.25 0.11 -61.94 5.32 -76.71 4.82 -13.66 24.78 -70.17 70.57 -97.36 25.71 -15.27 65.77 -23.21 86.33 4.6 10.07 13.63 14.13 30.28 12.97 46.71Z"},"summit":{"vb":"0 0 214 200","d":"M210.81 198.47c-3.32 1.99 -8.26 1.45 -14.06 1.4 -5.72 -0.05 -16.41 0.76 -21.75 -1.14 -5.72 -2.04 -4.99 -13.99 -5.69 -18.89 -1.28 -9.06 -2.35 -18.14 -3.3 -27.23 -1.14 -10.84 -1.94 -21.72 -2.88 -32.59 -0.43 -4.94 -0.89 -9.87 -1.37 -14.8 -0.38 -3.99 0.04 -9.22 -1.95 -12.82 -0.38 -0.71 -2.57 -2.86 -5.52 -2.85 -1.91 0 -3.29 0.94 -3.74 1.23 -4.57 3.07 -4.38 10.28 -4.61 15.08 -0.77 16.1 -2.31 32.26 -2.4 48.38 0 0 -0.18 31.4 -3.55 41.16 -0.3 0.88 -0.84 2.14 -2.06 3.06 -1.74 1.31 -3.71 1.05 -7.25 1.05 -3.13 0 3.47 0.21 -7.22 0.35 -7.14 0.09 -14.29 -0.03 -21.44 -0.13 -5.17 -0.08 -10.9 -0.08 -13.45 -5.47 -3.36 -7.06 -6.34 -36.57 -11.03 -41.22 -0.64 -0.64 -1.4 -1.23 -2.29 -1.37 -1.75 -0.27 -3.24 1.25 -4.15 2.76 -6.08 10.09 -2.63 28.32 -3.84 39.75 -0.37 3.46 -5.01 5.72 -8.5 5.7l-52.06 -0.1c-4.69 -0.04 -7.92 -4.72 -6.32 -9.13 3.52 -9.69 7.38 -17.36 10.04 -18.38 1.54 -0.59 2.88 -0.72 3.89 -0.7 1.34 0.03 2.66 0.46 3.74 1.3 0 0 2.58 1.99 2.58 1.99 3.21 2.48 7.44 1.66 9.61 -1.67 1.03 -1.6 1.58 -3.45 2.1 -5.28 4.85 -16.94 8.56 -34.75 15.12 -51.36 3.04 -7.71 11.92 -30 23.4 -29.85 6.63 0.08 11.67 7.62 14.63 12.06 4.43 6.63 6.49 14.28 9.06 21.73 1.63 4.7 5.69 18.86 12.13 19.14 11.86 0.5 12.13 -33.22 13.12 -39.93 3.36 -22.57 5.84 -45.5 10.14 -67.91 1.99 -10.41 5.91 -24.58 16.03 -29.98 7.1 -3.79 13.7 -1.22 18.13 4.66 4.76 6.32 7.74 14.04 10.42 21.41 5.07 13.94 8.77 28.38 12.14 42.81 1.45 6.18 2.81 12.38 4.1 18.59 5.08 22.25 10.15 44.5 15.22 66.76 1.84 8.05 3.67 16.1 5.51 24.15 1.18 5.18 5.4 14.68 -0.7 18.33Z"},"snow":{"vb":"0 0 212 200","d":"M103.42 74.11c0.41 0.19 0.99 0.17 1.42 -0.08 0.88 -0.52 0.88 -1.94 0.9 -3.06 0.46 -21.18 7.1 -44.86 23.78 -59.07 2.38 -2.03 4.95 -3.83 7.68 -5.34 4.27 -2.37 9.17 -4.05 14 -3.33 4.83 0.72 9.45 4.39 10.03 9.24 0.38 3.22 -0.99 6.41 -2.85 9.06 -6.92 9.88 -16.35 17.86 -24.04 27.12 -2.04 2.46 -3.65 5.4 -5.3 8.11 -2.4 3.98 -4.8 8.06 -6.61 12.35 -0.5 1.19 -1.12 2.53 -1.22 3.83 -0.04 0.46 0.11 1.54 0.63 1.73 1.7 0.62 3.42 -2.63 4.16 -3.66 1.44 -2.01 2.96 -3.98 4.53 -5.88 8.83 -10.64 19.76 -20.23 32.74 -25.34 8.74 -3.33 18.48 -4.78 27.47 -2.26 4.16 1.16 8.92 5.04 10.22 9.16 0.83 2.63 0.28 5.52 -0.89 8.01 -3.08 6.54 -9.84 9.19 -16.44 10.79 -7.43 1.81 -14.81 3.31 -21.99 6 -5.43 2.04 -10.83 4.19 -16.14 6.53 -2.61 1.15 -5.2 2.36 -7.76 3.63 -0.88 0.44 -2.46 1.1 -2.97 1.97 -1.16 2.03 3.02 1.22 4.04 1.03 8.49 -1.6 17.41 -2.98 26.07 -2.98 8.64 -0.31 17.35 0.2 25.8 2.05 7.03 1.54 14.56 3.91 18.32 10.62 3.32 5.95 4.45 14.32 1.32 20.59 -1.15 2.31 -3.03 4.32 -5.42 5.31 -7.8 3.19 -17.41 -3.35 -23.79 -7.17 -5.78 -3.46 -11.39 -6 -17.5 -8.98 -4.26 -2.07 -8.81 -3.34 -13.32 -4.74 -2.53 -0.78 -5.02 -1.7 -7.6 -2.31 -1.13 -0.27 -6.63 -1.71 -7.03 0.13 -0.1 0.45 0.35 0.81 0.76 1.02 1.02 0.51 2.07 0.63 3.16 0.88 1.29 0.3 2.56 0.64 3.82 1.01 2.5 0.73 4.97 1.6 7.39 2.56 4.85 1.95 9.52 4.32 14.05 6.92 1.47 0.84 2.93 1.72 4.38 2.6 18.5 11.34 34.35 32.58 32.38 45.4 -1.01 6.6 -4.84 10.34 -4.84 10.34 -1.24 1.21 -3.73 3.65 -7.38 4 -14.52 1.38 -24.86 -13.52 -29.46 -25.32 -2.63 -6.74 -4.82 -13.55 -9.27 -19.37 -4.63 -6.05 -10.3 -11.53 -17.06 -15.14 -0.04 -0.02 -0.07 -0.04 -0.12 -0.06 -0.16 -0.09 -0.33 -0.17 -0.51 -0.19 -0.23 -0.02 -0.46 0.09 -0.64 0.24 -0.42 0.34 -0.64 0.88 -0.66 1.41 -0.06 1.94 1.94 3.32 3.13 4.57 0.86 0.91 1.74 1.8 2.6 2.72 0.49 0.53 0.98 1.05 1.47 1.6 0.21 0.24 1.14 1.64 1.41 1.64 0 0 2.02 1.65 5.63 8.3 5.5 10.13 8.51 22.19 9.13 33.85 0.9 16.77 -10.14 33.02 -27.96 33.81 -2.64 0.12 -5.53 -0.24 -7.37 -2.13 -1.42 -1.46 -1.93 -3.61 -1.83 -5.64 0.37 -7.31 5.08 -13.97 7.25 -20.79 2.44 -7.69 4.49 -16.15 4.43 -24.26 -0.07 -8.95 -3.03 -17.45 -5.91 -25.81 -0.23 -0.67 -0.58 -1.45 -1.28 -1.58 -0.66 -0.13 -1.3 0.46 -1.47 1.11 -0.18 0.65 -0.03 1.34 0.13 2 0.74 3.14 1.8 6.38 2.01 9.61 0.52 4.43 0.58 8.92 0.2 13.36 -0.76 8.71 -3.24 17.32 -7.56 24.94 -6.52 11.51 -19.09 25.84 -32.87 27.86 -8.85 1.3 -23.27 -7 -19.09 -17.92 4.29 -11.24 16.34 -20.35 24.53 -28.38 4.61 -4.52 8.76 -9.6 11.7 -15.37 1.29 -2.51 5.42 -12.98 3.74 -15.65 -0.47 -0.76 -9.56 13.29 -10.77 14.76 -7.04 8.61 -16.43 15.33 -26.05 20.76 -5.01 2.83 -10.78 5.52 -17.35 7.75 -12.88 4.36 -31.92 3.24 -39.34 -9.98 -4.1 -7.31 -2.87 -17.59 3.7 -22.81 5.45 -4.32 13.26 -5.07 20.22 -5.17 8.81 -0.13 17.58 -1.69 26.3 -3.11 4.18 -0.68 8.35 -2.06 12.38 -3.29 5.59 -1.71 12.23 -3.31 16.6 -7.4 0.14 -0.29 0.28 -0.66 0.12 -0.96 -1.09 -2.14 -14.05 4.51 -29.82 6.62 -9.95 1.33 -17.67 0.39 -22.57 -0.21 -10.03 -1.22 -20.85 -3.05 -28.76 -9.86 -6.78 -5.83 -10.55 -15.88 -6.92 -24.05 0.71 -1.6 1.71 -3.13 3.13 -4.15 4.78 -3.45 13.35 -1.03 18.48 0.41 6.65 1.86 12.84 4.99 19.42 7.04 10.12 3.16 20.55 4.49 31.03 5.83 0 0 11.29 0.97 11.69 -0.41 0.04 -0.12 0.03 -0.31 -0.03 -0.5 -0.29 -0.99 -2.7 -1.12 -3.48 -1.23 -1.85 -0.28 -3.68 -0.48 -5.52 -0.86 -12.32 -2.54 -26.14 -7.23 -34.8 -16.57 -14.1 -15.21 -21.94 -41.89 1.06 -53.01 10.19 -4.93 14.05 6.6 16.29 14.23 2.6 8.84 6.68 17.23 11.91 24.8 2.62 3.8 5.52 7.39 8.69 10.73 2.56 2.7 6.03 6.87 9.68 8.06 0.01 0 0.03 0 0.04 0.01 2.57 0.76 1.1 -2.58 0.63 -3.6 -0.88 -1.9 -1.89 -3.75 -2.86 -5.6 -2.71 -5.16 -5.43 -10.31 -7.73 -15.67 -0.27 -0.63 -0.53 -1.25 -0.78 -1.88 -1.79 -4.47 -7.51 -19.29 -3.32 -34.74 1.43 -5.27 3.37 -8.56 5.74 -10.89 3.58 -3.52 8.53 -5.35 14.87 -6.3 3.8 -0.56 7.46 1.59 9.18 4.93 1.7 3.31 1.8 6.64 1.64 8.3 -1.7 18.22 -2.65 36.5 -4.13 54.74 -0.13 1.59 -0.38 5.37 1.16 6.07Z"}};
/* Category icon in brown (Hajeela brand board, 6 Dec 2026) */
function wicon(w,size){const c=WICON[w];if(!c)return '';const s=size||20;return `<svg class="wico" style="height:${s}px;width:auto" viewBox="${c.vb}" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${c.d}"/></svg>`}
/* World symbol: the category icon on its category colour */
function sym(w,size){
  const s=size||56,c=WICON[w];if(!c)return '';
  return `<svg class="wsym wsym-b" style="width:${s}px;height:${s}px" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="27" style="fill:var(--c-${w})"/><svg x="13" y="13" width="30" height="30" viewBox="${c.vb}"><path fill="#482813" fill-rule="evenodd" d="${c.d}"/></svg></svg>`;
}
/* Pace level 3 in the trip's own world: snow trips don't mention water (Hania, 11 Dec 2026) */
function paceOf(t){return t.lvl===3?(t.w==='sea'?PACE[3]:t.w==='snow'?'Active. Long days on your feet in the snow.':'Active. Time on your feet most of the day.'):PACE[t.lvl]}
function dots(l){let h='';for(let i=1;i<=5;i++)h+=`<i class="${i<=l?'f':''}"></i>`;return `<span class="lvl"><span class="mono">${PACE[l]}</span></span>`}
function qr(seed){
  let x=seed||7,h='';const r=()=>{x=(x*9301+49297)%233280;return x/233280};
  const n=21,c=100/n;
  const finder=(i,j)=>{for(const [a,b] of [[0,0],[0,14],[14,0]]){if(i>=a&&i<a+7&&j>=b&&j<b+7){const u=i-a,v=j-b;return (u==0||u==6||v==0||v==6)||(u>=2&&u<=4&&v>=2&&v<=4)?1:0}}return -1};
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const f=finder(i,j);if(f===1||(f===-1&&r()>.52))h+=`<rect x="${j*c}" y="${i*c}" width="${c+.2}" height="${c+.2}"/>`}
  return `<svg class="qr" viewBox="0 0 100 100" role="img" aria-label="App download QR code (placeholder)">${h}</svg>`;
}
function availLine(t){
  if(availOf(t)==='request')return `<span class="mono muted">${REQ_LINE}</span>`;
  const open=t.dates.filter(d=>d.left!==0);return open.length?`<span class="mono muted">Next: ${open[0].d}${open[0].few?' · Few spots left':open[0].left!=null&&open[0].left<=8?` · ${open[0].left} spots left`:''}</span>`:'<span class="mono muted">Fully booked</span>';
}
const MOMENT={'lebanon-cedars':'The first snowfall of the trip','switzerland-alps':'A hot lunch after a cold morning','austria-tyrol':'Hot chocolate at the top','greece-islands':'The first swim in clear Aegean water','ras-mohamed':'Jumping off the top deck together','dahab':'Tea on the shore after swimming','marsa-alam':'The first breath underwater','hurghada':'Pizza on the boat between two islands','fayoum-day':'Counting down to midnight around the fire','fayoum-jan':'Everyone falling off the sandboard, laughing','aswan-eid':'The whole group at Abu Simbel','white-desert':'The whole camp lying back to watch the stars','siwa':'Floating in the salt lake, not trying','sinai-sunrise':'First light at the top, with friends','st-catherine':'Bedouin tea halfway up'};
const KINDB={Adventurer:['▲','Adventure'],Uncharted:['✦','Uncharted'],'Snow chaser':['❄','Snow chaser'],Classic:null};
function badgesOf(t){const out=[];if(FAVS.some(f=>f.trip===t.id))out.push(`<span class="bdg hf"><i>♥</i>Hajeela fav</span>`);out.push(`<span class="bdg">${sym(t.w,18)}${WORLDS[t.w].name} badge</span>`);const k=KINDB[t.b];if(k)out.push(`<span class="bdg"><i>${k[0]}</i>${k[1]}</span>`);return out.join('')}
function departures(w){if(!departures.c){const out=[];TRIPS.forEach(t=>t.dates.forEach(x=>{const p=x.s.split(' ');out.push({t,x,wd:p[0],day:+p[1],mon:p[2],y:x.y,k:x.k})}));departures.c=out.sort((a,b)=>a.k-b.k)}const c=departures.c.filter(d=>d.k>=TODAY_K);return w?c.filter(d=>d.t.w===w):c}
/* B6 (10 Dec 2026): one source for availability on cards, the trip page and booking. Spot numbers show only when availOf() says the count is live; otherwise every date is 'Request to book' (DECIDE default). */
const REQ_LINE='Request to book · we confirm within 24 hours';
/* Hania, 10 Dec 2026: the spot counts in the data are real, so they show wherever a date has one. Every trip is still a request the team confirms. */
function depAvail(t,x){const live=!!x&&x.left!=null;if(!live)return {txt:REQ_LINE,cls:'req',btn:'Request to book',full:false};const l=x.left;
  return l===0?{txt:'Fully booked · join the waitlist',cls:'out',btn:'Join waitlist',full:true}:{txt:x.few?'Few spots left':l<=8?`Only ${l} spots left`:`${l} spots left`,cls:x.few||l<=8?'few':'open',btn:'Request to book',full:false}}
function depState(d){const a=depAvail(d.t,d.x),l=d.x.left,go=l===0?`data-go="trip-${d.t.id}"`:`data-book="${d.t.id}" data-bdep="${d.t.dates.indexOf(d.x)}"`;return [a.txt,a.full?'Waitlist':'Request to book',go,a.cls]}
function depRow(d){const t=d.t,st=depState(d);return `<button class="dep ${st[3]==='out'?'full':''}" ${st[2]}><span class="dd"><small>${d.wd}</small><b>${d.day}</b><small>${d.mon}</small></span><span class="dph" aria-hidden="true"></span><span class="di"><b>${esc(t.t)}</b><span class="small muted">${sym(t.w,14)} ${destOf(t.dest).n} · ${tdur(t)} · ${t.price==null?tlabel(t).toLowerCase():'from '+tprice(t)}</span><span class="mono ds">${st[0]}</span></span><span class="btn sm ${st[1]!=='Full'?'solid':''}">${st[1]}</span></button>`}
function nextBar(){const d=departures().find(x=>!depAvail(x.t,x.x).full);if(!d)return '';return `<button class="nextbar" ${depState(d)[2]}><span class="mono">Next trip out</span><b>${esc(d.t.t)}</b><span>${d.wd} ${d.day} ${d.mon} · ${depAvail(d.t,d.x).txt}</span><span class="nb-go">Request to book</span></button>`}
const ENVS={desert:{n:'Desert',line:'Dunes, canyons and long quiet roads.',feel:'Wide open, golden, and quieter than you expect.',dests:['white-desert','fayoum','st-catherine'],trips:['fayoum-day','white-desert','sinai-sunrise','st-catherine']},
 sea:{n:'Sea',line:'Reefs, boats and salt on your skin.',feel:'Clear water, slow mornings, and the reef right below you.',dests:['ras-mohammed','dahab','hurghada','marsa-alam'],trips:['ras-mohamed','dahab','marsa-alam','hurghada']},
 oasis:{n:'Oasis',line:'Springs, palms and old mud-brick towns.',feel:'Green in the middle of nowhere, and nobody is in a hurry.',dests:['siwa','fayoum'],trips:['siwa','fayoum-day']},
 nightsky:{n:'Night Sky',line:'Campfires, silence and more stars than you knew.',feel:'Torches off. Look up. Stay a while.',dests:['white-desert','st-catherine','siwa'],trips:['white-desert','sinai-sunrise','st-catherine','siwa']}};
function lsCard(d){const t=d.t,st=depState(d);return `<article class="ls ${depAvail(d.t,d.x).full?'full':''}">
  <span class="ls-img" aria-hidden="true">${ph('The moment · '+MOMENT[t.id],170,(t.id==='fayoum-jan'&&+d.day===29)?'/img/trips/fayoum-jan/hair-in-the-wind.webp':timg(t.id,'card'))}<span class="ls-date"><small>${d.wd}</small><b>${d.day}</b><small>${d.mon}</small></span><span class="ls-tag">${sym(t.w,18)}<span class="vh">${WORLDS[t.w].name} · </span>${destOf(t.dest).n.replace(' & Mount Sinai','')}</span></span>
  <div class="xp"><span class="tcard-moment">“${MOMENT[t.id]}”</span></div>
  <h3>${esc(t.t)}</h3>
  <div class="xp"><div class="ls-meta"><span><small>Duration</small><b>${tdur(t)}</b></span><span><small>${t.price==null?'Price':'From, per person'}</small><b>${tprice(t)}</b></span></div></div>
  <span class="ls-av av-${st[3]}"><i></i>${st[0]}</span>
  <div class="ls-act"><a href="#trip-${t.id}" class="bl btn ghost sm ls-go" data-go="trip-${t.id}">View trip<span class="vh">: ${esc(t.t)}, ${d.wd} ${d.day} ${d.mon}</span></a><button class="btn sm solid" ${st[2]}>${depAvail(t,d.x).btn}</button></div></article>`}
/* Featured departures, shown first on the homepage and on the Upcoming trips page */
/* Prices: only trips Hania has confirmed show a number; every other trip is 'Price on request' (9 Dec 2026) */
/* 12 Dec 2026 18:15 (Hania): New Year's Bedouin party (fayoum-day) is Request to book, no price shown */
const PRICED=['fayoum-jan','aswan-eid'];TRIPS.forEach(t=>{if(!PRICED.includes(t.id)){t.price=null;if(t.opts)t.opts=t.opts.map(o=>[o[0],null])}});
/* 12 Dec 2026, Hania: the New Year's party says 'Request to book', not 'Price on request' */
TRIPS.forEach(t=>{if(t.id==='fayoum-day')t.priceLabel='Request to book'});
/* Upcoming trips page = the homepage's 'Leaving soon', continued (8 Dec 2026): the same card, the same four-up rows,
   the same featured departures first, then every other trip's next departure. Past dates never show. */
/* Hania's featured departures: the four from 8 Dec 2026, plus Lebanon (28 Jan, 10 Mar) and St Catherine at Eid al-Adha (14 May), added by Hania on 10 Dec 2026.
   The homepage shows the soonest four; the trips page shows them all. Past dates drop off by themselves.
   On a filtered list (one world) with none of these four, the list shows that world's next departures instead, so it never says 0 trips while one is bookable (B4). Always at most 4 cards. */
const FEAT=[['fayoum-day','2026-12-31'],['fayoum-jan','2027-01-08'],['lebanon-cedars','2027-01-28'],['fayoum-jan','2027-01-29'],['aswan-eid','2027-03-10'],['lebanon-cedars','2027-03-10'],['st-catherine','2027-05-14']];
function featDeps(list){const ids=new Set(list.map(t=>t.id)),all=departures().filter(d=>ids.has(d.t.id));
  /* Hania, 11 Dec 2026: only the valid (open) departures, never other trips as filler */
  return FEAT.map(f=>all.find(d=>d.t.id===f[0]&&d.x.iso===f[1])).filter(Boolean)}
/* Only the trips that are really open: the same four as the homepage (Hania, 8 Dec 2026) */
/* Upcoming trips page (11 Dec 2026): Hania's featured departures first, then every other trip's next departure,
   soonest first, so "All trips" really lists all of them and the count matches the cards */
/* 11 Dec 2026 (Hania): only real departures show. The other trips in the data (White Desert, Siwa and the rest) are not running, so the list is Hania's featured departures, soonest first. */
function listDeps(list){return featDeps(list).slice().sort((a,b)=>(a.k||9e9)-(b.k||9e9))}
function upRows(list){const ds=listDeps(list);if(state.tsort==='price')ds.sort((x,y)=>(x.t.price??1e12)-(y.t.price??1e12));return ds.length?`<div class="lsgrid">${ds.map(lsCard).join('')}</div>`:''}
function tripRows(list,per,keep){per=per||4;let ds=list.map(t=>departures().find(d=>d.t.id===t.id)||{t,wd:'',day:'',mon:'',x:{left:0},k:0});if(!keep)ds=ds.sort((a,b)=>(a.k||9e9)-(b.k||9e9));const rows=[];for(let i=0;i<ds.length;i+=per)rows.push(ds.slice(i,i+per));return rows.map(r=>`<div class="lsgrid">${r.map(lsCard).join('')}</div>`).join('')}
function pcard(o){const T=o.go?'a':'button';return `<${T} ${o.go?`href="#${o.go}" `:''}class="${o.go?'bl ':''}tcard pcard ${o.cls||''}" ${o.go?`data-go="${o.go}"`:''} ${o.attrs||''} aria-label="${esc(o.title)}"><div class="tcard-img">${ph(o.img,260)}${o.tag?`<span class="tcard-tag">${o.tag}</span>`:''}${o.cta?`<span class="tc-cta">${/soon/i.test(o.cta)?o.cta:'Explore '+ARW('ne')}</span>`:''}</div><div class="tc-row">${o.go?`<h3>${o.title}</h3>`:`<span class="h3t">${o.title}</span>`}${o.pills&&o.pills.length?`<span class="tc-pills">${o.pills.map(x=>`<span>${x}</span>`).join('')}</span>`:''}</div>${o.desc?`<p class="muted small" style="margin:0">${o.desc}</p>`:''}</${T}>`}
const depOf=t=>departures().find(d=>d.t.id===t.id)||{t,wd:'',day:'',mon:'',x:{left:0},k:0};
function tripCard(t){return lsCard(depOf(t))}
function appBand(title,body){
  return `<section class="sec"><div class="app-band">
    <div class="scanbox" style="display:grid;gap:8px;justify-items:center">${qr(11)}<span class="mono muted">Scan to download</span></div><a href="#app" class="bl btn mobget" data-go="app">Get the app</a>
    <div style="display:grid;gap:10px;min-width:0">${N(1,'App QR code on the website')}${N(10,"Community lives in the app")}
      <h2>${title}</h2><p class="muted" style="max-width:52ch">${body}</p>
      <div class="row"><span class="soon" role="status">Coming soon</span></div></div>
    <div class="phone" aria-hidden="true"><div class="lines"><i style="width:60%"></i></div>${ph('Trip chat',70)}<div class="lines"><i></i><i style="width:70%"></i></div>${ph('Bus details',50)}</div>
  </div></section>`;
}
function jCard(o){return `<a href="#${o.go}" class="bl jc" data-go="${o.go}" aria-label="${esc(o.t)}"><div class="jc-img">${ph(o.img||'Illustration · '+o.t,260,o.src)}</div><div class="jc-meta"><span class="jc-cat">${o.tag}</span><span class="jc-min">${o.mins} min read</span></div><h3>${o.t}</h3>${o.s?`<p class="muted">${o.s}</p>`:''}<span class="jc-read">Read the story ${ARW('e')}</span></a>`}
function readCard(r){return jCard({go:'read-'+r.id,t:r.t,tag:r.tag,mins:r.mins,s:r.s,src:r.img})}
function strip(l){
  const d0=new Date(l.start+'T12:00:00');const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  return l.days.map((k,i)=>{const d=new Date(d0);d.setDate(d.getDate()+i);return `<span class="${k}">${DN[d.getDay()]}<br>${d.getDate()}</span>`}).join('');
}
function stepper(labels,cur){return `<div class="steps">${labels.map((l,i)=>`<span class="${i+1<cur?'done':i+1===cur?'cur':''}">${i+1}. ${l}</span>`).join('')}</div>`}
function setWorld(w){state.world=w||null;if(w)frame.dataset.world=w;else delete frame.dataset.world}
const PREP=[['Now','Confirmation by email and WhatsApp, with your booking reference.'],['7 days before','Your preparation pack: packing list, what to expect, the group chat.'],['24 hours before','Bus details, pickup point and your host\'s number.'],['The trip',''],['After','Your photos, a quick feedback request, and an idea for your next trip.']];

/* ---------- Hero horizon ---------- */
let heroTimer=null,heroRAF=null,heroW='sand';
const P=60;
function horizon(w){
  const a=[];
  for(let i=0;i<=P;i++){const x=i/P;let y;
    if(w==='sea')y=.68+.018*Math.sin(x*Math.PI*10)+.008*Math.sin(x*Math.PI*23);
    else if(w==='sand')y=.64-.12*Math.pow(Math.max(0,Math.sin(x*Math.PI*1.6+.4)),1.6)-.05*Math.max(0,Math.sin(x*Math.PI*3.4+1.2));
    else if(w==='summit'){const s=(f,o)=>1-Math.abs(((x*f+o)%1)*2-1);y=.70-.30*Math.pow(s(2.2,.15),1.4)-.10*s(5.1,.4)}
    else{const seg=Math.floor(x*12),H=[.10,.16,.12,.20,.14,.08,.18,.12,.22,.10,.15,.12,.1][seg];y=.70-H;
      const dome=(c,r,h)=>Math.abs(x-c)<r?h*Math.sqrt(1-Math.pow((x-c)/r,2)):0;y-=dome(.29,.035,.07)+dome(.71,.04,.08);
      if(Math.abs(x-.46)<.009||Math.abs(x-.88)<.009)y-=.16}
    a.push(y)}return a;
}
const SUN={sea:[.80,.30],sand:[.70,.26],summit:[.84,.18],snow:[.76,.24]};
let curY=horizon('sand'),curSun=SUN.sand.slice();
function drawHero(){
  const svg=$('#heroSvg');if(!svg)return;
  const W=1000,H=600;let d=`M0 ${H} `;
  curY.forEach((y,i)=>{d+=`L${(i/P*W).toFixed(1)} ${(y*H).toFixed(1)} `});d+=`L${W} ${H}Z`;
  svg.querySelector('#land').setAttribute('d',d);
  let d2=`M0 ${H} `;curY.forEach((y,i)=>{d2+=`L${(i/P*W).toFixed(1)} ${((y+.09+.01*Math.sin(i))*H).toFixed(1)} `});d2+=`L${W} ${H}Z`;
  svg.querySelector('#land2').setAttribute('d',d2);
  const s=svg.querySelector('#sun');s.setAttribute('cx',curSun[0]*W);s.setAttribute('cy',curSun[1]*H);
}
function morphTo(w){heroScene(arguments[0]);
  heroW=w;const from=curY.slice(),to=horizon(w),fs=curSun.slice(),ts=SUN[w];
  const cap=$('#heroCap');if(cap)cap.innerHTML=heroCap();
  cancelAnimationFrame(heroRAF);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){curY=to;curSun=ts.slice();drawHero();return}
  const t0=performance.now(),Dd=1100;
  const step=now=>{let k=Math.min(1,(now-t0)/Dd);k=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
    curY=from.map((y,i)=>y+(to[i]-y)*k);curSun=[fs[0]+(ts[0]-fs[0])*k,fs[1]+(ts[1]-fs[1])*k];drawHero();
    if(k<1)heroRAF=requestAnimationFrame(step)};
  heroRAF=requestAnimationFrame(step);
}
let HS_=null;
/* Enter sticker: every line the same width, like the real stickers */
function fitEns(){const e=document.getElementById('hqEnter');if(!e)return;const h=e.querySelector('.hq-e1'),W=h&&h.clientWidth;if(!W)return;e.querySelectorAll('.ln').forEach(l=>{l.style.fontSize='20px';const w=l.scrollWidth||1,big=!!l.closest('.hq-e1');l.style.fontSize=Math.min(20*W/w,big?(innerWidth<=600?30:46):(innerWidth<=600?12:15))+'px'})}
addEventListener('resize',()=>requestAnimationFrame(fitEns));addEventListener('load',()=>requestAnimationFrame(fitEns));if(document.fonts)document.fonts.ready.then(()=>fitEns());setTimeout(fitEns,400);
/* Mood picker pill (11 Dec 2026): one pill slides behind Sand, Sea, Summit and Snow. The picker is re-rendered on
   every pick, so the pill remembers where it was drawn (MP_) and the new one starts there, then slides on. */
let MP_=null;
function capMoodPill(){const c=document.getElementById('moodpick'),p=c&&c.querySelector('.mpill');if(!p||!c.classList.contains('has-on'))return;const a=c.getBoundingClientRect(),r=p.getBoundingClientRect();MP_={x:r.left-a.left-c.clientLeft,y:r.top-a.top-c.clientTop,w:r.width,h:r.height,c:getComputedStyle(p).backgroundColor,k:(c.querySelector('button.on')||{dataset:{}}).dataset.pick}}
function placeMoodPill(anim){const c=document.getElementById('moodpick');if(!c)return;let p=c.querySelector('.mpill');
  if(!p){p=document.createElement('i');p.className='mpill';p.setAttribute('aria-hidden','true');c.prepend(p)}
  c.classList.add('pill-ready');const b=c.querySelector('button.on');
  if(!b){if(c.classList.contains('has-on'))capMoodPill();c.classList.remove('has-on');return}
  const to={x:b.offsetLeft,y:b.offsetTop,w:b.offsetWidth,h:b.offsetHeight,c:getComputedStyle(b).getPropertyValue('--wc').trim()},
    set=(g,sx)=>{if(g.c)p.style.setProperty('--pc',g.c);p.style.width=g.w+'px';p.style.height=g.h+'px';p.style.transform=`translate(${g.x}px,${g.y}px)`+(sx?` scaleX(${sx})`:'')},
    settle=()=>{p.style.transition='none';set(to);void p.offsetWidth;p.style.transition=''};
  const from=p.dataset.on?null:MP_;p.dataset.on=1;
  if(!anim||(!from&&!p.style.width)){const was=c.classList.contains('has-on');settle();if(!was){c.classList.add('has-on')}MP_=to;return}
  if(from){p.style.transition='none';set(from);c.classList.add('has-on');const bs=[...c.querySelectorAll('button')];if(from.k)bs.forEach(x=>{x.style.transition='none';x.style.setProperty('color',x.dataset.pick===from.k?'#482813':'#ebebdc','important')});void p.offsetWidth;p.style.transition='';bs.forEach(x=>{x.style.transition='';x.style.removeProperty('color')})}
  const base=parseFloat(p.style.width)||to.w;c.classList.add('has-on');
  p.style.height=to.h+'px';p.style.setProperty('--pc',to.c);p.style.transform=`translate(${to.x}px,${to.y}px) scaleX(${to.w/base})`;
  clearTimeout(p._t);p._t=setTimeout(settle,320);MP_=to}
addEventListener('resize',()=>placeMoodPill(false),{passive:true});
{const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('offscreen',!e.isIntersecting)));const watch=()=>document.querySelectorAll('.memed:not([data-io])').forEach(m=>{m.dataset.io=1;io.observe(m)});watch();new MutationObserver(watch).observe(document.documentElement,{childList:true,subtree:true})}
new MutationObserver(()=>{if(!slugLinks._q){slugLinks._q=1;requestAnimationFrame(()=>{slugLinks._q=0;slugLinks()})}}).observe(document.documentElement,{childList:true,subtree:true});
function heroScene(w){let s=document.getElementById('hsStrip');if(s&&HS_&&HS_!==s&&!HS_.isConnected){s.replaceWith(HS_);s=HS_}if(s)HS_=s;if(s){const n=Math.max(0,ORDER.indexOf(w)),o=+(s.style.getPropertyValue('--i'))||0;s.style.setProperty('--i',n);if(n!==o||!s.querySelector('img.on')){const imgs=[...s.querySelectorAll('img')],fwd=((n-o+4)%4)<=2,d=fwd?1:-1,inc=imgs[n],out=imgs[o];imgs.forEach(x=>x.classList.remove('off'));if(out&&out!==inc){out.classList.remove('on');out.classList.add('off');clearTimeout(out._t);out._t=setTimeout(()=>out.classList.remove('off'),1400)}if(inc){if(+getComputedStyle(inc).opacity<.02){inc.style.transition='none';inc.style.setProperty('--x',(d*4)+'%');void inc.offsetWidth;inc.style.transition=''}inc.classList.add('on')}}}const e=document.getElementById('hqEnter');if(e&&WORLDS[w]){e.dataset.hqenter=w;e.style.setProperty('--wc',`var(--c-${w})`);e.className=e.className.replace(/\bens-\w+/,'ens-'+w);document.getElementById('hqName').textContent=WORLDS[w].name;const k_=document.getElementById('hqK');if(k_)k_.textContent=WORLDS[w].name;const i_=document.getElementById('hqIc');if(i_)i_.innerHTML=wicon(w,30);requestAnimationFrame(fitEns);e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}}
function startCycle(){clearInterval(heroTimer);if(state.world||matchMedia('(prefers-reduced-motion: reduce)').matches||matchMedia('(max-width:700px)').matches)return;
  heroTimer=setInterval(()=>{if(!$('#heroSvg')||state.world){clearInterval(heroTimer);return}morphTo(ORDER[(ORDER.indexOf(heroW)+1)%4])},4200)}

/* ---------- Views ---------- */
const V={};
const HEAD={sand:['Dunes & oases','Go where it goes quiet.'],sea:['Boats & reefs','Find your way to the blue.'],summit:['Peaks & sunrises','Somewhere closer to the sky.'],snow:['Slopes & cedars','Make room for a little wonder.']};
const HEROLINE={sand:'Open landscapes, endless skies and nights under the stars.',sea:'Clear waters, warm sunshine and long days by the sea.',summit:'Open trails, fresh air and views that stretch for miles.',snow:'White landscapes, crisp mornings and cosy evenings.'};
/* Brand stickers (from the explorer's notebook board) */
/* Stickers from the Hajeela sticker sheet: a light touch, photos stay first */
/* stickers drawn in SVG from the brand files (9 Dec 2026) */
const STKSVG={"cold-hands-full-hearts": "<svg viewBox=\"0 0 360 360\" xmlns=\"http://www.w3.org/2000/svg\" CLS style=\"aspect-ratio:360/360\" role=\"img\" aria-label=\"Cold hands. Full hearts.\"><path d=\"M275.2 41.2A170 170 0 1 0 330.2 102.4A46 46 0 0 1 275.2 41.2Z\" fill=\"#ebebdc\"/><path d=\"M263.0 47.5A158 158 0 1 0 322.5 113.8A56 56 0 0 1 263.0 47.5Z\" fill=\"#75cfe7\"/><text x=\"178\" y=\"147.4\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"40\" letter-spacing=\"0\" fill=\"#482813\">COLD</text><text x=\"178\" y=\"189.4\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"40\" letter-spacing=\"0\" fill=\"#482813\">HANDS.</text><text x=\"178\" y=\"231.4\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"40\" letter-spacing=\"0\" fill=\"#482813\">FULL</text><text x=\"178\" y=\"273.4\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"40\" letter-spacing=\"0\" fill=\"#482813\">HEARTS.</text></svg>", "phone-off-fins-on": "<svg viewBox=\"0 0 360 360\" xmlns=\"http://www.w3.org/2000/svg\" CLS style=\"aspect-ratio:360/360\" role=\"img\" aria-label=\"Phone off. Fins on.\"><path d=\"M275.2 41.2A170 170 0 1 0 330.2 102.4A46 46 0 0 1 275.2 41.2Z\" fill=\"#ebebdc\"/><path d=\"M263.0 47.5A158 158 0 1 0 322.5 113.8A56 56 0 0 1 263.0 47.5Z\" fill=\"#75cfe7\"/><text x=\"178\" y=\"162.9\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"48\" letter-spacing=\"0\" fill=\"#482813\">PHONE</text><text x=\"178\" y=\"213.3\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"48\" letter-spacing=\"0\" fill=\"#482813\">OFF.</text><text x=\"178\" y=\"263.7\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"48\" letter-spacing=\"0\" fill=\"#482813\">FINS ON.</text></svg>", "worth-the-uphill": "<svg viewBox=\"0 0 360 360\" xmlns=\"http://www.w3.org/2000/svg\" CLS style=\"aspect-ratio:360/360\" role=\"img\" aria-label=\"Worth the uphill.\"><path d=\"M275.2 41.2A170 170 0 1 0 330.2 102.4A46 46 0 0 1 275.2 41.2Z\" fill=\"#ebebdc\"/><path d=\"M263.0 47.5A158 158 0 1 0 322.5 113.8A56 56 0 0 1 263.0 47.5Z\" fill=\"#f5eea4\"/><text x=\"178\" y=\"162.9\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"48\" letter-spacing=\"0\" fill=\"#482813\">WORTH</text><text x=\"178\" y=\"213.3\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"48\" letter-spacing=\"0\" fill=\"#482813\">THE</text><text x=\"178\" y=\"263.7\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"48\" letter-spacing=\"0\" fill=\"#482813\">UPHILL.</text></svg>", "better-when-shared": "<svg viewBox=\"0 0 360 224\" xmlns=\"http://www.w3.org/2000/svg\" CLS style=\"aspect-ratio:360/224\" role=\"img\" aria-label=\"Better when shared\"><g transform=\"rotate(-3 180 112)\"><circle cx=\"70\" cy=\"120\" r=\"67\" fill=\"#ebebdc\"/><circle cx=\"130\" cy=\"78\" r=\"71\" fill=\"#ebebdc\"/><circle cx=\"205\" cy=\"70\" r=\"73\" fill=\"#ebebdc\"/><circle cx=\"275\" cy=\"95\" r=\"67\" fill=\"#ebebdc\"/><circle cx=\"300\" cy=\"150\" r=\"61\" fill=\"#ebebdc\"/><circle cx=\"230\" cy=\"165\" r=\"67\" fill=\"#ebebdc\"/><circle cx=\"150\" cy=\"168\" r=\"67\" fill=\"#ebebdc\"/><circle cx=\"75\" cy=\"160\" r=\"59\" fill=\"#ebebdc\"/><circle cx=\"70\" cy=\"120\" r=\"58\" fill=\"#75cfe7\"/><circle cx=\"130\" cy=\"78\" r=\"62\" fill=\"#75cfe7\"/><circle cx=\"205\" cy=\"70\" r=\"64\" fill=\"#75cfe7\"/><circle cx=\"275\" cy=\"95\" r=\"58\" fill=\"#75cfe7\"/><circle cx=\"300\" cy=\"150\" r=\"52\" fill=\"#75cfe7\"/><circle cx=\"230\" cy=\"165\" r=\"58\" fill=\"#75cfe7\"/><circle cx=\"150\" cy=\"168\" r=\"58\" fill=\"#75cfe7\"/><circle cx=\"75\" cy=\"160\" r=\"50\" fill=\"#75cfe7\"/><text x=\"185\" y=\"116.1\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"36\" letter-spacing=\"0\" fill=\"#482813\">BETTER WHEN</text><text x=\"185\" y=\"153.9\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"36\" letter-spacing=\"0\" fill=\"#482813\">SHARED</text></g></svg>", "sand-between-plans": "<svg viewBox=\"0 0 360 224\" xmlns=\"http://www.w3.org/2000/svg\" CLS style=\"aspect-ratio:360/224\" role=\"img\" aria-label=\"Sand between plans\"><g transform=\"rotate(-3 180 112)\"><circle cx=\"70\" cy=\"120\" r=\"67\" fill=\"#ebebdc\"/><circle cx=\"130\" cy=\"78\" r=\"71\" fill=\"#ebebdc\"/><circle cx=\"205\" cy=\"70\" r=\"73\" fill=\"#ebebdc\"/><circle cx=\"275\" cy=\"95\" r=\"67\" fill=\"#ebebdc\"/><circle cx=\"300\" cy=\"150\" r=\"61\" fill=\"#ebebdc\"/><circle cx=\"230\" cy=\"165\" r=\"67\" fill=\"#ebebdc\"/><circle cx=\"150\" cy=\"168\" r=\"67\" fill=\"#ebebdc\"/><circle cx=\"75\" cy=\"160\" r=\"59\" fill=\"#ebebdc\"/><circle cx=\"70\" cy=\"120\" r=\"58\" fill=\"#f5eea4\"/><circle cx=\"130\" cy=\"78\" r=\"62\" fill=\"#f5eea4\"/><circle cx=\"205\" cy=\"70\" r=\"64\" fill=\"#f5eea4\"/><circle cx=\"275\" cy=\"95\" r=\"58\" fill=\"#f5eea4\"/><circle cx=\"300\" cy=\"150\" r=\"52\" fill=\"#f5eea4\"/><circle cx=\"230\" cy=\"165\" r=\"58\" fill=\"#f5eea4\"/><circle cx=\"150\" cy=\"168\" r=\"58\" fill=\"#f5eea4\"/><circle cx=\"75\" cy=\"160\" r=\"50\" fill=\"#f5eea4\"/><text x=\"185\" y=\"116.1\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"36\" letter-spacing=\"0\" fill=\"#482813\">SAND BETWEEN</text><text x=\"185\" y=\"153.9\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"36\" letter-spacing=\"0\" fill=\"#482813\">PLANS</text></g></svg>", "salt-in-my-hair": "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" CLS style=\"aspect-ratio:360/160\" role=\"img\" aria-label=\"Salt in my hair\"><g transform=\"rotate(-3 180 80)\"><rect x=\"8\" y=\"14\" width=\"344\" height=\"132\" rx=\"66\" fill=\"#ebebdc\"/><rect x=\"18\" y=\"24\" width=\"324\" height=\"112\" rx=\"56\" fill=\"#482813\"/><text x=\"180\" y=\"75.0\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"30\" letter-spacing=\"0\" fill=\"#ebebdc\">SALT IN</text><text x=\"180\" y=\"106.5\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"30\" letter-spacing=\"0\" fill=\"#ebebdc\">MY HAIR</text></g></svg>", "together-we-discover": "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" CLS style=\"aspect-ratio:360/160\" role=\"img\" aria-label=\"Together, we discover\"><g transform=\"rotate(-3 180 80)\"><rect x=\"8\" y=\"14\" width=\"344\" height=\"132\" rx=\"66\" fill=\"#ebebdc\"/><rect x=\"18\" y=\"24\" width=\"324\" height=\"112\" rx=\"56\" fill=\"#482813\"/><text x=\"180\" y=\"86\" text-anchor=\"middle\" font-family=\"'Noto Kufi Arabic','Geeza Pro',Tahoma,sans-serif\" font-weight=\"800\" font-size=\"40\" fill=\"#ebebdc\" direction=\"rtl\">معًا نكتشف</text><text x=\"180\" y=\"116\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"15\" letter-spacing=\"1.5\" fill=\"#ebebdc\">TOGETHER, WE DISCOVER</text></g></svg>", "a-little-off-route": "<svg viewBox=\"0 0 360 360\" xmlns=\"http://www.w3.org/2000/svg\" CLS style=\"aspect-ratio:360/360\" role=\"img\" aria-label=\"A little off route. The world is still big.\"><circle cx=\"180\" cy=\"180\" r=\"176\" fill=\"#ebebdc\"/><circle cx=\"180\" cy=\"180\" r=\"166\" fill=\"#f5eea4\"/><circle cx=\"180\" cy=\"180\" r=\"112\" fill=\"none\" stroke=\"#482813\" stroke-width=\"2.5\"/><path id=\"stk-ring\" d=\"M180 180m-128 0a128 128 0 1 1 256 0a128 128 0 1 1 -256 0\" fill=\"none\"/><text font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"22\" letter-spacing=\"4.2\" fill=\"#482813\"><textPath href=\"#stk-ring\" startOffset=\"0\">A LITTLE OFF ROUTE · THE WORLD IS STILL BIG ·</textPath></text><path transform=\"translate(104.3 159.0) scale(0.0994)\" d=\"M1402.93 41.65c-5.97 23.64 -29.31 42.43 -46.25 58.02 -39.43 36.29 -87.61 62.09 -123 104 -15 17.75 -64.95 69.4 -53.2 97.62 11.51 27.65 76.65 -29.64 101.13 -27.08 15.46 1.61 28.96 14.75 30.95 30.18 1.96 15 -6.24 29.94 -17.91 39.59 -27.19 22.5 -64.84 23.4 -98.33 26.15 -19.28 1.58 -38.77 3.44 -57.45 -2.75 -14.67 -4.88 -30.54 -15.52 -36.18 -30.59 -10.44 -27.92 10.53 -51.86 24.92 -74.14 17.86 -27.59 35.23 -55.84 55.03 -82.18 41.83 -55.68 105.69 -84.58 150.16 -137.29 12.54 -14.86 33.89 -50.5 57.45 -39.65 7.39 3.41 12.05 11.21 13.39 19.25 1.09 6.63 0.71 12.92 -0.79 18.9ZM879.92 319.53c-2.02 -7.2 -8.43 -12.43 -15.41 -15.22 -7.85 -3.14 -17.07 -4.55 -25.55 -4.83 -15.16 -0.52 -31.3 1.5 -45.54 6.9 -10.53 3.95 -16.31 10.28 -27.62 11.97 -11.4 1.69 -23.18 -5.67 -25.63 -17.04 -0.65 -3.22 -0.6 -6.24 0.08 -9.03 2.21 -9.11 10.83 -15.65 19.82 -19.55 14.32 -6.19 27.46 -8.1 42.86 -9.43 31.41 -2.75 60.81 -17.37 57.43 -53.63 -4.23 -45.21 -53.74 -51.51 -87.83 -33.73 -34.71 18.08 -67.98 66.1 -80.82 102.12 -9.11 25.55 -6 56.06 12.95 75.34 19.8 20.18 57.7 28.39 79.43 5.32 3.14 -3.33 5.62 -7.2 8.89 -10.33 10.06 -9.79 15.73 -4.06 17.97 7.09 8.29 40.93 77.03 -6.71 68.99 -35.94ZM787.12 202.14c18.79 -8.29 36.95 -8.4 40.52 -0.27 3.6 8.15 -8.73 21.49 -27.54 29.75 -18.79 8.29 -36.89 8.43 -40.52 0.27 -3.57 -8.13 8.75 -21.46 27.54 -29.75ZM622.27 204c1.91 -1.61 3.79 -3.22 5.64 -4.85 11.67 -10.36 23.94 -20.31 37.98 -27.29 6.71 -3.35 14.86 -5.94 21.46 -2.37 16.5 8.92 9.3 31.98 2.37 44.83 -10.33 19.09 -22.17 31.6 -39.35 44.72 -7.14 5.45 -13.82 13.42 -12.9 22.36 0.55 5.13 3.49 9.65 6.38 13.93 16.12 23.94 33.87 55.22 40.36 84.15 6.57 29.29 -3.19 57.15 -28.06 71.88 -35.88 21.27 -89.03 12.87 -111.77 -22.52 -6.16 -9.6 -10.58 -20.31 -13.17 -31.41 -2.18 -9.43 -5.81 -25.47 0.71 -33.78 2.51 -3.19 6.14 -5.4 10.01 -6.65 14.45 -4.72 23.64 3.52 30.89 15.13 10.25 16.44 24.24 34.11 46.49 29.86 17.56 -3.35 18.21 -23.37 14.97 -37.52 -5.07 -22.2 -17.72 -47.45 -35.26 -61.95 -22.36 -18.51 -29.86 -23.61 -30.32 -35.86 -0.52 -14.04 12.41 -26.45 24.76 -38.31 9.03 -8.67 19.11 -16.22 28.74 -24.27ZM551.04 140.08a36.62 36.62 0 1 0 73.24 0a36.62 36.62 0 1 0 -73.24 0ZM1521.84 315.8c-3.35 -6.46 -10.33 -10.01 -16.06 -14.51 -20.26 -16.03 -24.32 -44.39 -32.64 -68.88 -7.14 -21.1 -19.03 -41.45 -37.38 -54.13 -18.41 -12.68 -44.09 -16.22 -63.15 -4.69 -23.29 14.1 -29.97 44.12 -35.88 70.68 -6.98 31.03 -15.9 62.42 -13.2 94.15 1.17 13.85 6.63 29.78 19.96 33.65 9.76 2.81 20.04 -2.13 28.22 -8.1 19.99 -14.7 34.41 -36.48 55.84 -48.92 0.68 -0.38 1.39 -0.76 2.13 -1.15 5.45 -2.78 11.67 -4.58 17.81 -4.09 3.03 0.25 5.97 1.06 8.56 2.56 0.38 0.22 0.76 0.46 1.15 0.68 1.39 0.9 2.7 1.94 3.95 3.05 1.91 1.64 3.74 3.41 5.59 5.07 3.16 2.84 6.27 5.73 9.43 8.62 4.17 3.84 8.51 7.61 13.39 10.55 4.28 2.59 9.13 4.58 14.23 4.36 5.73 -0.25 10.66 -3.44 14.51 -7.53 5.32 -5.59 7.09 -14.53 3.52 -21.4ZM1427.8 265.46c-4.91 18.35 -22.58 29.61 -39.43 25.09 -16.88 -4.53 -26.56 -23.04 -21.65 -41.45 4.94 -18.41 22.6 -29.64 39.48 -25.14 16.88 4.53 26.56 23.1 21.62 41.47ZM1087.31 319.61c-1.99 -7.2 -8.43 -12.46 -15.41 -15.24 -7.85 -3.14 -17.12 -4.55 -25.55 -4.83 -15.22 -0.52 -31.36 1.53 -45.59 6.9 -10.53 3.98 -16.31 10.28 -27.62 11.97 -11.43 1.69 -23.23 -5.62 -25.66 -17.04 -0.68 -3.22 -0.63 -6.24 0.08 -9 2.21 -9.13 10.83 -15.68 19.82 -19.58 14.32 -6.22 27.49 -8.13 42.92 -9.43 31.41 -2.75 60.86 -17.37 57.45 -53.66 -4.23 -45.24 -53.77 -51.56 -87.86 -33.78 -34.74 18.13 -68.09 66.12 -80.88 102.2 -9.13 25.58 -6 56.09 12.92 75.37 19.85 20.18 57.75 28.44 79.48 5.32 3.14 -3.3 5.62 -7.2 8.92 -10.33 10.06 -9.79 15.76 -4.06 17.97 7.12 8.29 40.93 77.11 -6.71 69.01 -35.97ZM994.52 202.14c18.79 -8.29 36.95 -8.4 40.52 -0.27 3.6 8.15 -8.73 21.49 -27.49 29.75 -18.79 8.29 -36.95 8.43 -40.52 0.27 -3.6 -8.13 8.73 -21.46 27.49 -29.75ZM558.9 315.8c-3.35 -6.46 -10.33 -10.01 -16.06 -14.51 -20.26 -16.03 -24.32 -44.39 -32.64 -68.88 -7.14 -21.1 -19.03 -41.45 -37.38 -54.13 -18.41 -12.68 -44.09 -16.22 -63.15 -4.69 -23.29 14.1 -29.97 44.12 -35.88 70.68 -6.98 31.03 -15.9 62.42 -13.2 94.15 1.17 13.85 6.63 29.78 19.96 33.65 9.76 2.81 20.04 -2.13 28.22 -8.1 19.99 -14.7 34.41 -36.48 55.84 -48.92 0.68 -0.38 1.39 -0.76 2.13 -1.15 5.45 -2.78 11.67 -4.58 17.81 -4.09 3.03 0.25 5.97 1.06 8.56 2.56 0.38 0.22 0.76 0.46 1.15 0.68 1.39 0.9 2.7 1.94 3.95 3.05 1.91 1.64 3.74 3.41 5.59 5.07 3.16 2.84 6.27 5.73 9.43 8.62 4.17 3.84 8.51 7.61 13.39 10.55 4.28 2.59 9.13 4.58 14.23 4.36 5.73 -0.25 10.66 -3.44 14.51 -7.53 5.32 -5.59 7.09 -14.53 3.52 -21.4ZM464.85 265.46c-4.91 18.35 -22.58 29.61 -39.43 25.09 -16.88 -4.53 -26.56 -23.04 -21.65 -41.45 4.94 -18.41 22.6 -29.64 39.48 -25.14 16.88 4.53 26.56 23.1 21.62 41.47ZM332.2 258.18c0.16 46.05 -21.81 107.98 -68.74 114.74 -8.53 1.23 -18.02 -0.79 -23.8 -7.2 -5.59 -6.19 -6.08 -15.27 -5.18 -23.56 0.95 -8.73 5.94 -17.86 8.86 -26.04 5.92 -16.52 12.43 -33.27 13.93 -50.91 1.23 -14.18 -1.23 -38.67 -17.45 -44.23 -8.02 -2.75 -16.96 1.45 -22.99 7.42 -17.15 16.96 -28.39 39.1 -46.35 55.76 -17.12 15.9 -38.37 27.76 -62.36 26.97 -38.53 -1.25 -57.4 -48.35 -68.25 -80.33 -9.24 -27.24 -14.97 -61.79 -22.33 -89.57 -7.47 -28.09 -11.89 -56.88 -15.54 -85.67 -2.45 -19.28 -7.66 -56.93 21.79 -55.52 16.55 0.79 22.85 22.28 28.28 35.07 17.89 42.07 23.67 86.76 42.1 128.65 6.74 15.3 10.47 28.22 23.83 41.23 16.31 15.9 40.71 -1.8 56.85 -14.48 59.61 -46.87 153.11 -23.72 157.25 63.23 0.08 1.5 0.08 2.97 0.08 4.47Z\" fill=\"#482813\"/></svg>", "making-memories": "<svg viewBox=\"0 0 360 208\" xmlns=\"http://www.w3.org/2000/svg\" CLS style=\"aspect-ratio:360/208\" role=\"img\" aria-label=\"Making memories somewhere. Hajeela, 2027\"><g transform=\"rotate(-2 180 104)\"><rect x=\"6\" y=\"8\" width=\"348\" height=\"192\" rx=\"16\" fill=\"#ebebdc\"/><rect x=\"14\" y=\"16\" width=\"332\" height=\"176\" rx=\"12\" fill=\"#f8f7f0\"/><circle cx=\"262\" cy=\"16\" r=\"11\" fill=\"#ebebdc\"/><circle cx=\"262\" cy=\"192\" r=\"11\" fill=\"#ebebdc\"/><path d=\"M262 34V174\" stroke=\"#482813\" stroke-width=\"2\" stroke-dasharray=\"5 6\" opacity=\".5\"/><text x=\"32\" y=\"60\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"22\" letter-spacing=\".5\" fill=\"#482813\">MAKING</text><text x=\"32\" y=\"86\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"22\" letter-spacing=\".5\" fill=\"#482813\">MEMORIES</text><text x=\"32\" y=\"112\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"22\" letter-spacing=\".5\" fill=\"#482813\">SOMEWHERE.</text><path transform=\"translate(30.1 137.0) scale(0.1300)\" d=\"M210.81 198.47c-3.32 1.99 -8.26 1.45 -14.06 1.4 -5.72 -0.05 -16.41 0.76 -21.75 -1.14 -5.72 -2.04 -4.99 -13.99 -5.69 -18.89 -1.28 -9.06 -2.35 -18.14 -3.3 -27.23 -1.14 -10.84 -1.94 -21.72 -2.88 -32.59 -0.43 -4.94 -0.89 -9.87 -1.37 -14.8 -0.38 -3.99 0.04 -9.22 -1.95 -12.82 -0.38 -0.71 -2.57 -2.86 -5.52 -2.85 -1.91 0 -3.29 0.94 -3.74 1.23 -4.57 3.07 -4.38 10.28 -4.61 15.08 -0.77 16.1 -2.31 32.26 -2.4 48.38 0 0 -0.18 31.4 -3.55 41.16 -0.3 0.88 -0.84 2.14 -2.06 3.06 -1.74 1.31 -3.71 1.05 -7.25 1.05 -3.13 0 3.47 0.21 -7.22 0.35 -7.14 0.09 -14.29 -0.03 -21.44 -0.13 -5.17 -0.08 -10.9 -0.08 -13.45 -5.47 -3.36 -7.06 -6.34 -36.57 -11.03 -41.22 -0.64 -0.64 -1.4 -1.23 -2.29 -1.37 -1.75 -0.27 -3.24 1.25 -4.15 2.76 -6.08 10.09 -2.63 28.32 -3.84 39.75 -0.37 3.46 -5.01 5.72 -8.5 5.7l-52.06 -0.1c-4.69 -0.04 -7.92 -4.72 -6.32 -9.13 3.52 -9.69 7.38 -17.36 10.04 -18.38 1.54 -0.59 2.88 -0.72 3.89 -0.7 1.34 0.03 2.66 0.46 3.74 1.3 0 0 2.58 1.99 2.58 1.99 3.21 2.48 7.44 1.66 9.61 -1.67 1.03 -1.6 1.58 -3.45 2.1 -5.28 4.85 -16.94 8.56 -34.75 15.12 -51.36 3.04 -7.71 11.92 -30 23.4 -29.85 6.63 0.08 11.67 7.62 14.63 12.06 4.43 6.63 6.49 14.28 9.06 21.73 1.63 4.7 5.69 18.86 12.13 19.14 11.86 0.5 12.13 -33.22 13.12 -39.93 3.36 -22.57 5.84 -45.5 10.14 -67.91 1.99 -10.41 5.91 -24.58 16.03 -29.98 7.1 -3.79 13.7 -1.22 18.13 4.66 4.76 6.32 7.74 14.04 10.42 21.41 5.07 13.94 8.77 28.38 12.14 42.81 1.45 6.18 2.81 12.38 4.1 18.59 5.08 22.25 10.15 44.5 15.22 66.76 1.84 8.05 3.67 16.1 5.51 24.15 1.18 5.18 5.4 14.68 -0.7 18.33Z\" fill=\"#482813\"/><path transform=\"translate(72.1 137.0) scale(0.1300)\" d=\"M100.46 191.85c-2.02 -13.8 -22.2 -10.6 -30.13 -19.92 -13.98 -12.77 -14.4 -36.04 -6.27 -52.18 2.93 -5.82 6.99 -15.89 13.79 -16.24 5.01 -0.26 8.05 3.64 8.61 8.2 2.02 16.43 0.89 34.54 10.33 48.97 3.1 4.72 9.33 9.77 15.16 6.55 8.17 -4.5 3.41 -27.24 1.48 -35.52 -1.07 -6.19 -9.83 -22.23 -7.82 -25.77 0.52 -0.92 10.02 6.58 10.89 7.26 6.35 4.96 13.08 9.31 20.33 12.85 3.42 1.67 7.1 3.1 10.93 3.45 -5.27 -0.47 31.49 10.2 6.2 -18.29 -6.97 -7.85 -16.9 -13.05 -26.14 -17.76 -4.27 -2.12 -9.13 -4.02 -13.46 -5.9 -7.51 -3.05 -3.34 -4.29 1.56 -5.24 11.6 -2.24 23.47 -2.12 35.2 -3.12 5.9 -0.51 11.81 -1.3 17.54 -2.82 4.62 -1.23 11.3 -2.7 13.28 -7.72 1.86 -4.72 -1 -9.5 -5.26 -11.65 -5.52 -2.79 -13.37 -2.48 -19.43 -2.62 -16.31 -0.36 -31.9 3.19 -46.66 9.91 -2.16 0.98 -5.81 2.93 -8.23 1.79 -2.17 -1.03 -1.87 -3.85 -1.62 -5.83 2.05 -16.46 -0.52 -38.58 -12.45 -51.14 -3.59 -3.78 -8.9 -7.19 -13.94 -8.56 -25.08 -6.86 3.45 52.15 -0.52 58.7 -2.45 4.03 -13.83 -4.09 -16.36 -5.59 -5.54 -3.3 -11.25 -6.33 -17.08 -9.09 -5.56 -2.62 -11.28 -5.01 -17.32 -6.12 -2.45 -0.45 -5.01 -0.68 -7.41 0s-4.6 2.48 -5.18 4.9c-0.66 2.69 0.75 5.45 2.38 7.69 6.7 9.17 17.73 13.2 27.95 17.13 1.7 0.66 10.79 2.69 10.63 5.37 -0.13 2.21 -7.26 3.38 -10.55 3.99 -11.68 2.19 -37.72 9.86 -40.87 21.6 1.72 11.73 34.94 1.51 43.06 -0.12 12.36 -3.45 14.91 -2.99 6.15 4.85 -14.39 11.69 -28.84 24.51 -36.36 41.47 -5.93 13.75 -14.08 32.73 -3.1 45.86 4.06 4.25 12.58 7.66 18.25 8.06 9.66 0.58 19.4 0.4 28.86 0.58 9.04 0.09 18.53 0.37 27.92 -0.07 5.54 -0.27 12.96 -0.29 15.12 -4.56 0.61 -1.22 0.64 -2.46 0.56 -3.37Z\" fill=\"#482813\"/><path transform=\"translate(112.2 137.0) scale(0.1300)\" d=\"M181.68 65.17c-0.92 13.04 -5.12 25.93 -12.2 37.06 -6.53 10.27 -16.66 18.04 -28.95 19.76 -8.98 1.26 -20.59 -1.05 -25.83 -9.12 -4.33 -6.68 -6.11 -17.49 -1.82 -24.61 1.01 -1.68 2.92 -2.89 4.7 -2.33 4.59 1.46 4.83 8.09 7.19 11.76 5.49 8.54 15.25 3.15 18.97 -4.39 2.46 -4.99 2.78 -11.05 1.44 -16.52 -1.83 -7.44 -6.66 -15 -13.09 -18.51 0 0 -9.2 -5.07 -20.67 -3.23 -27.3 4.38 -40.21 34.71 -32.24 62.03 8.5 29.11 32.15 47.55 58.66 53.12 7.73 1.63 15.6 2.39 23.46 2.69 6.8 0.27 14.49 1.32 18.05 8.69 1.77 3.67 1.94 8.09 -0.22 11.63 -4.83 7.91 -18.08 6.29 -25.57 6.5 -18.32 0.48 -36.68 0.27 -55.04 0.04 -3.93 -0.05 -7.88 -0.1 -11.81 -0.13 -11.71 -0.15 -23.42 -0.23 -35.13 -0.06 -1.09 0.02 -2.19 0.02 -3.28 0.04 -6.31 -0.06 -12.64 -0.19 -18.95 -0.6 -7.09 -0.55 -17.77 -5.22 -22.85 -11.03 -15.07 -17.25 0.11 -61.94 5.32 -76.71 4.82 -13.66 24.78 -70.17 70.57 -97.36 25.71 -15.27 65.77 -23.21 86.33 4.6 10.07 13.63 14.13 30.28 12.97 46.71Z\" fill=\"#482813\"/><path transform=\"translate(150.2 137.0) scale(0.1300)\" d=\"M103.42 74.11c0.41 0.19 0.99 0.17 1.42 -0.08 0.88 -0.52 0.88 -1.94 0.9 -3.06 0.46 -21.18 7.1 -44.86 23.78 -59.07 2.38 -2.03 4.95 -3.83 7.68 -5.34 4.27 -2.37 9.17 -4.05 14 -3.33 4.83 0.72 9.45 4.39 10.03 9.24 0.38 3.22 -0.99 6.41 -2.85 9.06 -6.92 9.88 -16.35 17.86 -24.04 27.12 -2.04 2.46 -3.65 5.4 -5.3 8.11 -2.4 3.98 -4.8 8.06 -6.61 12.35 -0.5 1.19 -1.12 2.53 -1.22 3.83 -0.04 0.46 0.11 1.54 0.63 1.73 1.7 0.62 3.42 -2.63 4.16 -3.66 1.44 -2.01 2.96 -3.98 4.53 -5.88 8.83 -10.64 19.76 -20.23 32.74 -25.34 8.74 -3.33 18.48 -4.78 27.47 -2.26 4.16 1.16 8.92 5.04 10.22 9.16 0.83 2.63 0.28 5.52 -0.89 8.01 -3.08 6.54 -9.84 9.19 -16.44 10.79 -7.43 1.81 -14.81 3.31 -21.99 6 -5.43 2.04 -10.83 4.19 -16.14 6.53 -2.61 1.15 -5.2 2.36 -7.76 3.63 -0.88 0.44 -2.46 1.1 -2.97 1.97 -1.16 2.03 3.02 1.22 4.04 1.03 8.49 -1.6 17.41 -2.98 26.07 -2.98 8.64 -0.31 17.35 0.2 25.8 2.05 7.03 1.54 14.56 3.91 18.32 10.62 3.32 5.95 4.45 14.32 1.32 20.59 -1.15 2.31 -3.03 4.32 -5.42 5.31 -7.8 3.19 -17.41 -3.35 -23.79 -7.17 -5.78 -3.46 -11.39 -6 -17.5 -8.98 -4.26 -2.07 -8.81 -3.34 -13.32 -4.74 -2.53 -0.78 -5.02 -1.7 -7.6 -2.31 -1.13 -0.27 -6.63 -1.71 -7.03 0.13 -0.1 0.45 0.35 0.81 0.76 1.02 1.02 0.51 2.07 0.63 3.16 0.88 1.29 0.3 2.56 0.64 3.82 1.01 2.5 0.73 4.97 1.6 7.39 2.56 4.85 1.95 9.52 4.32 14.05 6.92 1.47 0.84 2.93 1.72 4.38 2.6 18.5 11.34 34.35 32.58 32.38 45.4 -1.01 6.6 -4.84 10.34 -4.84 10.34 -1.24 1.21 -3.73 3.65 -7.38 4 -14.52 1.38 -24.86 -13.52 -29.46 -25.32 -2.63 -6.74 -4.82 -13.55 -9.27 -19.37 -4.63 -6.05 -10.3 -11.53 -17.06 -15.14 -0.04 -0.02 -0.07 -0.04 -0.12 -0.06 -0.16 -0.09 -0.33 -0.17 -0.51 -0.19 -0.23 -0.02 -0.46 0.09 -0.64 0.24 -0.42 0.34 -0.64 0.88 -0.66 1.41 -0.06 1.94 1.94 3.32 3.13 4.57 0.86 0.91 1.74 1.8 2.6 2.72 0.49 0.53 0.98 1.05 1.47 1.6 0.21 0.24 1.14 1.64 1.41 1.64 0 0 2.02 1.65 5.63 8.3 5.5 10.13 8.51 22.19 9.13 33.85 0.9 16.77 -10.14 33.02 -27.96 33.81 -2.64 0.12 -5.53 -0.24 -7.37 -2.13 -1.42 -1.46 -1.93 -3.61 -1.83 -5.64 0.37 -7.31 5.08 -13.97 7.25 -20.79 2.44 -7.69 4.49 -16.15 4.43 -24.26 -0.07 -8.95 -3.03 -17.45 -5.91 -25.81 -0.23 -0.67 -0.58 -1.45 -1.28 -1.58 -0.66 -0.13 -1.3 0.46 -1.47 1.11 -0.18 0.65 -0.03 1.34 0.13 2 0.74 3.14 1.8 6.38 2.01 9.61 0.52 4.43 0.58 8.92 0.2 13.36 -0.76 8.71 -3.24 17.32 -7.56 24.94 -6.52 11.51 -19.09 25.84 -32.87 27.86 -8.85 1.3 -23.27 -7 -19.09 -17.92 4.29 -11.24 16.34 -20.35 24.53 -28.38 4.61 -4.52 8.76 -9.6 11.7 -15.37 1.29 -2.51 5.42 -12.98 3.74 -15.65 -0.47 -0.76 -9.56 13.29 -10.77 14.76 -7.04 8.61 -16.43 15.33 -26.05 20.76 -5.01 2.83 -10.78 5.52 -17.35 7.75 -12.88 4.36 -31.92 3.24 -39.34 -9.98 -4.1 -7.31 -2.87 -17.59 3.7 -22.81 5.45 -4.32 13.26 -5.07 20.22 -5.17 8.81 -0.13 17.58 -1.69 26.3 -3.11 4.18 -0.68 8.35 -2.06 12.38 -3.29 5.59 -1.71 12.23 -3.31 16.6 -7.4 0.14 -0.29 0.28 -0.66 0.12 -0.96 -1.09 -2.14 -14.05 4.51 -29.82 6.62 -9.95 1.33 -17.67 0.39 -22.57 -0.21 -10.03 -1.22 -20.85 -3.05 -28.76 -9.86 -6.78 -5.83 -10.55 -15.88 -6.92 -24.05 0.71 -1.6 1.71 -3.13 3.13 -4.15 4.78 -3.45 13.35 -1.03 18.48 0.41 6.65 1.86 12.84 4.99 19.42 7.04 10.12 3.16 20.55 4.49 31.03 5.83 0 0 11.29 0.97 11.69 -0.41 0.04 -0.12 0.03 -0.31 -0.03 -0.5 -0.29 -0.99 -2.7 -1.12 -3.48 -1.23 -1.85 -0.28 -3.68 -0.48 -5.52 -0.86 -12.32 -2.54 -26.14 -7.23 -34.8 -16.57 -14.1 -15.21 -21.94 -41.89 1.06 -53.01 10.19 -4.93 14.05 6.6 16.29 14.23 2.6 8.84 6.68 17.23 11.91 24.8 2.62 3.8 5.52 7.39 8.69 10.73 2.56 2.7 6.03 6.87 9.68 8.06 0.01 0 0.03 0 0.04 0.01 2.57 0.76 1.1 -2.58 0.63 -3.6 -0.88 -1.9 -1.89 -3.75 -2.86 -5.6 -2.71 -5.16 -5.43 -10.31 -7.73 -15.67 -0.27 -0.63 -0.53 -1.25 -0.78 -1.88 -1.79 -4.47 -7.51 -19.29 -3.32 -34.74 1.43 -5.27 3.37 -8.56 5.74 -10.89 3.58 -3.52 8.53 -5.35 14.87 -6.3 3.8 -0.56 7.46 1.59 9.18 4.93 1.7 3.31 1.8 6.64 1.64 8.3 -1.7 18.22 -2.65 36.5 -4.13 54.74 -0.13 1.59 -0.38 5.37 1.16 6.07Z\" fill=\"#482813\"/><text transform=\"translate(304 104) rotate(90)\" text-anchor=\"middle\" font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" font-size=\"15\" letter-spacing=\"2\" fill=\"#482813\">HAJEELA, 2027</text></g></svg>", "meet-me-out-there": "<svg viewBox=\"0 0 360 207\" xmlns=\"http://www.w3.org/2000/svg\" CLS style=\"aspect-ratio:360/207\" role=\"img\" aria-label=\"Meet me out there. Hajeela\"><g transform=\"rotate(-3 180 100)\"><g font-family=\"Manrope,system-ui,sans-serif\" font-weight=\"800\" text-anchor=\"middle\" stroke=\"#ebebdc\" stroke-width=\"18\" stroke-linejoin=\"round\" paint-order=\"stroke\"><text x=\"180\" y=\"66\" font-size=\"64\" fill=\"#ed5f5f\" letter-spacing=\"-1\">MEET ME</text><text x=\"180\" y=\"138\" font-size=\"64\" fill=\"#482813\" letter-spacing=\"-1\">OUT THERE.</text></g><rect x=\"196\" y=\"156\" width=\"150\" height=\"44\" rx=\"22\" fill=\"#ebebdc\"/><path transform=\"translate(210.1 165.0) scale(0.1300)\" d=\"M100.46 191.85c-2.02 -13.8 -22.2 -10.6 -30.13 -19.92 -13.98 -12.77 -14.4 -36.04 -6.27 -52.18 2.93 -5.82 6.99 -15.89 13.79 -16.24 5.01 -0.26 8.05 3.64 8.61 8.2 2.02 16.43 0.89 34.54 10.33 48.97 3.1 4.72 9.33 9.77 15.16 6.55 8.17 -4.5 3.41 -27.24 1.48 -35.52 -1.07 -6.19 -9.83 -22.23 -7.82 -25.77 0.52 -0.92 10.02 6.58 10.89 7.26 6.35 4.96 13.08 9.31 20.33 12.85 3.42 1.67 7.1 3.1 10.93 3.45 -5.27 -0.47 31.49 10.2 6.2 -18.29 -6.97 -7.85 -16.9 -13.05 -26.14 -17.76 -4.27 -2.12 -9.13 -4.02 -13.46 -5.9 -7.51 -3.05 -3.34 -4.29 1.56 -5.24 11.6 -2.24 23.47 -2.12 35.2 -3.12 5.9 -0.51 11.81 -1.3 17.54 -2.82 4.62 -1.23 11.3 -2.7 13.28 -7.72 1.86 -4.72 -1 -9.5 -5.26 -11.65 -5.52 -2.79 -13.37 -2.48 -19.43 -2.62 -16.31 -0.36 -31.9 3.19 -46.66 9.91 -2.16 0.98 -5.81 2.93 -8.23 1.79 -2.17 -1.03 -1.87 -3.85 -1.62 -5.83 2.05 -16.46 -0.52 -38.58 -12.45 -51.14 -3.59 -3.78 -8.9 -7.19 -13.94 -8.56 -25.08 -6.86 3.45 52.15 -0.52 58.7 -2.45 4.03 -13.83 -4.09 -16.36 -5.59 -5.54 -3.3 -11.25 -6.33 -17.08 -9.09 -5.56 -2.62 -11.28 -5.01 -17.32 -6.12 -2.45 -0.45 -5.01 -0.68 -7.41 0s-4.6 2.48 -5.18 4.9c-0.66 2.69 0.75 5.45 2.38 7.69 6.7 9.17 17.73 13.2 27.95 17.13 1.7 0.66 10.79 2.69 10.63 5.37 -0.13 2.21 -7.26 3.38 -10.55 3.99 -11.68 2.19 -37.72 9.86 -40.87 21.6 1.72 11.73 34.94 1.51 43.06 -0.12 12.36 -3.45 14.91 -2.99 6.15 4.85 -14.39 11.69 -28.84 24.51 -36.36 41.47 -5.93 13.75 -14.08 32.73 -3.1 45.86 4.06 4.25 12.58 7.66 18.25 8.06 9.66 0.58 19.4 0.4 28.86 0.58 9.04 0.09 18.53 0.37 27.92 -0.07 5.54 -0.27 12.96 -0.29 15.12 -4.56 0.61 -1.22 0.64 -2.46 0.56 -3.37Z\" fill=\"#482813\"/><path transform=\"translate(242.6 163.0) scale(0.0648)\" d=\"M1402.93 41.65c-5.97 23.64 -29.31 42.43 -46.25 58.02 -39.43 36.29 -87.61 62.09 -123 104 -15 17.75 -64.95 69.4 -53.2 97.62 11.51 27.65 76.65 -29.64 101.13 -27.08 15.46 1.61 28.96 14.75 30.95 30.18 1.96 15 -6.24 29.94 -17.91 39.59 -27.19 22.5 -64.84 23.4 -98.33 26.15 -19.28 1.58 -38.77 3.44 -57.45 -2.75 -14.67 -4.88 -30.54 -15.52 -36.18 -30.59 -10.44 -27.92 10.53 -51.86 24.92 -74.14 17.86 -27.59 35.23 -55.84 55.03 -82.18 41.83 -55.68 105.69 -84.58 150.16 -137.29 12.54 -14.86 33.89 -50.5 57.45 -39.65 7.39 3.41 12.05 11.21 13.39 19.25 1.09 6.63 0.71 12.92 -0.79 18.9ZM879.92 319.53c-2.02 -7.2 -8.43 -12.43 -15.41 -15.22 -7.85 -3.14 -17.07 -4.55 -25.55 -4.83 -15.16 -0.52 -31.3 1.5 -45.54 6.9 -10.53 3.95 -16.31 10.28 -27.62 11.97 -11.4 1.69 -23.18 -5.67 -25.63 -17.04 -0.65 -3.22 -0.6 -6.24 0.08 -9.03 2.21 -9.11 10.83 -15.65 19.82 -19.55 14.32 -6.19 27.46 -8.1 42.86 -9.43 31.41 -2.75 60.81 -17.37 57.43 -53.63 -4.23 -45.21 -53.74 -51.51 -87.83 -33.73 -34.71 18.08 -67.98 66.1 -80.82 102.12 -9.11 25.55 -6 56.06 12.95 75.34 19.8 20.18 57.7 28.39 79.43 5.32 3.14 -3.33 5.62 -7.2 8.89 -10.33 10.06 -9.79 15.73 -4.06 17.97 7.09 8.29 40.93 77.03 -6.71 68.99 -35.94ZM787.12 202.14c18.79 -8.29 36.95 -8.4 40.52 -0.27 3.6 8.15 -8.73 21.49 -27.54 29.75 -18.79 8.29 -36.89 8.43 -40.52 0.27 -3.57 -8.13 8.75 -21.46 27.54 -29.75ZM622.27 204c1.91 -1.61 3.79 -3.22 5.64 -4.85 11.67 -10.36 23.94 -20.31 37.98 -27.29 6.71 -3.35 14.86 -5.94 21.46 -2.37 16.5 8.92 9.3 31.98 2.37 44.83 -10.33 19.09 -22.17 31.6 -39.35 44.72 -7.14 5.45 -13.82 13.42 -12.9 22.36 0.55 5.13 3.49 9.65 6.38 13.93 16.12 23.94 33.87 55.22 40.36 84.15 6.57 29.29 -3.19 57.15 -28.06 71.88 -35.88 21.27 -89.03 12.87 -111.77 -22.52 -6.16 -9.6 -10.58 -20.31 -13.17 -31.41 -2.18 -9.43 -5.81 -25.47 0.71 -33.78 2.51 -3.19 6.14 -5.4 10.01 -6.65 14.45 -4.72 23.64 3.52 30.89 15.13 10.25 16.44 24.24 34.11 46.49 29.86 17.56 -3.35 18.21 -23.37 14.97 -37.52 -5.07 -22.2 -17.72 -47.45 -35.26 -61.95 -22.36 -18.51 -29.86 -23.61 -30.32 -35.86 -0.52 -14.04 12.41 -26.45 24.76 -38.31 9.03 -8.67 19.11 -16.22 28.74 -24.27ZM551.04 140.08a36.62 36.62 0 1 0 73.24 0a36.62 36.62 0 1 0 -73.24 0ZM1521.84 315.8c-3.35 -6.46 -10.33 -10.01 -16.06 -14.51 -20.26 -16.03 -24.32 -44.39 -32.64 -68.88 -7.14 -21.1 -19.03 -41.45 -37.38 -54.13 -18.41 -12.68 -44.09 -16.22 -63.15 -4.69 -23.29 14.1 -29.97 44.12 -35.88 70.68 -6.98 31.03 -15.9 62.42 -13.2 94.15 1.17 13.85 6.63 29.78 19.96 33.65 9.76 2.81 20.04 -2.13 28.22 -8.1 19.99 -14.7 34.41 -36.48 55.84 -48.92 0.68 -0.38 1.39 -0.76 2.13 -1.15 5.45 -2.78 11.67 -4.58 17.81 -4.09 3.03 0.25 5.97 1.06 8.56 2.56 0.38 0.22 0.76 0.46 1.15 0.68 1.39 0.9 2.7 1.94 3.95 3.05 1.91 1.64 3.74 3.41 5.59 5.07 3.16 2.84 6.27 5.73 9.43 8.62 4.17 3.84 8.51 7.61 13.39 10.55 4.28 2.59 9.13 4.58 14.23 4.36 5.73 -0.25 10.66 -3.44 14.51 -7.53 5.32 -5.59 7.09 -14.53 3.52 -21.4ZM1427.8 265.46c-4.91 18.35 -22.58 29.61 -39.43 25.09 -16.88 -4.53 -26.56 -23.04 -21.65 -41.45 4.94 -18.41 22.6 -29.64 39.48 -25.14 16.88 4.53 26.56 23.1 21.62 41.47ZM1087.31 319.61c-1.99 -7.2 -8.43 -12.46 -15.41 -15.24 -7.85 -3.14 -17.12 -4.55 -25.55 -4.83 -15.22 -0.52 -31.36 1.53 -45.59 6.9 -10.53 3.98 -16.31 10.28 -27.62 11.97 -11.43 1.69 -23.23 -5.62 -25.66 -17.04 -0.68 -3.22 -0.63 -6.24 0.08 -9 2.21 -9.13 10.83 -15.68 19.82 -19.58 14.32 -6.22 27.49 -8.13 42.92 -9.43 31.41 -2.75 60.86 -17.37 57.45 -53.66 -4.23 -45.24 -53.77 -51.56 -87.86 -33.78 -34.74 18.13 -68.09 66.12 -80.88 102.2 -9.13 25.58 -6 56.09 12.92 75.37 19.85 20.18 57.75 28.44 79.48 5.32 3.14 -3.3 5.62 -7.2 8.92 -10.33 10.06 -9.79 15.76 -4.06 17.97 7.12 8.29 40.93 77.11 -6.71 69.01 -35.97ZM994.52 202.14c18.79 -8.29 36.95 -8.4 40.52 -0.27 3.6 8.15 -8.73 21.49 -27.49 29.75 -18.79 8.29 -36.95 8.43 -40.52 0.27 -3.6 -8.13 8.73 -21.46 27.49 -29.75ZM558.9 315.8c-3.35 -6.46 -10.33 -10.01 -16.06 -14.51 -20.26 -16.03 -24.32 -44.39 -32.64 -68.88 -7.14 -21.1 -19.03 -41.45 -37.38 -54.13 -18.41 -12.68 -44.09 -16.22 -63.15 -4.69 -23.29 14.1 -29.97 44.12 -35.88 70.68 -6.98 31.03 -15.9 62.42 -13.2 94.15 1.17 13.85 6.63 29.78 19.96 33.65 9.76 2.81 20.04 -2.13 28.22 -8.1 19.99 -14.7 34.41 -36.48 55.84 -48.92 0.68 -0.38 1.39 -0.76 2.13 -1.15 5.45 -2.78 11.67 -4.58 17.81 -4.09 3.03 0.25 5.97 1.06 8.56 2.56 0.38 0.22 0.76 0.46 1.15 0.68 1.39 0.9 2.7 1.94 3.95 3.05 1.91 1.64 3.74 3.41 5.59 5.07 3.16 2.84 6.27 5.73 9.43 8.62 4.17 3.84 8.51 7.61 13.39 10.55 4.28 2.59 9.13 4.58 14.23 4.36 5.73 -0.25 10.66 -3.44 14.51 -7.53 5.32 -5.59 7.09 -14.53 3.52 -21.4ZM464.85 265.46c-4.91 18.35 -22.58 29.61 -39.43 25.09 -16.88 -4.53 -26.56 -23.04 -21.65 -41.45 4.94 -18.41 22.6 -29.64 39.48 -25.14 16.88 4.53 26.56 23.1 21.62 41.47ZM332.2 258.18c0.16 46.05 -21.81 107.98 -68.74 114.74 -8.53 1.23 -18.02 -0.79 -23.8 -7.2 -5.59 -6.19 -6.08 -15.27 -5.18 -23.56 0.95 -8.73 5.94 -17.86 8.86 -26.04 5.92 -16.52 12.43 -33.27 13.93 -50.91 1.23 -14.18 -1.23 -38.67 -17.45 -44.23 -8.02 -2.75 -16.96 1.45 -22.99 7.42 -17.15 16.96 -28.39 39.1 -46.35 55.76 -17.12 15.9 -38.37 27.76 -62.36 26.97 -38.53 -1.25 -57.4 -48.35 -68.25 -80.33 -9.24 -27.24 -14.97 -61.79 -22.33 -89.57 -7.47 -28.09 -11.89 -56.88 -15.54 -85.67 -2.45 -19.28 -7.66 -56.93 21.79 -55.52 16.55 0.79 22.85 22.28 28.28 35.07 17.89 42.07 23.67 86.76 42.1 128.65 6.74 15.3 10.47 28.22 23.83 41.23 16.31 15.9 40.71 -1.8 56.85 -14.48 59.61 -46.87 153.11 -23.72 157.25 63.23 0.08 1.5 0.08 2.97 0.08 4.47Z\" fill=\"#482813\"/></g></svg>"};
/* 12 Dec 2026 (Hania): every sticker comes from the Hajeela sticker sheet */
const SHEET={'better-when-shared':'better-when-shared','making-memories':'making-memories-somewhere','a-little-off-route':'a-little-off-route','phone-off-fins-on':'one-more-dip','sand-between-plans':'sand-in-my-shoes','salt-in-my-hair':'salt-in-my-hair','worth-the-uphill':'higher-than-yesterday','cold-hands-full-hearts':'cold-hands-full-hearts','meet-me-out-there':'meet-me-out-there','one-of-the-crew':'one-of-the-crew'};
const stkSvg=(n,cls)=>SHEET[n]?`<img class="${cls}" src="/img/stickers/svg/${SHEET[n]}.svg" alt="" aria-hidden="true" loading="lazy">`:(STKSVG[n]||'').replace('CLS','class="'+cls+'" aria-hidden="true" focusable="false"').replace(' role="img"','');
const STK=(n,c)=>stkSvg(n,'stk '+(c||''));
const ISTK=(n,c)=>`<img class="stk ${c}" src="/img/stickers/svg/${n}.svg" alt="" aria-hidden="true" loading="lazy">`;
function bstk(){return ISTK('star-collector','k-1')+ISTK('google-maps-gave-up','k-2')+ISTK('stay-curious-shield','k-5')+ISTK('see-you-out-there','k-7')+ISTK('somehow-we-made-it','k-9')+ISTK('snow-patrol','k-11')+ISTK('less-scrolling-more-exploring','k-12')}/* 12 Dec 2026 (Hania): five stickers, five shapes, five colours, all from the sticker sheet */
function heroCopy(){
  const w=state.world;
  if(!w)return `<h1>The joy of exploring, together.</h1>
    <p class="lead">We take groups into Egypt's deserts, seas, oases and night skies. Join a trip that is leaving soon, or let us build one around your people. Come with friends or come on your own.</p>
    <div class="row"><a href="#trips" class="bl btn solid" data-go="trips">Explore trips</a><a href="#create" class="bl btn" data-go="create">Customise your experience</a></div>
    <button class="hero-film" data-scroll="memories"><span class="hplay" aria-hidden="true"><i></i></span><span>See what a trip feels like</span></button>`;
  const i=ORDER.indexOf(w)+1;
  return `<h1>${HEAD[w][1]}</h1>
    <p class="lead">${HEROLINE[w]}</p>
    <div class="row"><button type="button" class="bl btn solid" data-hqenter="${w}">Play the ${WORLDS[w].name} quiz</button><a href="#trips-${w}" class="bl btn" data-go="trips-${w}">See ${WORLDS[w].name} trips</a></div>`;/* 12 Dec 2026 (Hania): the quiz gets a real button (solid), trips become secondary; the sticker stays clickable as a bonus */
}
function heroCap(){return ''}
function worldPanel(){return '<span id="worldPanel" hidden></span>';
  const w=state.world;
  if(!w)return `<section class="sec hq-home" id="worldPanel"><iframe class="hq" src="/quiz?embed=1&pick=1#sand" title="World quiz: Sand, Sea, Summit and Snow" loading="lazy"></iframe></section>`;
  return `<section class="hq-wrap" id="worldPanel"><iframe class="hq" src="/quiz?embed=1#${w}" title="${WORLDS[w].name} quiz" loading="lazy"></iframe></section>`;
}
function homeFind(){return `<section class="sec" id="findway">
  <div class="sec-head"><div class="stack">${N('D','Three ways to discover, one catalogue')}<h2>Find a trip your way.</h2></div><a href="#trips" class="bl btn ghost sm" data-go="trips">All upcoming trips</a></div>
  <div class="grid g3">
    ${pcard({go:'destinations',img:'Photo · a place',tag:'By destination',title:'Where do you want to go?',pills:DESTS.slice(0,3).map(d=>d.n.replace(' & Mount Sinai','')),cta:'See destinations'})}
    ${pcard({go:'experiences',img:'Photo · something to do',tag:'By experience',title:'What do you want to do?',pills:EXPS.slice(0,3).map(e=>e[1]),cta:'See experiences'})}
    ${pcard({go:'kinds',img:'Photo · how long',tag:'By trip type',title:'How do you want to travel?',pills:KINDS.slice(0,3).map(k=>k[1]),cta:'See trip types'})}
  </div>
  <a href="#match" class="bl unsure" data-go="match">${N(9,'Discover yourself: the route for people who do not know yet')}<span class="unsure-cards" aria-hidden="true"><i></i><i></i><i></i></span><span class="stack" style="gap:2px"><b>Not sure what you want yet?</b><span class="small muted">Discover yourself. Swipe eight moments and we will match you to a trip.</span></span><span class="btn sm">Discover yourself</span></a>
</section>`}
function homeEnvs(){const env=state.env,E=env&&ENVS[env];return `<section class="sec" id="envs">
  <div class="sec-head"><div class="stack">${N('E','Four environments, each with its own sign from the identity system')}<h2>Four kinds of wild. Which one is calling?</h2></div></div>
  <div class="envgrid" role="tablist">${Object.keys(ENVS).map(k=>pcard({cls:env===k?'on':'',attrs:`role="tab" aria-selected="${env===k}" data-env="${k}"`,img:'Film or photo · '+ENVS[k].n,title:ENVS[k].n,pills:[ENVS[k].dests.length+' places',ENVS[k].trips.length+' trips'],desc:ENVS[k].line,cta:env===k?'Open':'See '+ENVS[k].n.toLowerCase()})).join('')}</div>
  ${E?`<div class="envpanel reveal"><div class="row between"><div class="stack" style="gap:4px"><span class="eyebrow">${E.n}</span><h3 style="margin:0">${E.feel}</h3></div><button class="btn ghost sm" data-env="${env}">Close ✕</button></div>
    <div class="row"><span class="small muted">Places</span>${E.dests.map(id=>`<a href="#dest-${id}" class="bl chip" data-go="dest-${id}">${destOf(id).n.replace(' & Mount Sinai','')}</a>`).join('')}</div>
    <div class="depboard">${departures().filter(d=>E.trips.includes(d.t.id)).slice(0,4).map(depRow).join('')}</div></div>`:`<p class="small muted" style="margin:0">Pick an environment to see its places and the trips leaving next.</p>`}
  ${NP('Environments are Sand, Sea, Summit and Snow. Each carries its own sign from the identity system. Abroad trips (Switzerland, Austria, Greece) sit under their environment, marked as flights.')}
</section>`}
function homeFavs(){return `<section class="sec" id="favs" style="background:var(--site)">
  <div class="sec-head"><div class="stack">${N(4,'Hajeela favs: the team’s own picks, in their own voice')}<h2>What we keep going back for.</h2></div><a href="#favs" class="bl btn ghost sm" data-go="favs">All Hajeela favs</a></div>
  <div class="favhome">${FAVS.slice(0,3).map((f,i)=>`<a href="#favs" class="bl favh ${i===0?'lead':''}" data-go="favs">${ph('Photo · '+f.t,i===0?260:140)}<span class="mono muted">${f.k}${f.x?' · since '+f.x[0]:''}</span><h3>${f.t}</h3><p class="${i===0?'quote':'small muted'}">${i===0&&f.x?'“'+f.x[1]+'”':f.c}</p>${f.x?`<span class="small"><b>${f.x[2]}</b> <span class="muted">· the local behind it</span></span>`:''}</a>`).join('')}</div>
</section>`}
function homeJournal(){return `<section class="sec" id="journal">
  <div class="sec-head"><div class="stack">${N(12,'Travel journal as a travel resource')}<h2>A few things worth knowing.</h2></div><a href="#reads" class="bl btn ghost sm" data-go="reads">Open the journal</a></div>
  <div class="jgrid">${[['Destination guides','A mini guide for every place','destinations'],['Packing guides','A list for every environment','reads'],['Travel tips','Small things, big difference','reads'],['Activity guides','What each activity is really like','experiences'],['First-time guides','First dive, first camp, first solo trip','reads'],['Local culture & discoveries','The people and places behind the trips','reads']].map(x=>`<a href="#${x[2]}" class="bl jtile" data-go="${x[2]}"><b>${x[0]}</b><span class="small muted">${x[1]}</span><span aria-hidden="true"></span></a>`).join('')}</div>
  <div class="grid g3">${READS.slice(0,3).map(readCard).join('')}</div>
</section>`}
V.home=()=>{
/* 11 Dec 2026 (Hania): the homepage row is Fayoum New Year, Fayoum 8 Jan, Fayoum 29 Jan, then Aswan at Eid. Lebanon shows on the Upcoming trips page. */
const ls=featDeps(TRIPS).filter(d=>d.t.id!=='lebanon-cedars').slice(0,4);return `
<section class="hero">
  <div class="hero-art" id="heroArt">
    <div class="hero-scenes" id="heroScenes" aria-hidden="true"><div class="hs-strip" id="hsStrip" style="--i:${Math.max(0,ORDER.indexOf(heroW))}">${ORDER.map((w,i)=>`<img src="/img/scenes/${w}.svg" alt="" draggable="false" class="${i===Math.max(0,ORDER.indexOf(heroW))?'on':''}">`).join('')}</div></div>
    <svg id="heroSvg" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
      <circle id="sun" r="40" fill="none" stroke="var(--ink-2)" stroke-width="2" opacity=".5"/>
      <path id="land" fill="var(--fill)" stroke="var(--ink-2)" stroke-width="1" vector-effect="non-scaling-stroke"/>
      <path id="land2" fill="var(--fill-2)" opacity=".7" stroke="none"/>
    </svg>
        <div class="hero-copy" id="heroCopy">${N('S','Seasats: full-bleed horizon morphs between worlds')}${heroCopy()}</div>
    <span class="hq-float"><button class="hq-enter ens-${state.world||heroW}" id="hqEnter" data-hqenter="${state.world||heroW}" style="--wc:var(--c-${state.world||heroW})"><small class="hq-k"><span id="hqK">${WORLDS[state.world||heroW].name}</span> quiz</small><span class="hq-e1"><span class="ln">Enter</span><span class="ln"><b id="hqName">${WORLDS[state.world||heroW].name}</b></span></span><span class="vh"> and win 5% off your next trip</span><span class="hq-ic" id="hqIc">${wicon(state.world||heroW,30)}</span></button><span class="hq-stk" aria-hidden="true"><img class="hq-win" src="/img/stickers/svg/win-5-off.svg" alt="" fetchpriority="low" decoding="async" width="348" height="360"></span></span>
    <span class="hero-lab">Full-bleed film from real trips · short loops, people first · the horizon line stays as our signature</span>
    <button class="scrollcue" data-scroll="upcoming" aria-label="Scroll to explore trips"><span>Scroll to explore trips</span><i></i></button>
    <div class="hero-cap" id="heroCap">${heroCap()}</div>
  
  </div>
  
  <div class="moodwrap"><span class="pill-lab">Pick a mood</span><div class="chooser" id="moodpick" role="group" aria-label="Pick a mood">${ORDER.map(w=>`<button data-pick="${w}" class="${state.world===w?'on':''}" aria-pressed="${state.world===w}" style="--wc:var(--c-${w})"><span class="mlab">${wicon(w,18)}${WORLDS[w].name}</span></button>`).join('')}</div></div>
</section>

<section class="takeover" id="takeover" aria-label="Upcoming trips"><div class="to-stick"><div class="to-img">${ph('Photo · the convoy heading into the dunes',100,'/img/trips/fayoum-day/dune-ridge.webp')}<div class="to-copy"><h2 aria-hidden="true">Upcoming trips</h2></div></div></div></section>
<section class="sec upc" id="upcoming">
  <div class="sec-head"><div class="stack">${N(3,'Leaving soon: the trips you can book now, soonest first')}<h2 class="upc-h">Leaving soon</h2></div><a href="#${state.world?'trips-'+state.world:'trips'}" class="bl btn ghost" data-go="${state.world?'trips-'+state.world:'trips'}">See all upcoming trips</a></div>
  <div class="lsgrid">${ls.map(lsCard).join('')}</div>
  <div class="row"><a href="#weekends" class="bl btn ghost sm" data-go="weekends">See them on the calendar</a></div>
</section>


${worldPanel()}

<section class="sec memed" id="memories">
  <svg class="memed-lines" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 360 C 200 420, 260 620, 520 640 S 900 520, 1020 300"/><path d="M80 120 C 300 260, 420 120, 600 220 S 880 160, 960 80"/><path d="M60 900 C 260 760, 520 800, 700 700 S 960 760, 1020 640"/></svg>
  <div class="memed-head">${N('F','Memories: real photos and films from real trips, shot by travellers')}<h2>This is what <br>a <em>Hajeela</em> <br>looks like.</h2>
    <p>Arrive as strangers, leave with stories to tell.</p>
    <a href="#trips" class="bl btn lg" data-go="trips">Explore the trips</a></div>
  ${[['Fayoum','On the roof rack','fayoum-day','Photo · laughing on the roof rack','a','/img/trips/fayoum-day/laughing-on-the-roof.webp'],['Hurghada','Glow night','hurghada','Photo · glow glasses at the boat party','b','/img/memories/people/glow-night.webp'],['Ras Mohammed','Laughing on deck','ras-mohamed','Photo · friends laughing on deck','c','/img/memories/people/laughing-on-deck.webp'],['Fayoum','At the pottery wheel','fayoum-jan','Video · shaping clay at the pottery wheel','d','/img/memories/video/at-the-pottery-wheel.webp','/img/memories/video/at-the-pottery-wheel.mp4'],['The Alps','Sitting in fresh snow','austria-tyrol','Video · sitting in fresh snow','e','/img/memories/video/sitting-in-the-snow.webp','/img/memories/video/sitting-in-the-snow.mp4'],['Aswan','At the High Dam','aswan-eid','Video · at the Friendship Monument, High Dam','f','/img/memories/video/at-the-high-dam.webp','/img/memories/video/at-the-high-dam.mp4'],['Red Sea','Floating together','hurghada','Photo · friends on floats','g','/img/memories/people/floating-together.webp'],['The Alps','Sliding the rail','austria-tyrol','Video · sliding the rail','h','/img/memories/video/ski-rail.webp','/img/memories/video/ski-rail.mp4'],['Fayoum','Marshmallows by the fire','fayoum-day','Video · marshmallows over the campfire','i','/img/memories/video/marshmallows-by-the-fire.webp','/img/memories/video/marshmallows-by-the-fire.mp4'],['Austria','Coffee in a cone','austria-tyrol','Photo · coffee in a cone','j','/img/trips/austria/coffee-in-a-cone.webp']].map(x=>`<figure class="mem m-${x[4]}">${x[6]?`<div class="ph ph-img mvid"><video src="${x[6]}" poster="${x[5]}" muted loop playsinline preload="none" data-lazyvid aria-hidden="true"></video></div>`:ph(x[3],100,x[5])}<span class="figc">${(()=>{const T=TRIPS.find(t=>t.id===x[2]);return T?`<i class="figc-ic" style="background:var(--c-${T.w})">${wicon(T.w,13)}</i>`:''})()}<b>${x[0]}</b><span>${x[1]}</span></span><span class="mdesc" aria-hidden="true"><b>${x[1]}</b></span></figure>`).join('')}
  ${bstk()}
  ${[['sand',35.5,18.5],['snow',60,22],['sand',62.8,63.8],['snow',82,56],['sea',38.7,78.5],['summit',64.3,72.5]].map(x=>`<span class="mpin" style="left:${x[1]}%;top:${x[2]}%" aria-hidden="true">${sym(x[0],22)}</span>`).join('')}
</section>

<section class="sec" id="favone" style="padding-top:0;background:var(--site)">
  <div class="favbig">${N(4,'One Hajeela fav as the editorial moment')}
    <div class="favbig-l"><span class="mono">Hajeela favs</span></div>
    <div class="favbig-r">
      <p class="favbig-q">${FAVS[0].x?'“'+FAVS[0].x[1]+'”':FAVS[0].c}</p>
      <div class="favbig-imgs"><div>${ph('Photo · '+FAVS[0].t,420,'/img/memories/friends-in-the-sand.webp')}</div><div>${ph('Photo · '+(FAVS[0].x?FAVS[0].x[2]:'the local'),420,'/img/trips/fayoum-day/tea-by-the-fire.webp')}${FAVS[0].x?`<p class="favbig-cap"><b>${FAVS[0].x[2]}.</b> ${FAVS[0].x[3]}</p>`:''}<div class="row"><a href="#favs" class="bl btn ghost" data-go="favs">All Hajeela favs</a></div></div></div>
    </div></div>
</section>

<section class="sec createpath" id="createband">
  ${N(2,'Create your experience: the second conversion path, drawn as a path with five stops')}
  <div class="stack cp-head"><h2>Your people. Your idea. We make it happen.</h2><p>Tell us five things and we come back with a plan built just for you.</p></div>
  <div class="cpath" role="list">
    <svg class="cp-svg" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path class="cp-base" d="M80 136 C185 136,185 62,290 62 C395 62,395 136,500 136 C605 136,605 62,710 62 C815 62,815 136,920 136"/><path class="cp-line" pathLength="1" d="M80 136 C185 136,185 62,290 62 C395 62,395 136,500 136 C605 136,605 62,710 62 C815 62,815 136,920 136"/></svg>
    ${[['What you love','Sand, sea, snow, food, culture, quiet or loud.'],['Who is coming','Friends, family, a partner or a whole team.'],['The occasion','A birthday, a honeymoon, an away day, just because.'],['Where','Egypt or abroad. Or tell us to surprise you.'],['Budget','A range is fine. We build around it.']].map((x,i)=>`<div class="cp-stop" role="listitem" style="--i:${i}"><i class="cp-dot" style="--cc:${['var(--c-sand)','var(--c-sea)','var(--c-summit)','var(--c-snow)','#482813'][i]};--cr:${[-8,6,-4,8,-6][i]}deg"><svg class="cpi" viewBox="0 0 100 100" aria-hidden="true">${CPI[i]}</svg><em>${i+1}</em></i><b>${x[0]}</b><span class="cp-hint"><span>${x[1]}</span></span></div>`).join('')}
  </div>
  <div class="cp-act"><a href="#create-form" class="bl btn lg" data-go="create-form">Customise your experience</a><a href="#create" class="bl cp-sec" data-go="create">See trips we've created</a></div>
</section>

`};

/* Explore hub */
function swipeDoor(){
  const m=state.match;
  if(m.i>=CARDS.length){
    const sc={sand:0,sea:0,summit:0,snow:0};m.likes.forEach(w=>sc[w]++);
    const vals=Object.values(sc),mx=Math.max(...vals);
    const tied=ORDER.filter(k=>sc[k]===mx),lastW=[...m.likes].reverse().find(k=>tied.includes(k))||tied[0];const BADGE={sea:'Classic',summit:'Adventurer',sand:'Uncharted',snow:'Snow chaser'};
    const mixed=m.likes.length>=CARDS.length-1||(mx>0&&tied.length>=3);let res=mixed?'All-rounder':mx===0?'Uncharted':BADGE[lastW];
    const R=RESULTS[res],w=mixed?null:mx?lastW:R.w;
    state.persona={res,w};const trips=w?TRIPS.filter(t=>t.w===w).slice(0,3):ORDER.map(k=>TRIPS.find(t=>t.w===k)).filter(Boolean);
    return `<div class="xresult reveal"><div class="stack" style="justify-items:center;text-align:center;gap:6px"><span class="stampc solid">${w?sym(w,30):''}${res}</span><h2>You're ${/^[AEIOU]/.test(res)?'an':'a'} ${res}.</h2><span class="muted" style="max-width:44ch">${R.line}</span></div>
      <div class="stack"><span class="eyebrow">Trips that match you</span>${tripRows(trips)}</div>
      <div class="row" style="justify-content:center"><button class="btn" data-xmode="map"${w?` data-xw="${w}"`:''} data-xgo="1">See your places on the map</button><a href="#create" class="bl btn" data-go="create">Create your own</a><button class="btn ghost" data-undo="1">Undo last swipe</button><button class="btn ghost" data-restart="1">Swipe again</button></div></div>`;
  }
  const c=CARDS[m.i],nx=CARDS[m.i+1];
  return `<div class="match-c" style="gap:var(--sp3)"><h1 class="pg mq">Find your travel match</h1><h2 class="pg mq-big" id="mqTitle">${c.t}</h2>
  <div class="deck-row">
    <button class="arrow no" data-swipe="0" aria-label="Not for me, swipe left"><i></i><span>Not for me</span></button>
    <div class="deck">${nx?`<div class="swipe behind">${cardPh(nx)}</div>`:''}<div class="swipe" id="topCard">${cardPh(c)}<span class="swipe-sym">${sym(c.w,26)}</span><span class="stamp yes">THAT'S FOR ME</span><span class="stamp no">NOT FOR ME</span></div></div>
    <button class="arrow yes" data-swipe="1" aria-label="That's for me, swipe right"><i></i><span>That's for me</span></button>
  </div><div class="progress"><i style="--p:${m.i/CARDS.length}"></i></div>
  <div class="mq-under"><b class="mq-q">Does this feel like you?</b><span class="mq-sub">Eight photos, thirty seconds. No need to know any place or activity.</span><span class="mono mq-cnt">${m.i+1} of ${CARDS.length}<span class="mq-hint"> · swipe right if it's for you, left if not</span></span>${m.i>0?'<button class="btn ghost sm mq-undo" data-undo="1">Undo last swipe</button>':''}</div></div>`;
}
function playDoor(){
  const fl=state.flip=state.flip||[],n=fl.length;
  return `<div class="stack" style="gap:16px"><h2 class="xh2">Discover activities</h2><div class="row between"><span class="small muted">Tap a card to turn it over.</span><span class="row" style="gap:8px"><span class="mono muted">${n} of ${EXPS.length} discovered</span><span class="tprog" style="width:120px"><i style="width:${n/EXPS.length*100}%"></i></span></span></div>
  <div class="flips">${EXPS.map(e=>{const I=EXPINFO[e[0]],on=fl.includes(e[0]),nd=new Set(TRIPS.filter(t=>t.exps.includes(e[0])).map(t=>t.dest)).size;
    return on?`<div class="flip back reveal"><span class="eyebrow">${e[1]}</span><p>${I[0]}</p><span class="small muted">${LEVELS[I[1]]} · ${nd} place${nd===1?'':'s'}</span><div class="stack" style="gap:6px"><a href="#exp-${e[0]}" class="bl btn sm" data-go="exp-${e[0]}">Explore ${e[1].toLowerCase()}</a><button class="btn sm" data-xmode="map" data-xexp="${e[0]}">Show on the map</button></div></div>`
    :`<button class="flip front" data-flip="${e[0]}">${ph('Photo · '+I[2][0],100,EXPIMG[e[0]])}<span class="flip-cap"><b>${e[1]}</b><span>?</span></span></button>`}).join('')}</div>
  ${n===EXPS.length?`<div class="notice reveal" style="justify-items:center;text-align:center"><b>All eight discovered. You earned the Curious badge.</b><span>It is waiting in your passport in the app.</span></div>`:''}</div>`;
}
V.explore=()=>{const f=state.f,mode=state.xmode==='play'?'play':'map',g=glowSet();
const DOORI=["<path fill=\"currentColor\" opacity=\".55\" d=\"M22 30C21 25 24 21 29 20L56 16C61 15 65 18 66 23L73 66C74 71 71 75 66 76L39 80C34 81 30 78 29 73Z\" transform=\"rotate(-10 47 48)\"/><path fill=\"currentColor\" d=\"M34 24C34 19 38 16 43 16H70C75 16 79 20 79 25L78 78C78 83 74 86 69 86H42C37 86 33 82 33 77Z\" transform=\"rotate(8 56 51)\"/>", "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M50 92C43 81 20 63 21 40C22 22 35 9 51 10C67 11 79 24 78 41C77 63 57 80 50 92ZM50 29C44 29 40 34 40 40C40 46 45 50 50 50C56 50 60 46 60 40C60 34 56 29 50 29Z\"/>", "<path fill=\"currentColor\" d=\"M50 8C53 30 58 42 90 50C58 57 53 69 50 92C47 69 42 57 10 50C42 42 47 30 50 8Z\"/><path fill=\"currentColor\" d=\"M80 10C81 18 83 20 90 21C83 22 81 24 80 32C79 24 77 22 70 21C77 20 79 18 80 10Z\"/>"];const DOORS=[['trips','Upcoming trips','Everything you can book now.'],['map','Places','Every place we go, on the map.'],['play','Discover activities','Turn the cards. Find what you would love.']];const P=state.persona,rec=P&&P.w?TRIPS.filter(t=>t.w===P.w).slice(0,3):['fayoum-day','ras-mohamed','marsa-alam'].map(byId);
return `
<section class="sec xmap-sec">
  <div class="stack" style="justify-items:center;text-align:center;gap:4px">${N('D','Explore: places on the map, activity cards, or straight to trips. One at a time.')}<h1 class="pg">Where to next?</h1></div>
  <div class="doors" role="tablist">${DOORS.map((d,i)=>{const to={trips:'trips',map:'destinations',play:'experiences'}[d[0]];return `<a href="#${to}" class="bl door ${mode===d[0]?'on':''}" data-go="${to}"><span class="door-ico"><i class="door-dot" style="--cr:${[-6,4,-3][i]}deg"><svg viewBox="0 0 100 100" aria-hidden="true">${DOORI[i]}</svg></i></span><b>${d[1]}</b><span class="small">${d[2]}</span></a>`}).join('')}</div>
  ${mode==='play'?playDoor():''}
  ${mode==='map'?`<div class="dfil ctr" role="group" aria-label="Environment">${[['',`All`]].concat(ORDER.map(w=>[w,WORLDS[w].name])).map(x=>`<button class="${(f.w||'')===x[0]?'on':''}" data-fw="${x[0]||'all'}" aria-pressed="${(f.w||'')===x[0]}">${x[1]}</button>`).join('')}${f.exp?`<button class="chip on" data-f="exp:${f.exp}">${EXPS.find(e=>e[0]===f.exp)[1]} ✕</button>`:''}</div>${mapBlock(true)}`:''}
  ${NP('One thing at a time: places on the map, or activity cards. Each ends on one clear button. People who are not sure go to Discover yourself.')}
</section>
<section class="sec"><div class="sec-head"><div class="stack"><h2>${P?`Because you're ${P.res==='Adventurer'||P.res==='Uncharted'?'an':'a'} ${P.res}.`:'A good place to start.'}</h2></div>${P?'<a href="#trips" class="bl btn sm" data-go="trips">All trips</a>':'<a href="#match" class="bl btn ghost sm" data-go="match">Not sure? Discover yourself</a>'}</div>
  ${tripRows(rec)}</section>
${homeFind()}
${homeEnvs()}`
};

/* Values icons (8 Dec 2026): solid geometric marks in the emblem system: a brand-colour disc, Rich Brown shapes, same weight.
   Care: a bowl holding a sun. Curiosity: a lens with a pointer, looking out. Connection: two discs joined into one shape. */
const VALICON=[
 `<svg class="valic" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--c-stories,#ed5f5f)"/><circle cx="32" cy="25" r="8" fill="#482813"/><path d="M14 33h36a18 18 0 0 1-36 0z" fill="#482813"/></svg>`,
 `<svg class="valic" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--c-sand,#f5eea4)"/><circle cx="28" cy="28" r="12" fill="#482813"/><circle cx="28" cy="28" r="5" fill="var(--c-sand,#f5eea4)"/><path d="M36 38l10 10-5 3-9-9z" fill="#482813"/></svg>`,
 `<svg class="valic" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="31" fill="var(--c-sea,#75cfe7)"/><circle cx="23" cy="32" r="10" fill="#482813"/><circle cx="41" cy="32" r="10" fill="#482813"/><rect x="23" y="27" width="18" height="10" fill="#482813"/></svg>`];
/* Phone layout for Destinations and Experiences (8 Dec 2026): every place gets its own photo, cropped around its own subject */
const FOC={lebanon:'50% 70%','st-catherine':'60% 50%',greece:'50% 55%',switzerland:'50% 50%',aswan:'50% 45%','white-desert':'50% 50%',fayoum:'50% 45%','ras-mohammed':'50% 50%',hurghada:'50% 50%','marsa-alam':'50% 45%',hiking:'50% 55%',snow:'50% 55%',diving:'50% 50%',snorkelling:'50% 45%',boat:'50% 45%',camping:'50% 55%',culture:'50% 40%'};
const alTh=(src,id,w)=>src?`<span class="al-th" aria-hidden="true"><picture>${AV(src,'160px')}<img src="${src}"${SS(src,'160px')} alt="" loading="lazy" decoding="async" style="object-position:${FOC[id]||'50% 50%'}"></picture></span>`:`<span class="al-th al-th-0" aria-hidden="true" style="background:var(--c-${w||'sand'})"></span>`;
V.destinations=()=>{PH_EAGER=0;const L=state.f.w?DESTS.filter(d=>d.w===state.f.w):mixWorlds(DESTS),v=state.destView||'list';
return `<section class="sec"><div class="dhead"><div class="stack"><h1 class="pg">Where do you want to go?</h1></div></div>
<div class="dbar"><div class="dfil" role="group" aria-label="Environment">${ORDER.map(w=>`<button class="${state.f.w===w?'on':''}" data-fw="${w}" aria-pressed="${state.f.w===w}">${WORLDS[w].name}</button>`).join('')}</div><div class="viewsw" role="group" aria-label="View"><button class="${v==='list'?'on':''}" data-dview="list" aria-pressed="${v==='list'}">List</button><button class="${v==='map'?'on':''}" data-dview="map" aria-pressed="${v==='map'}">Map</button></div></div>
${v==='map'?mapBlock(true):`<div class="alist al-cards" data-a="0"><div class="al-img" aria-hidden="true">${L.map(d=>`<div class="al-pane">${ph(d.n,420,dimg(d.id))}</div>`).join('')}</div><div class="al-rows">${L.map((d,i)=>`<a href="#dest-${d.id}" class="bl al-row${i===0?' on':''}" data-i="${i}" data-go="dest-${d.id}">${alTh(dimg(d.id),d.id,d.w)}<span class="al-sym">${sym(d.w,22)}</span><span class="al-t">${d.n.replace(' & Mount Sinai','')}</span><span class="al-c">${(n=>n+' trip'+(n===1?'':'s'))(TRIPS.filter(t=>t.dest===d.id).length)} · ${WORLDS[d.w].name}</span></a>`).join('')}</div></div>`}</section>`};

V.experiences=()=>(PH_EAGER=0,'')+`<section class="sec"><div class="stack"><h1 class="pg">What do you want to do?</h1></div>
<div class="alist al-cards" data-a="0"><div class="al-img" aria-hidden="true">${EXPS.map(e=>`<div class="al-pane">${ph(e[1],420,EXPIMG[e[0]])}</div>`).join('')}</div><div class="al-rows">${EXPS.map((e,i)=>`<a href="#exp-${e[0]}" class="bl al-row${i===0?' on':''}" data-i="${i}" data-go="exp-${e[0]}">${alTh(EXPIMG[e[0]],e[0])}<span class="al-t">${e[1]}</span><span class="al-c">${TRIPS.filter(t=>t.exps.includes(e[0])).length} trips</span></a>`).join('')}</div></div></section>`;

V.kinds=()=>`<section class="sec"><div class="stack"><h1 class="pg">How do you want to travel?</h1></div>
<div class="grid g4">${KINDS.map(k=>pcard({go:k[0]==='abroad'?'kinds':'trips-kind-'+k[0],img:k[1],title:k[1],desc:k[2],cta:k[0]==='abroad'?'Coming soon':'See trips'})).join('')}</div></section>`;

const txSh=(n,h,sub)=>`<header class="tx-sh"><h2>${h}</h2>${sub?`<p class="muted">${sub}</p>`:''}</header>`;
function txHero(o){return `<section class="tx-hero"><div class="tx-crumb"><a href="#${o.back[0]}" class="bl tx-back" data-go="${o.back[0]}">${ARW('w')} ${o.back[1]}</a><span class="small muted">${o.path}</span></div><div class="tx-head"><div class="tx-title"><div class="row">${o.eyebrow}</div><h1 class="pg tx-h1">${o.title}</h1><p class="tx-one">${o.one}</p></div><dl class="tx-facts">${o.facts.map(f=>`<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl></div><div class="tx-photos">${o.photos.map((x,i)=>ph(x,100,(o.imgs||[])[i])).join('')}</div></section>`}
function txNav(secs,cta){return `<nav class="tx-nav" aria-label="On this page"><div class="tx-nav-in">${secs.map((x,i)=>`<button class="${i?'':'on'}" data-scroll="t-${x[0]}">${x[1]}</button>`).join('')}</div>${cta?`<div class="tx-nav-cta">${cta}</div>`:''}</nav>`}
V.dest=(id)=>{const d=destOf(id);if(!d)return V.destinations();const list=TRIPS.filter(t=>t.dest===id),I=DINFO[id],W_=DEST[d.w],short=d.n.replace(' & Mount Sinai','');
  const exps=[...new Set(list.flatMap(t=>t.exps))],lvl=list.length?Math.round(list.reduce((a,t)=>a+t.lvl,0)/list.length):2,tot=W_.pocket.reduce((a,b)=>a+b[1],0);
  const dots=n=>`<span class="dots" aria-label="${n} out of 5">${[1,2,3,4,5].map(k=>`<i class="${k<=n?'f':''}"></i>`).join('')}</span>`;
  const hasFav=list.some(t=>FAVS.some(f=>f.trip===t.id));
  const SEC=[['overview','Overview'],['do','Things to do'],['look','What it looks like'],['info','The essentials'],['local','Local guide'],['trips','Trips']];
  const related=DESTS.filter(x=>x.w===d.w&&x.id!==id).slice(0,4);
  const from=HOURS[id].replace('You are already here','In Cairo');
  return `${txHero({back:['destinations','All destinations'],path:'Explore / Destinations',eyebrow:`${sym(d.w,26)}<span class="eyebrow">${WORLDS[d.w].name} · Destination guide</span>`,title:d.n,one:d.l,facts:[['Climate',CLIM[d.w][0]],['From Cairo',from],['Pace',LEVELS[lvl]],['Trips',list.length+' you can book']],photos:['Hero · destination film or photo of '+short,'Photo · '+I.loved[1][0],'Photo · '+I.loved[2][0]],imgs:(PIMG.dhero||{})[id]})}
${txNav(SEC,list.length?`<button class="btn solid sm" data-scroll="t-trips">View ${list.length} trip${list.length===1?'':'s'}</button>`:'')}
<div class="tx-wrap solo"><main class="tx-main">
<section class="tx-s" id="t-overview">${txSh(null,'Overview')}
  <p class="tx-lede">${d.l}</p>
  <div class="tx-two"><div><span class="eyebrow">Best time to visit</span><div class="months">${MON.map((m,k)=>`<i class="${I.best.includes(k)?'on':''}">${m}</i>`).join('')}</div><p class="muted small">${I.bestWhy}</p></div>
  <div><span class="eyebrow">Group or on your own?</span><div class="gs"><div class="${I.g>=I.so?'best':''}"><b>With a group</b>${dots(I.g)}</div><div class="${I.so>=I.g?'best':''}"><b>On your own</b>${dots(I.so)}</div></div><p class="muted small">${I.gs}</p></div></div>
  <div class="tx-two"><div><span class="eyebrow">The good</span><ul class="tx-list">${I.pros.map(x=>`<li>${x}</li>`).join('')}</ul></div><div><span class="eyebrow">Worth knowing</span><ul class="tx-list">${I.cons.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
</section>
<section class="tx-s" id="t-do">${txSh(null,'Things to do','Pick one to see where else you can do it.')}
  ${exps.length?`<div class="alist" data-a="0"><div class="al-img" aria-hidden="true">${exps.map(x=>`<div class="al-pane">${ph('Photo · '+EXPINFO[x][2][0],420)}</div>`).join('')}</div><div class="al-rows">${exps.map((x,i)=>{const E=EXPS.find(e=>e[0]===x);return `<a href="#exp-${x}" class="bl al-row${i===0?' on':''}" data-i="${i}" data-go="exp-${x}"><span class="al-t">${E[1]}</span><span class="al-c">${LEVELS[EXPINFO[x][1]]} · ${EXPINFO[x][0]}</span></a>`}).join('')}</div></div>`:'<p class="muted">Experiences here are coming soon.</p>'}
  <div><span class="eyebrow">What people enjoyed most</span><div class="loved" style="max-width:560px">${I.loved.map(x=>`<div><span>${x[0]}</span><b>${x[1]}%</b><em><i style="width:${x[1]}%"></i></em></div>`).join('')}</div></div>
</section>
<section class="tx-s" id="t-look">${txSh(null,'What it looks like')}
  <div class="tx-gal">${['Film · '+short+', 8 sec loop','Photo · '+I.loved[0][0],'Photo · '+I.loved[1][0],'Photo · '+I.loved[2][0],'Photo · '+I.local[0]+', your local','Photo · '+I.pros[0]].map((x,i)=>`<figure class="g${i}">${ph(x,100,((PIMG.dgal||{})[id]||[])[i])}${pcap(((PIMG.dgal||{})[id]||[])[i],d.w)}</figure>`).join('')}</div>
  <ol class="tx-scenes">${W_.exp.map((x,i)=>`<li><span class="mono">${String(i+1).padStart(2,'0')}</span><b>${x[0]}</b><span class="muted">${x[1]}</span></li>`).join('')}</ol>
</section>
<section class="tx-s" id="t-info">${txSh(null,'The essentials')}
  <dl class="tx-logi"><div><dt>Climate</dt><dd>${CLIM[d.w][0]}</dd></div><div><dt>Environment</dt><dd>${CLIM[d.w][1]}</dd></div><div><dt>Getting there</dt><dd>${from}, from Cairo</dd></div><div><dt>Pace</dt><dd>${PACE[lvl]}</dd></div></dl>
  <div class="tx-three"><div><span class="eyebrow">What to pack</span><ul class="tx-list">${PACK[d.w].slice(0,6).map(x=>`<li>${x}</li>`).join('')}</ul><span class="small muted">The full list comes seven days before, and lives in the app.</span></div>
    <div><span class="eyebrow">Worth buying there</span><ul class="tx-list">${W_.buy.map(x=>`<li>${x}</li>`).join('')}</ul></div>
    <div><span class="eyebrow">Pocket money for</span><ul class="tx-list">${W_.pocket.map(x=>`<li>${x[0]}</li>`).join('')}</ul><span class="small muted">On top of the trip price. Ask us how much to bring.</span></div></div>
  <div class="tx-nums"><div><b>${I.n[0].toLocaleString()}</b><span>people have been here with us</span></div><div><b>${I.n[1]}</b><span>trips we've organised</span></div><div><b>${I.n[2]}%</b><span>said they would go again</span></div><div><b>${I.n[3]}</b><span>our first trip here</span></div></div>
  <p class="tx-ph small muted">Placeholder: these figures are sample numbers until real, verified data is supplied.</p>
</section>
<section class="tx-s" id="t-local">${txSh(null,'Your local guide')}
  <div class="tx-local"><div class="tx-port">${ph('Portrait · '+I.local[0],100)}</div><div class="tx-lq"><p class="tx-quote">“${I.local[2]}”</p><div><b>${I.local[0]}</b><br><span class="muted">${I.local[1]}</span></div>
    <div class="tx-stamps"><span class="eyebrow">Collect here</span><div class="row" style="gap:12px"><span class="stampc sm">${sym(d.w,22)}${short}</span><span class="stampc sm solid">${sym(d.w,22)}${WORLDS[d.w].name}</span>${hasFav?`<span class="stampc sm solid" style="background:var(--ink);color:var(--site)"><span style="font-size:1.2rem">♥</span>Fav</span>`:''}</div><span class="small muted">A stamp for the place, a badge for the world${hasFav?', and a Hajeela fav':''}. Kept in your passport in the app.</span></div></div></div>
</section>
<section class="tx-s" id="t-trips">${txSh(null,'Trips in '+short)}
  ${list.length?tripRows(list):'<p class="muted">No dates are open here yet. Tell us what you want and we plan it with you.</p>'}
  <div class="tx-cta"><span>Want ${short} on your own dates, with your own people?</span><a href="#create" class="bl btn" data-go="create">Create your trip</a></div>
  ${related.length?`<div class="tx-relw"><span class="eyebrow">More in ${WORLDS[d.w].name}</span><div class="tx-rel">${related.map(x=>`<a href="#dest-${x.id}" class="bl" data-go="dest-${x.id}"><b>${x.n.replace(' & Mount Sinai','')}</b><span class="muted">${(k=>k+' trip'+(k===1?'':'s'))(TRIPS.filter(t=>t.dest===x.id).length)}</span><i class="arw-dot" aria-hidden="true">${ARW('ne')}</i></a>`).join('')}</div></div>`:''}
</section>
</main></div>`};

V.exp=(id)=>{const e=EXPS.find(x=>x[0]===id);if(!e)return V.experiences();const list=TRIPS.filter(t=>t.exps.includes(id)),I=EXPINFO[id],places=[...new Set(list.map(t=>t.dest))].map(destOf),worlds=[...new Set(list.map(t=>t.w))];
  const SEC=[['overview','Overview'],['feel','What it feels like'],['demand','How demanding'],['where','Where'],['trips','Trips']];
  return `${txHero({back:['experiences','All experiences'],path:'Explore / Experiences',eyebrow:`${worlds.map(w=>sym(w,24)).join('')}<span class="eyebrow">Experience</span>`,title:e[1],one:I[0],facts:[['Pace',PACE[I[1]]],['Where',places.length+' place'+(places.length===1?'':'s')],['Trips',list.length+' include it'],['First time?',I[3]]],photos:[e[1]+' · film or hero photo','Photo · '+I[2][1],'Photo · '+I[2][2]],imgs:(EXPPH[id]||{}).hero})}
${txNav(SEC,list.length?`<button class="btn solid sm" data-scroll="t-trips">View ${list.length} trip${list.length===1?'':'s'}</button>`:'')}
<div class="tx-wrap solo"><main class="tx-main">
<section class="tx-s" id="t-overview">${txSh(null,'Overview')}
  <p class="tx-lede">${I[0]}</p>
  <div class="tx-mom two">${I[2].map((x,i)=>{const src=((EXPPH[id]||{}).mom||[])[i];return `<figure class="m m${i}">${ph((i===0?'Film · 8 sec loop · ':'Photo · ')+x,100,src)}${pcapT((src&&CAP[src])||x,(id==='camping'||id==='stargazing'?'sand':id==='snow'?'snow':worlds[0])||'sea')}</figure>`}).join('')}</div>
</section>
<section class="tx-s" id="t-feel">${txSh(null,'What it feels like')}
  <ol class="tx-scenes">${I[2].map((x,i)=>`<li><span class="mono">${String(i+1).padStart(2,'0')}</span><b>${x}</b><span class="muted"></span></li>`).join('')}</ol>
  ${(EXPPH[id]||{}).gal?`<div class="tx-gal" style="margin-top:var(--sp3)">${EXPPH[id].gal.map((src,i)=>`<figure class="g${i}">${ph('Photo',100,src)}${pcap(src,(id==='camping'||id==='stargazing'?'sand':id==='snow'?'snow':worlds[0])||'sea')}</figure>`).join('')}</div>`:''}
</section>
<section class="tx-s" id="t-demand">${txSh(null,'How demanding is it?')}
  <div class="tx-two"><div><span class="eyebrow">Physical level</span><div class="meter" style="grid-template-columns:1fr 60px"></div><p class="tx-lede" style="font-size:1.3rem">${PACE[I[1]]}</p></div>
  <div><span class="eyebrow">Never tried it?</span><p class="tx-lede" style="font-size:1.3rem">${I[3]}</p></div></div>
</section>
<section class="tx-s" id="t-where">${txSh(null,'Where you can do it')}
  ${places.length?`<div class="alist" data-a="0"><div class="al-img" aria-hidden="true">${places.map(d=>`<div class="al-pane">${ph('Photo · '+d.n,420,dimg(d.id))}</div>`).join('')}</div><div class="al-rows">${places.map((d,i)=>`<a href="#dest-${d.id}" class="bl al-row${i===0?' on':''}" data-i="${i}" data-go="dest-${d.id}"><span class="al-t">${d.n.replace(' & Mount Sinai','')}</span><span class="al-c">${TRIPS.filter(t=>t.dest===d.id&&t.exps.includes(id)).length} trip${TRIPS.filter(t=>t.dest===d.id&&t.exps.includes(id)).length===1?'':'s'} · ${WORLDS[d.w].name}</span></a>`).join('')}</div></div>`:'<p class="muted">No trips include this yet.</p>'}
</section>
<section class="tx-s" id="t-trips">${txSh(null,'Trips with '+e[1].toLowerCase())}
  ${list.length?tripRows(list):'<p class="muted">No dates are open yet.</p>'}
</section>
</main></div>`};

function matchTrips(){const f=state.f,q=(f.q||'').toLowerCase();return TRIPS.filter(t=>(!f.w||t.w===f.w)&&(!f.kind||t.kind===f.kind)&&(!f.dest||t.dest===f.dest)&&(!f.exp||t.exps.includes(f.exp))&&(!f.mo||t.mo.includes(f.mo))&&(!f.dur||(f.dur==='1'?t.dur===1:f.dur==='2-3'?t.dur>=2&&t.dur<=3:t.dur>=4))&&(t.price==null||t.price<=f.max)&&(!f.lvl||t.lvl===f.lvl)&&(!f.open||availOf(t)==='request'||t.dates.some(d=>d.left!==0))&&(!q||(t.t+' '+destOf(t.dest).n+' '+t.exps.join(' ')+' '+WORLDS[t.w].name).toLowerCase().includes(q)))}
const SLOTS={
 where:{any:'anywhere',opts:()=>ORDER.map(w=>['w',w,sym(w,14)+' '+WORLDS[w].name,WORLDS[w].name.toLowerCase()]).concat(DESTS.map(d=>['dest',d.id,d.n.replace(' & Mount Sinai',''),d.n.replace(' & Mount Sinai','')])),val:f=>f.dest?'to '+destOf(f.dest).n.replace(' & Mount Sinai',''):f.w?{sea:'to the sea',sand:'to the sand',summit:'up a summit',snow:'into the stories'}[f.w]:null},
 kind:{any:'any length of time',opts:()=>[['kind','day','a day','a day'],['kind','weekend','a weekend','a weekend'],['kind','long','four days or more','four days or more']],val:f=>f.kind?{day:'a day',weekend:'a weekend',long:'four days or more'}[f.kind]:null},
 mo:{any:'any month',opts:()=>['Nov','Dec','Jan','Mar','Apr','May'].map(m=>['mo',m,m,m]),val:f=>({Nov:'November',Dec:'December',Jan:'January',Mar:'March',Apr:'April',May:'May'}[f.mo])||null},
 exp:{any:'a bit of everything',opts:()=>EXPS.map(e=>['exp',e[0],e[1],e[1]]),val:f=>f.exp?EXPS.find(e=>e[0]===f.exp)[1].toLowerCase():null},
 lvl:{any:'any',opts:()=>[1,2,3,4,5].map(i=>['lvl',i,LEVELS[i],LEVELS[i]]),val:f=>f.lvl?LEVELS[f.lvl].toLowerCase():null},
 max:{any:'any budget',opts:()=>[['max',2000,'under 2,000 EGP'],['max',5000,'under 5,000 EGP'],['max',8000,'under 8,000 EGP'],['max',20000,'under 20,000 EGP']],val:f=>f.max<1000000?'under '+f.max.toLocaleString()+' EGP':null}
};
const CARDN={sand:['Slow nomad','Dune chaser'],sea:['Reef drifter','Deep diver'],summit:['Steady climber','Sunrise chaser'],snow:['Snow wanderer','Cabin dreamer']};
function plainSentence(){const f=state.f,v=k=>SLOTS[k].val(f)||SLOTS[k].any;return `Take me ${v('where')} for ${v('kind')} in ${v('mo')}. I'm up for ${v('exp')} at ${v('lvl')} pace, on ${v('max')}.`.replace(/<[^>]+>/g,'')}
function say(txt){try{if(!state.voice||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt||plainSentence());u.rate=.95;speechSynthesis.speak(u)}catch(e){}}
function applyHeard(t){t=t.toLowerCase();const f=state.f;
  const d=DESTS.find(x=>t.includes(x.n.toLowerCase().split(' & ')[0]));
  if(d){f.dest=d.id;f.w=null}else{const w=/sea|beach|reef|dive|boat/.test(t)?'sea':/sand|desert|dune|camp/.test(t)?'sand':/summit|mountain|climb|hike/.test(t)?'summit':/snow|ski|cold|alps|lebanon|swiss|austria/.test(t)?'snow':null;if(w){f.w=w;f.dest=null}}
  if(/weekend/.test(t))f.kind='weekend';else if(/\bday\b/.test(t))f.kind='day';else if(/week|long|four|five/.test(t))f.kind='long';
  const mo=[['nov','Nov'],['dec','Dec'],['jan','Jan'],['mar','Mar'],['apr','Apr'],['may','May']].find(m=>t.includes(m[0]));if(mo)f.mo=mo[1];
  const ex=EXPS.find(e=>t.includes(e[1].toLowerCase().split(' ')[0]));if(ex)f.exp=ex[0];
  const lv=LEVELS.findIndex((l,i)=>i&&t.includes(l.toLowerCase()));if(lv>0)f.lvl=lv;
  const num=(t.replace(/,/g,'').match(/\d{4,}/)||[])[0];if(num)f.max=[2000,5000,8000,20000].find(x=>x>=+num)||1000000;
  setWorld(f.w)}
function listen(){
  if(state.listening)return;state.listening=true;state.heard=null;rerender();let got=false;
  const done=(txt,demo)=>{if(got)return;got=true;state.listening=false;state.heard=txt;state.heardDemo=!!demo;applyHeard(txt);rerender();say()};
  const demo=()=>setTimeout(()=>done('Take me to the sand for a day in December, under 5000',true),1600);
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(SR){try{const r=new SR();r.lang='en-US';r.onresult=e=>done(e.results[0][0].transcript);r.onerror=demo;r.onend=()=>{if(!got)demo()};r.start();setTimeout(()=>{if(!got){try{r.abort()}catch(e){}demo()}},7000);return}catch(e){}}
  demo();
}
function ticket(){
  const f=state.f,keys=['where','kind','mo','exp','lvl','max'],lab={where:'Where',kind:'How long',mo:'When',exp:'What',lvl:'Pace',max:'Budget'};
  const vals=keys.map(k=>SLOTS[k].val(f)),n=vals.filter(Boolean).length;
  const w=f.w||(f.dest&&destOf(f.dest).w),name=w?CARDN[w][f.lvl>=4||f.kind==='long'?1:0]:'Open road',list=matchTrips(),best=list[0]||(nearMisses()[0]||[])[0];
  const unlocked=n>=3;
  return `<div class="ticket">${N('X','Your choices build a ticket. Three stamps unlock a traveller card.')}
    <div class="ticket-main"><div class="row between"><span class="eyebrow">Your Hajeela ticket</span><span class="mono muted">${n} of 6 stamps</span></div>
      <div class="tstamps">${keys.map((k,i)=>`<span class="tstamp ${vals[i]?'on':''}">${lab[k]}${vals[i]?`<b>${String(vals[i]).replace(/^(to the |to |up a |into the )/,'').replace(/<[^>]+>/g,'')}</b>`:''}</span>`).join('')}</div>
      <div class="tprog"><i style="--p:${Math.min(n,3)/3}"></i></div>
      <span class="small muted">${unlocked?'Unlocked. Every extra stamp sharpens your match.':`Fill ${3-n} more blank${3-n===1?'':'s'} to unlock your traveller card.`}</span></div>
    <div class="ticket-stub">${unlocked?`<span class="stampc sm solid reveal">${w?sym(w,22):'<span style="font-size:1.1rem">✦</span>'}${name}</span><b>You're a ${name}.</b><span class="small muted">A card for your collection. Save it in the app.</span>${best?`<a href="#trip-${best.id}" class="bl btn sm" data-go="trip-${best.id}">Your best match</a>`:''}`:`<span class="stampc sm" style="opacity:.45">?</span><span class="small muted">Your traveller card appears here.</span>`}</div>
  </div>`;
}
function sentence(hub){
  const f=state.f,open=state.fslot,total=matchTrips().length,n=total,lab={where:'Where',mo:'When',kind:'How long',exp:'Activity',lvl:'Pace',max:'Budget'},keys=Object.keys(lab);
  const cap=x=>{x=String(x).replace(/^(to the |to |up a |into the )/,'');const i=x.lastIndexOf('>')+1;return x.slice(0,i)+x.charAt(i).toUpperCase()+x.slice(i+1)};
  const fb=k=>{const v=SLOTS[k].val(f);return `<button class="fbtn ${v?'set':''} ${open===k?'open':''}" data-fslot="${k}" aria-expanded="${open===k}"><span class="fl">${lab[k]}</span><span class="fv">${v?cap(v):'Any'}</span><span class="car" aria-hidden="true">▾</span></button>`};
  const tray=open?`<div class="tray reveal"><span class="lab">${lab[open]}</span><div class="opts"><button class="chip ${SLOTS[open].val(f)?'':'on'}" data-fany="${open}">Any</button>${SLOTS[open].opts().map(o=>`<button class="chip ${String(f[o[0]])===String(o[1])?'on':''}" data-f="${o[0]}:${o[1]}">${cap(o[2])}</button>`).join('')}</div></div>`:'';
  const any=keys.some(k=>SLOTS[k].val(f))||f.open;
  return `<div class="madlib">${N('X','The filter is the ticket: each choice stamps a box, three unlock a traveller card')}
    ${(()=>{const n=keys.filter(k=>SLOTS[k].val(f)).length,w=f.w||(f.dest&&destOf(f.dest).w),name=w?CARDN[w][f.lvl>=4||f.kind==='long'?1:0]:'Open road',best=matchTrips()[0]||(nearMisses()[0]||[])[0],un=n>=3;
    return `<div class="ticket tkf"><div class="ticket-main"><div class="row between"><span class="eyebrow">Your Hajeela ticket</span><span class="mono muted">${un?'Traveller card unlocked':`Pick ${3-n} more for your traveller card`}</span></div>
      <div class="fbar">${keys.map(fb).join('')}${hub?'':`<button class="btn solid fgo" data-scroll="results">Show ${total} trip${total===1?'':'s'}</button>`}</div>${tray}</div>
      <div class="ticket-stub">${un?`<span class="stampc sm solid reveal">${w?sym(w,22):'<span style="font-size:1.1rem">✦</span>'}${name}</span><b>You're a ${name}.</b>${best?`<a href="#trip-${best.id}" class="bl btn sm" data-go="trip-${best.id}">Your best match</a>`:''}`:`<span class="stampc sm" style="opacity:.45">${n}/3</span><span class="small muted">Your traveller card</span>`}</div></div>`})()}
    <div class="row between"><div class="row"><button class="chip ${f.open?'on':''}" data-f="open:true">Only trips with spots left</button>${any?'<button class="btn ghost sm" data-clearf="1">Clear filters</button>':''}</div>
    ${hub?`<button class="btn solid" data-go-keep="trips">${n?`Show ${n} trip${n===1?'':'s'}`:'Nothing for that yet · tell us what you want'}</button>`:`<span class="count">${n?`<b>${n}</b> trip${n===1?'':'s'} match`:'<b>0</b> trips yet · see below'}</span>`}</div>
  </div>`;
}
function mixWorlds(list){const by=ORDER.map(w=>list.filter(x=>x.w===w)),out=[];for(let k=0;out.length<list.length;k++)by.forEach(a=>{if(a[k])out.push(a[k])});return out}
function worldSwitch(count,label){const cur=state.f.w,i=cur?ORDER.indexOf(cur):0;
  return `<div class="wsw-wrap"><div class="wsw ${cur?'has':''}" data-i="${i}" style="--i:${i}" role="tablist" aria-label="${label||'Choose a world'}"><span class="ind" aria-hidden="true"></span>
  ${ORDER.map(w=>`<button role="tab" aria-selected="${cur===w}" class="${cur===w?'on':''}" data-fw="${w}"><b>${WORLDS[w].name}</b></button>`).join('')}</div></div>`}
function tripCount(w){const f=state.f;state.f={...f,w:w,dest:w?null:f.dest};const n=matchTrips().length;state.f=f;return n}
const MAPXY={cairo:[323,97],fayoum:[293,134],aswan:[470,470],siwa:[48,139],'white-desert':[163,233],'ras-mohammed':[466,208],dahab:[484,170],hurghada:[444,238],'marsa-alam':[497,343],'st-catherine':[452,168]};
const HOURS={lebanon:'About 1 hour by plane',switzerland:'About 5 hours by plane',austria:'About 4 and a half hours by plane',greece:'About 1 and a half hours by plane',fayoum:'2 hours',aswan:'1 hour 20 minutes by plane',siwa:'9 hours',"white-desert":'5 hours','ras-mohammed':'6 hours',dahab:'7 hours',hurghada:'5 and a half hours','marsa-alam':'9 hours','st-catherine':'6 hours'};
function glowSet(){const f=state.f,active=!!(f.w||f.exp||f.kind||f.mo||f.lvl||f.max<1000000||f.open||f.q);const keep=f;state.f={...f,dest:null};const set={};matchTrips().forEach(t=>{set[t.dest]=(set[t.dest]||0)+1});state.f=keep;return {active,set}}
const PLACES=[['Alexandria',260,44],['Marsa Matrouh',132,37],['El Alamein',214,62],['Port Said',374,40],['Suez',386,104],['Ismailia',373,69],['Tanta',312,60],['Sharm El Sheikh',471,201,'l'],['Nuweiba',488,147],['Taba',499,124],['El Tor',438,186,'l'],['Safaga',453,260],['El Quseir',469,292],['Berenice',527,398],['Luxor',391,312],['Qena',395,289],['Sohag',346,269,'l'],['Asyut',321,239,'l'],['Minya',300,193,'l'],['Aswan',403,392],['Abu Simbel',342,478,'l'],['Bahariya',211,181],['Farafra',160,256],['Kharga',290,325]];
const pX=x=>((x+30)/6.6).toFixed(2),pY=y=>((y+10)/5.4).toFixed(2);
function destInfo(id){
  const d=destOf(id),I=DINFO[id],list=TRIPS.filter(t=>t.dest===id),short=d.n.replace(' & Mount Sinai','');
  return `<aside class="xinfo reveal" aria-label="${d.n}">
    <div class="xinfo-img">${ph('Photo · '+I.loved[0][0],190,dimg(d.id))}<span class="stampc sm">${sym(d.w,22)}${short}</span><button class="round xclose" data-mappin="none" aria-label="Close">✕</button></div>
    <div class="stack" style="gap:4px"><h2 style="font-size:1.6rem">${d.n}</h2></div>
    <div class="xfacts"><div><b>${I.n[0].toLocaleString()}</b><span>travellers</span></div><div><b>${I.n[2]}%</b><span>would go again</span></div><div><b>${I.so>I.g?'Solo':I.g>I.so?'Group':'Both'}</b><span>works best</span></div></div>
    <div class="months">${MON.map((m,k)=>`<i class="${I.best.includes(k)?'on':''}">${m}</i>`).join('')}</div>
    <div class="xloved">${I.loved.map(x=>`<span>${x[0]}</span>`).join('')}</div>
    <a href="#dest-${id}" class="bl btn solid lgb" data-go="dest-${id}">Explore ${short}</a>
    <span class="small muted" style="text-align:center">${list.length} trip${list.length===1?'':'s'} you can book${list[0]&&list[0].dates[0]?' · next '+list[0].dates[0].d:''}</span></aside>`;
}
const GX=lo=>(lo+10)*17.857,GY=la=>(49-la)*23.2;
const eLo=x=>25.5+(x-48)*0.02086,eLa=y=>31.26-(y-40)*0.02037;
const GEO={};Object.keys(MAPXY).forEach(k=>{GEO[k]=[eLo(MAPXY[k][0]),eLa(MAPXY[k][1])]});
GEO.lebanon=[35.9,34.1];GEO.switzerland=[8.2,46.8];GEO.austria=[11.8,47.2];GEO.greece=[25.2,37.2];
const GP=a=>{const P=a.map(q=>[GX(q[0]),GY(q[1])]),n=P.length,f=v=>v.toFixed(1);let d='M'+f(P[0][0])+','+f(P[0][1]);
  for(let i=0;i<n;i++){const p0=P[(i-1+n)%n],p1=P[i],p2=P[(i+1)%n],p3=P[(i+2)%n];d+='C'+f(p1[0]+(p2[0]-p0[0])/6)+','+f(p1[1]+(p2[1]-p0[1])/6)+' '+f(p2[0]-(p3[0]-p1[0])/6)+','+f(p2[1]-(p3[1]-p1[1])/6)+' '+f(p2[0])+','+f(p2[1])}
  return d+'Z'};
const GPS=a=>'M'+a.map(q=>GX(q[0]).toFixed(1)+','+GY(q[1]).toFixed(1)).join('L')+'Z';
const GL=a=>'M'+a.map(q=>GX(q[0]).toFixed(1)+','+GY(q[1]).toFixed(1)).join('L');
const GEOD={
 med:[[-5.6,36],[-4.4,36.7],[-2.5,36.8],[-0.9,37.6],[-0.5,38.3],[0.2,38.7],[-0.3,39.5],[0.8,40.7],[2.2,41.4],[3.3,42.3],[3.5,43.3],[5.3,43.3],[6,43.1],[7.3,43.7],[8.9,44.4],[9.8,44.1],[10.3,43.5],[10.5,42.9],[11.8,42.1],[12.3,41.7],[13.6,41.2],[14.2,40.8],[14.8,40.6],[15.6,40],[16,39.4],[16.1,38.4],[15.7,38],[16.1,37.9],[17.1,39],[17.2,40.4],[18.4,39.8],[18,40.6],[16.9,41.1],[16.2,41.9],[15,42],[13.5,43.6],[12.6,44.1],[12.3,45.3],[13.7,45.6],[13.9,44.9],[14.4,45.3],[15.2,44.1],[16.4,43.5],[18.1,42.6],[18.7,42.4],[19.4,41.3],[19.5,40.4],[20,39.7],[20.2,39.5],[20.7,38.95],[21.7,38.25],[21.6,37.3],[21.7,36.8],[22.5,36.4],[23,36.7],[22.8,37.55],[23,37.9],[23.6,37.9],[24,37.65],[24,38.1],[23.6,38.4],[22.95,39.35],[22.9,40.6],[23.7,40.2],[24.3,40],[24.4,40.9],[25.9,40.85],[26.7,40.4],[26.2,40],[26.7,39.3],[27,38.4],[27.2,37.9],[27.4,37],[28.3,36.8],[29.1,36.6],[29.6,36.2],[30.7,36.9],[32,36.5],[32.8,36.1],[34.6,36.8],[36.2,36.6],[35.8,35.5],[35.9,34.9],[35.5,33.9],[35.2,33.3],[35,32.8],[34.75,32.1],[34.4,31.5],[33.8,31.1],[32.3,31.3],[31.8,31.5],[30.4,31.5],[29.9,31.2],[27.2,31.35],[25.2,31.6],[24,32.1],[22.6,32.8],[20.1,32.1],[20,31.2],[18.5,30.4],[16.6,31.2],[15.1,32.4],[13.2,32.9],[10.1,33.9],[10.8,34.7],[10.6,35.8],[11,37.1],[10.3,36.8],[9.9,37.3],[7.8,36.9],[3,36.8],[-0.6,35.7],[-3,35.3],[-5.3,35.9]],
 atl:[[-5.9,35.8],[-6.5,34.5],[-7.6,33.6],[-9.3,32.3],[-9.8,30.5],[-11,28.5],[-12,28.5],[-12,52],[-2,50],[-4.5,48.4],[-3,47.5],[-1.2,46],[-1.2,45.5],[-1.5,43.5],[-3,43.4],[-5.7,43.6],[-8.4,43.4],[-9.3,43],[-8.7,41.1],[-9.5,38.7],[-9,37],[-7,37.2],[-6.3,36.5],[-5.6,36]],
 blk:[[29.1,41.2],[31,41.1],[33.3,42],[35.2,42],[36.3,41.3],[39.7,41],[41.6,41.6],[41.7,42.2],[39.7,43.6],[37.8,44.7],[36.5,45.3],[35.4,45],[34.2,44.5],[33.5,44.6],[32.5,45.3],[33.6,46.1],[31,46.6],[30.7,46.5],[29.7,45.2],[28.7,44.2],[27.9,43.2],[27.5,42.5],[28,41.9]],
 mar:[[26.2,40.4],[27.5,40.35],[29,40.4],[29.1,41],[28,40.95],[26.9,40.7]],
 red:[[32.55,29.97],[32.4,29.6],[33.1,28.3],[33.8,27.2],[33.9,26.7],[34.3,26.1],[34.9,25.1],[35.5,23.9],[36.3,22.5],[37.2,20.5],[39.8,20.5],[39.2,21.5],[39,22.8],[38,24.1],[36.5,26.2],[35.7,27.4],[34.9,28.8],[35,29.45],[34.9,29.5],[34.65,29],[34.5,28.5],[34.25,27.75],[33.6,28.2],[33.1,29.05]],
 egy:[[25.15,31.6],[27.2,31.35],[29.9,31.2],[30.4,31.5],[31.8,31.5],[32.3,31.3],[34.25,31.3],[34.9,29.5],[34.65,29],[34.5,28.5],[34.25,27.75],[33.6,28.2],[33.1,29.05],[32.55,29.97],[32.4,29.6],[33.1,28.3],[33.8,27.2],[33.9,26.7],[34.3,26.1],[34.9,25.1],[35.5,23.9],[36.9,22],[25,22]],
 isl:[[[8.15,40.95],[8.4,41.25],[9.2,41.25],[9.65,40.9],[9.7,40],[9.6,39.2],[9,38.95],[8.4,39],[8.45,39.9]],[[8.6,42.4],[9.4,43],[9.5,42.5],[9.4,41.5],[9.1,41.4],[8.7,41.9]],[[12.4,38],[13.4,38.2],[15.6,38.3],[15.2,37.4],[15.1,36.7],[14.3,36.8],[12.6,37.6]],[[23.5,35.5],[24.2,35.5],[25.1,35.3],[26.3,35.25],[26.2,35],[25,34.95],[24,35.2],[23.5,35.2]],[[32.3,35],[33,35.3],[34,35.7],[34.6,35.65],[34,35],[33,34.65],[32.4,34.7]],[[2.4,39.5],[3.1,39.95],[3.4,39.7],[3.1,39.3],[2.7,39.4]],[[27.7,36.4],[28.2,36.45],[28.1,35.9]],[[23.2,38.8],[24,38.6],[24.6,38],[24.2,38],[23.7,38.4]]],
 lake:[[32.88,23.9],[32.7,22.8],[32.2,22],[31.6,22],[32.3,22.9],[32.6,23.9]],
 nile:[[32.3,22],[32.9,24.1],[32.65,25.7],[32.7,26.2],[31.2,27.2],[30.75,28.1],[31.1,29.1],[31.25,30],[31.2,30.1]],
 rose:[[31.2,30.1],[30.7,30.9],[30.4,31.45]],dami:[[31.2,30.1],[31.5,30.8],[31.8,31.45]],canal:[[32.3,31.3],[32.35,30.6],[32.55,29.97]]
};
const WCITY=[['Rome',12.5,41.9],['Madrid',-3.7,40.4],['Paris',2.35,48.85],['Istanbul',29,41],['Ankara',32.85,39.9],['Athens',23.7,38],['Tunis',10.2,36.8],['Tripoli',13.2,32.9],['Jerusalem',35.2,31.8],['Amman',35.9,31.95],['Damascus',36.3,33.5],['Vienna',16.4,48.2],['Benghazi',20.1,32.1],['Algiers',3,36.8],['Nicosia',33.4,35.2]];
const WCTRY=[['SPAIN',-3.5,39.7],['FRANCE',2.5,46.6],['ITALY',12.8,43.3],['TURKEY',33,39.2],['EGYPT',29.3,26.4],['LIBYA',18,27.3],['ALGERIA',2,29.5],['SAUDI ARABIA',40.5,25.5],['SYRIA',38.5,35.5],['GREECE',22,39.8]];
const WREG=[['Western Desert',27.2,26.1],['Sinai',33.9,29.4],['Great Sand Sea',25.7,28.0],['Nile',31.9,26.2],['Lake Nasser',32.5,22.9],['Qattara Depression',27.6,30],['Eastern Desert',32.2,27.6]];
const MAPMINI=2.6,MAPHI=3.6;
function mapBlock(){
  const g=glowSet(),ok=id=>!g.active||g.set[id];
  const want=state.mapSel&&destOf(state.mapSel)&&ok(state.mapSel)?state.mapSel:null,sel=want;
  const z=state.mzFrom||state.mz||{z:1,x:0,y:0};
  const egIds=DESTS.filter(d=>MAPXY[d.id]).map(d=>d.id),egOk=egIds.filter(ok).length;
  const [hx,hy]=[GX(31.24),GY(30.07)];
  const grat=[-10,0,10,20,30,40].map(l=>`<line x1="${GX(l)}" y1="0" x2="${GX(l)}" y2="650"/>`).join('')+[20,30,40].map(l=>`<line x1="0" y1="${GY(l)}" x2="1000" y2="${GY(l)}"/>`).join('');
  const pins=DESTS.map(p=>{const q=GEO[p.id];if(!q)return '';const eg=!!MAPXY[p.id],left=GX(q[0])>640||p.id==='switzerland';
    return `<button class="pin ${eg?'eg':'ab'} ${left?'l':''} ${p.id===sel?'on':''} ${ok(p.id)?'glow':'dim'}" style="left:${(GX(q[0])/10).toFixed(2)}%;top:${(GY(q[1])/6.5).toFixed(2)}%;--g:${Math.min(g.set[p.id]||1,3)}" data-mappin="${p.id}" aria-pressed="${p.id===sel}" aria-label="${p.n}, explore with Hajeela"><i>${sym(p.w,16)}</i><span>${p.n.replace(' & Mount Sinai','').replace(' · ',' · ')}</span></button>`}).join('');
  const world=`<div class="mapworld" style="--mz:${z.z};--mx:${z.x}px;--my:${z.y}px"><svg viewBox="0 0 1000 650" preserveAspectRatio="none" aria-hidden="true">
    <rect class="landbg" width="1000" height="650"/>
    <path class="egyf" d="${GPS(GEOD.egy)}"/>
    <path class="sea" d="${GP(GEOD.atl)}"/><path class="sea" d="${GP(GEOD.med)}"/><path class="sea" d="${GP(GEOD.blk)}"/><path class="sea" d="${GP(GEOD.mar)}"/><path class="sea" d="${GP(GEOD.red)}"/>
    ${GEOD.isl.map(i=>`<path class="isl" d="${GP(i)}"/>`).join('')}
    <path class="egy" d="${GL([[25.15,31.6],[25,22],[36.9,22]])}"/>
    <g class="grat">${grat}</g>
    <path class="lake" d="${GP(GEOD.lake)}"/><path class="nile" d="${GL(GEOD.nile)}"/><path class="nile" d="${GL(GEOD.rose)}"/><path class="nile" d="${GL(GEOD.dami)}"/><path class="canal" d="${GL(GEOD.canal)}"/>
    ${WCTRY.map(c=>`<text class="ctry" x="${GX(c[1])}" y="${GY(c[2])}" text-anchor="middle">${c[0]}</text>`).join('')}
    <text class="sealb" x="${GX(18)}" y="${GY(34.2)}" text-anchor="middle">MEDITERRANEAN SEA</text><text class="sealb" x="${GX(37.2)}" y="${GY(24.3)}" transform="rotate(48 ${GX(37.2)} ${GY(24.3)})" text-anchor="middle">RED SEA</text><text class="sealb" x="${GX(34.5)}" y="${GY(43.6)}" text-anchor="middle">BLACK SEA</text><text class="sealb" x="${GX(-7.5)}" y="${GY(40)}" transform="rotate(-90 ${GX(-7.5)} ${GY(40)})" text-anchor="middle">ATLANTIC OCEAN</text>
    ${WREG.map(r=>`<text class="reg" x="${GX(r[1])}" y="${GY(r[2])}" text-anchor="middle">${r[0]}</text>`).join('')}
    ${WCITY.map(c=>`<circle class="town" cx="${GX(c[1])}" cy="${GY(c[2])}" r="1.8"/><text class="townl" x="${GX(c[1])+4}" y="${GY(c[2])+3}">${c[0]}</text>`).join('')}
    ${PLACES.map(p=>{const lo=eLo(p[1]),la=eLa(p[2]);return `<g class="egt"><circle class="town" cx="${GX(lo)}" cy="${GY(la)}" r="1.4"/><text class="townl" x="${GX(lo)+(p[3]?-3:3)}" y="${GY(la)+2.5}" ${p[3]?'text-anchor="end"':''}>${p[0]}</text></g>`}).join('')}
    ${sel&&GEO[sel]&&true?(()=>{const a=[hx,hy],b=[GX(GEO[sel][0]),GY(GEO[sel][1])],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-Math.hypot(a[0]-b[0],a[1]-b[1])*.22;return `<path class="route" d="M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}"/>`})():''}
  </svg>
    <span class="pin home eg" style="left:${(hx/10).toFixed(2)}%;top:${(hy/6.5).toFixed(2)}%"><i></i><span>Cairo</span></span>
    <button class="pin cluster ${egOk?'glow':'dim'}" style="left:${(GX(31.4)/10).toFixed(2)}%;top:${(GY(27.6)/6.5).toFixed(2)}%;--g:2" data-mzto="eg" aria-label="Egypt, ${egIds.length} places. Zoom in"><i><b>${egIds.length}</b></i><span>Egypt · zoom in</span></button>
    ${pins}
  </div>`;
  return `<div class="xstage ${sel?'open':''}">${N('G','A map of the whole region that you can drag and zoom. Egypt opens up as you zoom in. Only Hajeela places can be tapped.')}
    <div class="map pan ${z.z<MAPMINI?'lo':''} ${z.z>=MAPHI?'hi':''}" id="bigMap">${world}
      <div class="mapctl"><button data-mz="in" aria-label="Zoom in">+</button><button data-mz="out" aria-label="Zoom out">−</button><button data-mz="reset" aria-label="Reset the map">⟲</button></div>

    </div><div class="maplegend"><span class="lgt">Map key</span><span><i class="lgd on"></i>A place Hajeela goes</span><span><i class="lgd on ring"></i>Bigger glow, more trips</span><span><i class="lgd" style="border-style:dashed"></i>Cairo, where every trip starts</span><span class="muted">Drag to move · + and − or double-click to zoom · Ctrl or ⌘ + scroll to zoom · Egypt opens up as you zoom in</span></div>${sel?destInfo(sel):''}</div>`;
}
function mapDims(){const m=document.getElementById('bigMap');if(!m)return null;const w=m.querySelector('.mapworld');return {m,w,C:m.clientWidth,Ch:m.clientHeight,W:w.offsetWidth,H:w.offsetHeight}}
function mapClamp(){const D=mapDims();if(!D)return;const {m,w,C,Ch,W,H}=D,z=state.mz;z.z=Math.min(8,Math.max(1,z.z));const sw=W*z.z,sh=H*z.z;
  z.x=sw<=C?(C-sw)/2:Math.min(0,Math.max(C-sw,z.x));z.y=sh<=Ch?(Ch-sh)/2:Math.min(0,Math.max(Ch-sh,z.y));
  w.style.setProperty('--mz',z.z);w.style.setProperty('--mx',z.x+'px');w.style.setProperty('--my',z.y+'px');
  m.classList.toggle('zoomed',z.z>1.01);m.classList.toggle('lo',z.z<MAPMINI);m.classList.toggle('hi',z.z>=MAPHI)}
function mapZoom(k,px,py){const D=mapDims();if(!D)return;const {w,C,Ch}=D,z=state.mz,nz=Math.min(8,Math.max(1,z.z*k));if(px==null){px=C/2;py=Ch/2}z.x=px-(px-z.x)*nz/z.z;z.y=py-(py-z.y)*nz/z.z;z.z=nz;w.classList.add('ease');mapClamp();setTimeout(()=>w.classList.remove('ease'),320)}
function mapHome(){const D=mapDims();if(!D)return;const {C,Ch,W,H}=D;state.mz={z:1,x:C/2-GX(26)/1000*W,y:Ch/2-GY(35)/650*H}}
function mapFly(lon,lat,zz){const D=mapDims();if(!D)return;const {C,Ch,W,H}=D,px=GX(lon)/1000*W,py=GY(lat)/650*H;state.mzFrom={...(state.mz||{z:1,x:0,y:0})};state.mz={z:zz,x:(innerWidth>900?C*.36:C/2)-px*zz,y:Ch/2-py*zz}}
function bindMap(){const m=document.getElementById('bigMap'),w=m.querySelector('.mapworld');
  if(state.mzFrom){state.mzFrom=null;requestAnimationFrame(()=>requestAnimationFrame(()=>{w.classList.add('ease','fly');mapClamp();setTimeout(()=>w.classList.remove('ease','fly'),900)}))}
  else{if(!state.mz)mapHome();mapClamp()}
  let d=null;
  m.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;d={x:e.clientX,y:e.clientY,ox:state.mz.x,oy:state.mz.y};m.classList.add('grab');m.setPointerCapture(e.pointerId)});
  m.addEventListener('pointermove',e=>{if(!d)return;state.mz.x=d.ox+e.clientX-d.x;state.mz.y=d.oy+e.clientY-d.y;mapClamp()});
  const up=()=>{d=null;m.classList.remove('grab')};m.addEventListener('pointerup',up);m.addEventListener('pointercancel',up);
  m.addEventListener('dblclick',e=>{if(e.target.closest('button,a'))return;const r=m.getBoundingClientRect();mapZoom(1.8,e.clientX-r.left,e.clientY-r.top)});
  let ht=0;m.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey)){m.classList.add('hint');clearTimeout(ht);ht=setTimeout(()=>m.classList.remove('hint'),1400);return}e.preventDefault();const r=m.getBoundingClientRect();mapZoom(e.deltaY<0?1.18:1/1.18,e.clientX-r.left,e.clientY-r.top)},{passive:false});
}
function nearMisses(){
  const f=state.f,out=[],seen=new Set();
  const tries=[['q','If you drop the search words',''],['mo','If you can move the month',''],['max','If the budget can stretch a little',1000000],['lvl','If you are open on pace',0],['kind','If the length can change',null],['dur','If the length can change',''],['exp','If you are open on the activity',null],['open','Full for now, with a waitlist',false],['dest','Same spirit, another place',null],['w','Same plan, another world',null]];
  for(const [k,why,off] of tries){
    if(!f[k]||String(f[k])===String(off))continue;
    state.f={...f,[k]:off};
    matchTrips().forEach(t=>{if(t.dates.length&&!seen.has(t.id)&&out.length<3){seen.add(t.id);out.push([t,why])}});
  }
  state.f=f;return out;
}
function noResults(active){
  return `<div class="nores reveal">${N('E','Empty state: one message, one action')}
  <h2>Can't find your trip?</h2>
  <p class="muted">Tell us what you have in mind. We'll help you make it happen.</p>
  <a href="#create-form" class="bl btn solid" data-go="create-form">Create your own trip</a>
  <button class="nores-link" data-clearf="1">Clear filters and explore all upcoming trips.</button>
</div>`;
}
/* Listing */
V.trips=(pre)=>{
  const f=state.f;
  if(pre&&pre!==f._pre){Object.assign(f,{w:null,kind:null,dest:null,exp:null});if(pre.startsWith('kind-'))f.kind=pre.slice(5);else if(WORLDS[pre])f.w=pre}f._pre=pre||null;/* a mood filter set from the address is applied once, so other filters on the page are kept */
  const q=(f.q||'').toLowerCase();
  const sort=state.tsort||'soon';let list=f.w?matchTrips():mixWorlds(matchTrips());if(sort==='price')list=list.slice().sort((x,y)=>(x.price??1e12)-(y.price??1e12));if(sort==='level')list=list.slice().sort((x,y)=>x.lvl-y.lvl||(x.price??1e12)-(y.price??1e12));
  const active=[f.w&&WORLDS[f.w].name,f.kind&&KINDS.find(k=>k[0]===f.kind)[1],f.dest&&destOf(f.dest).n,f.exp&&EXPS.find(e=>e[0]===f.exp)[1],f.mo,f.dur&&(f.dur==='1'?'1 day':f.dur+' days'),f.lvl&&'Level '+f.lvl,f.max<1000000&&'Under '+f.max.toLocaleString()+' EGP',f.open&&'Places left'].filter(Boolean);
  return `

<section class="sec tl-head">
  <div class="stack">${N('L','Listing template: all trips, upcoming, search results')}<h1 class="pg">${q?`Results for “${esc(f.q)}”`:'Find your next adventure.'}</h1><p class="muted tl-ask">Where do you feel like going?</p></div>
  <div class="dbar tl-bar"><div class="dfil" role="group" aria-label="Environment"><button class="${f.w?'':'on'}" data-fw="all" aria-pressed="${!f.w}">All trips</button>${ORDER.map(w=>`<button class="${f.w===w?'on':''}" data-fw="${w}" aria-pressed="${f.w===w}" style="--wc:var(--c-${w})">${wicon(w,16)}${WORLDS[w].name}</button>`).join('')}</div></div>
  <div class="tl-refine ${state.tlOpen?'open':''}"><button class="tl-rb" data-trefine="1" aria-expanded="${!!state.tlOpen}"><b>Refine your search</b><span class="muted">When · Duration · Activity · Budget</span></button>${state.tlOpen?`<div class="filters tl-filters">${sentence(false)}</div>`:''}</div>
</section>
<section class="sec" id="results" aria-labelledby="resH">
  <h2 class="vh" id="resH">Upcoming departures</h2>
  <div class="row between tl-count"><span class="muted">${listDeps(list).length} trip${listDeps(list).length===1?'':'s'} leaving soon${active.length?' · '+active.join(' · '):''}${active.length&&listDeps(list).length?' <button class="btn ghost sm" data-clearf="1">Clear all</button>':''}</span><label class="tl-sort"><span>Sort:</span><select id="tsort" name="tsort" aria-label="Sort trips"><option value="soon" ${sort==='soon'?'selected':''}>Soonest first</option><option value="price" ${sort==='price'?'selected':''}>Price, low to high</option></select></label></div>
  ${listDeps(list).length?`<div class="upc">${upRows(sort==='soon'?list:list)}</div>`:noResults(active)}
</section>`;
};

/* Trip detail */
V.trip=(id)=>{
  const t=byId(id);if(!t)return V.trips();
  const d=Object.assign({},DEST[t.w],TRIPX[t.id]||{},TONE[t.id]?{one:TONE[t.id]}:{}),av=availOf(t);
  const tot=d.pocket.reduce((a,b)=>a+b[1],0);
  const next=t.dates.find(x=>x.left!==0)||t.dates[0]||{d:'',left:null};
  const SEC=[['overview','Overview'],['itinerary','Itinerary'],['included',"What's included"],['expect','What to expect'],['practical','The essentials'],['gallery','Postcards']].filter(x=>!(d.noExpect&&x[0]==='expect'));
  const st=x=>{const a=depAvail(t,x);return [a.txt,a.cls]};
  const dur=tdur(t);
  const sh=state.share,shareSheet=sh?`<button class="sheet-bg" data-share="close" aria-label="Close"></button><div class="sheet reveal" role="dialog" aria-label="Share this trip">${N('H','Share: friends get the itinerary as a file plus a link')}
    <div class="row between"><div class="stack" style="gap:2px"><span class="eyebrow">Share with friends</span><h3>Bring your people.</h3></div><button class="round" style="width:40px;height:40px;font-size:1rem" data-share="close" aria-label="Close">✕</button></div>
    <div class="sheet-grid">
      <div class="paper"><div class="row between"><b style="letter-spacing:.08em">HAJEELA</b><span class="mono muted">Itinerary · PDF</span></div>
        ${ph('Trip photo',90,timg(t.id,'card'))}<h4>${esc(t.t)}</h4><span class="mono muted">${next.d} · ${tdur(t)} · Level ${t.lvl} · ${t.price==null?tlabel(t).toLowerCase():'from '+tprice(t).replace(/<[^>]+>/g,'')}</span>
        <div class="stack" style="gap:4px">${d.exp.slice(0,4).map((x,i)=>`<div class="kv"><span class="mono">${String(i+1).padStart(2,'0')}</span><span style="flex:1;text-align:left">${x[0]}</span></div>`).join('')}</div>
        <span class="small muted">Included: transport, host, equipment${t.dur>1?', stay':''}.</span>
        <div class="row scanbox" style="flex-wrap:nowrap;gap:10px">${qr(41).replace('class="qr"','class="qr" style="width:54px;height:54px"')}<span class="small muted">Scan to see the trip and book the same date.</span></div></div>
      <div class="stack" style="gap:12px">
        <div class="field"><label for="shnote">Add a note (optional)</label><textarea id="shnote" name="shnote" style="min-height:70px">I found this. Come with me?</textarea></div>
        ${sh==='sent'?`<div class="notice ok reveal"><b>On its way.</b><span>Your friends get your note, the itinerary as a PDF they can keep, and a link to book the same date.</span></div>`:sh==='saved'?`<div class="notice reveal"><b>Itinerary downloaded.</b><span>hajeela-${t.id}-itinerary.pdf is saved. Send it anywhere you like.</span></div>`:sh==='copied'?`<div class="notice reveal"><b>Link copied.</b><span>Anyone who opens it sees this trip and can download the itinerary.</span></div>`:''}
        <div class="grid" style="grid-template-columns:1fr 1fr;gap:8px"><button class="btn solid" data-share="sent">WhatsApp</button><button class="btn" data-share="sent">Email</button><button class="btn" data-share="copied">Copy link</button><button class="btn" data-share="saved">Download PDF</button></div>
        <span class="small muted">No account needed, for you or for them. Booking together? Each friend books their own place on the same date.</span>
      </div></div></div>`:'';
  const sh_=(n,h,sub)=>`<header class="tx-sh"><h2>${h}</h2>${sub?`<p class="muted">${sub}</p>`:''}</header>`;
  const dateRows=t.dates.map(x=>{const q=st(x);return `<li class="tx-dep ${q[1]}"><b>${x.d}</b><span>${q[0]}</span></li>`}).join('');
  return `${shareSheet}
<div class="tx-page">
<section class="tx-hero">
  <div class="tx-crumb"><a href="#trips" class="bl tx-back" data-go="trips">${ARW('w')} All trips</a><span class="small muted">Explore / ${destOf(t.dest).n}</span></div>
  <div class="tx-head">
    <div class="tx-title">
      <div class="row">${sym(t.w,26)}<span class="eyebrow">${WORLDS[t.w].name} · ${destOf(t.dest).n}</span><span class="pill">${t.b}</span></div>
      <h1 class="pg tx-h1">${esc(t.t)}</h1>
      <p class="tx-one">${d.one}</p>
    </div>
    <dl class="tx-facts"><div><dt>Duration</dt><dd>${dur}</dd></div><div><dt>Pace</dt><dd>${paceOf(t)}</dd></div><div><dt>Group</dt><dd>12 to 20 people</dd></div><div><dt>${t.price==null?'Price':'From'}</dt><dd>${tprice(t)}</dd></div></dl>
  </div>
  <div class="tx-photos">${ph('Hero · '+esc(t.t),100,timg(t.id,'hero'))}${ph('Photo · '+MOMENT[t.id],100,timg(t.id,'mom',0))}${ph('Photo · '+d.pop[0],100,timg(t.id,'mom',1))}<button class="btn sm tx-all" data-scroll="t-gallery">See the postcards</button>${STK({sand:'sand-between-plans',sea:'salt-in-my-hair',summit:'worth-the-uphill',snow:'cold-hands-full-hearts'}[t.w],'k-trip')}</div>
</section>
<nav class="tx-nav" aria-label="On this page"><div class="tx-nav-in">${SEC.map((x,i)=>`<button class="${i?'':'on'}" data-scroll="t-${x[0]}">${x[1]}</button>`).join('')}</div><div class="tx-nav-cta">${t.price==null?'':'<span class="small muted">From</span>'}<b>${tprice(t)}</b><button class="btn solid sm" data-book="${t.id}">${av==='live'?'Book':'Request'}</button></div></nav>
<div class="tx-wrap">
<main class="tx-main">
<section class="tx-s" id="t-overview">${sh_(null,'Overview')}
  <p class="tx-lede">${d.one}</p>
  <div class="tx-mom">${[MOMENT[t.id],...d.pop].map((x,i)=>`<figure class="m m${i}">${ph((i===0?'Film · 8 sec loop · ':'Photo · ')+x,100,timg(t.id,'mom',i))}${pcapT(CAP[timg(t.id,'mom',i)]||x,t.w)}</figure>`).join('')}</div>
  <div class="tx-glance tx-pace"><div><span class="eyebrow">What it feels like</span><p class="tx-lede" style="font-size:1.3rem;margin:6px 0">${paceOf(t)}</p><p class="muted small">${t.lvl<=2?'A host stays with the group the whole time, and you can sit anything out.':"Doable if you're reasonably fit and fine with an early start. Once your places are confirmed, we'll send a short plan to help you get ready."}</p></div></div>
</section>
<section class="tx-s" id="t-itinerary">${sh_(null,'Itinerary',(d.nights?d.nights+' · '+dur:dur+' · '+d.exp.length+' stops · from Cairo and back'))}
  <ol class="tx-rail" aria-label="Itinerary at a glance">${d.exp.map((x,i)=>`<li><button data-scroll="t-step${i}"><span class="mono">${String(i+1).padStart(2,'0')}</span>${x[0]}</button></li>`).join('')}</ol>
  <ol class="tx-days">${d.exp.map((x,i)=>`<li class="tx-day" id="t-step${i}"><div class="tx-when"><span class="mono">${String(i+1).padStart(2,'0')}</span><b>${x[0]}</b></div><div class="tx-what"><p>${x[1]}</p>${CAP[x[2]]?`<figure class="pcw">${ph('Photo',100,x[2])}${pcap(x[2],t.w)}</figure>`:ph('Photo · '+x[0].toLowerCase()+' on this trip',100,x[2])}</div></li>`).join('')}</ol>
  <dl class="tx-logi"><div><dt>Transport</dt><dd>${d.transport||'From Cairo and back'}</dd></div><div><dt>Stay</dt><dd>${t.dur>1?d.stay:'Day trip, home by night'}</dd></div><div><dt>Meals</dt><dd>As listed on the plan</dd></div><div><dt>Host</dt><dd>With you the whole trip</dd></div></dl>
  ${DEV?`<p class="tx-ph small muted">Placeholder: exact times, meal by meal and room details per day come from operations and are not in this prototype yet.</p>`:''}
</section>
<section class="tx-s" id="t-included">${sh_(null,"What's included")}
  <div class="tx-incl"><ul>${(d.incl||[['Transport',d.transport||'From Cairo and back'],['Stay',t.dur>1?d.stay.split('.')[0]:'Day trip, home by night'],['Meals','As listed on the plan'],['Host','With you the whole trip'],['Equipment','Everything for the activities'],['Your badge','Added to your passport in the app']]).map(x=>`<li><i aria-hidden="true">✓</i><span><b>${x[0]}</b>${x[1]}</span></li>`).join('')}</ul>
  <ul class="no"><li><i aria-hidden="true">–</i><span><b>Not included</b>${d.notIncl||(d.noExpect?'Pocket money':'Pocket money and add-ons')}</span></li></ul></div>
</section>
${d.noExpect?'':`<section class="tx-s" id="t-expect">${sh_(null,'What to expect')}
  <div class="tx-three">
    <div><span class="eyebrow">You'll learn</span><ul class="tx-list">${d.learn.map(x=>`<li>${x}</li>`).join('')}</ul></div>
    <div><span class="eyebrow">You can add</span><div class="tx-add">${d.add.map((x,i)=>`<button class="addon ${(state.addons||[]).includes(i)?'on':''}" data-addon="${i}" aria-pressed="${(state.addons||[]).includes(i)}"><span>${(state.addons||[]).includes(i)?'✓':'+'} ${x[0]}</span><span class="mono">Ask us</span></button>`).join('')}</div></div>
    <div><span class="eyebrow">Worth buying there</span><ul class="tx-list">${d.buy.map(x=>`<li>${x}</li>`).join('')}</ul></div>
  </div>
</section>`}
<section class="tx-s" id="t-practical">${sh_(null,'The essentials')}
  <div class="tx-prac"><div class="stack" style="gap:12px"><span class="eyebrow">Pocket money for</span><ul class="tx-list">${d.pocket.map(x=>`<li>${x[0]}</li>`).join('')}</ul><p class="muted small">On top of the trip price. Ask us how much to bring. Cash is easiest; cards work in most places.</p></div>
  <div>${[['Do I need experience?','No. Every activity is taught on the day, and you can sit anything out.'],["I'm coming on my own. Is that okay?","Yes. One in three people do. We introduce everyone before the trip."],['What should I pack?','We send a packing list 7 days before. Short version: comfortable shoes, a warm layer and your ID.'],['What if I need to cancel?','Free date change up to 7 days before. Placeholder.'],['Is it safe?','Every trip has a trained host, a safety plan and a 24-hour contact number.']].map(x=>`<details class="faq"><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}</div></div>
</section>
<section class="tx-s" id="t-gallery">${sh_(null,'Postcards')}
  <div class="tx-gal">${['Film · the moment, 8 sec loop','Photo · the group on arrival','Photo · '+d.pop[1],'Photo · '+d.pop[2],'Photo · the local host','Photo · '+MOMENT[t.id]].map((x,i)=>`<figure class="g${i}">${ph(x,100,timg(t.id,'gal',i))}${pcap(timg(t.id,'gal',i),t.w)}</figure>`).join('')}</div>
</section>
</main>
</div>
<aside class="tx-book" aria-label="Booking">
  <div class="tx-price">${t.price==null?`<b>${tlabel(t)}</b><span class="small muted">We send you the price with your quote</span>`:`<span class="small muted">From</span><b>${tprice(t)}</b><span class="small muted">per person</span>${d.priceNote?`<span class="small muted" style="margin-top:6px;display:block">${d.priceNote}</span>`:''}`}</div>
  
  <span class="eyebrow">Departures</span><ul class="tx-deps">${dateRows}</ul>
  <ul class="tx-bf"><li><span>Duration</span><b>${dur}</b></li><li><span>Level</span><b>${LEVELS[t.lvl]}</b></li><li><span>Group</span><b>12 to 20</b></li></ul>
  ${N(2,'Path 01 starts here')}
  <button class="btn solid" data-book="${t.id}">${av==='live'?'Book this trip':'Request to book'}</button>
  <div class="tx-alt"><a href="#create-form" class="bl btn ghost sm" data-go="create-form">Make it private</a><button class="btn ghost sm" data-share="open">Share with friends</button></div>
  <span class="small muted">${av==='live'?'Instant confirmation':'We confirm within 24 hours'} · no account needed</span>
</aside>
</div>
<div class="tx-mbar"><div>${t.price==null?'':'<span class="small muted">From</span>'}<b>${tprice(t)}</b></div><button class="btn solid" data-book="${t.id}">${av==='live'?'Book this trip':'Request to book'}</button></div>
<section class="sec">
  <div class="box" style="grid-template-columns:1fr auto;align-items:center;background:var(--band);border:0;padding:24px">
    <div class="stack">${N(10,'Community, not a guest list')}<h3>Every trip has a group chat in the app.</h3><p class="muted small">Once you've booked, you're in. Say hello, ask what to pack, swap photos after. Join in as much or as little as you like.</p></div><a href="#app" class="bl btn sm" data-go="app">Get the app</a></div>
</section>
${(()=>{/* Hania, 11 Dec 2026: suggest valid (open) departures only; same world first, else other open trips; nothing if none */
  const open=featDeps(TRIPS).filter(d=>d.t.id!==t.id),seen=new Set(),one=ds=>ds.filter(d=>!seen.has(d.t.id)&&seen.add(d.t.id)).slice(0,3);
  const same=one(open.filter(d=>d.t.w===t.w)),ds=same.length?same:one(open);
  return ds.length?`<section class="sec"><div class="sec-head"><div class="stack"><h2>${same.length?'More from '+WORLDS[t.w].name:'More trips leaving soon'}</h2></div></div><div class="lsgrid">${ds.map(lsCard).join('')}</div></section>`:''})()}`;
};

/* ---------- Path 01: checkout ---------- */
/* U-BOOK3 (10 Dec 2026): two more pickup choices; 'Somewhere else' opens a text field */
const PICK_ELSE='Somewhere else (tell us)',PICKUPS=['Tagamoa','Sheikh Zayed','Maadi',PICK_ELSE,"I'll meet you there"];
function pickupText(fv){const p=fv.lpk||'Tagamoa';return p===PICK_ELSE?'Somewhere else: '+((fv.lpkx||'').trim()||'not said yet'):p}
function bkCheck(b){const fv=state.fv||{},E={};if(b.step===1){if(b.dep==null)E.dep='Choose a departure to continue.'}
  if(b.step===2){if(!(fv.ln||'').trim())E.ln='Enter your full name as it appears on your ID.';if(!/^\S+@\S+\.\S+$/.test((fv.le||'').trim()))E.le='Enter an email address like name@example.com.';if(((fv.lp||'').match(/\d/g)||[]).length<8)E.lp='Enter a phone number with at least 8 digits.';}
  return Object.keys(E).length?E:null}
V.book=(id)=>{
  const t=byId(id)||TRIPS[0],b=state.bk,av=availOf(t);const an=b.anim||'';b.anim=null;
  const live=false;
  const labels=['Your trip','Travellers','Preferences','Review and send','Done'];
  const price=t.opts?t.opts[b.opt||0][1]:t.price,sub=price==null?null:price*b.n,dep=Math.round(sub*.3);
  const payNow=b.mode==='deposit'?dep:sub;
  const er=b.err||{};const fe=k=>er[k]?`<span class="ferr" id="${k}-e" role="alert">${er[k]}</span>`:'';
  const ai=k=>er[k]?`aria-invalid="true" aria-describedby="${k}-e"`:'';
  const fv=state.fv||{};const nm=i=>(i?fv['tn'+i]:fv.ln)||(i?'Traveller '+(i+1):'Lead traveller');
  const dst=x=>depAvail(t,x).txt;
  const dietNames=i=>{const a=(b.diet||{})[i]||[];return a.length?a.join(', '):'None noted'};
  const ids=Object.values(b.ids||{});const idU=ids.filter(x=>x==='up').length,idL=ids.filter(x=>x==='link').length,idMiss=b.n-idU-idL;
  const sum=b.dep!=null?`<aside class="bk-sum" aria-label="Your trip"><span class="eyebrow">Your trip</span><h2 class="bk-st">${esc(t.t)}</h2><dl>
    <div><dt>Departure</dt><dd>${t.dates[b.dep].d}</dd></div><div><dt>Duration</dt><dd>${tdur(t)}</dd></div><div><dt>Travellers</dt><dd>${b.n}</dd></div>${t.opts?`<div><dt>Stay</dt><dd>${t.opts[b.opt||0][0]}</dd></div>`:''}
    ${price==null?`<div class="tot"><dt>Price</dt><dd>We send it with your quote</dd></div>`:`<div><dt>${b.n} × ${money(price)}</dt><dd>${money(sub)}</dd></div>
    <div class="tot"><dt>Estimated total</dt><dd>${money(sub)}</dd></div>`}
    ${live&&depositOK(t)&&b.step>=4?`<div><dt>Due today</dt><dd>${money(payNow)}</dd></div>${b.mode==='deposit'?`<div><dt>Balance, 14 days before</dt><dd>${money(sub-dep)}</dd></div>`:''}`:''}</dl>
    <span class="small muted">No account and no payment here. We confirm availability first, then arrange payment with you directly.</span></aside>`:'';
  let body='';
  if(b.step===1&&b.dep==null){const open=t.dates.map((x,i)=>[x,i]).filter(([x])=>!depAvail(t,x).full);if(open.length===1&&t.dates.length===1)b.dep=open[0][1]}
  if(b.step===1)body=`<header class="bk-q"><h2>Choose your departure.</h2><p class="muted">Pick a date and tell us how many of you are coming. We check availability and get back to you. Nothing is paid on the website.</p></header>
    ${er.dep?`<span class="ferr" id="depErr" role="alert">${er.dep}</span>`:''}<div class="bk-rows" role="radiogroup" aria-label="Departures" ${er.dep?'aria-describedby="depErr"':''}>${t.dates.map((x,i)=>{const full=depAvail(t,x).full;return `<button class="bk-row ${b.dep===i?'on':''}" role="radio" aria-checked="${b.dep===i}" data-bdep="${i}" ${full?'disabled':''}><i aria-hidden="true"></i><b>${x.d}</b><span>${dst(x)}</span><span class="mono">${price==null?tlabel(t):money(price)}</span></button>`}).join('')}</div>
    ${t.opts?`<div class="bk-q" style="margin-top:var(--sp3)"><b>${t.optQ||'Where do you want to sleep?'}</b></div><div class="bk-rows" role="radiogroup" aria-label="${t.optQ?'How long you stay':'Where you sleep'}">${t.opts.map((o,i)=>`<button class="bk-row ${(b.opt||0)===i?'on':''}" role="radio" aria-checked="${(b.opt||0)===i}" data-bopt="${i}"><i aria-hidden="true"></i><b>${o[0]}</b><span></span><span class="mono">${o[1]==null?'':money(o[1])}</span></button>`).join('')}</div>`:''}
    ${t.dates.some(x=>live&&x.left===0)?'<p class="small muted">The fully booked date has a waitlist: we message you if a place opens up.</p>':''}
    <div class="bk-count"><div><b>How many travellers?</b><span class="small muted">${b.dep!=null&&price!=null?b.n+' × '+money(price).replace(/<[^>]+>/g,'')+' = '+money(sub).replace(/<[^>]+>/g,''):price==null?tlabel(t):'Choose a date to see the price'}</span></div><div class="counter"><button data-bn="-1" aria-label="Fewer travellers">−</button><output aria-live="polite">${b.n}</output><button data-bn="1" aria-label="More travellers">+</button></div></div>`;
  if(b.step===2){
    b.ids=b.ids||{};
    const idBox=i=>{const v=b.ids[i];return `<div class="idup ${v==='up'?'done':v==='link'?'link':''}" data-idbox="${i}"><span class="ico" aria-hidden="true"></span><span class="small">${v==='up'?`<b>ID added</b> · id-front.jpg<br><span class="muted">Only our trip team can see it.</span>`:v==='link'?`<b>We'll send them a link</b><br><span class="muted">They add their own ID from their phone, up to 3 days before.</span>`:`<b>National ID or passport</b><br><span class="muted">A clear photo of the front. JPG, PNG or PDF. You can add it later.</span>`}</span><span class="acts">${v?`<button class="btn ghost sm" data-bid="${i}:">Change</button>`:`<button class="btn sm" data-bid="${i}:up">Upload a photo</button>${i?`<button class="btn sm" data-bid="${i}:link">Send them a link</button>`:''}`}</span></div>`};
    /* U-BOOK1 (10 Dec 2026): only the lead traveller's details are needed. Companions are optional and folded, like the diet rows in step 3. */
    const trav=i=>i?`<details class="bk-trav" ${fv['tn'+i]||fv['tp'+i]?'open':''}><summary><b>${esc(fv['tn'+i]||'Traveller '+(i+1))}</b><span class="small muted">Optional · name, phone and age</span></summary><div class="grid g3"><div class="field"><label for="tn${i}">Full name, as on their ID <span class="muted">(optional)</span></label><input id="tn${i}" autocomplete="off"></div><div class="field"><label for="tp${i}">Phone, for the trip group <span class="muted">(optional)</span></label><input id="tp${i}" type="tel" inputmode="tel" autocomplete="tel" placeholder="+20"></div><div class="field"><label for="ta${i}">Age group <span class="muted">(optional)</span></label><select id="ta${i}"><option value="">Not given</option><option>18 or over</option><option>Under 18</option></select></div></div></details>`
      :`<div class="bk-trav"><h3>Lead traveller</h3><p class="muted small">This is who we get back to about the request.</p><div class="grid g2"><div class="field"><label for="ln">Full name, as on your ID</label><input id="ln" name="ln" autocomplete="name" ${ai('ln')}>${fe('ln')}</div><div class="field"><label for="le">Email</label><input id="le" name="le" type="email" spellcheck="false" autocapitalize="off" autocomplete="email" ${ai('le')}>${fe('le')}</div><div class="field"><label for="lp">Phone</label><input id="lp" name="lp" type="tel" inputmode="tel" autocomplete="tel" placeholder="+20" ${ai('lp')}>${fe('lp')}</div></div></div>`;
    body=`<header class="bk-q"><h2>Who's coming?</h2><p class="muted">No account needed. Just names and a way to reach you.</p></header>
    ${Array.from({length:b.n},(_,i)=>trav(i)).join('')}
    <p class="muted small">No IDs needed yet. Once your places are confirmed, we'll ask for what the checkpoints need.</p>`;
  }
  if(b.step===3){b.diet=b.diet||{};
    const dietBox=i=>`<div class="stack" style="gap:8px"><span class="eyebrow">Food and dietary needs</span><div class="row">${['No restrictions','Vegetarian','Vegan','Gluten free','Lactose free','Nut allergy','Seafood allergy','Something else'].map(x=>`<button class="chip ${(b.diet[i]||[]).includes(x)?'on':''}" data-bdiet="${i}:${x}" aria-pressed="${(b.diet[i]||[]).includes(x)}">${x}</button>`).join('')}</div></div><div class="field"><label for="tm${i}">Allergies or anything medical or practical we should know? (optional)</label><input id="tm${i}" placeholder="Asthma, motion sickness, first time in open water…"></div>`;
    body=`<header class="bk-q"><h2>How should we look after you?</h2><p class="muted">So the bus stops in the right place and the kitchen knows what to cook.</p></header>
    <div class="bk-trav"><div class="grid g2"><div class="field"><label for="lpk">Pickup point</label><select id="lpk" name="lpk">${PICKUPS.map(p=>`<option ${(fv.lpk||'Tagamoa')===p?'selected':''}>${p}</option>`).join('')}</select><div class="field" id="lpkxW" style="margin-top:8px;${fv.lpk===PICK_ELSE?'':'display:none'}"><label for="lpkx">Where should we pick you up?</label><input id="lpkx" name="lpkx" autocomplete="street-address" placeholder="An area or landmark on the way"></div></div><label class="field bk-wa"><span class="row small"><input type="checkbox" id="lwa" name="lwa" ${b.wa!==false?'checked':''}> Send trip updates on WhatsApp too</span></label></div></div>
    ${Array.from({length:b.n},(_,i)=>b.n===1?`<div class="bk-trav">${dietBox(i)}</div>`:`<details class="bk-trav" ${i===0?'open':''}><summary><b>${esc(nm(i))}</b><span class="small muted">${dietNames(i)}</span></summary>${dietBox(i)}</details>`).join('')}`;
  }
  if(b.step===4){
    const row=(k,v,go)=>`<div class="bk-rv"><span>${k}</span><b>${v}</b><button class="btn ghost sm" data-bgo="${go}" aria-label="Change ${k}">Change</button></div>`;
    body=`<header class="bk-q"><h2>Check it, then send your request.</h2><p class="muted">This is a request, not a confirmed booking. We'll check availability, get back to you and arrange payment with you directly. Nothing is paid on the website.</p></header>
    <div class="bk-review">${row('Departure',t.dates[b.dep].d+' · '+b.n+' traveller'+(b.n>1?'s':''),1)}${row('Lead traveller',esc(nm(0))+(fv.le?' · '+esc(fv.le):''),2)}${b.n>1?row('Travelling with',Array.from({length:b.n-1},(_,k)=>{const i=k+1,x=[fv['tn'+i]?esc(fv['tn'+i]):'Traveller '+(i+1)+' <span class="muted">(details later)</span>',fv['tp'+i]&&esc(fv['tp'+i]),fv['ta'+i]&&esc(fv['ta'+i])].filter(Boolean);return x.join(' · ')}).join('<br>'),2):''}${row('Pickup',esc(pickupText(fv)),3)}${row('Dietary needs',(()=>{const all=[...new Set(Object.values(b.diet||{}).flat().filter(x=>x!=='No restrictions'))];return all.length?esc(all.join(', ')):'None noted'})(),3)}</div>
    <div class="field"><label for="bnote">Anything else we should know? (optional)</label><textarea id="bnote" name="bnote" rows="3" placeholder="A birthday on the trip, a quiz reward, a question for us…"></textarea></div>
    <details class="bk-why" open><summary>Cancellation policy</summary><p class="muted small">Free date change up to 7 days before. Cancel more than 14 days before for a full refund, less the deposit. Within 14 days, no refund, but you can pass your place to a friend. (Placeholder.) <a href="#terms" class="bl btn ghost sm" target="_blank" rel="noopener">Read the full terms<span class="vh"> (opens in a new tab)</span></a></p></details>
    <div class="field bk-consent"><label class="row small"><input type="checkbox" id="terms" name="terms" aria-required="true" ${b.terms?'checked':''} ${er.terms?'aria-invalid="true"':''}> I understand this is a request. Hajeela will confirm availability and arrange payment with me.</label>${fe('terms')}</div>
    ${b.sendErr?reqFail():''}`;
  }
  if(b.step===5){
    body=`<div class="stack reveal"><span class="status neutral">Request sent · not confirmed yet</span><h2>Your request is on its way!</h2><p class="muted">Thanks for reaching out. We've received your details and the Hajeela team will get back to you soon to discuss the next steps. Until then, keep exploring!</p></div>
    <div class="box"><div class="kv"><span>Request reference</span><b class="mono">${b.ref?esc(b.ref):'In the email we send you'}</b></div><div class="kv"><span>Trip</span><span>${esc(t.t)}</span></div><div class="kv"><span>Date</span><span>${t.dates[b.dep].d}</span></div><div class="kv"><span>Travellers</span><span>${b.n}</span></div><div class="kv"><span>Estimated total</span><span>${money(sub)}</span></div></div>
    <div class="stack"><span class="eyebrow">What happens next</span><div class="timeline">${REQ_NEXT.map((x,i)=>`<div class="${i===0?'done':''}"><h4>${x[0]}</h4><p class="muted small">${x[1]}</p></div>`).join('')}</div></div>
    <div class="row"><a href="#trips" class="bl btn solid" data-go="trips">Keep exploring</a><a href="#manage" class="bl btn" data-go="manage">Get in touch about a booking</a></div>`;
  }
  let nextLabel='Continue';
  const actions=b.step===5?'':b.step===4?`<button class="btn" data-bstep="-1" data-nav="-1">Back</button><button class="btn solid" data-sendreq="1" ${b.busy?'disabled aria-busy="true"':''}>${b.busy?'Sending…':'Send booking request'}</button>`:`${b.step>1?'<button class="btn" data-bstep="-1" data-nav="-1">Back</button>':''}<button class="btn solid" data-bstep="1" data-nav="1">${nextLabel}</button>`;
  const prog=b.step<5?`<nav class="bk-prog" aria-label="Booking steps"><ol>${labels.slice(0,4).map((l,i)=>`<li class="${i+1===b.step?'cur':''} ${i+1<b.step?'done':''}"><button ${i+1<b.step?`data-bgo="${i+1}"`:'disabled'} ${i+1===b.step?'aria-current="step"':''}><i>${i+1<b.step?'✓':i+1}</i><span>${l}</span></button></li>`).join('')}</ol><span class="mono muted bk-of">Step ${b.step} of 4</span></nav>`:'';
  return `<section class="sec bk"><div class="bk-top"><a href="#trip-${t.id}" class="bl xback" data-go="trip-${t.id}">${ARW('w')} ${esc(t.t)}</a><h1 class="pg bk-h1">${b.step<5?'Request your place.':'Request sent.'}</h1>${prog}</div>
    <div class="bk-grid ${b.step===5?'one':''}"><div class="enq-pane ${an} bk-pane"><div class="bk-body">${body}</div>${b.step<5?`<div class="enq-nav bk-nav">${actions}</div>`:''}</div>${b.step<5?sum:''}</div>
  </section>`;
};

/* Manage booking */
V.manage=()=>{const m=state.mg,E=m.err||{};
  if(m.sent)return `<section class="sec sentpage"><div class="sent-head"><span class="sent-ok" aria-hidden="true"><svg viewBox="0 0 100 100"><path fill="currentColor" d="M17 52C21 45 29 44 34 49L44 60L67 27C71 21 79 20 84 25C88 29 88 35 85 40L52 82C48 87 41 87 37 83L19 64C16 61 15 56 17 52Z"/></svg></span><h1 class="pg">Your message is on its way!</h1><p class="muted" style="max-width:52ch;margin:0">Thanks for reaching out. The Hajeela team will get back to you soon. Nothing about your booking changes until we confirm it with you.</p></div><div class="row" style="justify-content:center"><a href="#trips" class="bl btn solid" data-go="trips">Keep exploring</a><button class="btn" data-mclose="1">Send another message</button></div></section>`;
  return `<section class="sec"><div class="stack" style="max-width:720px"><span class="eyebrow">Your booking</span><h1 class="pg">Need to change something?</h1><p class="muted">Bookings are handled by our team, so tell us what you need and we'll sort it with you.</p></div>
    <div class="enq-pane" style="max-width:720px;display:grid;gap:16px">
      <div class="grid g2"><div class="field"><label for="mref">Request or booking reference <span class="muted">(if you have one)</span></label><input id="mref" name="mref" placeholder="For example HJL-26-0481" autocomplete="off" spellcheck="false" autocapitalize="characters"></div>
      <div class="field"><label for="mtopic">What do you need?</label><select id="mtopic" name="mtopic" aria-required="true"><option>Change my dates</option><option>Change the travellers</option><option>Cancel my booking</option><option>Ask about payment</option><option>A question</option><option>Something else</option></select></div>
      <div class="field"><label for="mname">Your name</label><input id="mname" name="mname" autocomplete="name" ${fai(E,'mname')} aria-required="true">${ferr(E,'mname')}</div>
      <div class="field"><label for="mem">Email</label><input id="mem" name="mem" type="email" spellcheck="false" autocapitalize="off" inputmode="email" autocomplete="email" ${fai(E,'mem')} aria-required="true">${ferr(E,'mem')}</div>
      <div class="field"><label for="mph">Phone <span class="muted">(optional)</span></label><input id="mph" name="mph" type="tel" inputmode="tel" autocomplete="tel" placeholder="+20"></div></div>
      <div class="field"><label for="mmsg">Tell us more</label><textarea id="mmsg" name="mmsg" rows="4" ${fai(E,'mmsg')} aria-required="true"></textarea>${ferr(E,'mmsg')}</div>
      ${m.sendErr?reqFail():''}
      <div class="row"><button class="btn solid" data-msend="1" ${m.busy?'disabled aria-busy="true"':''}>${m.busy?'Sending…':'Send to the team'}</button><span class="small muted">Or WhatsApp ${REQ_WA} · ${REQ_TO}</span></div>
    </div></section>`;
};

/* ---------- Path 02: Create ---------- */
V.create=()=>`
<section class="sec"><div class="stack" style="gap:6px">${N(5,'Create: two equal doors, friends and corporate')}<h1 class="pg">Customise your experience.</h1><p class="muted" style="max-width:46ch">Tell us what you have in mind and we will figure out the adventure together. Who is it for?</p></div>
<div class="twodoors">
  <div class="door2">${ph('Photo · friends on a boat',200)}<h2>A trip for your people.</h2><p class="muted">Getaways, birthdays, bachelorettes, honeymoons and family weekends, planned around you.</p><div class="mini">${PLANS.slice(0,4).map(p=>`<button class="chip" data-plan="${p[0]}">${p[1]}</button>`).join('')}</div><a href="#create-form" class="bl btn solid" data-go="create-form">Plan with friends & family</a></div>
  <div class="door2">${ph('Photo · a team on a dune',200)}<h2>A day your team will talk about.</h2><p class="muted">Away days, team building, graduation trips and school groups, with one contact and a clear quote.</p><div class="mini">${[['Corporate experiences','Company'],['Team building','Company'],['University trips','University'],['Student groups','School']].map(x=>`<button class="chip" data-gpick="gt:${x[1]}" data-teamform="1">${x[0]}</button>`).join('')}</div><a href="#create-team" class="bl btn solid" data-go="create-team">Plan for your team</a></div>
</div></section>
<section class="sec createpath left" id="createband"><div class="stack cp-head"><h2>From an idea to a trip.</h2></div>
<div class="cpath c4" role="list"><svg class="cp-svg" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path class="cp-base" d="M125 136 C250 136,250 62,375 62 C500 62,500 136,625 136 C750 136,750 62,875 62"/><path class="cp-line" pathLength="1" d="M125 136 C250 136,250 62,375 62 C500 62,500 136,625 136 C750 136,750 62,875 62"/></svg>
${[['Share your idea','A few questions about the trip, the group and the occasion. About 3 minutes.'],['We prepare a proposal','We check dates, places and logistics, and send a plan with a price within 2 working days. Teams get a quote and invoice.'],['Shape it together','Ask for changes on WhatsApp or by email until it feels right.'],['Approve and pay','Say yes to the plan and we arrange payment with you directly. Then your trip is confirmed.']].map((x,i)=>`<div class="cp-stop" role="listitem" style="--i:${i}"><i class="cp-dot" style="--cr:${[-8,6,-4,8][i]}deg"><svg class="cpi" viewBox="0 0 100 100" aria-hidden="true">${["<path fill=\"currentColor\" d=\"M20 24h60a9 9 0 0 1 9 9v28a9 9 0 0 1-9 9H46L28 84V70h-8a9 9 0 0 1-9-9V33a9 9 0 0 1 9-9Z\"/>", "<path fill=\"currentColor\" d=\"M28 12h30l18 18v54a4 4 0 0 1-4 4H28a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4Z\"/><path d=\"M36 46h28M36 58h28M36 70h18\" stroke=\"#482813\" stroke-width=\"6\" stroke-linecap=\"round\"/>", "<path fill=\"currentColor\" d=\"M34 15C41 15 46 21 46 27C46 34 40 39 34 39C27 39 22 33 22 27C22 20 28 15 34 15Z\"/><path fill=\"currentColor\" d=\"M12 86C11 68 18 46 34 45C49 44 57 64 56 86C50 89 18 89 12 86Z\"/><path fill=\"currentColor\" d=\"M70 26C76 26 80 31 80 36C80 42 75 46 70 46C64 46 60 41 60 36C60 30 65 26 70 26Z\"/><path fill=\"currentColor\" d=\"M58 86C58 72 62 53 71 52C81 51 89 69 89 86C82 89 64 89 58 86Z\"/>", "<path fill=\"currentColor\" d=\"M17 52C21 45 29 44 34 49L44 60L67 27C71 21 79 20 84 25C88 29 88 35 85 40L52 82C48 87 41 87 37 83L19 64C16 61 15 56 17 52Z\"/>"][i]}</svg><em>${i+1}</em></i><b>${x[0]}</b><span class="cp-hint"><span>${x[1]}</span></span></div>`).join('')}</div></section>
<section class="sec" id="made" style="scroll-margin-top:90px"><div class="stack"><h2>Trips we've created</h2></div><p class="muted" style="max-width:56ch;margin:0">Step inside one. See how it went from a message to a trip, what they took home, and start from it for your own people.</p><div class="crgrid">${CREATED.map(createdCard).join('')}</div></section>`;

V.createForm=()=>{
  const c=state.cr;c.fu=c.fu||{};const fu=c.fu;const an=c.anim||'';c.anim=null;const unf=c.unf||'';c.unf=null;
  const P_=PLANS.find(p=>p[0]===c.plan);const fv=state.fv||{};
  const STEPS=[['Who','Who’s coming along?'],['Where','Where are you dreaming of going?'],['When','When works for you?'],['Ideas','What do you have in mind?'],['Send','Let’s make it happen.']];
  const INTRO={
    1:'Tell us who you’re travelling with and we’ll shape the next questions around them.',
    2:c.plan==='honeymoon'?'Somewhere quiet, just the two of you. Pick a landscape, or let us surprise you.':c.plan==='family'?'Somewhere everyone, from the smallest to the oldest, will enjoy.':c.plan==='celebration'?'Somewhere that fits the moment. Pick a landscape, or let us surprise you.':'Pick a landscape, or let us surprise you. You can always change your mind.',
    3:c.plan==='celebration'?'Is there a date that can’t move? Start there. If not, pick a long weekend.':'Roughly is fine. We’ll check dates and places and come back with options.',
    4:c.plan==='honeymoon'?'A few details so we can make it feel like yours.':c.plan==='family'?'Tell us who we’re planning around, and what everyone would enjoy.':'Budget, what you’d enjoy, and anything we should know. We’ll figure out the adventure together.',
    5:'Just how to reach you. Then it’s with us, and a plan with a price comes back within 2 working days.'};
  const wName=c.w?(c.w==='open'?'Not sure yet':WORLDS[c.w].name):null;
  const SO=[[1,'Who',P_?P_[1]+(c.occ?' · '+c.occ:'')+' · '+c.n+(c.n===1?' traveller':' travellers'):null],[2,'Where',wName],[3,'When',(c.lw!=null?LW[c.lw].name:(fv.cdate&&fv.cdate2?fv.cdate+' to '+fv.cdate2:null))?((c.lw!=null?LW[c.lw].name:fv.cdate+' to '+fv.cdate2)+(c.flex?' · flexible':'')):(c.flex?'Flexible':null)],[4,'Ideas',c.acts.length?c.acts.map(a=>(EXPS.find(e=>e[0]===a)||[0,a==='party'?'A party night':'A surprise moment'])[1]).join(', '):null]].filter(x=>x[0]<c.step&&x[2]);
  const ORDERACT={honeymoon:['stargazing','boat','culture','snorkelling','surprise'],family:['camping','snorkelling','boat','culture','sandboarding'],celebration:['party','surprise','boat','camping','sandboarding'],friends:['sandboarding','diving','camping','hiking','party'],private:['stargazing','hiking','camping','culture','boat'],different:[]}[c.plan]||[];
  const actList=[...EXPS.map(x=>[x[0],x[1]]),['party','A party night'],['surprise','A surprise moment']];
  const acts=[...ORDERACT.map(k=>actList.find(x=>x[0]===k)).filter(Boolean),...actList.filter(x=>!ORDERACT.includes(x[0]))];
  const FU={family:{q:'Who are we planning around?',multi:true,key:'care',opts:['Little kids','Teenagers','Grandparents','Accessibility needs']},friends:{q:'What pace suits the group?',multi:false,key:'pace',opts:['Lazy days','A bit of both','Full-on adventure']},honeymoon:{q:'What would make it feel special?',multi:true,key:'mood',opts:['Quiet and slow','A romantic dinner','A little adventure','A surprise moment']},celebration:{q:'How big is the moment?',multi:false,key:'pace',opts:['Low-key and close','A proper party','Somewhere in between']},private:{q:'How private should it be?',multi:false,key:'pace',opts:['Just us','A few friends','Happy to meet others']}}[c.plan];
  const IDEA={family:'Anything else we should know? Dietary needs, kids’ ages, naps, a favourite food…',honeymoon:'Anything that would make it feel like yours? A view, a dinner, a surprise…',friends:'What’s the vibe? Anything the group loves or can’t stand?',celebration:'Tell us about the person or the moment we’re celebrating.',private:'What would make it perfect for you?',different:'Tell us the idea in a sentence. We’ll take it from there.'}[c.plan]||'Anything we should know: dietary needs, accessibility, a surprise… We’ll figure out the adventure together.';
  let body='';
  /* B-P1 (10 Dec 2026): Continue is never disabled; it says what is missing, like booking does */
  const needPlan=c.step===1&&!c.plan&&(c.err||{}).plan;
  if(c.step===1)body=`${needPlan?`<span class="ferr" id="cplan-e" role="alert" style="margin:0 0 var(--sp2)">${c.err.plan}</span>`:''}<div class="cv-cards" ${needPlan?'aria-describedby="cplan-e"':''}>${PLANS.map(p=>`<button class="cv-card ${c.plan===p[0]?'on':''}" data-cplan="${p[0]}" aria-pressed="${c.plan===p[0]}"><b>${p[1]}</b><span>${p[2]}</span><i aria-hidden="true">✓</i></button>`).join('')}</div>
    ${c.plan==='celebration'?`<div class="cv-more ${unf==='plan'?'unf':''}"><span class="eyebrow">What are we celebrating?</span><div class="row">${OCCASIONS.map(o=>`<button class="chip ${c.occ===o?'on':''}" data-cocc="${o}" aria-pressed="${c.occ===o}">${o}</button>`).join('')}</div></div>`:''}
    ${c.plan?`<div class="cv-more ${unf==='plan'?'unf':''}"><span class="eyebrow">How many of you?</span><div class="row" style="gap:var(--sp2)"><div class="counter"><button data-cn="-1" aria-label="Fewer travellers">−</button><output aria-live="polite">${c.n}</output><button data-cn="1" aria-label="More travellers">+</button></div><span class="small muted">${c.plan==='honeymoon'?'Usually two. Change it if you like.':'Roughly is fine.'}</span></div></div>`:''}`;
  if(c.step===2)body=`<div class="cv-cards two">${ORDER.map(w=>`<button class="cv-card world ${c.w===w?'on':''}" data-cw="${w}" aria-pressed="${c.w===w}"><span class="cv-sym">${sym(w,34)}</span><b>${WORLDS[w].name}</b><span>${WORLDS[w].short}</span><i aria-hidden="true">✓</i></button>`).join('')}<button class="cv-card world wide ${c.w==='open'?'on':''}" data-cw="open" aria-pressed="${c.w==='open'}"><b>Not sure yet, surprise me</b><span>We’ll suggest a few places that fit your people and your dates.</span><i aria-hidden="true">✓</i></button></div>`;
  if(c.step===3)body=`<div class="cv-more"><div class="grid g2"><div class="field"><label for="cdate">From</label><input id="cdate" name="cdate" type="date"></div><div class="field"><label for="cdate2">To</label><input id="cdate2" name="cdate2" type="date"></div></div></div>
    <div class="cv-more"><span class="eyebrow">Or a long weekend</span><div class="row">${LW.slice(0,4).map((l,i)=>`<button class="chip ${c.lw===i?'on':''}" data-clw="${i}" aria-pressed="${c.lw===i}">${l.name}</button>`).join('')}</div></div>
    <label class="cv-flex"><input type="checkbox" id="cflex" name="cflex" ${c.flex?'checked':''}> My dates are flexible</label>`;
  if(c.step===4)body=`<div class="cv-more"><div class="grid g2"><div class="field"><label for="cbud">Budget <b id="cbudv">${c.budget.toLocaleString()} EGP ${c.per?'per person':'in total'}</b></label><input type="range" id="cbud" name="cbud" min="1000" max="${c.per?30000:300000}" step="${c.per?500:5000}" value="${c.budget}" aria-valuetext="${c.budget.toLocaleString()} EGP ${c.per?'per person':'in total'}"><div class="bud-type"><label for="cbudn">Or type an amount</label><span class="bud-in"><input type="text" inputmode="numeric" autocomplete="off" id="cbudn" name="cbudn" value="${c.budget.toLocaleString()}" aria-describedby="cbudv"><span aria-hidden="true">EGP</span></span></div></div>
      <div class="field"><span>Budget is</span><div class="seg"><button class="chip ${c.per?'on':''}" data-cper="1" aria-pressed="${c.per}">Per person</button><button class="chip ${!c.per?'on':''}" data-cper="0" aria-pressed="${!c.per}">Total</button></div></div></div></div>
    <div class="cv-more"><span class="eyebrow">What you’d enjoy</span><div class="row">${acts.map(e=>`<button class="chip ${c.acts.includes(e[0])?'on':''}" data-cact="${e[0]}" aria-pressed="${c.acts.includes(e[0])}">${e[1]}</button>`).join('')}</div></div>
    ${FU?`<div class="cv-more"><span class="eyebrow">${FU.q}</span><div class="row">${FU.opts.map(o=>{const on=FU.multi?(fu[FU.key]||[]).includes(o):fu[FU.key]===o;return `<button class="chip ${on?'on':''}" data-cfu="${FU.key}:${FU.multi?'m':'s'}:${o}" aria-pressed="${on}">${o}</button>`}).join('')}</div></div>`:''}
    <div class="field"><label for="cidea">${IDEA} <span class="muted">(optional)</span></label><textarea id="cidea" name="cidea" placeholder="In your own words…"></textarea></div>`;
  if(c.step===5){const row=(k,v,go)=>`<div class="bk-rv"><span>${k}</span><b>${v}</b><button class="btn ghost sm" data-cgo="${go}" aria-label="Change ${k}">Change</button></div>`;
    const E=c.err||{};body=`<div class="grid g2"><div class="field"><label for="cn1">Name</label><input id="cn1" name="cn1" autocomplete="name" ${fai(E,'cn1')}>${ferr(E,'cn1')}</div><div class="field"><label for="ce1">Email</label><input id="ce1" name="ce1" type="email" spellcheck="false" autocapitalize="off" autocomplete="email" ${fai(E,'ce1')}>${ferr(E,'ce1')}</div><div class="field"><label for="cp1">Phone${c.via==='Email'?' <span class="muted">(optional)</span>':''}</label><input id="cp1" name="cp1" type="tel" inputmode="tel" autocomplete="tel" placeholder="+20" ${fai(E,'cp1')}>${ferr(E,'cp1')}</div>
    <div class="field"><span>Best way to reach you</span><div class="seg">${['WhatsApp','Phone call','Email'].map(x=>`<button class="chip ${c.via===x?'on':''}" data-cvia="${x}" aria-pressed="${c.via===x}">${x}</button>`).join('')}</div></div></div>
    <div class="cv-sum"><span class="eyebrow">Your idea so far</span><div class="bk-review">${row('Who',P_?P_[1]+(c.occ?' · '+c.occ:'')+' · '+c.n:'Not chosen yet',1)}${row('Where',wName||'Not chosen yet',2)}${row('When',(c.lw!=null?LW[c.lw].name:fv.cdate&&fv.cdate2?esc(fv.cdate)+' to '+esc(fv.cdate2):'Your dates')+(c.flex?' · flexible':''),3)}${row('Budget',c.budgetSet?c.budget.toLocaleString()+' EGP '+(c.per?'per person':'in total'):'Not given',4)}${row('Interests',c.acts.length?c.acts.map(a=>(EXPS.find(e=>e[0]===a)||[0,a==='party'?'A party night':'A surprise moment'])[1]).join(', '):'Open',4)}${FU&&fu[FU.key]&&fu[FU.key].length?row(FU.q.replace('?',''),[].concat(fu[FU.key]).join(', '),4):''}</div></div>${c.sendErr?reqFail():''}`}
  const canNext=c.step===1?!!c.plan:true;
  const prog=`<nav class="bk-prog cv-prog" aria-label="Planning steps"><ol>${STEPS.map((l,i)=>{const n=i+1,ok=n<c.step||(n>c.step&&c.plan&&n<=5);return `<li class="${n===c.step?'cur':''} ${n<c.step?'done':''}" style="--sc:var(--c-${['sand','sea','summit','snow','sand'][i]})"><button ${ok?`data-cgo="${n}"`:'disabled'} ${n===c.step?'aria-current="step"':''}><i>${n<c.step?'✓':n}</i><span>${l[0]}</span></button></li>`}).join('')}</ol><span class="bk-of">Step ${c.step} of 5</span></nav>`;
  return `<section class="sec cv ${an}"><div class="cv-top">${N(5,'Planning form: feels like planning together')}<div class="cv-tagw"><span class="cv-tag">Let’s plan it together</span>${stkSvg('better-when-shared','tg-s tg-s2')}</div>${prog}</div>
  ${c.from?`<div class="cv-from"><span class="small"><b>Starting from:</b> ${c.from}. We filled in the basics. Change anything you like.</span><button class="btn ghost sm" data-cblank="1">Start blank instead</button></div>`:''}
  <div class="cv-grid"><div class="cv-rail"><span class="mono muted">0${c.step} / 05</span><h1 class="pg cv-q">${STEPS[c.step-1][1]}</h1><p class="cv-intro">${INTRO[c.step]}</p>
    ${SO.length?`<ul class="cv-so" aria-label="Your answers so far">${SO.map(x=>`<li><button data-cgo="${x[0]}"><span class="muted">${x[1]}</span><b>${esc(x[2])}</b></button></li>`).join('')}</ul>`:''}</div>
  <div class="cv-main"><div class="enq-pane cv-pane"><div class="cv-body">${body}</div></div>
    <div class="cv-nav">${c.step>1?'<button class="btn ghost" data-cstep="-1" data-nav="-1">'+ARW('w')+' Back</button>':'<span></span>'}${c.step<5?`<button class="btn solid" data-cstep="1" data-nav="1">Continue</button>`:`<button class="btn solid" data-csend="1" ${c.busy?'disabled aria-busy="true"':''}>${c.busy?'Sending…':'Send my idea'}</button>`}</div></div></div></section>`;
};

V.sent=()=>{const i=state.sentInfo;if(!i)return `<section class="sec sentpage"><div class="sent-head"><h1 class="pg">Nothing sent yet.</h1><p class="muted">Start a plan and we'll take it from there.</p></div><div class="row" style="justify-content:center"><a href="#create-form" class="bl btn solid" data-go="create-form">Let's plan your trip</a></div></section>`;const g=i.kind==='group';
  const steps=g?[['Soon','We get back to you with a clear quote, ready for finance.'],['Then','A short call to shape the day around your group.'],['When it feels right','Approve the plan and we arrange payment and invoices with you directly.']]
    :[['Soon','A quick message to check we understood. For bigger trips, a call.'],['Within 2 working days','A plan with a price, shaped around your people.'],['When it feels right','Say yes, and we arrange payment with you directly. Nothing is paid on the website.']];
  return `<section class="sec sentpage"><div class="sent-head">
    <span class="sent-ok" aria-hidden="true"><svg viewBox="0 0 100 100"><path fill="currentColor" d="M17 52C21 45 29 44 34 49L44 60L67 27C71 21 79 20 84 25C88 29 88 35 85 40L52 82C48 87 41 87 37 83L19 64C16 61 15 56 17 52Z"/></svg></span>
    <h1 class="pg">Your request is on its way!</h1>
    <p class="muted" style="max-width:52ch;margin:0">${i.name?'Thanks, '+esc(i.name)+'. ':'Thanks for reaching out. '}We've received your details and the Hajeela team will get back to you soon to discuss the next steps. Until then, keep exploring!</p></div>
  <div class="sent-grid"><div class="box"><h3>What you sent</h3>${i.rows.map(r=>`<div class="kv"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join('')}</div>
    <div class="box"><h3>What happens next</h3><div class="timeline">${steps.map(x=>`<div><h4>${x[0]}</h4><p class="muted small">${x[1]}</p></div>`).join('')}</div></div></div>
  <div class="row" style="justify-content:center"><a href="#trips" class="bl btn solid" data-go="trips">Keep exploring</a><a href="#home" class="bl btn" data-go="home">Back to home</a></div></section>`};

V.proposal=()=>{const p=state.prop;return `
<section class="sec"><div class="stack">${N('R','Proposal page: reached from the email link')}<h1 class="pg">Mariam's bachelorette, Hurghada</h1><p class="mono muted">Thu 11 to Sat 13 March · 14 people · Prepared by Hajeela · Held until 20 November</p></div>

<div class="checkout"><div style="display:grid;gap:16px;min-width:0">
  ${ph('Mood photo for this trip',220)}
  <div class="box"><span class="eyebrow">The plan</span><div class="timeline">${[['Thursday','Private bus from Cairo at 3 pm. Check in, sunset dinner on the beach.'],['Friday','Your own boat for the day: two islands, snorkelling, lunch on board, a surprise for the bride.'],['Saturday','Slow breakfast, pool time, back in Cairo by 9 pm.']].map(x=>`<div><h4>${x[0]}</h4><p class="muted small">${x[1]}</p></div>`).join('')}</div></div>
  <div class="box"><span class="eyebrow">Included</span><ul class="clean"><li>Private bus</li><li>Two nights, shared double rooms</li><li>Private boat day</li><li>All meals except one dinner</li><li>A Hajeela host</li></ul></div>
  <div class="box"><span class="eyebrow">Options</span>${[['Photographer for the boat day',6000],['Decorations and a cake',3500]].map((x,i)=>`<label class="kv" style="cursor:pointer"><span><input type="checkbox" id="popt${i}" ${p.opts[i]?'checked':''} data-popt="${i}"> ${x[0]}</span><span class="mono">+${money(x[1])}</span></label>`).join('')}</div>
</div>
<aside class="book-panel sticky"><span class="eyebrow">Price</span><div class="kv"><span>14 × ${money(8600)}</span><span>${money(120400)}</span></div>${p.opts[0]?`<div class="kv"><span>Photographer</span><span>${money(6000)}</span></div>`:''}${p.opts[1]?`<div class="kv"><span>Decorations and cake</span><span>${money(3500)}</span></div>`:''}<div class="kv"><span><b>Total</b></span><b>${money(120400+(p.opts[0]?6000:0)+(p.opts[1]?3500:0))}</b></div>
  
  <a class="btn solid" href="https://wa.me/201277113337?text=${encodeURIComponent('Hi Hajeela, we would like to go ahead with this plan.')}" target="_blank" rel="noopener">Say yes on WhatsApp</a><a class="btn" href="https://wa.me/201277113337?text=${encodeURIComponent('Hi Hajeela, a few changes to the plan:')}" target="_blank" rel="noopener">Ask for changes</a><p class="small muted">Say yes and we arrange payment with you directly. Nothing is paid on the website. Or email ${REQ_TO}.</p>
  
</aside></div></section>`};

/* Groups */
V.groups=()=>{const g=state.gr;g.fu=g.fu||{};const fu=g.fu;const fv=state.fv||{};
const SEG=[['corporate','Corporate Experiences','Offsites, away days and retreats that give a team room to think, and a reason to talk afterwards.','Company','Photo · a leadership offsite at a desert camp'],
 ['team','Team Building','Shared challenges and long tables. Activities that get people talking to people they rarely meet.','Company','Photo · a team laughing on a sandboard'],
 ['university','University Trips','Clubs, faculties and graduation trips, planned with student budgets and campus calendars in mind.','University','Photo · a class on the summit at sunrise'],
 ['school','School Trips','Day trips and overnights with a clear safety plan, a ratio of adults you can trust and parents kept in the loop.','School','Photo · a school group at the reef']];
const FLOW=[['Enquire','Tell us about your group in about three minutes.'],['Quote','A clear quote and invoice within 48 hours.'],['Plan','One coordinator shapes dates, places and safety with you.'],['Confirm','Approve the plan. We sort payment and invoices with you directly, then lock the details.'],['Delivery','A host with your group, from the first pickup to the bus home.']];
const TRUST=[['Safety planning','A written safety plan before anything is booked, a trained host and a 24-hour contact.'],['One dedicated coordinator','One person who knows your trip from first call to the last photo.'],['Quotations in 48 hours','Clear per-person prices, with options if the budget moves.'],['Invoicing for finance','Proper invoices and payment terms your finance team can approve.'],['Flexible arrangements','Date changes, headcount changes and a plan B for the weather.']];
const L=['Your group','Where and when','Your needs','Contact'],st=g.step||1,an=g.anim||'';g.anim=null;
const orgT=fv.gt||'';
let b='';
if(st===1)b=`<div class="cv-more"><span class="eyebrow">What kind of group?</span><div class="cv-cards two">${[['Company','Company','Teams, departments and leadership groups.'],['University','University','Clubs, faculties and graduating classes.'],['School','School','Classes, year groups and school societies.'],['Other','Another organised group','Associations, sports clubs, families on a big occasion.']].map(x=>`<button class="cv-card ${orgT===x[0]?'on':''}" data-gpick="gt:${x[0]}" aria-pressed="${orgT===x[0]}"><b>${x[1]}</b><span>${x[2]}</span><i aria-hidden="true">✓</i></button>`).join('')}</div></div>
  <div class="grid g2"><div class="field"><label for="go">Organisation name</label><input id="go" name="go" autocomplete="organization"></div>
  <div class="field"><span>Group size</span><div class="seg">${['Under 20','20 to 50','50 to 100','100 or more'].map(x=>`<button class="chip ${fv.gs_===x?'on':''}" data-gpick="gs_:${x}" aria-pressed="${fv.gs_===x}">${x}</button>`).join('')}</div></div></div>
  <div class="field"><label for="gs">Exact headcount, if you know it</label><input id="gs" name="gs" type="number" min="1" placeholder="40" style="max-width:200px" inputmode="numeric"></div>`;
if(st===2)b=`<div class="grid g2"><div class="field"><label for="gd">Preferred dates, from</label><input id="gd" name="gd" type="date"></div><div class="field"><label for="gd2">To</label><input id="gd2" name="gd2" type="date"></div></div>
  <label class="cv-flex"><input type="checkbox" id="gflex" name="gflex" ${fv.gflex?'checked':''}> Our dates are flexible</label>
  <div class="cv-more"><span class="eyebrow">Where would you like to go?</span><div class="row">${['Not sure'].concat(ORDER.map(w=>WORLDS[w].name)).map(x=>`<button class="chip ${(fv.gw||'Not sure')===x?'on':''}" data-gpick="gw:${x}" aria-pressed="${(fv.gw||'Not sure')===x}">${x}</button>`).join('')}</div></div>
  <div class="field"><label for="gb">Budget per person</label><input id="gb" name="gb" placeholder="EGP" style="max-width:240px"></div>`;
if(st===3)b=`<div class="cv-more"><span class="eyebrow">What should the trip achieve?</span><div class="row">${['Bring the team together','Reward and celebrate','Learning and development','A graduation or farewell','A safe, memorable day out'].map(x=>`<button class="chip ${(fu.goal||[]).includes(x)?'on':''}" data-gfu="goal:${x}" aria-pressed="${(fu.goal||[]).includes(x)}">${x}</button>`).join('')}</div></div>
  <div class="cv-more"><span class="eyebrow">Requirements</span><div class="row">${['Overnight stay','Dietary needs','Accessibility needs','Under-18 travellers','Invoice and purchase order','Transport from our site'].map(x=>`<button class="chip ${(fu.req||[]).includes(x)?'on':''}" data-gfu="req:${x}" aria-pressed="${(fu.req||[]).includes(x)}">${x}</button>`).join('')}</div></div>
  <div class="field"><label for="gm">Anything else we should know? <span class="muted">(optional)</span></label><textarea id="gm" name="gm" placeholder="A team that’s just merged, a graduation celebration, a reward for a great year…"></textarea></div>`;
if(st===4)b=`<div class="grid g2"><div class="field"><label for="gn">Your name and role</label><input id="gn" name="gn" autocomplete="name" ${fai(g.err,'gn')}>${ferr(g.err,'gn')}</div><div class="field"><label for="ge">Work email</label><input id="ge" name="ge" type="email" spellcheck="false" autocapitalize="off" autocomplete="email" ${fai(g.err,'ge')}>${ferr(g.err,'ge')}</div><div class="field"><label for="gp">Phone <span class="muted">(optional)</span></label><input id="gp" name="gp" type="tel" inputmode="tel" autocomplete="tel" placeholder="+20"></div></div>${g.sendErr?reqFail():''}
  <div class="cv-sum"><span class="eyebrow">Your enquiry so far</span><div class="bk-review">${[['Group',esc(orgT)+(fv.go?' · '+esc(fv.go):'')+' · '+esc(fv.gs||fv.gs_||'size not given'),1],['Dates',fv.gd&&fv.gd2?esc(fv.gd)+' to '+esc(fv.gd2):(fv.gflex?'Flexible':'Not given'),2],['Where',esc(fv.gw||'Not sure'),2],['Goals',(fu.goal||[]).length?esc(fu.goal.join(', ')):'Not given',3],['Requirements',(fu.req||[]).length?esc(fu.req.join(', ')):'None noted',3]].map(x=>`<div class="bk-rv"><span>${x[0]}</span><b>${x[1]}</b><button class="btn ghost sm" data-ggo="${x[2]}" aria-label="Change ${x[0]}">Change</button></div>`).join('')}</div></div>`;
const prog=`<nav class="bk-prog cv-prog" aria-label="Enquiry steps"><ol>${L.map((l,i)=>`<li class="${i+1===st?'cur':''} ${i+1<st?'done':''}"><button ${i+1!==st?`data-ggo="${i+1}"`:'disabled'} ${i+1===st?'aria-current="step"':''}><i>${i+1<st?'✓':i+1}</i><span>${l}</span></button></li>`).join('')}</ol><span class="mono muted bk-of">Step ${st} of 4</span></nav>`;
const Q=['Tell us about your group.','Where and when?','What do you need?','Where do we send the quote?'],INT=['Three quick answers and we can start shaping a quote.','Roughly is fine. A coordinator will confirm what works.','Pick what applies. We’ll ask about the rest on a call.','Then one coordinator takes it from here.'];
return `
<section class="sec gh"><div class="grid g2" style="align-items:center"><div class="stack">${N('G','B2B landing template')}<h1 class="pg">Trips for teams, universities and schools.</h1><p class="muted" style="max-width:46ch">One contact, a clear quote and invoice, a safety plan and flexible dates. You bring the group. We take care of the rest.</p><div><button class="btn solid" data-scroll="genq">Get a quote</button></div></div>${ph('Photo · a team on a dune',280)}</div></section>
<section class="sec gseg" id="gwho"><div class="stack"><span class="eyebrow">Who it’s for</span><h2>Four kinds of group. One way of working.</h2></div>
${SEG.map((x,i)=>`<article class="gs-row ${i%2?'rev':''}"><div class="gs-img">${ph(x[4],100)}</div><div class="gs-t"><h3>${x[1]}</h3><p class="muted">${x[2]}</p><button class="btn ghost" data-gpick="gt:${x[3]}" data-gstart="1">Plan ${x[1].toLowerCase()}</button></div></article>`).join('')}</section>
<section class="sec gflow" id="gflow"><div class="stack"><span class="eyebrow">How it works</span><h2>From enquiry to delivery.</h2></div>
<ol class="gf-steps">${FLOW.map((x,i)=>`<li><i>${i+1}</i><b>${x[0]}</b><span class="muted">${x[1]}</span></li>`).join('')}</ol></section>
<section class="sec gtrust"><div class="gt-l"><span class="eyebrow">Why teams book with us</span><h2>Built for the people who have to sign it off.</h2></div><dl class="gt-r">${TRUST.map(x=>`<div><dt>${x[0]}</dt><dd class="muted">${x[1]}</dd></div>`).join('')}</dl></section>
<section class="sec cv" id="genq">
${g.sent?`<div class="notice ok reveal"><b>Thanks. We'll send a quote within 48 hours.</b><span>Your enquiry reference is GR-0094.</span></div>`:`<div class="cv-top"><span class="eyebrow">Get a quote</span>${prog}</div>
<div class="cv-grid ${an}"><div class="cv-rail"><span class="mono muted">0${st} / 04</span><h2 class="cv-q" style="font-size:clamp(2rem,4vw,3.2rem)">${Q[st-1]}</h2><p class="cv-intro">${INT[st-1]}</p></div>
<div class="cv-main"><div class="enq-pane cv-pane"><div class="cv-body">${b}</div></div><div class="cv-nav">${st>1?'<button class="btn ghost" data-gstep="-1" data-nav="-1">'+ARW('w')+' Back</button>':'<span></span>'}${st<4?'<button class="btn solid" data-gstep="1" data-nav="1">Continue</button>':`<button class="btn solid" data-gsend="1" ${g.busy?'disabled aria-busy="true"':''}>${g.busy?'Sending…':'Request a quote'}</button>`}</div></div></div>`}</section>`};

/* Teams form on its own page, same steps and styling as the friends & family form (10 Dec 2026) */
V.createTeam=()=>{const h=V.groups();const i=h.indexOf('<section class="sec cv" id="genq">');let f=h.slice(i);
  f=f.replace('<span class="eyebrow">Get a quote</span>',`<div class="cv-tagw"><span class="cv-tag">Let’s plan it together</span>${stkSvg('better-when-shared','tg-s tg-s2')}</div>`).replace(/<h2 class="cv-q"[^>]*>(.*?)<\/h2>/,'<h1 class="pg cv-q">$1</h1>');
  const FL=[['Enquire','Tell us about your group in about three minutes.'],['Quote','A clear quote and invoice within 48 hours.'],['Plan','One coordinator shapes dates, places and safety with you.'],['Confirm','Approve the plan. We sort payment and invoices with you directly.'],['Delivery','A host with your group, from the first pickup to the bus home.']],TI=["<path fill=\"currentColor\" d=\"M20 24h60a9 9 0 0 1 9 9v28a9 9 0 0 1-9 9H46L28 84V70h-8a9 9 0 0 1-9-9V33a9 9 0 0 1 9-9Z\"/>", "<path fill=\"currentColor\" d=\"M28 12h30l18 18v54a4 4 0 0 1-4 4H28a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4Z\"/><path d=\"M36 46h28M36 58h28M36 70h18\" stroke=\"#482813\" stroke-width=\"6\" stroke-linecap=\"round\"/>", "<path fill=\"currentColor\" d=\"M50 10c17 0 29 13 29 29 0 22-29 51-29 51S21 61 21 39c0-16 12-29 29-29Z\"/><circle cx=\"50\" cy=\"39\" r=\"10\" fill=\"#482813\"/>", "<path d=\"M20 52l18 18 42-42\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>", "<path fill=\"currentColor\" d=\"M18 22a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v48a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6Z\"/><rect x=\"26\" y=\"24\" width=\"48\" height=\"20\" rx=\"3\" fill=\"#482813\"/><circle cx=\"32\" cy=\"82\" r=\"7\" fill=\"currentColor\"/><circle cx=\"68\" cy=\"82\" r=\"7\" fill=\"currentColor\"/>"];
  f+=`<section class="sec createpath" id="createband"><div class="stack cp-head"><h2>From enquiry to delivery.</h2><p>One coordinator, from the first message to the bus home.</p></div><div class="cpath" role="list"><svg class="cp-svg" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path class="cp-base" d="M80 136 C185 136,185 62,290 62 C395 62,395 136,500 136 C605 136,605 62,710 62 C815 62,815 136,920 136"/><path class="cp-line" pathLength="1" d="M80 136 C185 136,185 62,290 62 C395 62,395 136,500 136 C605 136,605 62,710 62 C815 62,815 136,920 136"/></svg>${FL.map((x,i)=>`<div class="cp-stop" role="listitem" style="--i:${i}"><i class="cp-dot" style="--cc:${['var(--c-sand)','var(--c-sea)','var(--c-summit)','var(--c-snow)','#482813'][i]};--cr:${[-8,6,-4,8,-6][i]}deg"><svg class="cpi" viewBox="0 0 100 100" aria-hidden="true">${TI[i]}</svg><em>${i+1}</em></i><b>${x[0]}</b><span class="cp-hint"><span>${x[1]}</span></span></div>`).join('')}</div></section>`;
  return f};

/* Our World */
V.world=()=>`
<section class="sec ostory"><div class="ostory-l"><span class="mono">Our story</span></div>
  <div class="ostory-r"><h1 class="ostory-q">Hajeela (<span lang="ar" dir="rtl">حجيله</span>) is the Bedouin word for a trip taken for the joy of it: no mission, no fixed destination, just the joy of going together and finding out what's ahead.</h1><p class="ostory-cap">Bedouins call a group of family or friends travelling with a purpose, like work or hunting in the desert, a qabeela (<span lang="ar" dir="rtl">قبيله</span>). When the same group sets off just for the joy of it, it becomes a hajeela.</p>
   <div class="ostory-imgs"><div>${ph('Photo · a hajeela on a dune',460)}</div><div>${ph('Photo · the first trip',460)}<p class="favE-cap">Who you go with matters more than where. Hajeela started with two friends who loved to travel, and now brings more people along. Arrive as strangers, leave with stories.</p></div></div></div></section>
<section class="sec phil"><div class="stack"><h2>What we care about</h2></div><div class="grid g3">${[['We care','About the people who travel with us, the places we visit and every detail in between. We take care of what matters without taking over.'],["We're curious",'About places, people and cultures, for what they really are. We stay open to wherever the trip leads.'],['We bring people together','The people you meet on a trip can become part of your life. We make room for that, and never force it.']].map((v,k)=>`<div class="box val"><h3>${v[0]}</h3><p class="muted small">${v[1]}</p></div>`).join('')}</div></section>
${DEV?`<section class="sec"><div class="stack">${N(6,'Our people: founders')}<h2>Friends who love to travel, and the hosts who make it work.</h2></div>
<div class="founders">${[['Mario','Co-founder'],['Hania','Co-founder'],['Nadim','Partner']].map(([n,r],i)=>`<article class="fcard">${ph('Portrait',420)}<div class="fcap"><span class="mono">${r}</span><h3>${n}</h3><div class="fmore"><div class="fmore-in"><p>Placeholder bio: their first trip, the thing they always pack, and the place they'd go back to tomorrow.</p><dl><div><dt>First trip</dt><dd>Placeholder</dd></div><div><dt>Always packs</dt><dd>Placeholder</dd></div></dl></div></div></div></article>`).join('')}</div>
<div class="grid g4">${['Host','Host','Guide','Host'].map(x=>`<div class="box">${ph('Portrait',90)}<span class="mono muted">${x} · name</span></div>`).join('')}</div></section>`:''}
<section class="sec"><div class="sec-head"><div class="stack"><h2>From the road</h2></div><div class="row"><a href="#favs" class="bl btn ghost sm" data-go="favs">Hajeela favs</a><a href="#reads" class="bl btn sm" data-go="reads">All stories</a></div></div><div class="grid g3">${READS.slice(4,7).map(readCard).join('')}</div></section>
${homeFavs()}
${homeJournal()}
<section class="sec"><button class="hostband" data-host="1" aria-haspopup="dialog">${stkSvg('one-of-the-crew','hb-stk')}<span class="hb-k">Host with us <span class="hb-st">No open roles right now</span></span><span class="hb-t">No open roles at the moment, but we're always happy to meet interesting people who share our love for exploring.</span><span class="hb-s">Whether you're a host, guide, photographer or simply have something special to bring to Hajeela, we'd love to hear from you.</span><span class="hb-go">Get in touch ${ARW('e')}</span></button></section>`;

/* Help */
V.help=()=>`
<section class="sec"><div class="stack">${N('H','Support template')}<h1 class="pg">How can we help?</h1></div>
<div class="grid g3"><a href="#manage" class="bl box card" data-go="manage"><h2 class="hcard">Change a booking</h2><p class="muted small">Dates, travellers, a cancellation or a question. Our team sorts it with you.</p></a><div class="box"><h2 class="hcard">WhatsApp us</h2><p class="mono"><a class="tap-link" href="https://wa.me/201277113337" target="_blank" rel="noopener">+20 127 711 3337</a></p><p class="muted small">Every day, 10 am to 10 pm.</p></div><div class="box"><h2 class="hcard">Email</h2><p class="mono"><a class="tap-link" href="mailto:info@hajeela.com">info@hajeela.com</a></p><p class="muted small">We reply within a working day.</p></div></div></section>
${[['Booking process',[['How do I book?','Choose a trip and a date, add your travellers and send a booking request. We check availability, get back to you and arrange payment with you directly. Nothing is paid on the website.'],['What does "request to book" mean?',"Every booking starts as a request. We check availability, get back to you, and arrange payment with you directly. Your place is confirmed only when we tell you so."],["What's the difference between a request and a confirmed booking?","A request means we have your details and are checking availability. Your booking is confirmed only when we tell you so, after we've sorted payment together."]]],
['Payment information',[['How do I pay?','Not on the website. Once we confirm your places, our team gets in touch to arrange payment with you directly.'],['Can I pay a deposit?','Ask us when we get in touch. We go through the options for your trip with you.'],['Do you take card details online?','No. We never ask for card details on the website.']]],
['Cancellation policy',[['Can I change my date?','Free up to 7 days before the trip. (Placeholder.)'],['Can I cancel?','Request it from Manage your booking. Refunds follow the policy shown when you booked.'],['What if Hajeela cancels?','You get a full refund or a free move to another date, whichever you prefer.']]],
['Terms & privacy',[['Terms and conditions','Read them on the <a href="#terms">terms and conditions</a> page.'],['Privacy policy','We only use your details to run your trip and, if you agree, to tell you about new ones. Read the full <a href="#privacy">privacy policy</a>.']]]].map(s=>`<section class="sec"><h3>${s[0]}</h3><div>${s[1].map(x=>`<details class="faq"><summary>${x[0]}</summary><p>${x[1]}</p></details>`).join('')}</div></section>`).join('')}`;

/* 12 Dec 2026 (Hania, Google): New Year's Eve in Egypt landing page. Copy: working draft by Copy (project doc claude/nye-page-copy-2026-12-12.md). Facts and prices come from the trip itself. */
V['new-years-eve-egypt']=()=>{const t=byId('fayoum-day');if(!t)return V.notfound();const o=t.opts||[],img=timg(t.id,'hero'),
  step=(a,b)=>`<li class="nye-step"><span class="mono">${a}</span><p>${b}</p></li>`,
  q=(a,b)=>`<details class="faq"><summary>${a}</summary><p>${b}</p></details>`;
return `<section class="sec nye"><div class="nye-top"><div class="stack" style="gap:14px">
  <span class="mono muted">New Year's Eve · Thu 31 Dec 2026</span>
  <h1 class="pg">Count down in the desert.</h1>
  <p class="lead">Leave Cairo in the morning, see the year out around a fire in Fayoum, then head home after the countdown or stay for the first sunrise of the year.</p>
  <div class="row"><a href="#trip-${t.id}" class="bl btn solid" data-go="trip-${t.id}">See the trip</a><a href="#book-${t.id}" class="bl btn" data-go="book-${t.id}">Request to book</a></div>
  </div>${img?`<div class="nye-img">${ph('Photo · the convoy heading into the Fayoum desert',420,img)}</div>`:''}</div></section>
<section class="sec"><h2>How the night goes</h2><ol class="nye-steps">
  ${step('Morning','Breakfast in Tunis Village, and the pottery wheel if you’d like to try it.')}
  ${step('Afternoon','The Fayoum lakes, then 4x4s and sandboarding as the sun goes down.')}
  ${step('Midnight','Dinner in the desert, a bonfire with marshmallows, then a Bedouin party to count down together.')}
  ${step('After midnight','Head back to Cairo after the countdown, or stay: one night at camp in the desert (back on 1 Jan at 11 am) or two nights in Tunis Village (back on 2 Jan).')}
</ol>
<p class="nye-short"><strong>The short version:</strong> ${tdur(t)} · 12 to 20 people · Easy going · Back after the countdown, a night at camp in the desert, or two nights in Tunis Village. ${t.price==null?tlabel(t)+': tell us your group and we’ll send the price.':`From ${money(t.price)}.`}</p></section>
<section class="sec"><h2>Questions people ask</h2><div>
  ${q('I’m coming on my own. Is that okay?','Yes. One in three people do. We introduce everyone before the trip.')}
  ${q('How far is Fayoum from Cairo?','About two hours. Transport from Cairo and back is included.')}
  ${q('Is it safe?','Every trip has a trained host, a safety plan and a 24-hour contact number.')}
</div></section>`};

/* Trivia, mood test, weekends, favs, reads, app */
const SPOS={
 sea:[[70,36],[70,96],[70,156],[70,216],[70,276],[70,336]],
 sand:[[30,340],[92,290],[46,232],[104,176],[62,120],[96,62]],
 summit:[[24,344],[56,292],[40,236],[84,180],[72,120],[100,52]],
 snow:[[70,30],[70,92],[70,154],[70,216],[70,278],[70,340]]};
function scene(w,s){
  const P_=PLAY[w],pos=SPOS[w],cur=Math.min(s.score,5),from=s.prev==null?cur:Math.min(s.prev,5);
  let bg='';
  if(w==='sea'){
    bg=`<defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".04"/><stop offset="1" stop-color="currentColor" stop-opacity=".38"/></linearGradient></defs>
    <rect x="0" y="30" width="160" height="340" fill="url(#sg)" rx="4"/>
    <path class="wave" d="M-20 30 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="currentColor" stroke-width="1.5"/>
    ${[18,40,118,140,96,30].map((x,i)=>`<circle class="bub" cx="${x}" cy="360" r="${2+i%3}" fill="none" stroke="currentColor" stroke-width="1" style="animation-delay:${i*.7}s"/>`).join('')}
    <path d="M0 362 q20 -14 40 -4 t40 -2 t40 -6 t40 2 V370 H0Z" fill="currentColor" opacity=".25"/>`;
  }else if(w==='sand'){
    bg=`<path d="M0 370 Q40 300 90 330 T160 300 V370Z" fill="currentColor" opacity=".10"/>
    <path d="M0 260 Q50 200 100 230 T160 190 V370 H0Z" fill="currentColor" opacity=".07"/>
    <path d="M0 140 Q60 90 110 120 T160 90 V370 H0Z" fill="currentColor" opacity=".05"/>
    <circle cx="128" cy="34" r="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".6"/>
    ${[60,150,240,310].map((y,i)=>`<line class="wind" x1="0" y1="${y}" x2="26" y2="${y}" stroke="currentColor" stroke-width="1" style="animation-delay:${i*.9}s"/>`).join('')}
    <polyline points="${pos.map(p=>p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2 5" opacity=".6"/>`;
  }else if(w==='summit'){
    bg=`${[[20,30],[60,16],[130,40],[150,12],[100,24]].map((p,i)=>`<circle class="twinkle" cx="${p[0]}" cy="${p[1]}" r="1.4" fill="currentColor" style="animation-delay:${i*.5}s"/>`).join('')}
    <path d="M0 370 L100 40 L160 230 V370Z" fill="currentColor" opacity=".10"/>
    <path d="M0 370 L40 250 L70 300 L130 150 L160 210 V370Z" fill="currentColor" opacity=".08"/>
    <polyline points="${pos.map(p=>p.join(',')).join(' ')}" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 4" opacity=".7"/>
    <path d="M100 40 v-16 l12 5 -12 5" fill="none" stroke="currentColor" stroke-width="1.2"/>`;
  }else{
    bg=`<line x1="70" y1="20" x2="70" y2="360" stroke="currentColor" stroke-width="1.2" opacity=".5"/>
    ${pos.map(p=>`<line x1="62" y1="${p[1]}" x2="78" y2="${p[1]}" stroke="currentColor" stroke-width="1.2"/>`).join('')}
    <g class="drift" opacity=".18"><path d="M120 370 V300 a18 18 0 0 1 36 0 V370" fill="currentColor"/><rect x="108" y="250" width="5" height="120" fill="currentColor"/><circle cx="110.5" cy="246" r="4" fill="currentColor"/></g>
    <g class="drift" style="animation-delay:1.5s" opacity=".12"><path d="M4 370 V320 a14 14 0 0 1 28 0 V370" fill="currentColor"/></g>`;
  }
  const labels=pos.map((p,i)=>`<text x="${w==='sea'||w==='snow'?p[0]+22:p[0]+(p[0]>90?-12:14)}" y="${p[1]+3}" ${w!=='sea'&&w!=='snow'&&p[0]>90?'text-anchor="end"':''} class="${i===cur?'cur':''}">${P_.steps[i]}</text>${w!=='snow'?`<circle cx="${p[0]}" cy="${p[1]}" r="2.5" fill="${i<=cur?'currentColor':'var(--site)'}" stroke="currentColor" stroke-width="1"/>`:''}`).join('');
  const body=w==='sea'?`<g class="body"><ellipse cx="0" cy="0" rx="12" ry="6" fill="var(--site)" stroke="currentColor" stroke-width="1.6"/><circle cx="7" cy="-1" r="2.6" fill="currentColor"/><path d="M-12 0 l-7 -5 v10z" fill="currentColor"/></g>`
    :`<g class="body"><circle r="7" fill="currentColor"/><circle r="3" fill="var(--site)"/></g>`;
  const [fx,fy]=pos[from],[tx,ty]=pos[cur];
  return `<svg class="scene ${s.last==='wrong'?'wrong':''}" viewBox="0 0 160 375" aria-label="${P_.label}: ${P_.steps[cur]}">${bg}${labels}
    <g class="mk" id="tvMarker" data-to="translate(${tx}px,${ty}px)" style="transform:translate(${fx}px,${fy}px)"><circle class="pulse" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/>${body}</g>
    ${s.last==='right'?`<text class="gain" x="${tx+16}" y="${ty-10}">+1 ${P_.verb}</text>`:''}</svg>`;
}
/* ---------- Full-screen trivia stage ---------- */
function rnd(seed){let x=seed;return()=>{x=(x*9301+49297)%233280;return x/233280}}
function lay(axis,s,inner,extra){
  const N=1+5*s,P=(100*s/N).toFixed(4);
  const size=axis==='y'?`height:${N*100}%;left:0;right:0;`:`width:${N*100}%;top:0;bottom:0;`;
  const anchor={down:'top:0;',up:'bottom:0;',right:'left:0;',left:'right:0;'}[extra.dir];
  const sign=(extra.dir==='down'||extra.dir==='right')?-1:1;
  const tf=axis==='y'?`translate3d(0,calc(var(--step) * ${sign*P}%),0)`:`translate3d(calc(var(--step) * ${sign*P}%),0,0)`;
  return `<div class="lay ${extra.cls||''}" style="${size}${anchor}transform:${tf}">${inner}</div>`;
}
function dunePath(N,base,amp,seed,H){const r=rnd(seed),W=N*100;let d=`M0 ${H} L0 ${base}`;const ph=r()*6,f=.035+r()*.02;
  for(let x=0;x<=W;x+=4){const y=base-amp*(.5+.5*Math.sin(x*f+ph))-amp*.35*Math.sin(x*f*2.7+ph*2);d+=` L${x} ${y.toFixed(1)}`}return d+` L${W} ${H}Z`}
function stageLayers(w){
  const st=PLAY[w].steps;
  if(w==='sea'){
    const r=rnd(7);
    const marks=st.map((t,k)=>`<div class="mark h" style="top:${(k/6*100+ (k?0:9.2)).toFixed(2)}%"><span>${t}</span></div>`).join('');
    const fish=Array.from({length:26},(_,i)=>{const y=6+r()*86,x=r()*90,sc=.6+r()*1.2,dl=r()*8;return `<i class="fish" style="top:${y}%;left:${x}%;--sc:${sc};animation-delay:-${dl}s;animation-duration:${14+r()*14}s"></i>`}).join('');
    const motes=Array.from({length:40},()=>`<i class="mote" style="top:${r()*100}%;left:${r()*100}%;width:${4+r()*16}px"></i>`).join('');
    return lay('y',1,`<div class="sea-bg"></div><div class="rays"><i></i><i></i><i></i><i></i></div>
        <svg class="wave" viewBox="0 0 1200 40" preserveAspectRatio="none"><path d="M0 20 q25 -14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" /></svg>
        ${marks}
        <svg class="wreck" viewBox="0 0 300 120"><path d="M10 90 L40 40 H210 L290 20 L260 90Z M70 40 V15 H130 V40 M150 40 V25 H180 V40 M40 62 H250"/><text x="60" y="112">Yolanda wreck</text></svg>
        <svg class="seabed" viewBox="0 0 1200 120" preserveAspectRatio="none"><path d="M0 120 V70 Q100 40 200 66 T400 60 T600 72 T800 52 T1000 68 T1200 56 V120Z"/><g class="coral"><path d="M160 66 q-8 -40 6 -50 q4 22 -2 50 M190 62 q10 -30 22 -34 q-4 18 -14 36 M700 66 q-10 -36 2 -52 q8 24 2 52 M740 60 q12 -22 26 -24 q-8 14 -18 26 M1010 64 q-6 -30 8 -44 q4 20 -2 44"/></g></svg>`,{dir:'down'})
      +lay('y',.5,fish,{dir:'down',cls:'soft'})
      +lay('y',1.6,motes,{dir:'down'})
      +`<div class="bubbles">${Array.from({length:10},(_,i)=>`<i style="left:${6+i*9.5}%;animation-delay:-${i*.9}s;animation-duration:${5+i%4}s;width:${5+i%3*4}px"></i>`).join('')}</div>`;
  }
  if(w==='summit'){
    const r=rnd(11);
    const marks=st.map((t,k)=>`<div class="mark h" style="bottom:${(k/6*100+4).toFixed(2)}%"><span>${t}</span></div>`).join('');
    const stars=Array.from({length:70},()=>`<i class="star" style="top:${r()*46}%;left:${r()*100}%;animation-delay:-${r()*3}s"></i>`).join('');
    const clouds=Array.from({length:9},(_,i)=>`<i class="cloud" style="top:${22+i*8+r()*4}%;left:${r()*80}%;width:${120+r()*200}px;animation-duration:${30+r()*30}s;animation-delay:-${r()*30}s"></i>`).join('');
    return lay('y',1,`<div class="sum-bg"></div>${stars}<div class="sunup"></div>`,{dir:'up'})
      +lay('y',.4,`<svg class="fill far" viewBox="0 0 100 300" preserveAspectRatio="none"><path d="M0 300 V210 L14 170 L26 196 L44 120 L58 170 L72 100 L88 160 L100 130 V300Z"/></svg>`,{dir:'up'})
      +lay('y',1,`<svg class="fill mtn" viewBox="0 0 100 600" preserveAspectRatio="none"><path d="M0 600 V556 L18 520 L30 470 L24 428 L40 380 L36 330 L50 268 L46 214 L58 150 L55 96 L64 30 L72 92 L70 150 L82 232 L78 300 L92 372 L88 440 L100 492 V600Z"/><polyline class="trail" points="20,560 34,500 28,440 44,380 40,320 54,262 50,206 61,150 58,96 64,36"/></svg>${marks}<svg class="flag" viewBox="0 0 40 60"><path d="M6 60 V4 L34 14 L6 26"/></svg>`,{dir:'up'})
      +lay('y',1.6,clouds,{dir:'up'});
  }
  if(w==='sand'){
    const r=rnd(5);
    const marks=st.map((t,k)=>`<div class="mark v" style="left:${(k/6*100+2.2).toFixed(2)}%"><span>${t}</span></div>`).join('');
    const stars=Array.from({length:60},()=>`<i class="star" style="top:${r()*40}%;left:${52+r()*48}%;animation-delay:-${r()*3}s"></i>`).join('');
    const tufts=Array.from({length:22},()=>`<i class="tuft" style="left:${r()*100}%;bottom:${2+r()*8}%"></i>`).join('');
    return `<div class="sand-sky"></div>`
      +lay('x',1,`<div class="dusk"></div>${stars}<div class="sunset"></div>`,{dir:'right'})
      +lay('x',.25,`<svg class="fill far" viewBox="0 0 ${(1+5*.25)*100} 100" preserveAspectRatio="none"><path d="${dunePath(1+5*.25,52,16,3,100)}"/></svg>`,{dir:'right'})
      +lay('x',.6,`<svg class="fill mid" viewBox="0 0 ${(1+5*.6)*100} 100" preserveAspectRatio="none"><path d="${dunePath(1+5*.6,66,18,9,100)}"/></svg>`,{dir:'right'})
      +lay('x',1,`<svg class="fill near" viewBox="0 0 600 100" preserveAspectRatio="none"><path d="${dunePath(6,80,10,21,100)}"/><path class="tracks" d="M0 90 Q150 84 300 91 T600 88"/></svg>${marks}
          <svg class="prop" style="left:52%;bottom:16%;width:120px" viewBox="0 0 120 60"><ellipse cx="60" cy="48" rx="50" ry="9"/><path d="M30 46 q-6 -30 -18 -34 M30 46 q2 -30 14 -36 M30 46 q-14 -20 -26 -18 M92 46 q4 -26 14 -30 M92 46 q-6 -22 -16 -26"/></svg>
          <svg class="prop" style="left:96%;bottom:15%;width:110px" viewBox="0 0 110 60"><path d="M8 56 L44 10 L80 56Z M44 10 V56"/><path class="fire" d="M94 56 q-8 -12 0 -24 q8 12 0 24"/></svg>`,{dir:'right'})
      +lay('x',1.7,tufts+`<i class="gust" style="top:30%"></i><i class="gust" style="top:55%;animation-delay:-2s"></i><i class="gust" style="top:72%;animation-delay:-4s"></i>`,{dir:'right'});
  }
  /* snow: travel left = back in time */
  const r=rnd(13);
  const marks=st.map((t,k)=>`<div class="mark v" style="right:${(k/6*100+2.2).toFixed(2)}%"><span>${t}</span></div>`).join('');
  const bld=(k,i)=>{const x=600-(k*100)-8-i*18-r()*4,wd=11+r()*5,h=[34,38,44,50,56,40][k]+r()*14,y=92-h;
    if(k===5&&i===0)return `<path d="M${x-wd-14} 92 V${y+14} H${x+14} V92Z"/><path d="M${x-wd-18} ${y+14} L${x-wd/2} ${y-6} L${x+18} ${y+14}Z"/><rect class="win" x="${x-wd-6}" y="${y+24}" width="8" height="10"/>`;
    return `<path d="M${x-wd} 92 L${x-wd/2} ${y} L${x} 92Z"/><path d="M${x-wd-3} 92 L${x-wd/2} ${y+h*.35} L${x+3} 92Z"/>`};
  let near='';for(let k=0;k<6;k++)for(let i=0;i<5;i++)near+=bld(k,i);
  const mins='';
  const far=Array.from({length:40},(_,i)=>{const x=i*7+r()*3,h=14+r()*26;return `<path d="M${x} 100 L${x+6+r()*6} ${84-h*.9} L${x+16+r()*8} 100Z"/>`}).join('');
  const lamps=Array.from({length:14},(_,i)=>`<i class="gust" style="top:${8+r()*70}%;animation-delay:-${r()*6}s;width:60px"></i>`).join('');
  return `<div class="sand-sky"></div>`
    +lay('x',.35,`<svg class="fill far" viewBox="0 0 275 100" preserveAspectRatio="none">${far}</svg>`,{dir:'left'})
    +lay('x',1,`<div class="sepia"></div><svg class="fill city" viewBox="0 0 600 100" preserveAspectRatio="none">${near}${mins}<rect x="0" y="92" width="600" height="8"/></svg>${marks}`,{dir:'left'})
    +lay('x',1.6,`${lamps}`,{dir:'left'});
}
const FOUND={
 sea:['Sunlight and snorkellers','Parrotfish country','Soft coral gardens','The Yolanda wreck','Where the light fades','The seabed. Almost silent.'],
 sand:['Where the road ends','Air out, ready for sand','Over the top','Dusk, no signal','Almost there','Camp. Fire lit, stars out.'],
 summit:['Torch on. It\'s 2 am.','The monastery walls','Tea at Elijah\'s Basin','3,750 stone steps','The last ridge, first light','Sunrise. You made it.'],
 snow:['The valley, first snow','The lift hums','Pines heavy with snow','The ridge, clear and bright','Nearly there','The cabin. Fire lit.']};
const INTRO={sea:['How deep can you go?','Start the dive'],sand:['Can you reach the camp?','Start the engine'],summit:['How high can you climb?','Start the climb'],snow:['Can you reach the cabin?','Head up the slope']};
const TRAVEL={sea:'Diving',sand:'Driving on',summit:'Climbing',snow:'Heading up'};
function stageHud(w){
  const s=state.play,P_=PLAY[w],cur=Math.min(s.cam||0,5);
  return `<div class="hud-read"><span class="eyebrow">${P_.label}</span><b>${P_.steps[cur]}</b><span class="small found">${FOUND[w][cur]}</span></div>
    <div class="row" style="gap:8px;flex-wrap:nowrap"><div class="hud-pips" aria-label="Progress">${[0,1,2,3,4].map(i=>`<i class="${i<s.score?'f':''} ${s.started&&i===s.i&&s.i<5?'cur':''}"></i>`).join('')}</div><a href="#trips-${w}" class="bl hud-trips" data-go="trips-${w}">${WORLDS[w].name} trips</a>${s.imm?'<button class="exit" data-exit="1" aria-label="Exit quiz">✕</button>':''}</div>`;
}
function sideStory(w){const s=state.play;if(!s.started)return '';const done=s.i>=5;const txt=done?(s.score===5?STORY[w].win:''):STORY[w].beats[s.i];return txt?`<span class="eyebrow">${STORY[w].title}${done?'':' · '+(s.i+1)+' of 5'}</span><p>${txt}</p>`:''}
function stageCard(w,inline){
  const P_=PLAY[w],s=state.play;
  if(!s.started)return `<h2 class="big">${INTRO[w][0]}</h2>
    <p class="muted">Five quick questions that get harder as you go. Every right answer takes you ${P_.verb}, and the whole screen goes with you.</p>
    <div class="prize">${sym(w,22)}<span>All 5 right unlocks the <b>Hajeela app</b>, your <b>${WORLDS[w].name} badge</b> and <b>5% off</b>.</span></div>
    <div><button class="btn solid lg" data-start="1">${INTRO[w][1]}</button></div>`;
  if(s.i>=P_.qs.length){
    const t=TRIPS.find(x=>x.w===w);
    return `<h2>${P_.end(s.score)}</h2>
      ${s.score===5?`<div class="reward">${N(1,'Completion: celebrate, explain the reward, hand over to the app')}
        <div class="stampb">${sym(w,64)}<span>${WORLDS[w].name}<br>badge</span></div>
        <div class="stack" style="gap:8px;min-width:0"><h3>You unlocked the Hajeela app, your ${WORLDS[w].name} badge and 5% off.</h3><p class="small muted" style="margin:0">Your badge is waiting in the app.</p><span class="mobonly small"><b>You're on your phone, so there is nothing to scan.</b> The app is coming soon. We'll keep your badge safe until it lands.</span><div class="row storebtns"><span class="soon" role="status">Coming soon</span></div></div>
        <div class="qrwrap" style="display:grid;gap:6px;justify-items:center">${qr(31+ORDER.indexOf(w)).replace('class="qr"','class="qr" style="width:104px;height:104px"')}<span class="small muted">Scan to join the waitlist</span></div></div>
        <div class="claim"><div class="stack" style="gap:6px"><span class="eyebrow">How to claim</span><ol><li><span class="deskonly">Scan the code with your phone</span><span class="mobonly">Tap Coming soon above to join the waitlist</span></li><li>Create your account in the app</li><li>Your ${WORLDS[w].name} badge appears in your passport</li></ol></div>
        <div class="stack" style="gap:6px"><span class="eyebrow">What the app gives you</span><div class="row">${['Trip information','Bus details','Packing lists','Group chat','Shared memories','Destination stamps'].map(x=>`<span class="pill">${x}</span>`).join('')}</div></div></div>`
      :`<div class="notice"><b>So close. You got ${s.score} of 5.</b><span>All five unlock the Hajeela app, your ${WORLDS[w].name} badge and 5% off. The questions stay the same, so one more go should do it.</span></div>`}
      <div class="row"><a href="#trip-${t.id}" class="bl btn solid" data-go="trip-${t.id}">See ${esc(t.t)}</a><button class="btn ${s.score===5?'':'solid'}" data-replay="1">${s.score===5?'Play again':'Try again ↺'}</button></div>
      ${inline?'':`<div class="stack"><span class="small muted">Try another world</span><div class="dfil">${ORDER.filter(x=>x!==w).map(x=>`<a href="#play-${x}" class="bl" data-go="play-${x}">${WORLDS[x].name}</a>`).join('')}</div></div>`}`;
  }
  const q=P_.qs[s.i];const order=[0,1,2].sort((a,b)=>((a*7+s.i*3+1)%5)-((b*7+s.i*3+1)%5));
  const right=s.picked===q[2],last=s.i===4;
  return `<div class="row between"><span class="eyebrow">Question ${s.i+1} of 5</span><span class="row" style="gap:8px"><span class="pill">${DIFF[s.i]}</span><span class="diffbar">${[0,1,2,3,4].map(i=>`<i class="${i<=s.i?'f':''}"></i>`).join('')}</span></span></div>
    <h2>${q[0]}</h2>
    <div class="answers">${order.map(k=>{const c=s.picked==null?'':k===s.picked?(right?'right':'wrong'):'';return `<button class="ans ${c}" data-ans="${k}" ${s.picked!=null?'disabled':''}><span>${q[1][k]}</span><span class="mk">${c==='right'?'Correct':c==='wrong'?'Not this one':''}</span></button>`}).join('')}</div>
    ${s.picked==null?'':right?`<div class="fact">${q[3]}</div><div><button class="btn solid lg" data-next="1">${last?'See your reward':(w==='sea'?'Dive deeper':w==='summit'?'Climb higher':w==='sand'?'Drive on':'Go further back')}</button></div>`:`<div class="fact">Not quite. Have another go, your progress is safe.</div><div class="row"><button class="btn solid lg" data-retryq="1">Try again ↺</button><button class="btn ghost" data-next="1">${last?'Finish without it':'Skip this one'}</button></div>`}`;
}
function stageHTML(w,inline){
  if(state.play.w!==w)state.play={w,i:0,score:0,cam:0,picked:null,started:false,imm:false};
  const s=state.play,list=TRIPS.filter(t=>t.w===w);
  return `<section class="stage ${s.imm?'imm':''}" id="worldPanel" data-w="${w}" data-inline="${inline?1:0}" style="--step:${Math.min(s.cam||0,5)}">
    <div class="stage-world" aria-hidden="true">${stageLayers(w)}</div>
    <div class="vignette" aria-hidden="true"></div>
    <div class="avatar" aria-hidden="true"><span class="ring"></span>${sym(w,46)}</div>
    <div class="bigread" id="tvBig" aria-live="polite"></div>
    <div class="sidestory" id="tvSide">${sideStory(w)}</div>
    <div class="stage-ui">
      <div class="hud" id="tvHud">${stageHud(w)}</div>
      <div class="tv-card" id="tvCard">${stageCard(w,inline)}</div>
      <div class="stage-foot">${N('K','Krillion: the whole screen travels with each right answer')}<a href="#${inline?'trips-'+w:'home'}" class="bl btn sm" data-go="${inline?'trips-'+w:'home'}">${inline?`See all ${list.length} ${WORLDS[w].name} trips`:ARW('w')+' Home'}</a></div>
    </div>
  </section>`;
}
function stageSync(){
  const el=document.querySelector('.stage'),s=state.play;if(!el)return false;
  el.classList.toggle('imm',!!s.imm);document.documentElement.classList.toggle('tv-lock',!!s.imm);
  el.style.setProperty('--step',Math.min(s.cam||0,5));
  $('#tvHud').innerHTML=stageHud(s.w);{const sd=$('#tvSide');if(sd){const h=sideStory(s.w);if(sd.dataset.k!==h){sd.dataset.k=h;sd.innerHTML=h}}}
  const c=$('#tvCard');c.innerHTML=stageCard(s.w,el.dataset.inline==='1');
  el.classList.toggle('won',s.i>=5&&s.score===5);
  return el;
}
function stageSwap(){const c=$('#tvCard');c.classList.remove('swap');void c.offsetWidth;c.classList.add('swap')}
function cheer(el,big){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const av=el.querySelector('.avatar').getBoundingClientRect(),r=el.getBoundingClientRect();
  const box=document.createElement('div');box.className='burst';
  const n=big?90:34;let h='';
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,d=(big?140:80)+Math.random()*(big?420:180);
    const x=big?Math.random()*r.width:av.left-r.left+av.width/2,y=big?-20:av.top-r.top+av.height/2+el.scrollTop;
    const dx=big?(Math.random()-.5)*160:Math.cos(a)*d,dy=big?r.height*(.5+Math.random()*.6):Math.sin(a)*d-60;
    h+=`<i class="c${i%4}" style="left:${x}px;top:${y}px;--dx:${dx.toFixed(0)}px;--dy:${dy.toFixed(0)}px;--rot:${(Math.random()*720-360).toFixed(0)}deg;animation-delay:${(Math.random()*(big?.9:.12)).toFixed(2)}s;animation-duration:${(big?1.8+Math.random()*1.4:.9+Math.random()*.5).toFixed(2)}s"></i>`}
  box.innerHTML=h;el.appendChild(box);setTimeout(()=>box.remove(),big?4200:1800);
}
function stageUpdate(kind){
  const el=document.querySelector('.stage'),s=state.play;if(!el)return false;
  if(kind==='answer'){
    const right=s.last==='right';
    if(right)s.cam=s.score;
    stageSync();
    el.classList.remove('wrong','cheer');void el.offsetWidth;
    if(right){el.classList.add('cheer');cheer(el,false);
      const P_=PLAY[s.w];$('#tvBig').innerHTML=`<span class="lvl-pop"><b>${P_.steps[s.cam]}</b><span>${s.cam===5?'You made it!':'Level '+s.cam+' reached'} · ${FOUND[s.w][s.cam]}</span></span>`;
      clearTimeout(stageUpdate.t);stageUpdate.t=setTimeout(()=>el.classList.remove('cheer'),1700)}
    else el.classList.add('wrong');
    return true}
  s.cam=s.score;stageSync();el.classList.remove('cheer');stageSwap();
  if(kind==='next'&&s.i>=5&&s.score===5)cheer(el,true);
  return true;
}
function triviaCore(w,inline){
  const P_=PLAY[w];if(state.play.w!==w)state.play={w,i:0,score:0,picked:null};const s=state.play;
  const gauge=scene(w,s);
  if(s.i>=P_.qs.length){
    const t=TRIPS.find(x=>x.w===w);
    return `<div class="play reveal"><div class="stack"><span class="eyebrow">${P_.label}</span>${gauge}</div>
      <div style="display:grid;gap:14px"><h2 style="font-size:clamp(1.6rem,3.4vw,2.4rem)">${P_.end(s.score)}</h2>
      <p class="muted" style="max-width:46ch">${s.score>=4?'You know your way around. The real thing is closer than you think.':'Good start. The best way to learn the rest is to go.'} Your next step: ${esc(t.t)}.</p>
      ${s.score===5?`<div class="reward reveal">${N(1,'Trivia reward: QR to the app, badge + 5% off')}
        <div class="stampb">${sym(w,64)}<span>${WORLDS[w].name}<br>badge</span></div>
        <div class="stack" style="gap:6px;min-width:0"><span class="eyebrow">5 out of 5 · you've unlocked</span><h3>Your ${WORLDS[w].name} badge and an extra 5% off.</h3><p class="small muted">Scan to download the Hajeela app. Your badge is waiting inside, and the 5% comes off your next ${WORLDS[w].name} trip.</p><span class="mono muted">Code held for 7 days · HJL-${w.toUpperCase()}-5</span></div>
        <div class="scanbox" style="display:grid;gap:6px;justify-items:center">${qr(31+ORDER.indexOf(w))}<span class="small muted">Scan to claim</span></div><a href="#app" class="bl btn mobget" data-go="app">Get the app</a></div>`
      :`<div class="notice"><b>Get all 5 right to unlock the ${WORLDS[w].name} badge and an extra 5% off.</b><span>You got ${s.score}. One more go?</span></div>`}
      <div class="row"><a href="#trip-${t.id}" class="bl btn solid" data-go="trip-${t.id}">See this trip</a><button class="btn" data-replay="1">Play again</button></div>
      <div class="stack"><span class="small muted">Try another world</span><div class="dfil">${ORDER.filter(x=>x!==w).map(x=>`<a href="#play-${x}" class="bl" ${inline?`data-pick="${x}"`:`data-go="play-${x}"`}>${WORLDS[x].name}</a>`).join('')}</div></div></div></div>`;
  }
  const q=P_.qs[s.i];const order=[0,1,2].sort((a,b)=>((a*7+s.i*3+1)%5)-((b*7+s.i*3+1)%5));
  return `<div class="play"><div class="stack"><span class="eyebrow">${P_.label}</span>${gauge}</div>
      <div class="q reveal"><div class="row between"><span class="eyebrow">${WORLDS[w].name} quiz · every right answer takes you ${P_.verb}</span><span class="row" style="gap:8px"><span class="pill">${DIFF[s.i]}</span><span class="diffbar">${[0,1,2,3,4].map(i=>`<i class="${i<=s.i?'f':''}"></i>`).join('')}</span><span class="mono muted">${s.i+1} / 5</span></span></div><h2>${q[0]}</h2>
        <div class="prize">${sym(w,22)}<span>Get all 5 right to earn the <b>${WORLDS[w].name} badge</b> and <b>5% off</b> a ${WORLDS[w].name} trip.</span></div>
        <div class="answers">${order.map(k=>{const st=s.picked==null?'':k===q[2]?'right':k===s.picked?'wrong':'';return `<button class="ans ${st}" data-ans="${k}" ${s.picked!=null?'disabled':''}><span>${q[1][k]}</span><span class="mk">${st==='right'?'Correct':st==='wrong'?'Not this one':''}</span></button>`}).join('')}</div>
        ${s.picked!=null?`<div class="fact reveal">${q[3]}</div><div><button class="btn solid" data-next="1">${s.i<4?'Next question':'See how far you got'}</button></div>`:''}
      </div></div>`;
}
V.play=(w)=>{
  if(!PLAY[w])return V.home();
  setTimeout(()=>{if(typeof openQuiz==='function')openQuiz(w)},60);return V.home();
  return `<section class="hq-wrap" id="worldPanel"><iframe class="hq" src="/quiz?embed=1#${w}" title="${WORLDS[w].name} quiz" loading="lazy"></iframe></section>`;
};

V.match=()=>`<section class="sec xmap-sec"><div class="stack" style="justify-items:center;text-align:center;gap:4px">${N(9,'Discover yourself: the mood test, front and centre')}${state.match.i>=CARDS.length?'<h1 class="pg">Here is your kind of trip.</h1>':''}</div>
  ${swipeDoor()}</section>`;

/* B3: the calendar runs 12 months from the current month in Cairo */
const CALM=(()=>{const t=cairoToday().split('-').map(Number);return Array.from({length:12},(_,i)=>new Date(t[0],t[1]-1+i,1,12))})();
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],MNF=['January','February','March','April','May','June','July','August','September','October','November','December'],DNS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const TODAY=cairoToday();
function calData(){if(calData.c)return calData.c;const days={},get=k=>days[k]||(days[k]={trips:[]});
  LW.forEach((l,i)=>{const d0=new Date(l.start+'T12:00:00');l.days.forEach((k,j)=>{const d=new Date(d0);d.setDate(d.getDate()+j);const c=get(iso(d));c.lw=i;if(k==='off')c.hol=l.name;if(k==='bridge')c.take=true})});
  const tk=+cairoToday().replace(/-/g,'');
  /* Hania, 11 Dec 2026: the calendar shows only the departures listed on Upcoming trips */
  /* Hania, 11 Dec 2026 (later): only her open departures, so December shows New Year's alone */
  const ON=new Set(featDeps(TRIPS).map(d=>d.t.id+'|'+d.x.iso));
  TRIPS.forEach(t=>t.dates.forEach(x=>{if(x.k<tk||!ON.has(t.id+'|'+x.iso))return;const p=x.iso.split('-').map(Number),y=p[0],m=p[1]-1,start=x.iso,off=[];
    const run={t,x,start,off};
    for(let j=0;j<t.dur;j++){const d=new Date(y,m,p[2]+j,12),c=get(iso(d)),wd=d.getDay();c.trips.push({run,first:j===0});if(t.dur>1&&wd!==5&&wd!==6&&!c.hol){c.take=true;off.push(DNS[wd]+' '+d.getDate())}}}));
  return calData.c=days}
function calTrip(run){const t=run.t;return `<a href="#trip-${t.id}" class="bl calrow" data-go="trip-${t.id}">${sym(t.w,26)}<span><b>${t.t}</b><span class="mono muted">${run.x.d} · ${tdur(t)} · ${run.off.length?'take '+run.off.join(' + ')+' off':'no leave needed'}</span></span></a>`}
function calLW(i){const l=LW[i];return `<div class="box" style="gap:8px"><span class="eyebrow">National holiday${l.est?' · estimate':''}</span><h3 style="margin:0">${l.name}</h3><div class="daystrip">${strip(l)}</div><span class="mono muted">${l.days.length} days in a row · ${l.note}</span><div><a href="#create-form" class="bl btn sm" data-go="create-form" data-lwpick="${i}">Customise your own for these days</a></div></div>`}
/* B3: open on the current month; if it has no trips left, on the next month that has some, with a note */
function calStart(){const has=i=>{const m=CALM[i];return departures().some(d=>d.x.y===m.getFullYear()&&_MN.indexOf(d.mon)===m.getMonth())};if(has(0))return [0,''];for(let i=1;i<CALM.length;i++)if(has(i))return [i,`No trips left in ${MNF[CALM[0].getMonth()]}, so we opened on ${MNF[CALM[i].getMonth()]}.`];return [0,'']}
V.weekends=()=>{if(state.calM==null){const c=calStart();state.calM=c[0];state.calNote=c[1]}const D_=calData(),mi=state.calM,m0=CALM[mi],y=m0.getFullYear(),mo=m0.getMonth(),n=new Date(y,mo+1,0).getDate(),lead=new Date(y,mo,1).getDay(),sel=state.calD;
  let cells='';for(let i=0;i<lead;i++)cells+='<span></span>';
  const lws=new Set(),runs=[];
  for(let dd=1;dd<=n;dd++){const d=new Date(y,mo,dd,12),k=iso(d),c=D_[k]||{trips:[]},wd=d.getDay(),we=wd===5||wd===6;
    if(c.lw!=null)lws.add(c.lw);c.trips=c.trips.filter(tr=>!state.calW||tr.run.t.w===state.calW);c.trips.forEach(tr=>{if(tr.first)runs.push(tr.run)});
    const lab=[DNS[wd]+' '+dd+' '+MNF[mo],c.hol&&'national holiday, '+c.hol,we&&'weekend',c.take&&'day to take off',c.trips.length&&c.trips.length+' Hajeela trip'+(c.trips.length>1?'s':'')].filter(Boolean).join(', ');
    cells+=`<button class="cd ${c.hol?'hol':we?'we':c.take?'take':''} ${sel===k?'on':''} ${k===TODAY?'today':''}" data-calday="${k}" aria-label="${lab}"><span class="n">${dd}</span>${c.hol?`<span class="hn">${c.hol}</span>`:''}${c.trips.map(tr=>`<span class="ct ${tr.first?'':'cont'}">${tr.first?sym(tr.run.t.w,13)+'<em>'+destOf(tr.run.t.dest).n+'</em>':''}</span>`).join('')}</button>`}
  let side='';
  if(sel&&sel.slice(0,7)===iso(m0).slice(0,7)){const c=D_[sel]||{trips:[]},d=new Date(sel+'T12:00:00'),wd=d.getDay(),we=wd===5||wd===6;
    side=`<div class="row between"><h3 style="margin:0">${DNS[wd]} ${d.getDate()} ${MNF[mo]}</h3><button class="btn ghost sm" data-calday="">Whole month</button></div>
    <div class="row">${c.hol?'<span class="pill">National holiday</span>':''}${we?'<span class="pill">Weekend</span>':''}${c.take?'<span class="pill">Take this day off</span>':''}${!c.hol&&!we&&!c.take?'<span class="pill">Work day</span>':''}</div>
    ${c.lw!=null?calLW(c.lw):''}
    ${c.trips.length?`<span class="eyebrow">Hajeela trips on this day</span>${c.trips.map(tr=>calTrip(tr.run)).join('')}`:`<p class="muted small" style="margin:0">Nothing of ours leaves this day yet. Make it yours.</p>`}
    <a href="#create-form" class="bl btn ghost" data-go="create-form">Customise your own trip</a>`}
  else side=`<h2 class="hcard" style="margin:0">In ${MNF[mo]}</h2>
    ${[...lws].map(calLW).join('')||'<p class="muted small" style="margin:0">No national holidays this month. Weekends are still yours.</p>'}
    ${runs.length?`<span class="eyebrow">Hajeela trips leaving</span>${runs.map(calTrip).join('')}`:'<p class="muted small" style="margin:0">No trips scheduled yet this month.</p>'}
    <a href="#create-form" class="bl btn ghost" data-go="create-form">Customise your own trip</a>`;
  return `
<section class="sec"><div class="row between" style="align-items:end"><div class="stack">${N(8,"Egypt's long weekends calendar")}<h1 class="pg">Your year of days off.</h1><p class="muted" style="max-width:52ch;margin:0">Tap any day. See the holiday, the trips leaving, and the one day worth asking for.</p></div></div>
<div class="calkey" aria-label="Key"><span><i style="background:var(--ink);border-color:var(--ink)"></i>National holiday</span><span><i style="background:var(--fill-2);border-color:var(--fill-2)"></i>Weekend</span><span><span class="ct" style="padding-right:7px">${ORDER.map(w=>sym(w,13)).join('')}<em>Trip</em></span>Hajeela trip, marked with its world</span><span><i style="border:1.5px dashed var(--ink)"></i>Day you need to take off</span></div>
<div class="calpills" role="tablist" aria-label="Month">${CALM.map((m,i)=>`<button class="calpill ${i===mi?'on':''}" role="tab" aria-selected="${i===mi}" data-calmi="${i}">${MN[m.getMonth()]}${m.getMonth()===0?' <small>'+m.getFullYear()+'</small>':''}</button>`).join('')}</div>

<div class="cal"><div style="display:grid;gap:10px;min-width:0">
  ${state.calNote&&mi===calStart()[0]?`<p class="small muted" role="status" style="margin:0">${state.calNote}</p>`:''}<div class="calhead" style="justify-content:flex-end"><button class="btn sm" data-calnext="1">Next long weekend</button></div>
  <div class="calgrid">${DNS.map(x=>`<span class="dow">${x}</span>`).join('')}${cells}</div>
  <p class="mono muted" style="font-size:.68rem;margin:0">Islamic holidays depend on the moon sighting, and some holidays move to Thursday. Dates update when announced.</p>
</div><aside class="calside">${side}</aside></div></section>`};

const FAVX=[
 ['2018','Six of us, a bus we found that morning, and no plan. We got lost twice, found a lake nobody mentioned, and drank tea with a stranger who became Am Fares, our favourite Bedouin friend and part of our family. Every trip since, we kept the best bits.','Am Fares','Our Bedouin friend in Fayoum since 2011. We know his family, he knows ours: he is part of the Hajeela family. Every dune we climb, he showed us first. And nobody leaves his fire without a second cup of tea.'],
 ['2017','The first time we took a group under, half the boat was scared. On the second dive the same people would not come up. That is when we knew.','Captain Hany','Twenty years on this reef. He taught most of our team how to read the water before he let us bring anyone else.'],
 ['2018','The first night we were invited to sit, we did not understand half the words. We understood the welcome. Our name comes from that fire.','Sheikh Salem','He told us what a hajeela is: going out together for the joy of it. He still pours the first glass.'],
 ['2018','Our first climb, we got the timing wrong and reached the top in the dark. We sat close and waited. Nobody has forgotten that hour.','Mousa','A Jebeliya guide who has walked this path since he was a boy. He sets the pace, and he has never left anyone behind.'],
 ['2019','The first time in Siwa, one of us lay back in the lake and went quiet for twenty minutes. We built the whole trip around that silence.','Youssef','Born in Shali. He showed us the lake that is not on the map, on the condition that we keep it slow.'],
 ['2018','The first pizza on board was a joke, made by a crew member with a small oven and a point to prove. It has been on every boat since.','Captain Mido','He still makes the first tray himself, and he still will not share the recipe.'],
 ['2018','On that first Fayoum trip we followed the smell to a clay oven and ate standing up. We have stopped there every single time since.','Om Hassan','She bakes from before sunrise. She counts our group by eye and always makes two extra.'],
 ['2018','Our first night here we forgot half the gear and did not care. Everyone slept outside the tents, just to keep looking up.','Hamada','Our camp host from the start. He taught us to switch the torches off and let our eyes adjust.']];
FAVS.forEach((f,i)=>{f.x=FAVX[i]});
V.favs=()=>{const k=state.favK;return `
<section class="sec"><div class="stack">${N(4,'Hajeela favs')}<h1 class="pg">What we keep going back for.</h1><p class="muted" style="max-width:56ch">Every fav has two things behind it: the first time we found it, and the local who made it what it is. That is why we keep going back, and why we want you there too.</p></div>
<div class="dfil" role="group" aria-label="Kind of fav">${['All','Fav moment','Fav taste','Fav corner','Fav people'].map(x=>`<button class="${k===x?'on':''}" data-favk="${x}" aria-pressed="${k===x}">${x==='All'?'All':x+'s'}</button>`).join('')}</div>
<div class="favE-list">${FAVS.filter(f=>k==='All'||f.k===k).map(f=>`<article class="favE"><div class="favE-l"><span class="mono">${WORLDS[f.w].name} · ${f.k}</span></div>
  <div class="favE-r"><p class="favE-q">${f.t}</p>
   <div class="favE-imgs"><div>${ph('Photo · '+f.t,380)}</div><div>${ph('Photo · '+f.x[2],380)}<p class="favE-cap"><b>${f.x[2]}.</b> ${f.x[3]}</p></div></div>
   <p class="favE-first"><span class="mono muted">First time · ${f.x[0]}</span><br>${f.x[1]}</p></div></article>`).join('')}</div>
<div class="box" style="justify-items:start"><h2 class="hcard">Got a fav of your own?</h2><p class="muted">Share it with us after your trip. The ones that make us want to go back end up here, with your name on them.</p></div></section>`};

const BRING={sea:'Masks, fins, life jackets, towels on board',sand:'Tents, mattresses, blankets, boards',summit:'Guides, camels for bags, hot drinks at the top',snow:'Snow gear, cabins, hot drinks'};
/* ---- packing: rows you tick, things we bring ---- */
const pkRow=(key,x)=>`<button class="pk-row" data-pk="${key}" aria-pressed="false"><span class="pk-dot" aria-hidden="true"></span><span class="pk-t">${x}</span></button>`;
function pkGroup(grp,label,items,keyp,done){return `<div class="pk-grp" data-grp="${grp}"><div class="pk-hd"><span class="pk-lab">${sym(grp,26)}${label}</span><span class="pk-count mono" aria-live="polite"></span></div><span class="pk-bar" aria-hidden="true"><i></i></span>
  <div class="pk-list" role="group" aria-label="${label}">${items.map((x,i)=>pkRow(keyp+i,x)).join('')}</div>
  <div class="pk-done" hidden>${done}</div></div>`}
function packList(w){const we=BRING[w].split(', ').map(x=>x.charAt(0).toUpperCase()+x.slice(1));
  return pkGroup(w,'You bring',PACK[w],w,`<span class="pk-stamp">${sym(w,28)}</span><b>You're packed. Let's go!</b><a href="#trips-${w}" class="bl btn ghost sm" data-go="trips-${w}">See ${WORLDS[w].name.toLowerCase()} trips</a>`)
   +`<div class="pk-we"><div class="pk-hd"><span class="pk-lab">We bring</span><span class="pk-count mono">Already sorted</span></div><ul>${we.map(x=>`<li>${x}</li>`).join('')}</ul></div>`}
function pkSync(){document.querySelectorAll('.pk-grp').forEach(g=>{const rows=[...g.querySelectorAll('.pk-row')];let n=0;
  rows.forEach(r=>{const on=!!state.packed[r.dataset.pk];r.classList.toggle('on',on);r.setAttribute('aria-pressed',on);if(on)n++});
  g.querySelector('.pk-count').textContent=n+' of '+rows.length+' packed';g.style.setProperty('--p',rows.length?n/rows.length:0);
  const dn=g.querySelector('.pk-done'),all=rows.length>0&&n===rows.length;
  if(all&&dn.hidden){dn.hidden=false;dn.classList.remove('pop');void dn.offsetWidth;dn.classList.add('pop')}else if(!all)dn.hidden=true})}
function flt(sel){const el=document.querySelector(sel);if(!el)return;[...el.children].forEach((c,i)=>c.style.setProperty('--d',(Math.min(i,9)*.045).toFixed(3)+'s'));el.classList.remove('flt');void el.offsetWidth;el.classList.add('flt')}
function pkWorld(w){state.readW=w;
  document.querySelectorAll('.pkfil button').forEach(b=>{const on=b.dataset.rw===w;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  document.querySelectorAll('.pk-pane').forEach(p=>p.classList.toggle('on',p.dataset.w===w));
  const r=document.getElementById('pkr');if(r){r.style.setProperty('--wc','var(--c-'+w+')');r.innerHTML=packList(w);pkSync();flt('#pkr .pk-list');flt('#pkr .pk-we ul')}}

V.reads=()=>{const w=state.readW;
const ITEMS=READS.map(r=>({go:'read-'+r.id,t:r.t,tag:r.tag,mins:r.mins,src:r.img})),TAGS=['All',...new Set(ITEMS.map(x=>x.tag))],cur=TAGS.includes(state.readTag)?state.readTag:'All',L=ITEMS.filter(x=>cur==='All'||x.tag===cur);
return `
<section class="sec jr"><div class="stack"><h1 class="pg">Everything to know before you go.</h1></div>
<div class="dbar"><div class="dfil" role="group" aria-label="Category">${TAGS.map(x=>`<button class="${cur===x?'on':''}" data-rtag="${x}" aria-pressed="${cur===x}">${x}</button>`).join('')}</div><span class="mono muted jr-count">${L.length} ${L.length===1?'story':'stories'}</span></div>
<div class="alist jr-list" data-a="0"><div class="al-img" aria-hidden="true">${L.map(x=>`<div class="al-pane">${ph(x.t,420,x.src)}</div>`).join('')}</div><div class="al-rows">${L.map((x,i)=>`<a href="#${x.go}" class="bl al-row col${i===0?' on':''}" data-i="${i}" data-go="${x.go}"><span class="al-t">${x.t}</span><span class="al-c">${x.tag} · ${x.mins} min read</span></a>`).join('')}</div></div></section>
<section class="sec pk" id="rpack" style="scroll-margin-top:90px">
  <div class="stack pk-top"><h2 class="xh2">What goes in the bag?</h2>
    <div class="dfil pkfil" role="group" aria-label="Environment">${Object.keys(WORLDS).map(k=>`<button class="${w===k?'on':''}" data-rw="${k}" aria-pressed="${w===k}">${WORLDS[k].name}</button>`).join('')}</div></div>
  <div class="pk-cols"><div class="pk-img" aria-hidden="true">${Object.keys(WORLDS).map(k=>`<div class="pk-pane${k===w?' on':''}" data-w="${k}">${ph('Photo · the bag, laid out flat · '+WORLDS[k].name,420)}</div>`).join('')}</div>
  <div class="pk-r" id="pkr" style="--wc:var(--c-${w})">${packList(w)}</div></div>
</section>`};

/* ---- the article template: modules that adapt to each story ---- */
const ART={'hajeela-5':{w:'sand',b:[['intro','Hajeela turned 5, so we did what we know best: we went out together. We spent a happy day in Wadi Degla Protectorate, under the cliffs, with our people.'],
  ['img','The whole wadi at last light','/img/journal/hajeela-5/under-the-cliff.webp'],
  ['sec','01','Five years of going together','Five years of trips taken for the joy of it. This one was for us: a day to celebrate, to say thank you, and to enjoy the desert right on Cairo\'s doorstep.'],
  ['gal',[['/img/journal/hajeela-5/hajeela-is-5-cup.webp','Hajeela is 5'],['/img/journal/hajeela-5/sunglasses-selfie.webp','Golden hour selfies'],['/img/journal/hajeela-5/hajeela-on-a-dune.webp','Five friends, five years']]],
  ['sec','02','Welcome, Nadim','The same day, we welcomed Nadim to the Hajeela team. He made pizza for everyone, right there in the wadi, and nobody has stopped talking about it since.'],
  ['img','Pizza after dark','/img/journal/hajeela-5/pizza-after-dark.webp'],
  ['gal',[['/img/journal/hajeela-5/team-at-golden-hour.webp','The team'],['/img/journal/hajeela-5/the-hug.webp','Happy day'],['/img/journal/hajeela-5/three-friends.webp','Under the cliff'],['/img/journal/hajeela-5/from-the-ridge.webp','The view from the ridge']]],
  ['hj','Here\'s to the next five years of going together. Come find your next day out with us.','sand']]},
 'pack-boat':{w:'sea',b:[['intro',"A weekend on a boat is mostly sun, salt and not much space. Pack light, pack smart, and leave the rest on shore."],
  ['sec','01','Pack for the water, not the deck',"Everything you bring will get wet at some point. Soft bags, quick-dry layers and one dry set for the evening beat a big suitcase every time."],
  ['check','Your boat list',PACK.sea],
  ['tip','Sit in the middle of the boat with your eyes on the horizon. It is the calmest seat, and it helps more than any tablet.'],
  ['img','The deck at sunrise, still quiet'],
  ['sec','02','What is already on board',"Masks, fins, life jackets and towels are on us. Bring your own only if you love your own."],
  ['hj',"Bring one thing that makes you laugh. A card game, a speaker, a terrible hat. Boats run on mood.",'sea'],
  ['faq',[['Do I need to swim well?','No. Life jackets are on board and your guide stays close.'],['What if I get seasick?','Tell your host early. Sitting mid-ship and eating lightly helps most people.'],['Can I charge my phone?','There is a power bank on board, but bring your own.']]]]},
 'first-dive':{w:'sea',b:[['intro',"Nothing about your first dive needs to be a surprise. Here is the whole thing, in the order it happens."],
  ['steps','The day, step by step',[['Meet your instructor','You sign a short form, try on the gear and ask every question you have. Nobody is rushing.'],['Practise in shallow water','Breathing, clearing the mask, giving a thumbs up. Knee-deep, standing up.'],['Go down, slowly','Your instructor is within arm’s reach. You sink a little at a time, and you equalise as you go.'],['Look around','This is the bit people remember. Fish, light, quiet. Twenty minutes feels like five.'],['Come up and talk about it','Tea on deck. Everyone talks at once.']]],
  ['fact','5 m',"The deepest point of a first dive with us. Close enough to see the surface the whole time."],
  ['quote',"The first time under, you’re thinking about your breathing. The second time, you look around.",'Captain Hany'],
  ['tip','Breathe slower than feels natural. Long in, longer out. It keeps you calm and makes your air last.'],
  ['faq',[['Do I need to know how to swim?','You should be comfortable in water. You do not need to be fast.'],['Is it safe?','Instructors carry the safety plan, the gear is checked daily and groups are small.'],['What if I panic?','Give the signal. Your instructor brings you up, and you can try again or sit it out.']]]]},
 'desert-night':{w:'sand',b:[['intro',"The desert drops fast after sunset. A hot afternoon and a cold night live in the same day."],
  ['fact','18°',"Typical drop between a desert afternoon and the middle of the night. More if the sky is clear."],
  ['check','The desert night list',PACK.sand],
  ['img','Camp after dark: one fire, endless sky'],
  ['sec','01','Layers beat one big coat',"Three thin layers you can add or drop are warmer and easier than one heavy jacket. Wool or fleece next to the skin, a windproof on top."],
  ['hj',"Bring one more layer than you think. We have blankets and a fire, but nobody ever said no to a spare hat.",'sand'],
  ['faq',[['Do you provide sleeping bags?','Tents, mattresses and blankets are on us. A warm sleeping bag is worth bringing.'],['Is there a toilet?','Yes, a simple one at camp. We will show you where.']]]]},
 'pocket-money':{w:'sand',b:[['intro',"Everything important is included. Pocket money is for the small things: a tea, a souvenir, a tip."],
  ['sec','01','Day trips',"Bring 300 to 500 EGP. A drink, something sweet and a little extra. Most people spend less than they bring."],
  ['sec','02','Overnight trips',"Bring 500 to 800 EGP. Extra drinks, a handmade thing from a host, and tips for guides."],
  ['fact','Cash',"Most places off the main road do not take cards. Small notes are easier than large ones."],
  ['tip','Keep your cash in two places. A little in your pocket, the rest zipped inside your bag.'],
  ['sec','03','Tipping',"Entirely optional. Many groups pool a tip for the guide at the end, and your host will mention it."],
  ['hj',"Not sure what a place costs? Ask your host in the group chat before you go. They will tell you honestly.",'sand'],
  ['faq',[['Are meals included?','As listed on each trip. Your trip page says exactly what is covered.'],['How do I pay?','Our team arranges payment with you once your places are confirmed. On the day, bring some cash.']]]]},
 'going-solo':{w:'sand',b:[['intro',"Most of our travellers come on their own. You will not be the only one, and you will not be alone for long."],
  ['sec','01','Before you go',"Your trip has its own group chat. Say hello, see who is coming, and ask your host anything. By the time you leave, a few faces will already feel familiar."],
  ['quote',"Come hungry, come curious, and come as you are.",'Am Fares, host in Fayoum'],
  ['sec','02','The first hour',"Your host introduces everyone, in small groups and with easy questions. Nobody is put on the spot. Within an hour most people are already sharing snacks."],
  ['tip','Sit next to someone new on the bus. It is the easiest conversation you will have all week.'],
  ['hj',"Coming alone and nervous? Tell your host. They will make sure you are never left standing at the edge of the group.",'sand'],
  ['faq',[['Will I be the only solo traveller?','Almost never. Usually a third of the group arrives alone.'],['Can I have a room to myself?','On overnight trips you can request a private room for an extra fee.']]]]},
 'parents':{w:'summit',b:[['intro',"Parents ask good questions. Here is what we tell them, so you can tell them too."],
  ['sec','01','Who is hosting',"A named host who travels with the group the whole way. They know the place, the route and the people, and they are on the other end of the phone."],
  ['sec','02','Where you will sleep',"Overnight trips use tents, cabins or guesthouses that we know. Rooms and bedding are listed on every trip page."],
  ['sec','03','The safety plan',"First-aid trained hosts, small groups, check-ins during the day and a plan for bad weather. We share the full plan with any parent who asks."],
  ['hj',"We are happy to talk to your family before you book. Just send us their number and a good time to call.",'summit'],
  ['faq',[['Can my parents call the host?','Yes. We share the host’s contact details before the trip.'],['What if the weather turns?','We change the plan, not the safety. Your host decides on the day.']]]]},
 'hosts':{w:'sand',b:[['intro',"We do not just go to the desert. We go with the families who live in it."],
  ['quote',"A fire, sweet tea and stories told in a dialect older than the road in. That is how every trip starts.",'Sheikh Salem'],
  ['sec','01','Fayoum',"Potters, farmers and a bakery that has not changed in forty years. You eat what they eat, in their courtyard."],
  ['img','Tea around the fire with our hosts'],
  ['sec','02','Siwa',"Salt lakes, palm gardens and a town of mud-brick houses. Your host grew up here and still lives here."],
  ['sec','03','Sinai',"Bedouin guides who have walked these mountains since they were children. They carry the water, the tea and the stories."],
  ['fact','2018',"The year our first Bedouin host family joined Hajeela. It is where our name comes from."],
  ['hj',"Every host trip pays the host family directly. It is part of why they keep inviting us back.",'sand']]}
};
function artMods(id,r){const A=ART[id]||{w:'sand',b:[['intro',r.s],['sec','01','What you need to know',"Placeholder: the story goes here, in a short, friendly voice."],['tip','Placeholder tip: one small thing that makes a big difference.'],['faq',[['A question people often ask?','A short, honest answer.']]]]};
 return A}
function artBlock(b,id,i,w){switch(b[0]){
 case 'intro':return `<div class="ab"><p class="art-lead">${b[1]}</p></div>`;
 case 'sec':return `<div class="ab ab-sec"><span class="mono art-n">${b[1]}</span><div class="stack"><h2>${b[2]}</h2><p>${b[3]}</p></div></div>`;
 case 'tip':return `<div class="ab ab-tip"><span class="mono">Tip</span><p>${b[1]}</p></div>`;
 case 'check':return `<div class="ab">${pkGroup('a-'+id+i,b[1],b[2],'a:'+id+i+':',`<span class="pk-stamp">${sym(w,28)}</span><b>You're packed. Let's go!</b>`)}</div>`;
 case 'steps':return `<div class="ab ab-steps"><div class="stack"><span class="mono">Step by step</span><h2>${b[1]}</h2></div><ol>${b[2].map((x,k)=>`<li><span class="mono art-n">${String(k+1).padStart(2,'0')}</span><div class="stack"><h3>${x[0]}</h3><p>${x[1]}</p></div></li>`).join('')}</ol></div>`;
 case 'gal':return `<div class="ab ab-wide"><div class="art-gal">${b[1].map(x=>`<figure>${ph('Photo · '+x[1],200,x[0])}${pcapT(x[1],w)}</figure>`).join('')}</div></div>`;
 case 'img':return `<div class="ab ab-wide"><figure class="art-img mo-keep" style="position:relative;margin:0">${ph('Photo · '+b[1],380,b[2])}${pcapT(b[1],w)}</figure></div>`;
 case 'quote':return `<div class="ab ab-wide ab-quote"><p class="art-q">“${b[1]}”</p><span class="mono">${b[2]}</span></div>`;
 case 'fact':return `<div class="ab ab-fact"><span class="art-big">${b[1]}</span><p>${b[2]}</p></div>`;
 case 'hj':return `<div class="ab ab-hj"><span class="pk-stamp">${sym(w,30)}</span><div class="stack"><span class="mono">A Hajeela note</span><p>${b[1]}</p><a href="#trips-${b[2]}" class="bl btn ghost sm" data-go="trips-${b[2]}">See ${WORLDS[b[2]].name.toLowerCase()} trips</a></div></div>`;
 case 'faq':return `<div class="ab ab-faq"><div class="stack"><span class="mono">Good to know</span><h2>Questions we get asked</h2></div>${b[1].map(x=>`<details><summary><span>${x[0]}</span><i aria-hidden="true"></i></summary><p>${x[1]}</p></details>`).join('')}</div>`;
 default:return ''}}
V.read=(id)=>{const r=READS.find(x=>x.id===id)||READS[0],A=artMods(r.id,r),rel=READS.filter(x=>x.id!==r.id).slice(0,3);return `
<section class="sec art"><div class="art-top"><a href="#reads" class="bl btn ghost sm" data-go="reads">${ARW('w')} Travel journal</a></div>
<header class="art-head"><div class="stack"><span class="eyebrow">${r.tag}</span><h1 class="pg art-h1">${r.t}</h1><span class="mono muted">${r.mins} min read · by the Hajeela team</span></div>
<div class="art-hero mo-keep">${ph(r.img?r.t:'Header illustration',420,r.img)}</div></header>
<div class="art-body">${A.b.map((b,i)=>artBlock(b,r.id,i,A.w)).join('')}</div>
<div class="art-rel"><div class="stack"><span class="mono">Keep reading</span><h2>More from the journal</h2></div><div class="rel-grid">${rel.map(x=>`${jCard({go:'read-'+x.id,t:x.t,tag:x.tag,mins:x.mins,src:x.img})}`).join('')}</div></div>
</section>`};

V.app=()=>`<section class="as">
  <div class="as-in">
    <span class="as-tag">The Hajeela app</span>
    <h1 class="pg">Coming soon.</h1>
    <p class="as-lead">Your trip chat, the day's plan, your badges and every photo from the trip, in one place. We're putting the last pieces together.</p>
    <form class="as-form" data-soon-form="1" novalidate><label for="soonEmail" class="as-lab">Email</label><input id="soonEmail" name="soonEmail" type="email" spellcheck="false" autocapitalize="off" placeholder="name@example.com" autocomplete="email" required aria-describedby="soonEmail-e" aria-required="true"><button class="btn solid" type="submit">Tell me when it's ready</button></form>
    <span class="ferr" id="soonEmail-e" role="alert" hidden></span>
    <p class="as-ok" id="soonOk" hidden>Thanks. We'll email you the day it's out.</p>
    <div id="soonFail"></div>
    <p class="as-alt">Until then, book on the site or message us on WhatsApp: <a href="https://wa.me/201277113337">+20 127 711 3337</a></p>
    <div class="row"><a href="#trips" class="bl btn" data-go="trips">See upcoming trips</a></div>
  </div>
</section>`;
V['app-preview']=()=>{const mock=(t,c)=>`<div class="mock ${c||''}" aria-hidden="true"><i class="notch"></i>${ph(t,200)}<div class="lines"><i></i><i style="width:70%"></i></div></div>`;
const feat=[['Meet your people before you go','Every trip has its own group chat, opened when you book.',['Say hello in the trip chat','See who is coming','Ask your host anything'],'Trip chat'],['Everything for the day','The practical bits, in one place, the night before and on the day.',['Bus and pickup point','The packing list for your trip','Your host, one tap away','Changes shown the moment they happen'],'Trip day'],['Collect as you go','Every trip adds to your path.',['Win your environment’s badge','Level up with every trip','5% off when you get all five quiz answers'],'Badges and levels'],['Keep the memories','The trip ends. The photos do not.',['One album for every trip','Everyone’s photos in one place','Save the best, share with friends'],'Shared album']];
const strip=[['Discover','Find the trip that fits your mood.'],['Request','Pick a date and send a request. We take it from there.'],['Meet','Join your group chat.'],['Get ready','Packing list and pickup point.'],['Go','Your host and the plan, live.'],['Collect','Badges, levels, 5% off.'],['Remember','Your trip album.']];
return `<section class="sec ahero">
  <div class="stack ahero-t">${N(1,'The QR code is the way in; the app is coming soon')}<h1>Everything for the trip, in your pocket.</h1>
    <p class="lead muted">The website books your seat. The app is where your group, your day and your memories live.</p>
    <div class="ahero-go"><div class="appqr sm">${qr(11)}</div><div class="stores"><button class="btn lg" disabled>App Store</button><button class="btn lg" disabled>Google Play</button></div><div class="stack" style="gap:8px"><span class="soon lg" role="status">Coming soon</span><span class="small muted">Free on iPhone and Android.</span></div></div></div>
  <div class="ahero-m">${mock('Trip chat','m1')}${mock('Your day','m2')}</div>
</section>
<section class="sec"><div class="stack"><h2>Your trip, end to end.</h2></div>
<div class="astrip" role="list">${strip.map((x,i)=>`<div class="astep" role="listitem"><span class="mono muted">0${i+1}</span>${ph('',120)}<b>${x[0]}</b><span class="muted small">${x[1]}</span></div>`).join('')}</div></section>
${feat.map((f,i)=>`<section class="sec afeat ${i%2?'rev':''}"><div class="stack afeat-t"><h2>${f[0]}</h2><p class="muted">${f[1]}</p><ul class="ticks">${f[2].map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="afeat-m">${mock(f[3],'m1')}</div></section>`).join('')}
<section class="sec"><div class="anums"><div><b>4</b><span>environments</span></div><div><b>${TRIPS.length}</b><span>trips this season</span></div><div><b>5</b><span>questions to unlock a badge</span></div><div><b>1</b><span>group chat for every trip</span></div></div></section>
<section class="sec"><div class="stack"><h2>Start in three steps.</h2></div>
<div class="grid g3">${[['1','Get the app','Free on iPhone and Android.'],['2','Join a trip','Book on the website. Your seat appears in the app.'],['3','Meet your group','Sign in with your booking email and say hello.']].map(x=>`<div class="box"><span class="mono muted">0${x[0]}</span><h4>${x[1]}</h4><p class="muted small">${x[2]}</p></div>`).join('')}</div></section>
<section class="sec" style="justify-items:center;text-align:center"><div class="appqr sm">${qr(11)}</div><div class="stores"><button class="btn lg" disabled>App Store</button><button class="btn lg" disabled>Google Play</button></div><h2>Scan it when it lands.</h2><span class="soon lg" role="status">Coming soon</span></section>`};

/* ---------- Prototype pages: flows + sitemap ---------- */
V.flows=()=>{const r=state.rules;const rl=k=>RULES[k].opts.find(o=>o[0]===r[k])[1];return `
<section class="sec"><div class="stack"><h1 class="pg">Hajeela booking system</h1><p class="muted">Two paths from one discovery layer, ending in one shared experience. Click any step to open it in the wireframe.</p></div>
<div class="lanes">
  <div class="lane" style="border-style:dashed"><span class="eyebrow">Discover Hajeela</span><div class="lane-steps">${[['Homepage','home'],['Explore','explore'],['Destinations','destinations'],['Experiences','experiences'],['All trips','trips']].map(x=>`<a href="#${x[1]}" class="bl stepbox" data-go="${x[1]}"><b>${x[0]}</b></a>`).join('')}</div></div>
  <div class="grid g2">
    <div class="lane"><span class="eyebrow">Path 01 · Book a trip · ready-made</span><div class="lane-steps" style="flex-direction:column">${[['1','Choose a trip','Trip detail page','trip-ras-mohamed'],['2','Select departure','Date + number of travellers; full dates disabled','book-ras-mohamed'],['3','Traveller details','Lead traveller + each participant, one step, no account',''],['4','Booking summary','Itemised price, payment terms, cancellation policy',''],['5','Pay online','Full or deposit · '+rl('pay'),''],['6','Confirmation','Reference, status, next steps, email + WhatsApp','']].map(x=>`<a href="#${x[3]}" class="bl stepbox" ${x[3]?`data-go="${x[3]}"`:'data-book="ras-mohamed"'}><span class="k">${x[0]}</span><b>${x[1]}</b><span class="muted">${x[2]}</span></a>`).join('')}
      <div class="stepbox decide"><span class="k">Branch · ${rl('avail')}</span><b>Request-to-book trips</b><span class="muted">Summary → Send request → Pending · awaiting approval → payment link → Confirmed</span></div></div></div>
    <div class="lane"><span class="eyebrow">Path 02 · Create your trip · private & custom</span><div class="lane-steps" style="flex-direction:column">${[['1','Choose experience type','Friends, private, family, celebration, honeymoon, different','create'],['2','Share preferences','Where, what, when, who, budget, special requirements','create-form'],['3','Submit enquiry','Contact details + what happens next','create-form'],['4','Discuss proposal',rl('prop'),'proposal'],['5','Approve details','Options, changes, approve','proposal'],['6','Pay and confirm','Same checkout components as Path 01','proposal']].map(x=>`<a href="#${x[3]}" class="bl stepbox" data-go="${x[3]}"><span class="k">${x[0]}</span><b>${x[1]}</b><span class="muted">${x[2]}</span></a>`).join('')}</div></div>
  </div>
  <div class="shared"><span class="eyebrow" style="color:inherit;opacity:.8">Your Hajeela experience · shared by both paths</span><div class="lane-steps">${['Confirmation','Preparation','Trip','Memories','Return'].map(x=>`<span>${x}</span>`).join('')}</div><span class="small" style="opacity:.85">Guest booking + Manage your booking now. The app takes over in Release 3.</span></div>
</div></section>
<section class="sec"><div class="stack"><h2>What the customer sees at each state</h2></div><div><a href="#states" class="bl btn sm" data-go="states">Open the full state library</a></div>
<div class="tbl"><table class="t"><thead><tr><th>State</th><th>Meaning</th><th>What the page says</th></tr></thead><tbody>${[['neutral','Pending','Submitted, not yet confirmed',"We've got your request. We'll confirm within 24 hours. Nothing charged."],['warn','Awaiting payment','Payment not complete',"We're waiting for your bank. Your places are held for 30 minutes."],['ok','Confirmed','Booking and payment conditions met',"You're going. Here's your reference and what happens next."],['bad','Payment failed','Payment needs to be retried',"Your payment didn't go through, and you haven't been charged."],['bad','Cancelled','Booking cancelled','This booking is cancelled. Any refund follows the policy.'],['neutral','Refunded','Refund processed','Your refund of X EGP is on its way. It can take 5 to 10 working days.']].map(x=>`<tr><td><span class="status ${x[0]}">${x[1]}</span></td><td>${x[2]}</td><td class="muted">${x[3]}</td></tr>`).join('')}</tbody></table></div>
<p class="muted small">Also handled: a search or filter with no matching trips (shows the closest trips, a short form, a person to talk to, and later an AI chat; <button class="btn ghost sm" data-nodemo="1">see it</button>), fully booked departures (waitlist), duplicate submissions (no second charge, shows the existing reference), changes to traveller details and cancellation requests (from Manage your booking), and bookings that need manual review.</p></section>
<section class="sec"><div class="stack"><h2>Current settings in this prototype</h2><p class="muted">Change them in "Booking rules" at the top. The whole wireframe updates.</p></div>
<div class="grid g4">${Object.keys(RULES).map(k=>`<div class="box"><span class="eyebrow">${RULES[k].label}</span><b>${rl(k)}</b></div>`).join('')}</div></section>
<section class="sec"><div class="stack"><h2>Build in three steps</h2></div>
<div class="tbl"><table class="t"><thead><tr><th>Release</th><th>Scope</th></tr></thead><tbody><tr><td><b>Launch: Essential</b></td><td>Homepage, trip catalogue, trip details, destination and experience pages, guest booking, payment, custom enquiry, corporate enquiry, FAQs and CMS</td></tr><tr><td><b>Release 2: Experience</b></td><td>Interactive destination map, stories, reviews, saved trips, richer editorial and personalisation. (Trivia, mood test and long weekends could sit here.)</td></tr><tr><td><b>Release 3: Connected</b></td><td>App integration, loyalty, digital passport, trip memories, referrals and community</td></tr></tbody></table></div></section>`};

V.states=()=>{const S=[
 ['neutral','Pending',"Your request is with Hajeela. It isn't confirmed yet. We'll update you once we've checked availability, usually within 24 hours. Nothing has been charged.",'Explore other trips','trips'],
 ['warn','Awaiting payment',"Your payment isn't complete. Pick up where you left off. Your places are held for a short time, as set by the policy.",'Continue payment','book-ras-mohamed'],
 ['ok','Confirmed',"You're going. Your booking and payment are complete. Check your email for what happens next.",'View confirmation','manage'],
 ['bad','Payment failed',"Your payment didn't go through, and you haven't been charged. Try again. Your traveller details are saved.",'Retry payment','book-ras-mohamed'],
 ['bad','Cancelled','This booking has been cancelled. Any refund, and when it arrives, follows the cancellation policy.','Explore trips','trips'],
 ['neutral','Refunded','Your refund has been sent. We show the amount, the currency and the status from the payment provider.','Explore trips','trips'],
 ['warn','Fully booked departure',"This date is full. Choose another date, join the waitlist, or ask us about alternatives.",'Choose another departure','trip-ras-mohamed'],
 ['warn','Duplicate submission',"We already have this booking and it's being processed. You don't need to book again, and you won't be charged twice.",'Review booking summary','manage'],
 ['neutral','Change or cancellation request',"A request isn't a change yet. Hajeela confirms the outcome. Cancellation and refund are shown as separate statuses.",'Review traveller details','manage']];
 return `<section class="sec"><div class="stack"><h1 class="pg">Clear status. A clear next step.</h1><p class="muted" style="max-width:66ch">These are alternative states, not one booking's history. A submitted request is never labelled as confirmed.</p></div>
 <div class="grid g3">${S.map((x,i)=>`<div class="box" style="background:var(--soft);padding:22px;gap:14px;grid-template-rows:auto auto 1fr auto"><span class="eyebrow">Status / ${String(i+1).padStart(2,'0')}</span><div class="stack" style="gap:8px"><h3 style="font-size:1.25rem;font-weight:500">${x[1]}</h3><span class="status ${x[0]}">${x[1]}</span></div><p class="small">${x[2]}</p><a href="#${x[4]}" class="bl btn sm" style="justify-content:flex-start;background:var(--site)" data-go="${x[4]}">${x[3]}</a></div>`).join('')}</div>
 <p class="small muted">Guest access: a secure link in the confirmation email. No forced account creation. The same trip and booking records carry over to the app later.</p></section>`};

V.sitemap=()=>{const tree=[
 ['Home','Inspiration · discovery · conversion',[['Home','home']]],
 ['01 Explore','',[['All trips','trips'],['Upcoming trips','trips'],['Destinations','destinations'],['Experiences','experiences'],['Trip types','kinds'],['Trip detail','trip-ras-mohamed'],['Search results','trips'],['Long weekends','weekends'],['Find your travel match','match'],['World quiz','play-sea']]],
 ['02 Create','',[['Custom experiences','create'],['Private trips','create'],['Friends & groups','create'],['Special occasions','create'],['Planning form','create-form'],['Proposal','proposal']]],
 ['03 Groups','',[['Corporate experiences','groups'],['University trips','groups'],['Student groups','groups'],['Team building','groups'],['Group enquiry','groups']]],
 ['04 Our World','',[['About Hajeela','world'],['Our philosophy','world'],['Our people','world'],['Travel journal','reads'],['Hajeela favs','favs']]],
 ['05 Help & support','',[['Manage your booking','manage'],['FAQs','help'],['Contact us','help'],['Booking process','help'],['Payment information','help'],['Cancellation policy','help'],['Terms & privacy','help']]],
 ['Booking flow','Transactional',[['Select departure','book-ras-mohamed'],['Traveller details','book-ras-mohamed'],['Booking summary','book-ras-mohamed'],['Payment','book-ras-mohamed'],['Confirmation','book-ras-mohamed']]]];
 const ideas=[[1,'App QR code','Home, booking confirmation, app page','app'],[2,'Discover, book, pay, download the app','Path 01 checkout','book-ras-mohamed'],[3,'Level system + 4 logos','Home chooser, listing filters, trip page','trips'],[4,'Hajeela favs','Our World','favs'],[5,'Customise your own trip','Path 02: Create','create'],[6,'About + founders','Our World','world'],[7,'Destination details','Trip detail','trip-ras-mohamed'],[8,'Long weekends','Explore, Create form','weekends'],[9,'Mood test','Explore','match'],[10,'Community in the app (was: who is travelling)','Trip detail, confirmation','trip-siwa'],[11,'Reason first','Create, step 1','create-form'],[12,'Reads','Travel journal','reads']];
 const tpl=[['Homepage','Home'],['Listing','All trips, upcoming, search results'],['Destination','Siwa, Dahab, Fayoum…'],['Experience category','Diving, camping, hiking…'],['Trip detail','Every trip'],['Custom experience','Create landing'],['B2B landing','Groups'],['Editorial','About, stories, careers'],['Form','Planning form, group enquiry'],['Transactional','Checkout, payment, confirmation, proposal'],['Support','FAQs, policies, contact, manage booking']];
 return `<section class="sec"><div class="stack"><h1 class="pg">Sitemap</h1><p class="muted">Main navigation: Explore · Create · Our World · Get the app · Upcoming trips. Discover yourself lives in Explore, Groups in Create. Contact and FAQs live in the footer and Help.</p></div>
 <div class="grid g3">${tree.map(s=>`<div class="box"><h3>${s[0]}</h3>${s[1]?`<span class="mono muted">${s[1]}</span>`:''}<div class="stack" style="gap:4px">${s[2].map(p=>`<a href="#${p[1]}" class="bl btn ghost sm" style="justify-content:flex-start" data-go="${p[1]}">${p[0]}</a>`).join('')}</div></div>`).join('')}</div></section>
 <section class="sec"><div class="stack"><h2>11 reusable templates</h2><p class="muted small">So Hajeela can add a destination or trip in the CMS without a redesign.</p></div><div class="tbl"><table class="t"><thead><tr><th>Template</th><th>Pages using it</th></tr></thead><tbody>${tpl.map(x=>`<tr><td><b>${x[0]}</b></td><td class="muted">${x[1]}</td></tr>`).join('')}</tbody></table></div></section>
 <section class="sec"><div class="stack"><h2>Where each one lives now</h2></div><div class="tbl"><table class="t"><thead><tr><th>#</th><th>Idea</th><th>Where</th><th></th></tr></thead><tbody>${ideas.map(r=>`<tr><td><span class="n" style="display:inline-flex"><b>${r[0]}</b></span></td><td><b>${r[1]}</b></td><td class="muted">${r[2]}</td><td><a href="#${r[3]}" class="bl btn sm" data-go="${r[3]}">Open</a></td></tr>`).join('')}</tbody></table></div></section>`};

const MADE=[
 {id:'bachelorette',t:'A bachelorette on a private boat, Hurghada',kicker:'Celebration · Bachelorette',facts:['14 friends','3 days','March','Hurghada','Planned in 9 days'],
  msg:'My sister gets married in April. We are 14 girls, we want the sea, one big night, and she must not find out. Can you help?',from:'Mariam’s sister, on WhatsApp',
  plan:'celebration',occ:'Bachelorette',w:'sea',acts:['boat','snorkelling','party','surprise'],n:14,budget:7500,
  road:[['Day 1','The idea arrives','One WhatsApp message, late at night.','We replied the next morning with three questions: the dates, the budget, and what the bride loves.'],
   ['Day 2','A quick call','Twenty minutes with the sister. A secret group chat without the bride.','We checked boats, a house by the water, and who in the group does not swim.'],
   ['Day 4','The proposal','They opened one link with the plan, the price per person and two options for the big night.','We held a private boat and the house for a week so nothing slipped away.'],
   ['Day 6','Shaping it','They asked for a vegetarian menu and a later start on the last day.','We swapped the dinner, moved the transfer, and added the surprise cake on the island.'],
   ['Day 9','Approved and paid','One person approved. Everyone paid their own share from a link.','We confirmed the crew, the captain and the photographer.'],
   ['One week before','Getting ready','A packing list and a playlist request landed in the group chat.','We briefed the guide on the surprise and shared who to call on the day.'],
   ['The trip','Three days by the sea','They showed up. That was it.','A guide, a photographer and a plan B for wind, all quietly in the background.'],
   ['After','The memories','A film and a shared album, a week later.','We sent the album and a note for the bride.']],
  days:[['Day one','Arrive, settle in, sunset on the roof'],['Day two','Private boat, two reefs, cake on the island, the big night'],['Day three','Slow breakfast, last swim, home']],
  mems:[['The cake on the island','big'],['Fourteen girls, one boat',''],['First jump','tall'],['The roof at sunset',''],['Her face when she found out','wide'],['Last swim','']],
  quote:'She still has no idea how long we were planning it.',qby:'Mariam’s sister'},
 {id:'family',t:'A family weekend in Siwa',kicker:'Family trip',facts:['3 generations','9 people','2 nights','October','Siwa'],
  msg:'We are nine, from my mother who is 71 to my nephew who is 6. We want Siwa without anyone being exhausted.',from:'Omar, through the planning form',
  plan:'family',occ:null,w:'sand',acts:['stargazing','culture','camping'],n:9,budget:6000,
  road:[['Day 1','The idea arrives','The planning form, filled in over a coffee.','We read it and noted two things: easy pace, and rooms close together.'],
   ['Day 2','A quick message','A few questions on WhatsApp about walking and food.','We checked ground-floor rooms and a driver who is good with children.'],
   ['Day 3','The proposal','One link with a gentle plan and the price for the family.','We held four rooms around one courtyard.'],
   ['Day 5','Shaping it','They asked for a free afternoon and an early dinner for the youngest.','We moved the salt lake to the morning and kept the dunes short.'],
   ['Day 6','Approved and paid','One payment for the whole family.','We confirmed the rooms, the driver and the guide.'],
   ['One week before','Getting ready','A short list of what to pack for every age.','We shared the plan hour by hour, with the rest times marked.'],
   ['The trip','Two slow days','Everyone at their own pace, together for meals.','A second car on standby in case someone wanted to head back early.'],
   ['After','The memories','An album for the family group.','We sent the photos and the recipe for the date dessert they loved.']],
  days:[['Day one','Arrive, lunch in the courtyard, sunset at the lake'],['Day two','Floating in the salt lake, a nap, a short dune ride, stars'],['Day three','Old town walk, dates to take home']],
  mems:[['Three generations, one table','big'],['Floating, not trying',''],['First time on a dune','tall'],['Tea at sunset',''],['The courtyard at night','wide'],['Dates for the road','']],
  quote:'My mother did every single thing, and nobody had to carry anybody.',qby:'Omar'},
 {id:'birthday',t:'A 30th birthday under the stars, White Desert',kicker:'Celebration · Birthday',facts:['12 friends','1 night','December','White Desert','Planned in 6 days'],
  msg:'I am turning 30 and I do not want a restaurant. I want a fire, my friends, and a sky full of stars.',from:'Nour, through the planning form',
  plan:'celebration',occ:'Birthday',w:'sand',acts:['camping','stargazing','surprise'],n:12,budget:4500,
  road:[['Day 1','The idea arrives','Three lines in the planning form.','We answered with two dates that had no moon, for the best sky.'],
   ['Day 2','A quick call','Ten minutes about food, music and who has never camped.','We planned proper beds and warm layers for the first-timers.'],
   ['Day 3','The proposal','One link, one price per person, one optional extra.','We held the cars, the camp crew and a cook.'],
   ['Day 4','Shaping it','A friend secretly asked for a film of birthday messages.','We arranged a screen on the side of a car, after dinner.'],
   ['Day 6','Approved and paid','Everyone paid their own share from a link.','We confirmed the route and the camp spot.'],
   ['One week before','Getting ready','A packing list: it gets cold at night.','We checked the weather and the sky, and told the group what to expect.'],
   ['The trip','One night out there','They drove in at sunset and stayed up late.','Dinner, the fire, the film, and a guide who knows the stars by name.'],
   ['After','The memories','Photos of the camp, and one of the whole sky.','We sent the album and the star photo, printed.']],
  days:[['Afternoon','Drive in, the chalk rocks at golden hour'],['Night','Dinner by the fire, the surprise film, the stars'],['Morning','Sunrise tea, a slow drive home']],
  mems:[['The whole camp looking up','big'],['Candles in the sand',''],['The film on the side of the car','tall'],['Tea at sunrise',''],['Thirty, out here','wide'],['The drive in','']],
  quote:'Best birthday I have had. Nobody looked at their phone.',qby:'Nour'}
];
/* Trips we've created: real Hajeela trips with real photos (Hania, 8 Dec 2026). Copy stays to what the photos show.
   pos = where the important subject sits in each photo, so every crop keeps it. */
const CR_=(slug,n)=>Array.from({length:n},(_,k)=>`/img/created/${slug}/${String(k+1).padStart(2,'0')}.webp`);
const CREATED=[
 {id:'alps',t:'The Alps, in good company.',kicker:'Friends trip · Switzerland & Austria',w:'snow',plan:'friends',occ:null,facts:['Friends','Switzerland & Austria','Winter'],
  desc:'A group of friends and two countries in winter. Old towns lit up at night, still lakes, and long walks with good company.',
  imgs:CR_('alps',6),pos:['50% 70%','50% 60%','50% 50%','50% 60%','50% 50%','50% 60%'],alt:['Friends walking a lit-up old-town street at night','An old town street with a painted red building','The old town on the river','Inside a baroque church','A quiet lake in winter','A lake under a grey winter sky']},
 {id:'greece',t:'A little Greek island magic.',kicker:'Friends trip · Greece',w:'sea',plan:'friends',occ:null,facts:['Friends','Greece','Summer'],
  desc:'Friends, islands and long golden evenings by the water, with one very loud night out.',
  imgs:CR_('greece',7),pos:['50% 40%','50% 55%','50% 50%','50% 50%','50% 60%','50% 55%','50% 60%'],alt:['The group together in the sun','Arriving on Ios island','"I love Ios" painted on the street','A big concert in a stadium','Sunset over the harbour','Sunset in a road mirror by the sea','A quiet beach']},
 {id:'fayoum-bachelorette',t:'One for the memories.',kicker:'Bachelorette · Fayoum',w:'sand',plan:'celebration',occ:'Bachelorette',facts:['Bachelorette','Fayoum'],
  desc:'A bachelorette in Fayoum, planned around the bride and her friends.',
  imgs:['/img/trips/fayoum-getaway/sunset-dinner-path.webp'],pos:['50% 60%'],alt:['A lit path to dinner in the Fayoum desert at sunset'],photosSoon:true},
 {id:'lebanon',t:'Lebanon, discovered together.',kicker:'Friends trip · Lebanon',w:'snow',plan:'friends',occ:null,facts:['Friends','Lebanon','Winter'],
  desc:'Snow in the mountains, long tables of Lebanese food and the sea in Beirut, all in one trip.',
  imgs:CR_('lebanon',7),pos:['50% 45%','50% 40%','50% 55%','50% 70%','50% 50%','50% 55%','50% 60%'],alt:['The group laughing in the snow','Friends on a mountain terrace','A snowmobile ride','People out on the snowy slopes','A table full of Lebanese dishes','The cliffs by the sea in Beirut','Walking a Beirut street']},
 {id:'st-catherine',t:'Up before the sun, together.',kicker:'St. Catherine',w:'summit',plan:'friends',occ:null,facts:['A group trip','St. Catherine','Sinai'],
  desc:'Sunrise over the Sinai peaks, quiet golden rocks and the old monastery, shared with the people next to you.',
  imgs:[5,2,3,4,6,7].map(n=>'/img/created/st-catherine/0'+n+'.webp'),pos:['50% 50%','50% 55%','50% 55%','50% 60%','50% 50%','50% 60%'],alt:['Watching the sunrise from the summit','The group at the top','Sunrise over the Sinai mountains','Exploring golden rocks','Walking through a narrow canyon','St Catherine\'s Monastery','Quad bikes in the desert']}
];
const crImg=(c,k,cls)=>`<picture>${AV(c.imgs[k])}<img class="${cls||''}" src="${c.imgs[k]}"${SS(c.imgs[k])} alt="${esc(c.alt[k]||c.t)}" loading="lazy" decoding="async" style="object-position:${c.pos[k]||'50% 50%'}"></picture>`;
function createdCard(c){return `<a href="#made-${c.id}" class="bl crc" data-go="made-${c.id}" aria-label="${esc(c.t)}"><span class="crc-img">${crImg(c,0)}<span class="crc-w">${sym(c.w,22)}<span>${esc(c.kicker)}</span></span></span><span class="crc-t">${esc(c.t)}</span><span class="crc-d">${esc(c.desc)}</span><span class="crc-go">See the trip ${ARW('e')}</span></a>`}
function createdPage(c){const more=CREATED.filter(x=>x.id!==c.id);
  return `<section class="sec" style="padding-top:28px"><div class="row"><a href="#create" class="bl chip" data-go="create" data-after="made">${ARW('w')} Trips we've created</a></div>
  <div class="crp-hero"><div class="stack" style="gap:14px"><div class="row" style="gap:10px">${sym(c.w,30)}<span class="eyebrow">${esc(c.kicker)}</span></div><h1 class="pg">${esc(c.t)}</h1><p class="lead" style="margin:0;max-width:46ch">${esc(c.desc)}</p><div class="facts">${c.facts.map(f=>`<span>${esc(f)}</span>`).join('')}</div>
    <div class="row"><button class="btn solid" data-madeuse="${c.id}">Plan something like this</button><a href="#create-form" class="bl btn" data-go="create-form">Start from a blank page</a></div></div>
    <div class="crp-cover">${crImg(c,0)}</div></div></section>
  ${c.photosSoon?`<section class="sec"><p class="muted">Photos from this trip are on their way.</p></section>`:`<section class="sec"><div class="stack"><h2>From the trip.</h2></div><div class="crp-gal">${c.imgs.slice(1).map((_,k)=>`<figure>${crImg(c,k+1)}</figure>`).join('')}</div></section>`}
  <section class="sec"><div class="stack"><h2>More trips we've created</h2></div><div class="crgrid">${more.map(createdCard).join('')}</div></section>`}

V.made=(id)=>{
  {const c=CREATED.find(x=>x.id===id);if(c)return createdPage(c)}
  const m=MADE.find(x=>x.id===id);if(!m)return V.create();
  if(state.madeId!==id){state.madeId=id;state.madeStop=0}
  const i=state.madeStop,st=m.road[i],last=m.road.length-1;
  return `
<section class="sec" style="padding-top:28px"><div class="row"><a href="#create" class="bl chip" data-go="create">Create</a></div>
  <div class="made-hero"><div class="stack" style="gap:14px">${N(5,'A custom trip, told as the road from idea to memory')}<h1 class="pg">${m.t}</h1><div class="facts">${m.facts.map(f=>`<span>${f}</span>`).join('')}</div>
    <div class="firstmsg"><span class="eyebrow">It started with one message</span><p>“${m.msg}”</p><span class="mono muted">${m.from}</span></div>
    <div class="row"><button class="btn solid" data-madeuse="${m.id}">Create this for your people</button><button class="btn" data-scroll="madeRoad">See how we did it</button></div></div>
    ${ph('Photo or film · '+m.mems[0][0],340)}</div>
</section>
<section class="sec" id="madeRoad"><div class="row between"><div class="stack"><h2>From that message to the trip.</h2></div><span class="mono muted">Tap a stop</span></div>
  ${(()=>{const n=m.road.length,X=k=>62.5+k*(875/(n-1)),Y=k=>k%2?62:136;let d='M'+X(0).toFixed(1)+' '+Y(0);for(let k=1;k<n;k++){const mx=(X(k-1)+X(k))/2;d+=' C'+mx.toFixed(1)+' '+Y(k-1)+','+mx.toFixed(1)+' '+Y(k)+','+X(k).toFixed(1)+' '+Y(k)}
   return `<div class="cpath wpath in" role="tablist" aria-label="How this trip was organised"><svg class="cp-svg" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path class="cp-base" d="${d}"/><path class="cp-line" pathLength="1" d="${d}"/></svg>${m.road.map((r,k)=>`<button class="cp-stop wstop ${k===i?'on':k<i?'past':''}" role="tab" aria-selected="${k===i}" data-mstop="${k}" style="--i:${k};left:${(X(k)/10).toFixed(2)}%!important;top:${Y(k)}px!important"><i class="cp-dot">${k===last?'♥':k+1}</i><span class="mono small">${r[0]}</span><b>${r[1]}</b></button>`).join('')}</div>`})()}
  <div class="stop-panel reveal">${ph('Photo · '+st[1],150)}
    <div class="stack"><span class="eyebrow">What they did</span><h4>${st[1]}</h4><p class="muted small">${st[2]}</p></div>
    <div class="stack"><span class="eyebrow">What we did behind the scenes</span><p class="muted small">${st[3]}</p></div></div>
  <div class="road-nav"><button class="btn sm" data-mstop="${Math.max(0,i-1)}" ${i?'':'disabled'}>Back</button><span class="mono muted">${st[0]} · ${i+1} of ${m.road.length}</span><button class="btn sm solid" data-mstop="${Math.min(last,i+1)}" ${i<last?'':'disabled'}>Next stop</button></div>
  ${NP('The same road every custom trip follows, shown with a real one. It answers "what happens after I send the form?" before anyone has to ask.')}
</section>
<section class="sec"><div class="stack"><h2>How the days went.</h2></div>
  <div class="grid g3">${m.days.map(d=>`<div class="box"><span class="mono muted">${d[0]}</span><h4>${d[1]}</h4></div>`).join('')}</div></section>
<section class="sec"><div class="row between"><div class="stack"><h2>What they took home.</h2></div></div>
  <div class="memwall">${m.mems.map((x,k)=>`<figure class="mem ${x[1]}">${ph(k%3===0?'Film':'Photo',100)}<figcaption><b>${x[0]}</b></figcaption></figure>`).join('')}</div>
  <div class="firstmsg" style="max-width:640px"><p style="font-size:1.15rem">“${m.quote}”</p><span class="mono muted">${m.qby} · placeholder quote</span></div></section>
<section class="sec"><div class="mine"><div class="stack" style="gap:14px">${N(11,'Start from this trip, then change anything')}<h2>Want something like this for your people?</h2><p style="margin:0;opacity:.85;max-width:46ch">Start from this trip and change anything: the place, the dates, the size of the group, the surprise. We will plan the rest with you.</p>
    <div class="row"><button class="btn solid" data-madeuse="${m.id}">Start from this trip</button><a href="#create-form" class="bl btn" data-go="create-form">Start from a blank page</a></div></div>
  <div class="stack"><span class="eyebrow" style="color:inherit;opacity:.75">We will fill this in for you</span><div class="facts"><span>${PLANS.find(p=>p[0]===m.plan)[1]}${m.occ?' · '+m.occ:''}</span><span>${WORLDS[m.w].name}</span><span>${m.n} travellers</span><span>Around ${m.budget.toLocaleString()} EGP per person</span>${m.acts.map(a=>`<span>${(EXPS.find(e=>e[0]===a)||[0,a==='party'?'A party night':'A surprise moment'])[1]}</span>`).join('')}</div><span class="small" style="opacity:.7">Every line can be changed in the form.</span></div></div></section>
<section class="sec"><div class="stack"><h2>More trips we've created</h2></div><div class="grid g3">${MADE.filter(x=>x.id!==m.id).map(madeCard).join('')}</div></section>`;
};
function madeCard(m){return pcard({go:'made-'+m.id,img:'Photo · '+m.mems[0][0],tag:m.kicker,title:m.t,pills:m.facts.slice(0,3),cta:'See how we made it'})}

/* ---------- State + router ---------- */
const state={nr:{sent:false,call:false,notify:false},world:'sand',cur:'EGP',rules:{avail:'request',pay:'full',prop:'call',cur:'egp'},
 env:null,tripView:'list',calM:null,calW:null,calD:null,readW:'sea',packed:{},
 f:{q:'',w:null,kind:null,dest:null,exp:null,mo:'',dur:'',max:1000000,lvl:0,open:false},moreOpen:false,
 bk:{},mg:{open:false},cr:{step:1,plan:null,occ:null,w:null,acts:[],flex:false,lw:null,n:6,budget:6000,per:true,via:'WhatsApp',sent:false},
 prop:{opts:[false,false],status:null},gr:{sent:false,step:1},fv:{},match:{i:0,likes:[]},play:{},readTag:'All',favK:'All'};
const NAVMAP={explore:'explore',destinations:'explore',experiences:'explore',kinds:'explore',dest:'explore',exp:'explore',trips:'trips',trip:'trips',book:'trips',weekends:'explore',match:'explore',play:'explore',create:'create',proposal:'create',made:'create',groups:'create',world:'world',favs:'world',reads:'world',read:'world'};
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[data-soon]');if(a)e.preventDefault()});
const DEV=/[?&]dev\b/.test(location.search);document.documentElement.classList.toggle('dev',DEV);
const CLEAN=[[/\s*\(proposed\)/g,''],[/\s*\((?:Placeholder[^)]*)\)\.?/g,''],[/\s*Placeholder\.(?=\s|$)/g,''],[/\s*·\s*placeholder quote/gi,''],[/^Placeholder link to the full terms\.$/,'The full terms are coming soon.'],[/^Placeholder link\.\s*/,''],[/^Placeholder: the story goes here[^.]*\.$/,'The full story is coming soon.'],[/^Placeholder tip:[^.]*\.$/,'A small tip is on its way.'],[/^Placeholder bio:.*$/,'More about our people is coming soon.'],[/^Placeholder$/,'Coming soon']];
function cleanDev(root){if(DEV)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const ns=[];while(w.nextNode())ns.push(w.currentNode);ns.forEach(n=>{if(!/laceholder|proposed/.test(n.nodeValue))return;let v=n.nodeValue;CLEAN.forEach(r=>{v=v.replace(r[0],r[1])});n.nodeValue=v});root.querySelectorAll('[aria-label*="placeholder"]').forEach(e=>e.setAttribute('aria-label',e.getAttribute('aria-label').replace(/\s*\(placeholder\)/i,'')))}

/* Typography (11 Dec 2026): after each render, straight quotes in visible copy become curly, and the brand name
   is never machine-translated */
function smartText(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement&&n.parentElement.closest('script,style,code,pre,textarea,input,svg,[data-raw]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});const ns=[];while(w.nextNode())ns.push(w.currentNode);
  ns.forEach(n=>{let v=n.nodeValue;if(!/['"]/.test(v))return;
    v=v.replace(/(\p{L}|\d)'(\p{L})/gu,'$1’$2').replace(/(^|[\s(\[“—–-])'(?=\S)/gu,'$1‘').replace(/'/g,'’')
     .replace(/(^|[\s(\[—–-])"(?=\S)/gu,'$1“').replace(/"/g,'”');n.nodeValue=v});
  root.querySelectorAll('[aria-label*="\'"]').forEach(e=>e.setAttribute('aria-label',e.getAttribute('aria-label').replace(/(\p{L})'(\p{L})/gu,'$1’$2')))}
function brandNoTranslate(root){root.querySelectorAll('h1,h2,h3,p,span,b,a,button,li,figcaption,small,em').forEach(e=>{if(e.children.length||e.hasAttribute('translate'))return;if(/Hajeela|حجيله/.test(e.textContent))e.setAttribute('translate','no')})}

/* No photo twice on the same page (10 Dec 2026): after each render, a repeated photo is swapped for an unused one from the same place, then a related set. */
const DPOOL={"journal/hajeela-5":["hajeela-on-a-dune","from-the-ridge","hajeela-is-5-cup","pizza-after-dark","sunglasses-selfie","team-at-golden-hour","the-hug","the-whole-wadi","three-friends","under-the-cliff"],"trips/marsa-alam":["first-dive-together","lagoon-in-the-rocks","sea-turtle-wide","sea-turtle","spinner-dolphins"],"trips/fayoum":["4x4s-and-drivers","am-fares","at-the-wheel","breakfast-table","bucket-hat-by-the-lake","dune","group-above-the-lakes","group-on-the-4x4","laughing-on-the-roof","my-first-pot","sandboarding","stop-in-the-sand","tunis-village-at-night"],"trips/fayoum-jan":["above-the-lake","at-the-wheel","breakfast-in-tunis","first-pot","hair-in-the-wind","handstand-on-the-dunes","laughing-in-the-sun","pottery-bowl","window-on-the-lake"],"trips/austria":["above-innsbruck","coffee-in-a-cone"],"trips/ras-mohamed":["anthias-on-the-reef","boat-on-the-reef","coral-table","freediver-rising","reef-from-the-surface"],"trips/hurghada":["boat-under-way","reef-from-the-surface","sergeant-fish","snorkeller-in-the-bubbles"],"trips/fayoum-lake":["boat-in-the-reeds","on-the-4x4-roof","reeds-in-the-wind","the-lake-through-the-reeds"],"trips/aswan":["abu-simbel-group","blue-nubian-house","blue-stairs-group","boats-at-the-marina","botanical-island-palms","crocodile-sign","friends-on-the-roof","high-dam-monument","into-the-temple","kendaka-mural","lake-nasser-from-above","land-of-gold-gate","lotus-ring","lunch-facing-the-nile","nile-boat-canopy","nubian-doorstep","nubian-house-walls","peace-sign-at-philae","philae-columns","philae-pylon","sunset-heissa","wall-of-names","welcome-steps","welcome-to-high-dam"],"trips/black-white-desert":["sunset-walk"],"trips/dahab":["dive-camp-on-the-shore"],"trips/sea-extra":["dinghy-to-the-reef","divers-by-the-anchor","first-breath-descent","glow-glasses-on-deck","group-on-the-top-deck","heart-glasses-on-deck","ok-sign-at-the-anchor","our-captain-laughing","ready-to-dive","resting-on-the-anchor","white-night-on-the-boat"],"trips/siwa":["garden-and-pots","life-is-sweet-sign","palm-fibre-arch","salt-lakes","sunflowers","sunset-over-the-lake"],"trips/marsa-alam-eid":["dolphins"],"trips/white-desert":["a-kick-on-the-chalk","silhouettes-at-sunset"],"trips/fayoum-getaway":["4x4-from-above","convoy-on-the-dunes","dinner-tent-tables","dune-ridge-convoy","pottery-wheel","sea-of-dunes","sunset-dinner-path"],"trips/fayoum-day":["4x4s-on-the-ridge","convoy-from-the-hood","dune-ridge","fire-torches","footprints-on-the-ridge","laughing-on-the-roof","looking-back-at-the-cars","roof-rack-break"],"created/greece":["01","02","03","04","05","06","07"],"created/lebanon":["01","02","03","04","05","06","07"],"created/alps":["01","02","03","04","05","06"],"created/st-catherine":["01","02","03","04","05","06","07"],"memories":["back-on-deck","first-dive","floating-break","friends-in-the-sand","going-up","last-light","our-captain","sea-breeze","whole-boat"],"memories/people":["above-wadi-el-rayan","athens-at-sunset","floating-together","flowers-on-board","glow-night","laughing-on-deck","through-the-canyon"],"exp/culture":["bread-from-the-fire","eggs-and-cucumber","gyros-to-go","lebanese-mezze","makanek","melon-slush-on-the-beach","moroccan-small-plates","seafood-risotto","seven-vegetable-couscous","shrimp-linguine","warm-bowl-cold-day","warm-kunafa"],"exp/hiking":["a-narrow-sandstone-pass","boulders-on-the-trail","canyon-with-our-guide","coming-down-at-sunrise","into-the-canyon","sandstone-and-acacia","scrambling-up-the-rock","shade-at-the-end","silhouettes-at-sunset","the-bay-from-above","the-lagoon-from-the-trail","up-the-ridge"],"exp/snow":["a-group-hug-in-the-snow","a-village-under-snow","jagged-peaks-at-dusk","on-top-of-the-ridge","sitting-in-fresh-snow","snowflakes-and-selfies","the-flag-and-the-ski-lift","the-slope-below-the-peak","three-friends-at-sunset","three-friends-up-top","walking-into-the-blue-hour"],"exp/boat":["all-smiles-at-the-rail","come-aboard","floats-off-the-back","friends-in-a-row-on-deck","garlands-and-laughter","glow-party-on-deck","golden-hour-on-deck","hat-on-looking-out","jumping-in-from-the-back","laughing-in-the-sun","looking-out-at-the-islands","selfie-with-garlands","sunset-on-the-top-deck","the-captain","the-whole-crew-on-deck","watermelon-float"],"exp/diving":["back-up-by-the-boat","butterflyfish-on-the-reef","clownfish-in-the-anemone","down-the-line","finding-your-rhythm","hi-from-the-reef","hovering-over-the-sand","instructor-beside-you","over-the-coral-garden","suited-up-on-deck","sun-rays-and-coral","waving-from-the-sand"],"exp/snorkelling":["coral-and-butterflyfish","divers-below-the-reef","just-under-the-surface","pink-sky-snorkeller","thumbs-up-underwater","zodiac-to-the-reef"],"exp/camping":["a-4x4-on-the-sand","a-boat-by-the-lake","a-walk-at-last-light","camp-at-sunset","chef-with-pan-and-oil","climbing-the-big-dune","coffee-on-the-camp-table","four-by-four-under-the-clouds","kettle-on-the-rug","long-shadows-above-the-oasis","our-guide-tells-a-story","out-the-window","parked-below-the-cliffs","sunset-over-the-dunes","tea-at-the-low-table","tents-and-cars-at-dusk","tents-in-the-haze","two-4x4s-ready-to-go","two-friends-on-a-dune","watching-the-sun-go-down"],"exp/stargazing":["a-tent-glowing-under-the-stars","by-the-fire","camp-under-the-moon","moonrise-over-the-dune","more-stars-than-you-can-count","our-4x4-under-the-stars"]},DREL={"trips/austria":[],"trips/dahab":["exp/diving","exp/snorkelling"],"trips/ras-mohamed":["trips/sea-extra","exp/boat","exp/snorkelling","exp/diving"],"trips/hurghada":["trips/sea-extra","exp/boat","exp/snorkelling","exp/diving"],"trips/marsa-alam":["trips/marsa-alam-eid","exp/diving","exp/snorkelling","exp/boat"],"trips/marsa-alam-eid":["trips/marsa-alam","exp/diving","exp/snorkelling","exp/boat"],"trips/sea-extra":["exp/boat","exp/snorkelling","exp/diving"],"trips/fayoum":["trips/fayoum-day","trips/fayoum-jan","trips/fayoum-getaway","trips/fayoum-lake","exp/camping"],"trips/fayoum-day":["trips/fayoum","trips/fayoum-jan","trips/fayoum-getaway","trips/fayoum-lake","exp/camping"],"trips/fayoum-jan":["trips/fayoum","trips/fayoum-day","trips/fayoum-getaway","trips/fayoum-lake","exp/camping"],"trips/fayoum-getaway":["trips/fayoum","trips/fayoum-day","trips/fayoum-jan","trips/fayoum-lake","exp/camping"],"trips/fayoum-lake":["trips/fayoum","trips/fayoum-day","trips/fayoum-jan","trips/fayoum-getaway"],"trips/white-desert":["trips/black-white-desert","exp/camping","exp/stargazing"],"trips/black-white-desert":["trips/white-desert","exp/camping","exp/stargazing"],"trips/siwa":["exp/camping","exp/stargazing"],"trips/aswan":["exp/culture"],"created/st-catherine":["exp/hiking","exp/stargazing","exp/camping"],"created/lebanon":["exp/snow"],"created/alps":["exp/snow"],"created/greece":["exp/boat","exp/culture"],"exp/boat":["trips/sea-extra","exp/snorkelling","exp/diving"],"exp/diving":["exp/snorkelling","exp/boat"],"exp/snorkelling":["exp/diving","exp/boat"],"exp/camping":["exp/stargazing"],"exp/stargazing":["exp/camping"],"exp/hiking":["created/st-catherine"],"exp/snow":[],"exp/culture":[]};
const dnorm=s=>{s=(s||'').split('?')[0].replace(/^.*?\/?img\//,'');const a=[];s.split('/').forEach(p=>{if(p==='..')a.pop();else if(p&&p!=='.')a.push(p)});return a.join('/').replace(/-(640|1080)\.webp$/,'.webp')};
function dedupeView(){const v=document.getElementById('view');if(!v)return;const used=new Set(),dup=[],first={};
  v.querySelectorAll('video[poster]').forEach(x=>used.add(dnorm(x.getAttribute('poster'))));
  v.querySelectorAll('img').forEach(im=>{const s=im.getAttribute('data-dsrc')||im.getAttribute('src');if(!s||!/\.webp/.test(s)||im.closest('.swipe'))return;const k=dnorm(s);if(used.has(k))dup.push([im,k]);else{used.add(k);first[k]=im}});
  dup.forEach(([im,k])=>{const fol=k.slice(0,k.lastIndexOf('/'));const tries=[fol].concat(DREL[fol]||[]);let pick=null;
    for(const f of tries){for(const n of (DPOOL[f]||[])){const c=f+'/'+n+'.webp';if(!used.has(c)){pick=c;break}}if(pick)break}
    if(!pick){const G='.tx-gal>figure,.art-gal>figure,.tx-what>figure,.tx-what>.ph,.tx-mom>figure,.tx-photos>.ph:not(:first-child)';const f=im.closest(G)||(first[k]&&first[k].isConnected&&first[k].closest(G));if(f){const g=f.parentElement;f.remove();if(g.classList.contains('tx-photos')){g.classList.remove('n1','n2','n3');g.classList.add('n'+g.querySelectorAll(':scope>.ph').length)}if(g.classList.contains('tx-mom')){g.classList.remove('n1','n2','n3');if(g.children.length<4)g.classList.add('n'+g.children.length);if(!g.children.length)g.hidden=true}if(g.classList.contains('tx-gal')){g.classList.add('flat');if(!g.children.length){const sec=g.closest('section');if(sec){sec.hidden=true;document.querySelectorAll('[data-scroll="'+sec.id+'"]').forEach(tb=>{tb.hidden=true;tb.style.display='none'})}}}}return}used.add(pick);const p='/img/'+pick,b=p.replace(/\.webp$/,'');
    /* 12 Dec 2026: photos held for later loading keep their address in data-dsrc, so swap that too */const A=(el,n,val)=>{if(el.hasAttribute('data-d'+n))el.setAttribute('data-d'+n,val);else if(n==='src'||el.hasAttribute(n))el.setAttribute(n,val)};A(im,'src',p);A(im,'srcset',b+'-640.webp 640w, '+b+'-1080.webp 1080w, '+p+' 1600w');const so=im.parentElement&&im.parentElement.tagName==='PICTURE'&&im.parentElement.querySelector('source');if(so)A(so,'srcset',b+'-640.avif 640w, '+b+'-1080.avif 1080w, '+b+'.avif 1600w');
    if(CAP[p])im.setAttribute('alt',CAP[p]);
    const fig=im.closest('figure')||im.closest('.ph');const cap=fig&&fig.querySelector('figcaption.pcap span');if(cap){if(CAP[p])cap.textContent=CAP[p];else cap.closest('figcaption').remove()}});
}
{let dq=0;new MutationObserver(()=>{if(dq)return;dq=requestAnimationFrame(()=>{dq=0;dedupeView()})}).observe(document.getElementById('view'),{childList:true,subtree:true});/* 12 Dec 2026: the first page drawn before this observer existed, so repeats slipped through on load */dedupeView()}

/* Legal pages (10 Dec 2026): plain-language terms and privacy, written from how the site actually works. Review with a lawyer. */
const LEGAL=(title,intro,secs)=>`<section class="sec legal-pg"><div class="stack" style="max-width:760px;gap:14px"><span class="mono muted">Last updated 10 December 2026</span><h1 class="pg">${title}</h1><p class="muted">${intro}</p>${`<div class="legal-faq">${secs.map(x=>`<details class="faq"><summary><h2 class="legal-h">${x[0]}</h2></summary>${x[1].map(p=>`<p>${p}</p>`).join('')}</details>`).join('')}</div>`}<p class="muted small" style="margin-top:18px">Questions about this page: <a href="mailto:info@hajeela.com">info@hajeela.com</a> or WhatsApp +20 127 711 3337.</p></div></section>`;
V.terms=()=>LEGAL('Terms and conditions',"These terms cover using this website and asking Hajeela to book or plan a trip. By sending a request, you agree to them.",[
 ['Who we are',["Hajeela organises group trips in Egypt and abroad. You can reach us at info@hajeela.com or on WhatsApp at +20 127 711 3337."]],
 ['Requests, not bookings',["Everything you send through this website is a request. Nothing is booked, and no place is held, until we confirm it with you in writing by email or WhatsApp.","We reply to requests by hand, usually within 24 hours for trips and within 2 working days for custom and group quotes."]],
 ['Prices and payment',["Prices on the website are per person and may change until we confirm your place. The price we confirm to you in writing is the one that applies.","No payment is taken on this website. We arrange payment with you directly once your place is confirmed, and we tell you the method and the due dates at that point."]],
 ['Changes and cancellations',["The date-change and cancellation terms for your trip are set out in writing with your confirmation, before you pay. Those written terms apply to your trip.","If Hajeela has to cancel a trip, you choose between a full refund of what you paid and a free move to another date."]],
 ['Your part',["Please give accurate names, contact details and any health, diet or access needs we should know about, so we can plan safely.","You are responsible for your own travel documents, such as a valid ID or passport and any visa, and for following your host's safety instructions during activities."]],
 ['Activities and risk',["Some activities, such as diving, hiking, sandboarding and snow sports, carry physical risk. We work with local guides and hosts, and we tell you the pace and level of each trip. Taking part is your choice, and you can sit any activity out.","We recommend travel insurance that covers the activities on your trip."]],
 ['Photos and content',["Photos and text on this website belong to Hajeela or the people who took them, and may not be reused without permission."]],
 ['Changes to these terms',["We may update these terms. The date at the top of this page shows the latest version."]]]);
V.privacy=()=>LEGAL('Privacy policy',"This page explains what we collect through this website, why, and what you can ask us to do with it.",[
 ['What we collect',["Only what you type into our forms: your name, email address or WhatsApp number, phone number, the trip or idea you are asking about, dates, group size, and any notes such as diet or access needs.","Some forms let you add traveller names, an ID or passport photo for bookings, or a CV for hosting with us. Send these only if you are happy to share them; we only ask for them when a trip needs them."]],
 ['How we use it',["To answer your request, plan and run your trip, and arrange payment with you directly.","To tell you about new trips, but only if you tick the box asking us to."]],
 ['Where it goes',["Your request is emailed to the Hajeela team at info@hajeela.com through our email provider, Resend. It is not sold or shared with advertisers.","We share only what is needed with the hosts, guides and hotels on your trip, for example names for a guest list.","This website is hosted by Vercel and loads its fonts from Google Fonts. Like any website, these services see basic technical details such as your IP address when your browser loads a page."]],
 ['What we do not do',["We do not take card details or payments on this website.","We do not use advertising or tracking cookies, and we do not run analytics on this website."]],
 ['How long we keep it',["We keep request emails for as long as we need them to run and follow up on your trip, and for our own records afterwards. Ask us any time and we will delete them, unless we must keep them by law."]],
 ['Your choices',["You can ask us to show you, correct or delete what we hold about you, or to stop sending you news about trips. Write to info@hajeela.com."]],
 ['Changes to this policy',["We may update this policy. The date at the top of this page shows the latest version."]]]);
/* B9/B10 (10 Dec 2026): one not-found view, with the next three trips so nobody hits a dead end */
V.notfound=()=>{const up=featDeps(TRIPS).slice(0,3);return `<section class="sec"><div class="stack" style="gap:8px;max-width:60ch"><span class="eyebrow">Page not found</span><h1 class="pg">We couldn't find that page.</h1><p class="muted" style="margin:0">The link may be old, or the trip may have finished. Here is what is leaving next.</p></div></section>
<section class="sec">${up.length?`<div class="lsgrid">${up.map(lsCard).join('')}</div>`:'<p class="muted">New dates are coming soon.</p>'}<div class="row" style="margin-top:var(--sp3)"><a href="#trips" class="bl btn solid" data-go="trips">Upcoming trips</a><a href="#home" class="bl btn ghost" data-go="home">Home</a></div></section>`};
/* B11 (10 Dec 2026): a document title for every route, e.g. 'Fayoum day trip · 8 Jan · Hajeela' */
const TITLES={'new-years-eve-egypt':'New Year\'s Eve in Egypt: a Bedouin party in Fayoum',explore:'Explore',destinations:'Destinations',experiences:'Experiences',weekends:'Calendar of long weekends',create:'Create your own trip','create-form':'Plan your trip with us','create-team':'Trips for companies, universities and schools',groups:'Trips for companies, universities and schools',world:'About us',favs:'Hajeela favs',reads:'Travel journal',help:'Help',manage:'Manage your booking',app:'The Hajeela app','app-preview':'What the app will do',terms:'Terms and Conditions',privacy:'Privacy Policy',match:'Find your travel match',sent:'Request sent'};
function pageTitle(h,base,arg){const S=' · Hajeela';if(state.nf)return 'Page not found'+S;if(h==='home')return 'Hajeela · The joy of exploring, together.';
  const t=(base==='trip'||base==='book')&&byId(arg);if(t){const n=departures().find(d=>d.t.id===t.id);return (base==='book'?'Request to book: ':'')+t.t+(n?' · '+n.day+' '+n.mon:'')+S}
  if(base==='trips'){const k=arg&&/^kind-/.test(arg)&&KINDS.find(x=>'kind-'+x[0]===arg);return (k?k[1]:arg&&WORLDS[arg]?WORLDS[arg].name+' trips':'Upcoming trips')+S}
  if(base==='dest')return destOf(arg).n+S;if(base==='exp')return EXPS.find(x=>x[0]===arg)[1]+S;if(base==='read')return READS.find(x=>x.id===arg).t+S;
  if(TITLES[h])return TITLES[h]+S;const h1=document.querySelector('#view h1');return (h1&&h1.textContent.trim()?h1.textContent.trim():'Hajeela')+S}
/* Per-page description for search and link previews (11 Dec 2026). Lines drafted by Dev from existing site copy; Copy to review. */
const DESC0='Group trips in Egypt and abroad: desert nights, Red Sea boats, Sinai summits and snow. Small groups, local hosts, and trips built for friends, families and teams.';
const DESCS={'new-years-eve-egypt':'See the year out in the Fayoum desert: pottery in Tunis Village, sandboarding at sunset, a Bedouin party at midnight and the first sunrise of the year. Home after the countdown, or stay 1 or 2 nights. Request to book.',trips:'Every Hajeela trip you can book now, soonest first: Sand, Sea, Summit and Snow.',weekends:'Egypt\'s long weekends for the year ahead, and the Hajeela trips that fit them.',explore:'Places on the map, activity cards, and every trip you can book now.',destinations:'Every place we go, from Fayoum and Siwa to Dahab, Sinai and the snow.',experiences:'Diving, snorkelling, boat days, sandboarding, camping, hiking, stargazing, culture and snow.',create:'Tell us your people and your dates, and we will build the trip around you.','create-form':'Plan a trip with Hajeela: your group, your dates, your kind of trip.',groups:'Trips for companies, universities and schools, planned with you from start to finish.','create-team':'Trips for companies, universities and schools, planned with you from start to finish.',world:'Hajeela is a people-led travel brand from Egypt. The joy of exploring, together.',favs:'The places, stays and small things the Hajeela team loves most.',reads:'Stories, packing lists and first-time tips from the Hajeela team.',help:'Answers about booking, payments, what to bring and how our trips work.',manage:'Change or check a Hajeela booking.',app:'The Hajeela app: your trips, your group and your passport in one place.',match:'Swipe through eight photos and find the kind of trip that suits you.',terms:'Hajeela terms and conditions.',privacy:'How Hajeela uses and protects your information.'};
function pageDesc(h,base,arg){if(state.nf)return DESC0;const t=(base==='trip'||base==='book')&&byId(arg);
  if(t){const n=departures().find(d=>d.t.id===t.id),dd=destOf(t.dest);return (MOMENT[t.id]?MOMENT[t.id]+'. ':'')+(t.durLabel||(t.dur===1?'A day trip':t.dur+' days'))+(dd?' in '+dd.n:'')+(n?', leaving '+n.wd+' '+n.day+' '+n.mon:'')+'. '+(t.price==null?tlabel(t):'From '+tprice(t)+' per person')+'. Small group, local hosts.'}
  if(base==='trips'&&arg&&WORLDS[arg])return WORLDS[arg].name+' trips you can book now with Hajeela, soonest first.';
  if(base==='trips'&&arg){const k=KINDS.find(x=>'kind-'+x[0]===arg);if(k)return k[1]+' with Hajeela. '+k[2]}
  if(base==='dest'){const d=destOf(arg);if(d)return d.l}
  if(base==='exp'){const e=EXPINFO[arg];if(e)return e[0]+' '+(e[3]||'')}
  if(base==='read'){const r=READS.find(x=>x.id===arg);if(r)return r.s}
  return DESCS[h]||DESC0}
/* share images that exist at the site root, one per destination (Aswan uses the site image) */
const OGJPG=['fayoum','siwa','white-desert','ras-mohammed','dahab','hurghada','marsa-alam','st-catherine','lebanon','switzerland','austria','greece'];
function setMeta(h,base,arg){const d=pageDesc(h,base,arg).trim(),T=document.title,u='https://www.hajeela.com'+pathOf(h);
  const m=(sel,attr,val)=>{let e=document.head.querySelector(sel);if(!e){e=document.createElement(sel.startsWith('link')?'link':'meta');const k=/\[(\w+)="([^"]+)"\]/.exec(sel);e.setAttribute(k[1],k[2]);document.head.appendChild(e)}e.setAttribute(attr,val)};
  m('meta[name="description"]','content',d);m('meta[property="og:description"]','content',d);m('meta[property="og:title"]','content',h==='home'?'The joy of exploring, together.':T.replace(/ · Hajeela$/,''));m('meta[property="og:url"]','content',u);m('link[rel="canonical"]','href',u);
  {const t=(base==='trip'||base==='book')&&byId(arg),dd=base==='dest'?arg:t&&t.dest;m('meta[property="og:image"]','content','https://www.hajeela.com/'+(dd&&OGJPG.includes(dd)?dd:'og-logo')+'.jpg')}
  m('meta[name="robots"]','content',state.nf||/^book-|^sent$/.test(h)||INTERNAL.includes(h)?'noindex':'index,follow');
  /* 12 Dec 2026 (Hania, Google): labels that tell Google what Hajeela is, and each trip's dates as events with price, place and availability */
  {const S='https://www.hajeela.com',org={'@type':'TravelAgency','@id':S+'/#hajeela',name:'Hajeela',url:S+'/',logo:S+'/img/brand/icon-512.png',image:S+'/og-logo.jpg',slogan:'The joy of exploring, together',description:DESC0,telephone:'+201277113337',email:'info@hajeela.com',areaServed:{'@type':'Country',name:'Egypt'},sameAs:['https://www.instagram.com/hajeela.egy/','https://www.tiktok.com/@hajeela.egy']};
   const g=[org,{'@type':'WebSite','@id':S+'/#site',url:S+'/',name:'Hajeela',publisher:{'@id':S+'/#hajeela'}}];
   const t=base==='trip'&&!state.nf&&byId(arg);
   if(t){const de=destOf(t.dest)||{},cc={greece:'GR',switzerland:'CH',austria:'AT',lebanon:'LB'}[t.dest]||'EG',img=timg(t.id,'hero')||timg(t.id,'card');
     t.dates.filter(x=>x.left!==0&&/^\d{4}-\d\d-\d\d$/.test(x.iso||'')).forEach(x=>{const e=new Date(x.iso+'T00:00:00Z');e.setUTCDate(e.getUTCDate()+Math.max(0,(t.dur||1)-1));
       g.push({'@type':'Event',name:t.t,description:d,startDate:x.iso,endDate:e.toISOString().slice(0,10),eventStatus:'https://schema.org/EventScheduled',eventAttendanceMode:'https://schema.org/OfflineEventAttendanceMode',
         location:{'@type':'Place',name:String(de.n||t.dest).split(' · ')[0],address:{'@type':'PostalAddress',addressRegion:String(de.n||t.dest).split(' · ')[0],addressCountry:cc}},
         image:img?[S+img]:[S+'/og-logo.jpg'],organizer:{'@id':S+'/#hajeela'},
         offers:t.price==null?undefined:{'@type':'Offer',url:u,price:String(t.price),priceCurrency:'EGP',availability:'https://schema.org/'+(x.few||(x.left!=null&&x.left<=8)?'LimitedAvailability':'InStock'),validFrom:'2026-01-01'}})})}
   let el=document.getElementById('ldjson');if(!el){el=document.createElement('script');el.type='application/ld+json';el.id='ldjson';document.head.appendChild(el)}
   el.textContent=JSON.stringify({'@context':'https://schema.org','@graph':g})}}
/* B9: internal pages (UX flows, states, sitemap, proposal) only with ?dev; in production they are not found */
const INTERNAL=['flows','states','sitemap','proposal'];
/* Trip addresses (11 Dec 2026): the public slug matches the title. Internal ids stay as they are; old addresses
   (#trip-fayoum-day, #book-fayoum-jan, ...) are rewritten to the new ones so shared links keep working. */
const SLUG={'fayoum-day':'new-year-fayoum','fayoum-jan':'fayoum-day-trip','ras-mohamed':'ras-mohammed'};
const UNSLUG=Object.fromEntries(Object.entries(SLUG).map(([k,v])=>[v,k]));
const slugOf=id=>SLUG[id]||id;
function pubHash(h){const m=/^(trip|book)-(.+)$/.exec(h);return m&&SLUG[m[2]]?m[1]+'-'+SLUG[m[2]]:h}
function intHash(h){const m=/^(trip|book)-(.+)$/.exec(h);return m&&UNSLUG[m[2]]?m[1]+'-'+UNSLUG[m[2]]:h}
/* Real addresses (11 Dec 2026, Hania): pages live at /trips/<slug>, /book/<slug>, /about, /calendar ... instead of #hash.
   Internally pages keep their old names (h); pathOf() and hOfPath() translate. Old #links are moved to the new address. */
const PRETTY={world:'about',weekends:'calendar',reads:'journal','create-form':'plan-your-trip'},UNPRETTY=Object.fromEntries(Object.entries(PRETTY).map(([k,v])=>[v,k]));
const SEG={trip:'trips',dest:'destinations',exp:'experiences',read:'journal'},UNSEG={trips:'trip',destinations:'dest',experiences:'exp',journal:'read',book:'book',play:'play',made:'made'};
function pathOf(h){h=pubHash(String(h||'home').replace(/^#/,''));if(h==='home')return '/';const m=/^(trip|book|dest|exp|read|made|play|trips)-(.+)$/.exec(h);if(m)return '/'+(SEG[m[1]]||m[1])+'/'+m[2];return '/'+(PRETTY[h]||h)}
function hOfPath(p){p=(p||'/').replace(/\/+$/,'').replace(/\.html$/,'');try{p=decodeURIComponent(p)}catch(e){}if(!p||p==='/'||p==='/index')return 'home';const a=p.slice(1).split('/');
  if(a.length===1)return UNPRETTY[a[0]]||a[0];
  if(a.length===2&&a[1]){if(a[0]==='trips')return WORLDS[a[1]]||/^kind-/.test(a[1])?'trips-'+a[1]:'trip-'+a[1];if(UNSEG[a[0]])return UNSEG[a[0]]+'-'+a[1]}
  return 'notfound-page'}
function curH(){return hOfPath(location.pathname)}
let LAST_PATH=null;
function slugLinks(root){(root||document).querySelectorAll('a[data-go],a[href^="#"]').forEach(a=>{let g=a.dataset.go;if(!g){const f=(a.getAttribute('href')||'').slice(1);if(!f||document.getElementById(f))return;g=f}
  const pg=pubHash(g);if(a.dataset.go!==pg)a.dataset.go=pg;const u=pathOf(pg);if(a.getAttribute('href')!==u)a.setAttribute('href',u)})}
function route(){
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  {const lh=location.hash.slice(1);if(lh&&!document.getElementById(lh))history.replaceState(history.state,'',pathOf(lh)+location.search);
   else{const raw=curH(),pub=pubHash(raw);if(pub!==raw)history.replaceState(history.state,'',pathOf(pub)+location.search+location.hash)}}
  LAST_PATH=location.pathname;
  requestAnimationFrame(()=>placeMoodPill(true));
  PH_EAGER=3;const h=intHash(curH());clearInterval(heroTimer);
  const [base,...rest]=h.split('-');const arg=rest.join('-');
  let html;
  /* B10 (10 Dec 2026): unknown trip ids, ids on other detail pages and unknown hashes show the not-found view */
  const known=base==='trips'?!arg||!!WORLDS[arg]||/^kind-(day|weekend|long)$/.test(arg):base==='trip'||base==='book'?!!byId(arg):base==='play'?!!WORLDS[arg]:base==='dest'?!!destOf(arg):base==='exp'?!!EXPS.find(x=>x[0]===arg):base==='read'?!!READS.find(x=>x.id===arg):base==='made'?!!(CREATED.find(x=>x.id===arg)||MADE.find(x=>x.id===arg)):true;
  state.nf=false;
  if(!known||(INTERNAL.includes(h)&&!DEV)){html=V.notfound();state.nf=true}
  else if(h==='create-form')html=V.createForm();
  else if(h==='create-team'||h==='groups')html=V.createTeam();
  else if(h==='sent')html=V.sent();
  else if(base==='trips'){if(WORLDS[arg])setWorld(arg);html=V.trips(arg||null)}
  else if(base==='trip'){const t=byId(arg);if(state.lastTrip!==arg){state.tripTab='overview';state.addons=[];state.lastTrip=arg}if(t)setWorld(t.w);html=V.trip(arg)}
  else if(base==='book'){if(!state.bk||state.bk.id!==arg||!state.bk.step){const t=byId(arg)||TRIPS[0];state.bk={id:t.id,step:1,dep:null,n:1,mode:fullOK(t)?'full':'deposit',pm:'card',outcome:'ok',busy:false,wa:true}}html=V.book(arg)}
  else if(base==='play'){if(WORLDS[arg])setWorld(arg);html=V.play(arg)}
  else if(base==='dest'){const d=destOf(arg);if(d)setWorld(d.w);html=V.dest(arg)}
  else if(base==='exp')html=V.exp(arg);
  else if(base==='read')html=V.read(arg);
  else if(base==='made')html=V.made(arg);
  else if(V[h]&&h!=='notfound')html=V[h]();
  else if(h==='home')html=V.home();
  else {html=V.notfound();state.nf=true}
  view.innerHTML=html;view.removeAttribute('data-pre');/* 12 Dec 2026: the page file's prewritten copy (for Google) is replaced in this same step */cleanDev(view);smartText(view);brandNoTranslate(view);
  if(!document.documentElement.classList.contains('routed')){document.documentElement.classList.add('routed');/* Speed: the loader goes on the first frame after the first view, no minimum time */requestAnimationFrame(()=>{if(window.hoshiLoad)hoshiLoad.now()});{const l=view.querySelector('img[data-lcp]');if(l&&!l.complete){l.addEventListener('load',phOpen,{once:true});l.addEventListener('error',phOpen,{once:true});setTimeout(phOpen,2500)}else phOpen()}}
  document.title=pageTitle(h,base,arg);setMeta(h,base,arg);
  /* U-NAV1: the header button is 'Upcoming trips', or 'Request to book' on a trip page. Get the app lives in the menu and footer. */
  /* 11 Dec 2026: one Request to book at a time, so the header button stays 'Upcoming trips' on trip pages too */
  /* 11 Dec 2026 (Hania): the header keeps 'Upcoming trips' until the app is out; 'Get the app' is the button at the top of the phone menu */
  {const c=$('#navCta');if(c){c.textContent='Upcoming trips';delete c.dataset.book;c.dataset.go='trips';c.setAttribute('href','#trips')}}
  $('#nextbar').innerHTML='';
  const cur=NAVMAP[(h==='create-form'||h==='create-team')?'create':base];
  document.querySelectorAll('.mo-links button,.mo-links a.bl').forEach(b=>b.classList.toggle('cur',b.dataset.go===cur));
  closeMenu();
  if($('#heroSvg')){if(state.world)heroW=state.world;curY=horizon(heroW);curSun=SUN[heroW].slice();drawHero();morphTo(heroW);startCycle()}
  if($('#topCard'))bindSwipe();
  if($('#bigMap'))bindMap();
  animMarker();
  initMotion();
  document.querySelectorAll('.alist').forEach(L=>{const i=+(L.dataset.a||0);L.querySelectorAll('.al-pane').forEach((x,k)=>x.classList.toggle('on',k===i))});pkSync();
  document.documentElement.style.setProperty('--navh',document.querySelector('.nav').offsetHeight+'px');document.documentElement.style.setProperty('--navh0',document.querySelector('.nav').offsetHeight+'px');
  {const sw=document.querySelector('.wsw');if(sw){const on=sw.querySelector('button.on');if(on){const x=on.offsetLeft,w=on.offsetWidth;if(state.swX!=null&&state.swX!==x){sw.style.setProperty('--ix',state.swX+'px');sw.style.setProperty('--iw',state.swW+'px');void sw.offsetWidth;sw.classList.add('anim')}sw.style.setProperty('--ix',x+'px');sw.style.setProperty('--iw',w+'px');state.swX=x;state.swW=w}}}
}
function go(h){h=pubHash(h);if(/^trips/.test(h))state.f._pre=undefined;NAV_NEW=true;state.share=null;if(state.play)state.play.imm=false;document.documentElement.classList.remove('tv-lock');{const u=pathOf(h);if(location.pathname===u&&!location.hash)route();else{history.pushState({},'',u+location.search);onHash()}}if(frame.getBoundingClientRect().top<0)frame.scrollIntoView({block:'start'})}
function animMarker(){const m=document.getElementById('tvMarker');if(!m)return;m.getBoundingClientRect();requestAnimationFrame(()=>requestAnimationFrame(()=>{m.style.transform=m.dataset.to}))}
function initMotion(){
  if(MQ||!('IntersectionObserver' in window))return;
  const view=document.getElementById('view');if(!view)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){/* reduced motion: a short fade only, no rise */
    const rio=new IntersectionObserver(es=>es.forEach(e=>{if(!(e.isIntersecting||e.boundingClientRect.top<0))return;rio.unobserve(e.target);e.target.classList.add('in')}),{threshold:.1,rootMargin:'0px 0px -8% 0px'});
    view.querySelectorAll('.cpath,.door2,.mem,.box').forEach(el=>{if(el.closest('.enq,.stage,.takeover,.hero,.menuov,.foot,.proto'))return;el.classList.add('rvl');rio.observe(el)});return}
  const SK='.enq,.stage,.takeover,.hero,.menuov,.foot,.proto';
  const ok=el=>!el.closest(SK);
  const roots=[];
  const done=(els,ms,cls)=>setTimeout(()=>els.forEach(e=>e.classList.remove(...cls)),ms);
  /* headlines: words rise out of a mask, line by line */
  function splitWords(h){
    if(h.dataset.sp)return +h.dataset.sp;
    h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());
    const walk=n=>[...n.childNodes].forEach(c=>{
      if(c.nodeType===3){const f=document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;
          if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(' '));return}
          const w=document.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');
          const i=document.createElement('span');i.className='wi';i.textContent=t;w.appendChild(i);f.appendChild(w)});
        c.replaceWith(f)}
      else if(c.nodeType===1&&c.tagName!=='BR')walk(c)});
    walk(h);
    let top=null,l=-1;h.querySelectorAll('.w').forEach(w=>{const t=w.offsetTop;if(top===null||Math.abs(t-top)>4){l++;top=t}w.style.setProperty('--l',l)});
    h.dataset.sp=l+1;
    /* Headline words rise line by line. The lines were measured once, before the brand font finished loading; when it arrived
       the words re-wrapped and rose in the wrong order, which read as the heading 'popping' on phones. Measure again once fonts are in. */
    if(document.fonts&&document.fonts.status!=='loaded')document.fonts.ready.then(()=>{let t2=null,l2=-1;h.querySelectorAll('.w').forEach(w=>{const t=w.offsetTop;if(t2===null||Math.abs(t-t2)>4){l2++;t2=t}w.style.setProperty('--l',l2)})});
    return l+1}
  /* text groups: label, then headline, then description, then the call to action */
  view.querySelectorAll('.sec-head,.sec>.stack,.memed-head,.xmap-sec>.stack,.dhead>.stack,.art-head>.stack,.ab,.art-rel>.stack').forEach(g=>{
    if(!ok(g))return;
    const all=[...g.querySelectorAll('h1,h2,h3,.eyebrow,.mono,p,.btn,.chip,.xsub,.favE-q,.ostory-q,.art-q,.art-big,.lead')].filter(e=>!e.closest('.n,.note,.idea'));
    const kids=all.filter(e=>!all.some(o=>o!==e&&o.contains(e)));
    if(!kids.length)return;
    let lines=1;const heads=kids.filter(k=>/^H[12]$/.test(k.tagName)||k.matches('.favE-q,.ostory-q,.art-q'));
    heads.forEach(h=>{lines=Math.max(lines,splitWords(h))});
    const big=heads.some(h=>h.matches('h1,.favE-q,.ostory-q,.art-q')),step=big?.16:.1,base=.1,hEnd=base+lines*step+(big?.5:.2);
    kids.forEach(k=>{
      let d;
      if(heads.includes(k)){const b=k.matches('h1,.favE-q,.ostory-q,.art-q');k.classList.add('mo-h');k.style.setProperty('--hd',b?'1.6s':'1.1s');k.style.setProperty('--hl',(b?.16:.1)+'s');d=base}
      else if(k.matches('.eyebrow,.mono')){k.classList.add('mo','mo-s');d=.02}          /* quick */
      else if(k.matches('.btn,.chip')){k.classList.add('mo','mo-p');d=hEnd+.3}           /* quick, springy */
      else{k.classList.add('mo','mo-f');d=hEnd-.25}                                      /* slow */
      k.style.setProperty('--d',d.toFixed(2)+'s')});
    roots.push({el:g,kids,type:'g',ms:(hEnd+2.2)*1000})});
  /* trip cards open like a door: the picture first, then title, the moment, the details */
  const rowIdx=(el,sel)=>{const sib=[...el.parentElement.children].filter(c=>c.matches(sel));return Math.min(sib.indexOf(el),5)};
  [].forEach.call([],c=>{if(!ok(c))return;c.classList.add('mo-card');c.style.setProperty('--d',(rowIdx(c,'.ls')*.13).toFixed(2)+'s');roots.push({el:c,obs:c.parentElement,type:'c',ms:3600})});
  [].forEach.call([],c=>{if(!ok(c))return;c.classList.add('mo-card','mo-tc');c.style.setProperty('--d',(rowIdx(c,'.tcard')*.12).toFixed(2)+'s');roots.push({el:c,type:'c',ms:3200})});
  /* pictures open from the bottom, the photo settles inside its frame */
  view.querySelectorAll('.ostory-imgs>div,.favE-imgs>div,.favbig-imgs>div,.xmos .m,.mosaic .m,.xplace,.al-img,.pk-img,.art-hero,.art-img,.rel-img').forEach(c=>{if(!ok(c)||c.closest('.mo-card'))return;c.classList.add('mo-img');c.style.setProperty('--d',(rowIdx(c,'*')*.1).toFixed(2)+'s');roots.push({el:c,obs:c.parentElement,type:'i',ms:3000})});
  /* the rest keeps a quiet rise, staggered */
  view.querySelectorAll('.cpath,.door2,.mem,.box').forEach((el,i)=>{if(!ok(el)||el.closest('.mo-card'))return;el.classList.add('rvl');el.style.setProperty('--i',Math.min(i%4,3));roots.push({el,type:'r',ms:0})});
  view.querySelectorAll('.mpin,.mbadge').forEach((el,i)=>{el.classList.add('mo-pop');el.style.setProperty('--d',(i*.11).toFixed(2)+'s');roots.push({el,type:'p',ms:2000})});
  view.querySelectorAll('.al-rows,.pk-list').forEach(el=>{if(!ok(el))return;el.classList.add('mo-rows');[...el.children].forEach((r,i)=>r.style.setProperty('--d',(Math.min(i,10)*.05).toFixed(2)+'s'));roots.push({el,type:'w',ms:2000})});
  /* the clipped elements cannot be observed themselves, so their parent is the trigger */
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!(e.isIntersecting||e.boundingClientRect.top<0))return;
    io.unobserve(e.target);
    roots.filter(x=>(x.obs||x.el)===e.target).forEach(r=>{
      r.el.classList.add('in');
      if(r.type==='g'){r.kids.forEach(k=>k.classList.add('in'));done([r.el,...r.kids],r.ms,['mo','mo-s','mo-f','mo-p','mo-h','in'])}
      else if(r.type==='c')done([r.el],r.ms,['mo-card','mo-tc','in']);
      else if(r.type==='i')done([r.el],r.ms,['mo-img','in']);
      else if(r.type==='p')done([r.el],r.ms,['mo-pop','in']);
      else if(r.type==='w')done([r.el],r.ms,['mo-rows','in'])})
  }),{threshold:.1,rootMargin:'0px 0px -8% 0px'});
  new Set(roots.map(r=>r.obs||r.el)).forEach(el=>io.observe(el));
}
/* a thin line that grows with the page: the journey so far */
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const b=document.createElement('div');b.id='mprog';b.setAttribute('aria-hidden','true');document.body.appendChild(b);let t=false;
 const u=()=>{t=false;const h=document.documentElement.scrollHeight-innerHeight;b.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0).toFixed(4)+')'};
 addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(u)}},{passive:true});u()})();
let heroTick=false;
addEventListener('scroll',()=>{const g=document.querySelector('.upc .lsgrid');if(g){const r=g.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.75)));g.style.setProperty('--gp',p.toFixed(3))}},{passive:true});
addEventListener('scroll',()=>{const t=document.getElementById('takeover');if(t){const r=t.getBoundingClientRect(),h=t.offsetHeight-innerHeight,p=Math.max(0,Math.min(1,-r.top/Math.max(1,h)));t.style.setProperty('--tp',p.toFixed(3))}},{passive:true});
addEventListener('scroll',()=>{if(heroTick)return;heroTick=true;requestAnimationFrame(()=>{heroTick=false;const a=document.querySelector('.hero-art');if(!a)return;const r=a.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/Math.max(1,r.height)));a.style.setProperty('--hp',p.toFixed(3))})},{passive:true});
let MQ=false;
function rerender(){const y=scrollY;MQ=true;try{route()}finally{MQ=false}placeMoodPill(true);document.querySelectorAll('.enq-pane input:not([type=checkbox]):not([type=range]),.enq-pane select,.enq-pane textarea').forEach(el=>{const v=(state.fv||{})[el.id];if(v!=null)el.value=v});scrollTo(0,y);try{window.__px&&window.__px()}catch(e){}}
/* Back/Forward return to where you were; new pages start at the top and focus their heading (11 Dec 2026) */
if('scrollRestoration' in history)history.scrollRestoration='manual';
let NAV_NEW=false,scrollSaveT=0;
addEventListener('scroll',()=>{clearTimeout(scrollSaveT);scrollSaveT=setTimeout(()=>{try{history.replaceState(Object.assign({},history.state,{y:scrollY}),'')}catch(e){}},120)},{passive:true});
function onHash(){const isNew=NAV_NEW;NAV_NEW=false;if(document.querySelector('iframe.hq-ovl'))closeQuizOverlay(null,true);if(new URLSearchParams(location.search).get('quiz'))history.replaceState(history.state,'',quizURL(null));route();
  const y=history.state&&typeof history.state.y==='number'?history.state.y:null;
  if(!isNew&&y!=null)requestAnimationFrame(()=>scrollTo(0,y));else scrollTo(0,0);
  const h=document.querySelector('#view h1');if(h){if(!h.hasAttribute('tabindex'))h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}
  const lr=document.getElementById('routeLive');if(lr)lr.textContent=document.title;dispatchEvent(new Event('hj-route'))}
/* Back/Forward between pages; the quiz overlay pushes its own entry on the same page, so only a new path re-routes */
addEventListener('popstate',()=>{if(location.pathname!==LAST_PATH)onHash()});
/* an old-style #link clicked before it was rewritten still lands on the right page */
addEventListener('hashchange',()=>{const f=location.hash.slice(1);if(f&&!document.getElementById(f)){NAV_NEW=true;onHash()}});
document.getElementById('skipLink').addEventListener('click',e=>{e.preventDefault();const v=document.getElementById('view'),h=v.querySelector('h1');(h||v).setAttribute('tabindex','-1');(h||v).focus();(h||v).scrollIntoView({block:'start'})});

function renderRules(){
  if($('#rules'))$('#rules').innerHTML=Object.keys(RULES).map(k=>`<fieldset><legend>${RULES[k].label}</legend><div class="seg">${RULES[k].opts.map(o=>`<button class="chip ${state.rules[k]===o[0]?'on':''}" data-rule="${k}:${o[0]}">${o[1]}</button>`).join('')}</div></fieldset>`).join('')+'<p class="mono muted" style="flex-basis:100%;margin:0">Recommended starting point: Hybrid · Both, by trip · Both, by enquiry · EGP only. Change any of these and the wireframe updates.</p>';
  $('#curWrap').innerHTML=state.rules.cur==='multi'?`<select class="cur-sel" id="curSel" name="curSel" aria-label="Currency">${['EGP','USD','EUR'].map(c=>`<option ${state.cur===c?'selected':''}>${c}</option>`).join('')}</select>`:'';
}
function pick(w,e_scroll){
  capMoodPill();
  if(state.world===w)setWorld(null);else setWorld(w);
  /* 12 Dec 2026 (Hania): no ?mood= in the address any more; the mood stays on screen without changing the link */
  clearInterval(heroTimer);
  if(!e_scroll){rerender();return}
  document.querySelectorAll('[data-pick]').forEach(b=>{const on=b.dataset.pick===state.world;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
  placeMoodPill(true);
  $('#heroCopy').innerHTML=N('S','Seasats: full-bleed horizon morphs between worlds')+heroCopy();
  $('#worldPanel').outerHTML=worldPanel();animMarker();
  if(state.world){$('#worldPanel').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
  if(state.world)morphTo(state.world);else startCycle();
  $('#heroCap').innerHTML=heroCap();
}

document.addEventListener('click',e=>{
  const el=e.target.closest('button,[data-go]');if(!el)return;
  if(el.tagName==='A'){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault()}
  const d=el.dataset;
  if(d.lwpick!=null){state.cr.lw=+d.lwpick;state.cr.step=2}
  if(d.go){if(d.go.startsWith('play-'))state.play={};if(d.go==='trips'){Object.assign(state.f,{w:null,kind:null,dest:null,exp:null})}go(d.go);if(d.after)setTimeout(()=>{const t=document.getElementById(d.after);if(t)t.scrollIntoView({behavior:'smooth'})},350);return}
  if(d.rule){const [k,v]=d.rule.split(':');state.rules[k]=v;if(k==='cur'&&v==='egp')state.cur='EGP';renderRules();rerender();return}
  if(d.pick){if(!$('#heroSvg')){setWorld(d.pick);state.play={};go('home');return}const fromPanel=!!el.closest('#worldPanel');if(fromPanel&&state.world===d.pick)return;if(!fromPanel&&state.world===d.pick){setWorld(null);state.play={};go('home');return}state.play={};document.documentElement.classList.remove('tv-lock');pick(d.pick,fromPanel);return}
  if(d.book){state.bk={id:d.book,step:1,dep:d.bdep!=null?+d.bdep:null,n:1,mode:'full',pm:'card',outcome:'ok',busy:false,wa:true,terms:false,err:null};const t=byId(d.book);if(!fullOK(t))state.bk.mode='deposit';go('book-'+d.book);return}
  const b=state.bk;
  if(d.bid!=null){const [i,v]=d.bid.split(':');b.ids=b.ids||{};b.ids[i]=v||null;keepInputs(rerender);return}
  if(d.bdiet){const k=d.bdiet.indexOf(':'),i=d.bdiet.slice(0,k),x=d.bdiet.slice(k+1);b.diet=b.diet||{};let a=b.diet[i]||[];if(x==='No restrictions')a=a.includes(x)?[]:[x];else{a=a.filter(y=>y!=='No restrictions');a=a.includes(x)?a.filter(y=>y!==x):a.concat(x)}b.diet[i]=a;keepInputs(rerender);return}
  if(d.bopt!=null){b.opt=+d.bopt;rerender();return}
  if(d.bdep!=null){b.dep=+d.bdep;if(b.err)b.err=null;rerender();return}
  if(d.bn){b.n=Math.max(1,Math.min(10,b.n+ +d.bn));rerender();return}
  if(d.bmode){b.mode=d.bmode;rerender();return}
  if(d.pm){b.pm=d.pm;rerender();return}
  if(d.outcome){b.outcome=d.outcome;rerender();return}
  if(d.bgo){const n=+d.bgo;if(n<b.step){b.anim='back';b.step=n;b.err=null;b.payErr=false;b.dupe=false;rerender();scrollTo({top:0,behavior:'smooth'})}return}
  if(d.bstep){if(+d.bstep>0){const E=bkCheck(b);if(E){b.err=E;rerender();const f=document.querySelector('[aria-invalid=true]')||(E.dep&&document.querySelector('.bk-rows[role=radiogroup] .bk-row:not([disabled])'));if(f)f.focus();return}}b.err=null;{const n=Math.max(1,Math.min(5,b.step+ +d.bstep));b.anim=n>b.step?'next':'back';b.step=n}b.payErr=false;b.dupe=false;rerender();scrollTo({top:0,behavior:'smooth'});{const h=document.querySelector('.bk-q h2');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}return}
  if(d.sendreq){if(b.busy)return;b.terms=!!($('#terms')&&$('#terms').checked);if(!b.terms){b.err={terms:'Please tick the box to send your request.'};rerender();const f=document.getElementById('terms');if(f)f.focus();return}
    const t=byId(b.id),fv=state.fv||{},note=val('bnote');(state.fv=state.fv||{}).bnote=note;b.ref=null;
    const trav=Array.from({length:b.n},(_,i)=>i?[(fv['tn'+i]||'Traveller '+(i+1))+(fv['tp'+i]?' · '+fv['tp'+i]:'')+(fv['ta'+i]?' · '+fv['ta'+i]:''),(b.diet&&b.diet[i]||[]).join(', ')||'No dietary notes']:[(fv.ln||'')+' (lead)',(b.diet&&b.diet[0]||[]).join(', ')||'No dietary notes']);
    /* B5: /api/request makes the reference and returns it */const rows=[['Trip',t.t],['Departure',t.dates[b.dep].d],['Travellers',b.n]].concat(t.opts?[['Stay',t.opts[b.opt||0][0]]]:[]).concat([['Price shown',(t.opts?t.opts[b.opt||0][1]:t.price)==null?'Price on request':(t.opts?t.opts[b.opt||0][1]:t.price).toLocaleString()+' EGP per person · estimated total '+((t.opts?t.opts[b.opt||0][1]:t.price)*b.n).toLocaleString()+' EGP'],['Lead traveller',fv.ln||''],['Email',fv.le||''],['Phone',fv.lp||''],['Pickup',pickupText(fv)],['Trip updates on WhatsApp',b.wa!==false?'Yes':'No']]).concat(trav.map((x,i)=>['Traveller '+(i+1),x[0]+' · '+x[1]])).concat([['Note',note||'None']]);
    b.busy=true;b.sendErr=false;keepInputs(rerender);
    sendRequest('booking','Booking request: '+t.t+' · '+t.dates[b.dep].d,rows,{name:fv.ln,email:fv.le,phone:fv.lp})
      .then(j=>{b.ref=j&&j.ref?String(j.ref):null;b.busy=false;b.status='request';b.step=5;b.err=null;rerender();scrollTo({top:0,behavior:'smooth'})})
      .catch(()=>{b.busy=false;b.sendErr=true;keepInputs(rerender)});return}
  if(d.copyreq){const txt=reqText();const done=()=>{el.textContent='Copied';setTimeout(()=>{el.textContent='Copy my request'},1600)};try{navigator.clipboard.writeText(txt).then(done,()=>{})}catch(e){}return}
  const m=state.mg;
  if(d.msend){if(m.busy)return;const E={},nm=val('mname'),em=val('mem'),msg=val('mmsg'),ref=val('mref'),tp=val('mtopic')||'A question',ph=val('mph');
    if(!nm)E.mname='Tell us your name.';if(!okEmail(em))E.mem='Enter the email you used, like name@example.com.';if(!msg)E.mmsg='Tell us what you need.';
    if(Object.keys(E).length){m.err=E;keepInputs(rerender);const f=document.querySelector('[aria-invalid=true]');if(f)f.focus();return}m.err=null;m.busy=true;m.sendErr=false;keepInputs(rerender);
    sendRequest('manage','Booking message: '+tp+(ref?' · '+ref:''),[['Topic',tp],['Reference',ref||'Not given'],['Name',nm],['Email',em],['Phone',ph||'Not given'],['Message',msg]],{name:nm,email:em,phone:ph})
      .then(()=>{state.mg={sent:true};rerender();scrollTo({top:0,behavior:'smooth'})}).catch(()=>{m.busy=false;m.sendErr=true;keepInputs(rerender)});return}
  if(d.mclose){state.mg={};rerender();return}
  const c=state.cr;
  if(d.plan){c.plan=d.plan;c.step=1;go('create-form');return}
  if(d.cplan){const first=!c.plan||c.plan!==d.cplan;c.plan=d.cplan;if(d.cplan!=='celebration')c.occ=null;if(!c.nTouched)c.n={honeymoon:2,family:4,friends:6,private:4,celebration:8,different:4}[d.cplan]||c.n;c.fu={};c.unf=first?'plan':null;rerender();return}
  if(d.cocc){c.occ=d.cocc;rerender();return}
  if(d.cw){c.w=d.cw;rerender();return}
  if(d.cact){const i=c.acts.indexOf(d.cact);i<0?c.acts.push(d.cact):c.acts.splice(i,1);rerender();return}
  if(d.clw!=null){c.lw=+d.clw;rerender();return}
  if(d.cn){c.nTouched=true;c.n=Math.max(1,Math.min(200,c.n+ +d.cn));rerender();return}
  if(d.cfu){const [k,m,...r]=d.cfu.split(':'),v=r.join(':');c.fu=c.fu||{};if(m==='m'){const a=c.fu[k]||[],i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);c.fu[k]=a}else c.fu[k]=c.fu[k]===v?'':v;rerender();return}
  if(d.cper!=null){c.per=d.cper==='1';c.budget=c.per?6000:60000;rerender();return}
  if(d.cvia){c.via=d.cvia;rerender();return}
  if(d.cstep){if(+d.cstep>0&&c.step===1&&!c.plan){c.err={plan:'Choose who the trip is for to continue.'};rerender();const f=document.querySelector('[data-cplan]');if(f)f.focus();return}const n=Math.max(1,Math.min(5,c.step+ +d.cstep));c.anim=n>c.step?'next':'back';c.step=n;rerender();scrollTo({top:0,behavior:'smooth'});return}
  if(d.cgo){const n=+d.cgo;if(n!==c.step&&(n<c.step||c.plan)){c.anim=n>c.step?'next':'back';c.step=n;rerender();scrollTo({top:0,behavior:'smooth'})}return}
  /* B12 (10 Dec 2026): no dates means the dates are flexible: 'When: Not given' always goes with 'Flexible dates: Yes' */
  function crWhen(c,fv){const when=c.lw!=null?LW[c.lw].name:fv.cdate&&fv.cdate2?fv.cdate+' to '+fv.cdate2:null;return [['When',when||'Not given'],['Flexible dates',(c.flex||!when)?'Yes':'No']]}
  if(d.csend){if(c.busy)return;const P_=PLANS.find(p=>p[0]===c.plan),fv=state.fv||{},E={};
    const nm=val('cn1'),em=val('ce1'),ph=val('cp1');if(!nm)E.cn1='Tell us your name.';if(!okEmail(em))E.ce1='Enter an email like name@example.com.';if(c.via!=='Email'&&(ph.match(/\d/g)||[]).length<8)E.cp1='Add a phone number so we can '+(c.via==='WhatsApp'?'WhatsApp':'call')+' you.';
    if(Object.keys(E).length){c.err=E;keepInputs(rerender);const f=document.querySelector('[aria-invalid=true]');if(f)f.focus();return}c.err=null;
    const rows=[['Planning',(P_?P_[1]:'Not chosen')+(c.occ?' · '+c.occ:'')],['Travellers',String(c.n)],['Where',c.w?(c.w==='open'?'Not sure yet':WORLDS[c.w].name):'Not chosen'],...crWhen(c,fv),['Budget',c.budgetSet?c.budget.toLocaleString()+' EGP '+(c.per?'per person':'in total'):'Not given'],['Interests',c.acts.length?c.acts.map(a=>(EXPS.find(e=>e[0]===a)||[0,a==='party'?'A party night':'A surprise moment'])[1]).join(', '):'Open']]
      .concat(Object.values(c.fu||{}).flat().filter(Boolean).length?[['Good to know',Object.values(c.fu).flat().filter(Boolean).join(', ')]]:[])
      .concat([['In their words',fv.cidea||'None'],['Name',nm],['Email',em],['Phone',ph||'Not given'],['Best way to reach them',c.via]].concat(c.from?[['Started from',c.from]]:[]));
    c.busy=true;c.sendErr=false;keepInputs(rerender);
    sendRequest('custom','Custom trip idea: '+(P_?P_[1]:'a trip')+(c.w&&c.w!=='open'?' · '+WORLDS[c.w].name:''),rows,{name:nm,email:em,phone:ph})
      .then(()=>{state.sentInfo={kind:'create',name:nm.split(' ')[0],rows:rows.slice(0,8)};state.cr={step:1,plan:null,occ:null,w:null,acts:[],flex:false,lw:null,n:6,budget:6000,per:true,via:'WhatsApp',sent:false,fu:{}};state.fv={};go('sent');setTimeout(()=>scrollTo(0,0),30)})
      .catch(()=>{c.busy=false;c.sendErr=true;keepInputs(rerender)});return}
  if(d.papprove){state.prop.status='approved';rerender();return}
  if(d.pchanges){state.prop.status='changes';rerender();return}
  if(d.trefine){state.tlOpen=!state.tlOpen;rerender();return}
  if(d.gpick){const k=d.gpick.indexOf(':'),key=d.gpick.slice(0,k),val=d.gpick.slice(k+1);(state.fv=state.fv||{})[key]=val;if(key==='gs_'&&!state.fv.gs)state.fv.gs='';if(d.teamform){state.gr.step=1;go('create-team');return}if(d.gstart){state.gr.step=1;rerender();const t=document.getElementById('genq');if(t)t.scrollIntoView({behavior:'smooth'})}else keepInputs(rerender);return}
  if(d.gfu){const k=d.gfu.indexOf(':'),key=d.gfu.slice(0,k),val=d.gfu.slice(k+1);const G=state.gr;G.fu=G.fu||{};const a=G.fu[key]||[],i=a.indexOf(val);i<0?a.push(val):a.splice(i,1);G.fu[key]=a;rerender();return}
  if(d.gstep){const g=state.gr,n=Math.max(1,Math.min(4,(g.step||1)+ +d.gstep));g.anim=n>(g.step||1)?'next':'back';g.step=n;rerender();return}
  if(d.ggo){const g=state.gr,n=+d.ggo;if(n!==(g.step||1)){g.anim=n>(g.step||1)?'next':'back';g.step=n;rerender()}return}
  if(d.gsend){const G=state.gr;if(G.busy)return;const fv=state.fv||{},E={},nm=val('gn'),em=val('ge'),ph=val('gp');
    if(!nm)E.gn='Tell us your name and role.';if(!okEmail(em))E.ge='Enter an email like name@company.com.';
    if(Object.keys(E).length){G.err=E;keepInputs(rerender);const f=document.querySelector('[aria-invalid=true]');if(f)f.focus();return}G.err=null;
    const rows=[['Organisation',fv.go||'Not given'],['Type and size',(fv.gt||'Type not given')+' · '+(fv.gs||fv.gs_||'Not given')],['Dates',fv.gd&&fv.gd2?fv.gd+' to '+fv.gd2:(fv.gflex?'Flexible':'Not given')],['Where',fv.gw||'Not sure'],['Budget per person',fv.gb||'Not given'],['Goals',((G.fu||{}).goal||[]).join(', ')||'Not given'],['Requirements',((G.fu||{}).req||[]).join(', ')||'None noted'],['Name and role',nm],['Email',em],['Phone',ph||'Not given']];
    G.busy=true;G.sendErr=false;keepInputs(rerender);
    sendRequest('group','Group quote request: '+(fv.go||fv.gt||'a group'),rows,{name:nm,email:em,phone:ph})
      .then(()=>{state.sentInfo={kind:'group',name:nm.split(' ')[0],rows};state.gr={sent:false,step:1,fu:{}};state.fv={};go('sent');setTimeout(()=>scrollTo(0,0),30)})
      .catch(()=>{G.busy=false;G.sendErr=true;keepInputs(rerender)});return}
  if(d.scroll){const t=document.getElementById(d.scroll);if(t)t.scrollIntoView({behavior:'smooth'});return}
  if(d.search){state.f.q=$('#'+d.search).value;go('trips');return}
  if(d.fslot){state.fslot=state.fslot===d.fslot?null:d.fslot;rerender();return}
  if(d.fany){const k=d.fany,f=state.f;if(k==='where'){f.w=null;f.dest=null;setWorld(null)}else f[k]=k==='max'?1000000:k==='lvl'?0:k==='mo'?'':null;state.fslot=null;rerender();say();return}
  if(d.goKeep){go(d.goKeep);return}
  if(d.surprise){const t=TRIPS[Math.floor(Math.random()*TRIPS.length)];go('trip-'+t.id);return}
  if(d.f){const [k,v]=d.f.split(':');const val=k==='max'||k==='lvl'?+v:k==='open'?true:v;const off=k==='max'?1000000:k==='lvl'?0:k==='open'?false:k==='mo'?'':null;state.f[k]=String(state.f[k])===String(val)?off:val;if(k==='w'){state.f.dest=null;setWorld(state.f.w)}if(k==='dest'){state.f.w=null;setWorld(null)}if(k!=='open')state.fslot=null;rerender();say();return}
  if(d.fw){const w=d.fw==='all'||state.f.w===d.fw?null:d.fw;state.f.w=w;state.f.dest=null;state.fslot=null;setWorld(w);const h=curH();if(h==='trips'||/^trips-(sand|sea|summit|snow)$/.test(h)){/* the mood chip changes the address too (/trips/sea), without leaving the page */state.f._pre=w||null;history.replaceState(history.state,'',pathOf(w?'trips-'+w:'trips')+location.search);LAST_PATH=location.pathname}rerender();return}
  if(el.id==='moreBtn'){state.moreOpen=!state.moreOpen;rerender();return}
  if(d.clearf){state.mapSel=null;state.xtab=null;state.nr={sent:false,call:false,notify:false};state.fslot=null;setWorld(null);state.f={q:'',w:null,kind:null,dest:null,exp:null,mo:'',dur:'',max:1000000,lvl:0,open:false};if(/^trips-/.test(curH())){go('trips');return}rerender();return}
  if(d.ans!=null){const s=state.play;if(s.picked==null){s.prev=s.score;s.picked=+d.ans;if(+d.ans===PLAY[s.w].qs[s.i][2]){s.score++;s.last='right'}else s.last='wrong'}if(!stageUpdate('answer'))rerender();return}
  if(d.next){const s=state.play;s.i++;s.picked=null;s.prev=s.score;s.last=null;if(!stageUpdate('next'))rerender();return}
  if(d.retryq){const s=state.play;s.picked=null;s.last=null;const el=stageSync();if(el)el.classList.remove('wrong');else rerender();return}
  if(d.pickclear){setWorld(null);state.play={};go('home');return}
  if(d.env){state.env=state.env===d.env?null:d.env;rerender();return}
  if(d.replay){state.play={w:state.play.w,i:0,score:0,cam:0,picked:null,started:true,imm:state.play.imm};if(!stageUpdate('reset'))rerender();return}
  if(d.start){state.play.started=true;state.play.imm=true;stageUpdate('reset');return}
  if(d.exit){state.play.imm=false;stageSync();return}
  if(d.ttab){state.tripTab=d.ttab;rerender();return}
  if(d.addon!=null){const a=state.addons=state.addons||[],i=a.indexOf(+d.addon);i<0?a.push(+d.addon):a.splice(i,1);rerender();return}
  if(d.rtag){state.readTag=d.rtag;rerender();flt('.jr-list .al-rows');return}
  if(d.favk){state.favK=d.favk;rerender();return}
  if(d.nrsend){const nr=state.nr;if(nr.busy)return;nr.notify=!!($('#nrnotify')&&$('#nrnotify').checked);const E={},nm=val('nrname'),via=val('nrvia'),what=val('nrwhat');
    if(!nm)E.nrname='Tell us your name.';if(!okEmail(via)&&(via.match(/\d/g)||[]).length<8)E.nrvia='Add a WhatsApp number or an email.';
    if(Object.keys(E).length){nr.err=E;keepInputs(rerender);return}nr.err=null;nr.busy=true;nr.sendErr=false;keepInputs(rerender);
    sendRequest('trip-idea','Looking for a trip: '+(what||'').slice(0,60),[['What they have in mind',what||'Not given'],['Name',nm],['WhatsApp or email',via],['Tell them when a trip like this opens',nr.notify?'Yes':'No']],{name:nm,email:okEmail(via)?via:'',phone:okEmail(via)?'':via})
      .then(()=>{nr.busy=false;nr.sent=true;rerender()}).catch(()=>{nr.busy=false;nr.sendErr=true;keepInputs(rerender)});return}
  if(d.nodemo){state.f={q:'',w:'sea',kind:'day',dest:null,exp:null,mo:'May',dur:'',max:2000,lvl:5,open:false};state.nr={sent:false,call:false,notify:false};go('trips');return}
  if(d.mstop!=null){state.madeStop=+d.mstop;rerender();const on=document.querySelector('.stop.on');if(on)on.scrollIntoView({block:'nearest',inline:'center'});return}
  if(d.madeuse){const m=MADE.find(x=>x.id===d.madeuse)||(c=>c&&{plan:c.plan,occ:c.occ,w:c.w,acts:[],n:6,budget:6000,t:c.t})(CREATED.find(x=>x.id===d.madeuse));state.cr={step:2,plan:m.plan,occ:m.occ,w:m.w,acts:m.acts.slice(),flex:true,lw:null,n:m.n,budget:m.budget,per:true,via:'WhatsApp',sent:false,from:m.t};go('create-form');return}
  if(d.cblank){state.cr={step:1,plan:null,occ:null,w:null,acts:[],flex:false,lw:null,n:6,budget:6000,per:true,via:'WhatsApp',sent:false};rerender();return}
  if(d.mic){listen();return}
  if(d.voice){state.voice=!state.voice;rerender();if(state.voice)say();else try{speechSynthesis.cancel()}catch(e){}return}
  if(d.mappin){if(d.mappin!=='none'&&GEO[d.mappin])mapFly(GEO[d.mappin][0],GEO[d.mappin][1],MAPXY[d.mappin]?7:4.6);state.mapSel=d.mappin==='none'?null:d.mappin;rerender();return}
  if(d.mzto){const D=mapDims();if(D){const w=D.w;mapFly(31.6,27.3,3.8);const f=state.mz;state.mz=state.mz;state.mzFrom=null;w.classList.add('ease','fly');mapClamp();setTimeout(()=>w.classList.remove('ease','fly'),900)}return}
  if(d.mz){const w=document.querySelector('#bigMap .mapworld');if(d.mz==='reset'){state.mzFrom={...state.mz};mapHome();state.mapSel=null;rerender()}else mapZoom(d.mz==='in'?1.5:1/1.5);return}
  if(d.share){state.share=d.share==='close'?null:d.share;keepInputs(rerender);return}
  if(d.xmode){state.xmode=d.xmode;if(d.xgo){if(d.xw){state.f.w=d.xw;state.f.dest=null;setWorld(d.xw)}go('explore');return}if(d.xw){state.f.w=d.xw;state.f.dest=null;setWorld(d.xw)}if(d.xexp){state.f.exp=d.xexp;state.f.w=null;state.mapSel=null}rerender();return}
  if(d.flip){(state.flip=state.flip||[]).push(d.flip);rerender();return}
  if(d.dtab){state.destTab=d.dtab;rerender();return}
  if(d.xtab){state.xtab=state.xtab===d.xtab?null:d.xtab;rerender();return}
  {const bd=e.target.closest('.stampb,.stampc,.tcard-badges>*,.hud-pips');if(bd&&!bd.classList.contains('hud-pips')){bd.classList.remove('spin');void bd.offsetWidth;bd.classList.add('spin')}}
  if(d.tview){state.tripView=d.tview;rerender();return}
  if(d.dview){state.destView=d.dview;rerender();return}
  if(d.texp!=null){state.f.exp=d.texp||null;rerender();return}
  if(d.calmi!=null){state.calM=+d.calmi;state.calD=null;rerender();return}
  if(d.calw!=null){state.calW=d.calw||null;rerender();return}
  if(d.calm){state.calM=Math.max(0,Math.min(CALM.length-1,state.calM+(d.calm==='next'?1:-1)));state.calD=null;rerender();return}
  if(d.calday!=null&&!d.go){state.calD=d.calday||null;rerender();return}
  if(d.calnext){const cur=state.calD||iso(CALM[state.calM]);const l=LW.find(l=>l.start>cur&&l.start<iso(new Date(CALM[11].getFullYear(),CALM[11].getMonth()+1,1,12)))||LW[0];const dt=new Date(l.start+'T12:00:00');state.calM=CALM.findIndex(m=>m.getFullYear()===dt.getFullYear()&&m.getMonth()===dt.getMonth());state.calD=l.start;rerender();return}
  if(d.rw){pkWorld(d.rw);return}
  if(d.pk){state.packed[d.pk]=!state.packed[d.pk];pkSync();return}
  if(d.nrcall){state.nr.call=true;rerender();return}
  if(d.swipe!=null){fling(+d.swipe);return}
  if(d.restart){state.match={i:0,likes:[],hist:[]};rerender();return}
  if(d.undo){const m=state.match,h=m.hist||[];if(!m.i)return;const was=h.pop();m.i--;if(was)m.likes.pop();state.persona=null;rerender();const t=document.getElementById('mqTitle'),lr=document.getElementById('routeLive'),b=document.querySelector('[data-swipe="'+(was?1:0)+'"]');if(b)b.focus({preventScroll:true});if(lr)lr.textContent='Undone. '+(t?t.textContent:'');return}
});
document.addEventListener('change',e=>{
  if(e.target.closest&&e.target.closest('.enq-pane')&&e.target.id&&e.target.tagName==='SELECT'){(state.fv=state.fv||{})[e.target.id]=e.target.value}
  if(e.target.id==='lpk'){const w=document.getElementById('lpkxW');if(w){const on=e.target.value===PICK_ELSE;w.style.display=on?'':'none';if(on)w.querySelector('input').focus()}}
  const id=e.target.id,f=state.f;
  if(id==='curSel'){state.cur=e.target.value;rerender();return}
  if(id==='fmo'){f.mo=e.target.value;rerender()}
  if(id==='fdest'){f.dest=e.target.value||null;rerender()}
  if(id==='fexp'){f.exp=e.target.value||null;rerender()}
  if(id==='fkind'){f.kind=e.target.value||null;rerender()}
  if(id==='fdur'){f.dur=e.target.value;rerender()}
  if(id==='flvl'){f.lvl=+e.target.value||0;rerender()}
  if(id==='fopen'){f.open=e.target.checked;rerender()}
  if(id==='fmax'){f.max=+e.target.value;rerender()}
  if(id==='tsort'){state.tsort=e.target.value;rerender();return}
  if(id==='gflex'){(state.fv=state.fv||{}).gflex=e.target.checked}
  if(id==='cflex'){state.cr.flex=e.target.checked}
  if(id==='terms'&&state.bk){state.bk.terms=e.target.checked;if(state.bk.err&&state.bk.err.terms){state.bk.err=null;const m=document.getElementById('terms-e');if(m)m.remove()}}
  if(id==='lwa'&&state.bk){state.bk.wa=e.target.checked}
  if(e.target.dataset.popt!=null){state.prop.opts[+e.target.dataset.popt]=e.target.checked;rerender()}
});
document.addEventListener('input',e=>{
  if(e.target.closest&&e.target.closest('.enq-pane')&&e.target.id&&e.target.type!=='range'&&e.target.type!=='checkbox'){(state.fv=state.fv||{})[e.target.id]=e.target.value}
  if(e.target.id==='cbudn'){/* 12 Dec 2026 (Hania): type the budget, any amount; the slider follows */const v=+e.target.value.replace(/[^0-9]/g,'');if(v){state.cr.budget=v;state.cr.budgetSet=true;const r=$('#cbud');if(r)r.value=Math.min(v,+r.max);$('#cbudv').textContent=v.toLocaleString()+' EGP '+(state.cr.per?'per person':'in total');if(r)r.setAttribute('aria-valuetext',$('#cbudv').textContent)}return}
  if(e.target.id==='cbud'){const n_=$('#cbudn');if(n_)n_.value=(+e.target.value).toLocaleString();state.cr.budget=+e.target.value;state.cr.budgetSet=true;/* U-CRE1: only a moved slider counts as an answer */$('#cbudv').textContent=state.cr.budget.toLocaleString()+' EGP '+(state.cr.per?'per person':'in total');e.target.setAttribute('aria-valuetext',$('#cbudv').textContent)}
  if(e.target.id==='fmax'){$('#fmaxv').textContent=(+e.target.value).toLocaleString()+' EGP'}
});
document.addEventListener('pointermove',e=>{const el=document.querySelector('.stage');if(!el||e.pointerType==='touch')return;const r=el.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom)return;el.style.setProperty('--px',((e.clientX-r.left)/r.width*2-1).toFixed(3));el.style.setProperty('--py',((e.clientY-r.top)/r.height*2-1).toFixed(3))},{passive:true});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&state.play&&state.play.imm){state.play.imm=false;stageSync();return}
  if((e.target.id==='q0'||e.target.id==='q1')&&e.key==='Enter'){state.f.q=e.target.value;go('trips');return}
  if($('#topCard')&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))fling(e.key==='ArrowRight');
});
$('#notesBtn')&&$('#notesBtn').addEventListener('click',e=>{const on=frame.classList.toggle('notes-on');e.currentTarget.setAttribute('aria-pressed',on)});
$('#rulesBtn')&&$('#rulesBtn').addEventListener('click',e=>{const o=$('#rules').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o);e.currentTarget.classList.toggle('on',o)});
/* U-NAV2: the menu is a modal dialog. The page behind is inert, Tab stays inside, Escape or close returns focus to the menu button. */
const MENU_BG=()=>['#view','#nextbar','footer.foot','header.nav .logo','header.nav .navpill'].map(q=>$(q)).filter(Boolean);
function menuInert(on){MENU_BG().forEach(el=>{if(on)el.setAttribute('inert','');else el.removeAttribute('inert')})}
function closeMenu(){const m=$('#menuov');if(m&&!m.hidden&&!m.classList.contains('closing')){m.classList.add('closing');$('#menuBtn').setAttribute('aria-expanded','false');menuInert(false);const back=m.contains(document.activeElement);setTimeout(()=>{m.hidden=true;m.classList.remove('closing');if(back)$('#menuBtn').focus()},150)}}
$('#menuov').addEventListener('keydown',e=>{if(e.key!=='Tab')return;const f=[...$('#menuov').querySelectorAll('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x=>x.offsetParent!==null||getComputedStyle(x).position==='fixed');if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
$('#menuBtn').addEventListener('click',e=>{const m=$('#menuov'),b=e.currentTarget;if(m.hidden){b.setAttribute('aria-expanded','true');const kb=e.detail===0;m.classList.toggle('kb',kb);setTimeout(()=>{m.hidden=false;m.style.top='0px';menuInert(true);const f=m.querySelector('.mo-links button,.mo-links a.bl');if(f)f.focus({preventScroll:true})},kb?0:100)}else closeMenu()});
$('#menuClose').addEventListener('click',closeMenu);
$('#menuov').addEventListener('click',e=>{if(e.target.closest('[data-go],button[data-pick]'))setTimeout(closeMenu,0)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

function keepInputs(fn){const v={};view.querySelectorAll('input[id],select[id],textarea[id]').forEach(e=>{v[e.id]=e.type==='checkbox'?e.checked:e.value});fn();Object.keys(v).forEach(id=>{const e=document.getElementById(id);if(!e)return;if(e.type==='checkbox')e.checked=v[id];else e.value=v[id]})}
let busy=false;
function fling(like){
  if(busy)return;const card=$('#topCard');if(!card)return;busy=true;
  card.style.transform=`translateX(${like?520:-520}px) rotate(${like?24:-24}deg)`;
  card.querySelector(like?'.yes':'.no').style.opacity=1;
  const m=state.match;(m.hist=m.hist||[]).push(!!like);if(like)m.likes.push(CARDS[m.i].w);m.i++;
  setTimeout(()=>{busy=false;rerender();const b=document.querySelector('[data-swipe="'+(like?1:0)+'"]'),t=document.getElementById('mqTitle'),lr=document.getElementById('routeLive');if(b)b.focus({preventScroll:true});if(lr)lr.textContent=t?t.textContent:''},matchMedia('(prefers-reduced-motion: reduce)').matches?0:280);
}
function bindSwipe(){
  const card=$('#topCard');let sx=0,dx=0,down=false;
  card.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;dx=0;card.classList.add('drag');card.setPointerCapture(e.pointerId)});
  card.addEventListener('pointermove',e=>{if(!down)return;dx=e.clientX-sx;card.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;
    card.querySelector('.yes').style.opacity=Math.max(0,dx/120);card.querySelector('.no').style.opacity=Math.max(0,-dx/120)});
  const up=()=>{if(!down)return;down=false;card.classList.remove('drag');
    if(Math.abs(dx)>100)fling(dx>0);else{card.style.transform='';card.querySelectorAll('.stamp').forEach(s=>s.style.opacity=0)}};
  card.addEventListener('pointerup',up);card.addEventListener('pointercancel',up);
}
renderRules();
{const m=new URLSearchParams(location.search).get('mood');if(m&&WORLDS[m]){setWorld(m);heroW=m}if(m!==null){const u=new URL(location.href);u.searchParams.delete('mood');history.replaceState(history.state,'',u)}}
route();
requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.add('ready')));
{const fr=document.getElementById('frame');if(fr){smartText(fr);brandNoTranslate(fr)}}
{const q=new URLSearchParams(location.search).get('quiz');if(q)setTimeout(()=>openQuiz(q,true),0)}
})();

/* swipe between phases of the create form */
(function(){let sx=0,sy=0,on=false;const v=document.getElementById('view');
v.addEventListener('touchstart',e=>{const t=e.target;on=!!t.closest('.enq-pane')&&!t.closest('input,textarea,select');const p=e.touches[0];sx=p.clientX;sy=p.clientY},{passive:true});
v.addEventListener('touchend',e=>{if(!on)return;on=false;const p=e.changedTouches[0],dx=p.clientX-sx,dy=p.clientY-sy;if(Math.abs(dx)<70||Math.abs(dy)>Math.abs(dx)*.6)return;
const b=document.querySelector(dx<0?'.enq-nav [data-nav="1"]:not(:disabled)':'.enq-nav [data-nav="-1"]');if(b)b.click()},{passive:true})})();

/* light / dark switch: light by default, one theme for the whole site */
document.documentElement.removeAttribute('data-theme');try{localStorage.removeItem('hj-theme')}catch(e){}

/* experiences list: hover or focus picks the image */
function alOn(L,r){if(!L||L.dataset.a===r.dataset.i)return;L.dataset.a=r.dataset.i;L.querySelectorAll('.al-row').forEach(x=>x.classList.toggle('on',x===r));L.querySelectorAll('.al-pane').forEach((p,i)=>p.classList.toggle('on',i===+r.dataset.i))}
document.addEventListener('mouseover',e=>{const r=e.target.closest&&e.target.closest('.al-row');if(!r)return;alOn(r.closest('.alist'),r)});
new MutationObserver(()=>{document.querySelectorAll('.al-pane img[loading="lazy"]').forEach(i=>{(window.requestIdleCallback||setTimeout)(()=>{i.loading='eager'},{timeout:3000})})}).observe(document.getElementById('view')||document.body,{childList:true});
document.addEventListener('focusin',e=>{const r=e.target.closest&&e.target.closest('.al-row');if(!r)return;alOn(r.closest('.alist'),r)});

/* seamless scroll: scroll-linked drift for headlines, cards and the photos inside them */
(function(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const SKIP='.enq,.stage,.hero,.memed,.menuov,.hud,header,.foot,.proto,.ls .ls-img';
let items=[],ticking=false,rafOn=false;
function collect(){items=[];const view=document.getElementById('view')||document.body;
 const add=(el,kind,amp)=>{if(el.closest(SKIP)&&!(kind==='img'))return;if(el.closest('.enq,.stage,.hero,.memed,.menuov,.foot'))return;el.classList.add(kind==='img'?'px-img':'px');items.push({el,kind,amp,v:0})};
 view.querySelectorAll('h1,h2,.favE-q,.ostory-q,.xsub,.xh,.eyebrow').forEach(el=>add(el,'text',-22));
 
 
 update(true)}
function update(force){const vh=innerHeight;items.forEach(it=>{const r=it.el.getBoundingClientRect();
  if(r.bottom<-200||r.top>vh+200){if(force)it.el.style.setProperty('--px','0');return}
  const c=(r.top+r.height/2-vh/2)/vh;let t=Math.max(-1.2,Math.min(1.2,c))*(it.kind==='img'?-it.amp:it.amp)*-1;
  it.t=t;if(force){it.v=t;it.el.style.setProperty('--px',t.toFixed(1))}})}
function frame(){rafOn=false;let moving=false;const vh=innerHeight;
 items.forEach(it=>{const r=it.el.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;
  const c=(r.top+r.height/2-vh/2)/vh;const t=Math.max(-1.2,Math.min(1.2,c))*it.amp;
  it.v+=(t-it.v)*.14;if(Math.abs(t-it.v)>.05)moving=true;it.el.style.setProperty('--px',it.v.toFixed(2))});
 if(moving&&!rafOn){rafOn=true;requestAnimationFrame(frame)}}
addEventListener('scroll',()=>{if(!rafOn){rafOn=true;requestAnimationFrame(frame)}},{passive:true});
addEventListener('resize',()=>{collect()});window.__px=collect;
const v=document.getElementById('view');if(v)new MutationObserver(()=>{clearTimeout(collect.t);collect.t=setTimeout(collect,120)}).observe(v,{childList:true});
collect();})();

/* trip detail: highlight the section you are reading in the sticky switcher */
(function(){let t=false;function spy(){t=false;const nav=document.querySelector('.tx-nav');if(!nav)return;const secs=[...document.querySelectorAll('.tx-s')];if(!secs.length)return;const y=(document.querySelector('.nav')?.offsetHeight||72)+90;let cur=secs[0];secs.forEach(e=>{if(e.getBoundingClientRect().top<=y)cur=e});nav.querySelectorAll('.tx-nav-in button,.tx-nav-in a.bl').forEach(b=>{const on=b.dataset.scroll===cur.id;b.classList.toggle('on',on);if(on&&nav.scrollWidth>0){const r=b.parentElement;if(r.scrollWidth>r.clientWidth){const l=b.offsetLeft-r.clientWidth/2+b.offsetWidth/2;r.scrollTo?.({left:l})}}})}
addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(spy)}},{passive:true});})();

/* World quiz embed: size the frame, follow its links */
window.addEventListener('message',e=>{const m=e.data;if(!m||!m.hq)return;const f=[...document.querySelectorAll('iframe.hq')].find(x=>x.contentWindow===e.source);if(!f)return;if(m.ready&&f.classList.contains('hq-ovl')&&window.hoshiLoad)hoshiLoad.now();if(m.open){openQuiz(m.open);return}if(m.h)f.style.height=m.h+'px';if('full' in m){if(!m.full&&f.classList.contains('hq-ovl')){closeQuizOverlay(f);return}f.classList.toggle('hq-full',!!m.full);document.documentElement.classList.toggle('hq-lock',!!m.full)}if(m.go&&/^trips-(sand|sea|summit|snow)$/.test(m.go)){if(f.classList.contains('hq-ovl')){closeQuizOverlay(f,true)}const b=document.createElement('button');b.hidden=true;b.dataset.go=m.go;document.body.appendChild(b);b.click();b.remove()}});

/* Hero swipe between worlds */
(()=>{let x0=null,y0=0;document.addEventListener('pointerdown',e=>{if(e.target.closest('#heroScenes,.hero-art')&&!e.target.closest('button,a')){x0=e.clientX;y0=e.clientY}});document.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)<50||Math.abs(dx)<Math.abs(dy))return;const W=['sand','sea','summit','snow'],s=document.getElementById('hsStrip'),cur=+(s&&s.style.getPropertyValue('--i'))||0,n=(cur+(dx<0?1:-1)+4)%4,b=document.querySelector(`#moodpick [data-pick="${W[n]}"]`);if(b)b.click()})})();

/* Hero sticker: open that world's quiz full screen */
/* ---------- Host with us dialog ---------- */
function hostForm(st){st=st||{};const E=st.err||{};const f=(id,label,inp)=>`<div class="field"><label for="${id}">${label}</label>${inp}${E[id]?`<span class="ferr" id="${id}-e" role="alert">${E[id]}</span>`:''}</div>`,ai=id=>E[id]?`aria-invalid="true" aria-describedby="${id}-e"`:'';
  if(st.sent)return `<div class="hd-in"><div class="hd-head"><h2>Thanks for reaching out!</h2><button class="hd-x" data-hostclose="1" aria-label="Close">✕</button></div><p>We've received your details and will get back to you if there's an opportunity to collaborate. Until then, keep exploring!</p><span class="hb-st" style="justify-self:start">No open roles right now</span><div><button class="btn solid" data-hostclose="1">Close</button></div></div>`;
  return `<form class="hd-in" id="hostF" novalidate><div class="hd-head"><div style="display:grid;gap:8px"><h2>Host with us</h2><span class="hb-st" style="justify-self:start">No open roles right now</span></div><button type="button" class="hd-x" data-hostclose="1" aria-label="Close">✕</button></div>
  <p style="margin:0">No open roles at the moment, but we're always happy to meet interesting people who share our love for exploring. Whether you're a host, guide, photographer or simply have something special to bring to Hajeela, we'd love to hear from you.</p>
  <div class="hd-grid">${f('hname','Full name',`<input id="hname" name="hname" autocomplete="name" ${ai('hname')} aria-required="true">`)}${f('hemail','Email',`<input id="hemail" name="hemail" type="email" spellcheck="false" autocapitalize="off" autocomplete="email" ${ai('hemail')} aria-required="true">`)}
  ${f('hphone','Phone <span class="muted">(optional)</span>','<input id="hphone" name="hphone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+20">')}${f('hint','You are interested in',`<select id="hint" name="hint" ${ai('hint')} aria-required="true"><option value="">Choose one</option><option>Host</option><option>Tour Guide</option><option>Photographer</option><option>Other</option></select>`)}</div>
  ${f('habout','Tell us about yourself',`<textarea id="habout" name="habout" rows="4" ${ai('habout')} aria-required="true"></textarea>`)}
  ${f('hlink','Portfolio or Instagram link <span class="muted">(optional)</span>',`<input id="hlink" name="hlink" inputmode="url" placeholder="instagram.com/yourname" ${ai('hlink')}>`)}
  ${f('hfile','CV or portfolio <span class="muted">(optional · PDF, Word, JPG or PNG, up to 3 MB)</span>',`<input id="hfile" name="hfile" type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" ${ai('hfile')}>`)}
  <div class="hd-hp" aria-hidden="true"><label for="hhp">Leave this empty</label><input id="hhp" name="hhp" tabindex="-1" autocomplete="off"></div>
  ${st.sendErr?HJ.reqFail():''}
  <div class="row"><button type="submit" class="btn solid" ${st.busy?'disabled aria-busy="true"':''}>${st.busy?'Sending…':'Send'}</button><span class="small muted">Goes straight to ${HJ.REQ_TO}</span></div></form>`}
function hostOpen(){let d=document.getElementById('hostDlg');if(!d){d=document.createElement('dialog');d.id='hostDlg';d.className='hostdlg';d.setAttribute('aria-label','Host with us');document.body.appendChild(d);
    d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-hostclose]')){d.close()}});
    d.addEventListener('close',()=>{document.documentElement.classList.remove('hq-lock');HJ.state.host={};const t=d._trig;d._trig=null;if(t&&t.isConnected)t.focus({preventScroll:true})});
    d.addEventListener('submit',e=>{e.preventDefault();hostSend()})}
  HJ.state.host={};d.innerHTML=hostForm(HJ.state.host);if(!d.open){d._trig=document.activeElement;d.showModal();document.documentElement.classList.add('hq-lock')}setTimeout(()=>{const i=d.querySelector('#hname');if(i)i.focus()},60)}
function hostKeep(fn){const d=document.getElementById('hostDlg'),v={};d.querySelectorAll('input[id]:not([type=file]),select[id],textarea[id]').forEach(e=>v[e.id]=e.value);const fileIn=d.querySelector('#hfile'),files=fileIn&&fileIn.files;fn();Object.keys(v).forEach(id=>{const e=d.querySelector('#'+id);if(e)e.value=v[id]});if(files&&files.length){try{d.querySelector('#hfile').files=files}catch(e){}}}
function readB64(file){return new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]||'');r.onerror=no;r.readAsDataURL(file)})}
async function hostSend(){const d=document.getElementById('hostDlg'),H=HJ.state.host=HJ.state.host||{};if(H.busy)return;const g=id=>(d.querySelector('#'+id)||{}).value?.trim()||'';
  const E={},nm=g('hname'),em=g('hemail'),ph=g('hphone'),it=g('hint'),ab=g('habout'),ln=g('hlink'),hp=g('hhp'),file=(d.querySelector('#hfile').files||[])[0];
  if(!nm)E.hname='Tell us your name.';if(!HJ.okEmail(em))E.hemail='Enter an email like name@example.com.';if(!it)E.hint='Choose what you are interested in.';if(!ab)E.habout='Tell us a little about yourself.';
  if(file&&(file.size>3*1024*1024||!/\.(pdf|docx?|jpe?g|png)$/i.test(file.name)))E.hfile='Use a PDF, Word file, JPG or PNG up to 3 MB.';
  if(Object.keys(E).length){H.err=E;hostKeep(()=>{d.innerHTML=hostForm(H)});const f=d.querySelector('[aria-invalid=true]');if(f)f.focus();return}
  H.err=null;H.busy=true;H.sendErr=false;hostKeep(()=>{d.innerHTML=hostForm(H)});
  try{const att=file?{name:file.name,type:file.type||({pdf:'application/pdf',doc:'application/msword',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png'})[file.name.split('.').pop().toLowerCase()],content:await readB64(file)}:null;
    await HJ.sendRequest('host','Host with us: '+it+' · '+nm,[['Interested in',it],['Name',nm],['Email',em],['Phone',ph||'Not given'],['About them',ab],['Portfolio or Instagram',ln||'Not given'],['Attachment',file?file.name:'None']],{name:nm,email:em,phone:ph,attachment:att,hp});
    HJ.state.host={sent:true};d.innerHTML=hostForm(HJ.state.host)}
  catch(e){H.busy=false;H.sendErr=true;hostKeep(()=>{d.innerHTML=hostForm(H)})}}
document.addEventListener('click',e=>{if(e.target.closest('[data-host]')){e.preventDefault();hostOpen()}});
/* Every quiz opens the same way: one full-screen layer on <body>, never inside a transformed section (8 Dec 2026) */
/* The quiz has its own address (?quiz=sand): Back closes it, a shared link opens it, any page change closes it,
   the page behind is inert and focus goes back to whatever opened it (11 Dec 2026) */
let QUIZ_TRIG=null,QUIZ_PUSHED=false;
/* 12 Dec 2026 (Hania): no ?quiz= in the address; the open quiz is remembered in history.state so Back still closes it */
const quizQ=()=>(history.state&&history.state.hqq)||new URLSearchParams(location.search).get('quiz');
function quizURL(w){const u=new URL(location.href);u.searchParams.delete('quiz');return u}
function closeQuizOverlay(f,viaPop){f=f||document.querySelector('iframe.hq-ovl');if(!f)return;f.remove();document.documentElement.classList.remove('hq-lock');const fr=document.getElementById('frame');if(fr)fr.inert=false;
  if(!viaPop&&quizQ()){if(QUIZ_PUSHED){QUIZ_PUSHED=false;history.back()}else{const st=Object.assign({},history.state);delete st.hqq;history.replaceState(st,'',quizURL(null))}}
  QUIZ_PUSHED=false;const t=QUIZ_TRIG;QUIZ_TRIG=null;if(t&&t.isConnected)t.focus({preventScroll:true})}
addEventListener('popstate',()=>{const q=quizQ(),f=document.querySelector('iframe.hq-ovl');if(!q&&f){QUIZ_PUSHED=false;closeQuizOverlay(f,true)}else if(q&&!f)openQuiz(q,true)});
function openQuiz(w,fromUrl){if(!/^(sand|sea|summit|snow)$/.test(w)||document.querySelector('iframe.hq-ovl'))return;QUIZ_TRIG=document.activeElement;if(!fromUrl&&quizQ()!==w){history.pushState(Object.assign({},history.state,{hqq:w}),'',quizURL(w));QUIZ_PUSHED=true}else if(fromUrl&&new URLSearchParams(location.search).get('quiz')){history.replaceState(Object.assign({},history.state,{hqq:w}),'',quizURL(w))}const fr=document.getElementById('frame');if(fr)fr.inert=true;const f=document.createElement('iframe');f.className='hq hq-full hq-ovl';f.title=w.charAt(0).toUpperCase()+w.slice(1)+' quiz';f.src='/quiz?embed=1&enter=1#'+w;/* B15 (10 Dec 2026): the loader goes the moment the quiz says its first question is on screen (m.ready), with a safety timeout */if(window.hoshiLoad){hoshiLoad.show(w);setTimeout(function(){hoshiLoad.now()},6000)}document.body.appendChild(f);document.documentElement.classList.add('hq-lock');f.focus()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-hqenter]');if(!b)return;e.preventDefault();e.stopPropagation();openQuiz(b.dataset.hqenter)},true);

/* Header transparency while scrolling */
(()=>{let y=scrollY;addEventListener('scroll',()=>{const n=scrollY,d=n-y;if(Math.abs(d)<6)return;document.documentElement.classList.toggle('nav-hid',d>0&&n>120);y=n;const tx=document.querySelector('.tx-nav');if(tx){const pv=tx.previousElementSibling,nh=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--navh0'))||72;tx.classList.toggle('stuck',!!pv&&pv.getBoundingClientRect().bottom+parseFloat(getComputedStyle(tx).marginTop)<=nh+1)}},{passive:true});addEventListener('hj-route',()=>document.documentElement.classList.remove('nav-hid'))})();
(()=>{const f=()=>{const h=document.querySelector('.hero');document.documentElement.classList.toggle('over-hero',!!h&&scrollY<40)};addEventListener('scroll',f,{passive:true});addEventListener('hj-route',()=>setTimeout(f,50));new MutationObserver(f).observe(document.getElementById('view'),{childList:true});f()})();

/* B1 (10 Dec 2026): App coming soon notify form. The email is checked here, sent with sendRequest('app-notify'), and the thanks shows only when the server answers ok. On failure, the same error block as booking. */
document.addEventListener('submit',async e=>{const f=e.target.closest('[data-soon-form]');if(!f)return;e.preventDefault();
  const i=f.querySelector('input'),b=f.querySelector('button[type=submit]'),er=document.getElementById('soonEmail-e'),fail=document.getElementById('soonFail'),v=String(i.value||'').trim();
  if(fail)fail.innerHTML='';
  if(!HJ.okEmail(v)){er.textContent=v?'That email looks wrong. Try name@example.com.':'Enter your email, like name@example.com.';er.hidden=false;i.setAttribute('aria-invalid','true');i.focus();return}
  er.hidden=true;i.removeAttribute('aria-invalid');if(b.disabled)return;b.disabled=true;b.setAttribute('aria-busy','true');
  try{await HJ.sendRequest('app-notify','App launch: tell me when it is ready',[['Email',v],['Asked for','An email when the Hajeela app is out']],{email:v});f.hidden=true;const ok=document.getElementById('soonOk');if(ok)ok.hidden=false}
  catch(x){if(fail)fail.innerHTML=HJ.reqFail()}
  finally{b.disabled=false;b.removeAttribute('aria-busy')}});

/* 12 Dec 2026 (Hania): footer link lists open and close on phones */
(function(){function setup(){document.querySelectorAll('.foot-col').forEach(function(c){var h=c.querySelector('.fh');if(!h||h.dataset.fold)return;h.dataset.fold=1;h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded','false');
  var t=function(){var o=c.classList.toggle('open');h.setAttribute('aria-expanded',o?'true':'false')};h.addEventListener('click',t);h.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}})})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();new MutationObserver(setup).observe(document.body,{childList:true,subtree:false})})();

/* 12 Dec 2026 (Hania): three stickers on the right of the footer's contact block (phones); decoration only */
(()=>{const fc=document.querySelector('.foot-contact');if(!fc||fc.querySelector('.foot-stk'))return;
  const s=document.createElement('span');s.className='foot-stk';s.setAttribute('aria-hidden','true');
  s.innerHTML=['see-you-out-there','mentally-on-a-trip','go-where-it-goes'].map((n,i)=>`<img class="fs fs-${i+1}" src="/img/stickers/svg/${n}.svg" alt="" loading="lazy" decoding="async">`).join('');
  fc.appendChild(s);
  /* desktop (Hania, yes 13:26): the same three stickers beside the footer slogan */
  const ft=document.querySelector('.foot');if(ft&&!ft.querySelector('.foot-stk-d')){const d=s.cloneNode(true);d.className='foot-stk-d';ft.appendChild(d)}})();
