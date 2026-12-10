// Case 2: In Pace Requiescat. Hospital investigation in development.
(function(){
'use strict';
const HOSPITAL='3285 Broad St';
const MORTIMER='poe-case2-mortimer', SURGERY='poe-case2-surgery', OUTPATIENT='poe-case2-outpatient';
const TRANSPLANT='poe-case2-transplant', GENERAL='poe-case2-general-medicine';
const contexts=[MORTIMER,SURGERY,OUTPATIENT,TRANSPLANT,GENERAL];
const CASE2_HOUSE_SCENES=['poe-case2-sherry1','poe-case2-sherry2','poe-case2-sherry3','poe-case2-sherry4','poe-case2-sherry5','poe-case2-sherry6','poe-case2-chief'];
const CASE2_END='poe-case2-endcase', CASE2_RESCUE_REPORT='Dr. Polipo Thank You Letter';
contexts.push(...CASE2_HOUSE_SCENES,CASE2_END);
const markup=`
<section id="poe-case2-mortimer" class="context hidden" style="max-width:780px;margin:auto;text-align:center">
 <h2>St Arthelais | Patient Recovery | Room 412</h2>
 <img src="imagine_images/st_art_mortimer_room.jpg" alt="Mortimer Geier's recovery room" class="poe-location-photo">
 <p id="poe-case2-mortimer-answer" class="response">Mortimer: Hello there, Detective. I hear you are to thank.</p>
 <form id="poe-case2-mortimer-form"><input id="poe-case2-mortimer-question" aria-label="Ask Mortimer Geier" placeholder="Ask a question"><button type="submit">Speak</button></form>
 <button type="button" class="poe-case2-reception">Return to hospital reception</button>
</section>
<section id="poe-case2-surgery" class="context hidden" style="max-width:780px;margin:auto;text-align:center">
 <h2>St Arthelais | Surgical Services</h2>
 <img src="imagine_images/st_art_surgical.jpg" alt="Surgical Services" class="poe-location-photo">
 <p id="poe-case2-surgery-answer" class="response">Surgical Receptionist: You will need an appointment to see anyone in Surgical Services.</p>
 <form id="poe-case2-surgery-form"><input id="poe-case2-surgery-question" aria-label="Ask Surgical Receptionist" placeholder="Ask a question"><button type="submit">Speak</button></form>
 <button type="button" class="poe-case2-reception">Return to hospital reception</button>
</section>
<section id="poe-case2-outpatient" class="context hidden" style="max-width:780px;margin:auto;text-align:center">
 <h2>St Arthelais | Outpatient Clinics</h2>
 <img src="imagine_images/st_art_outpatient.jpg" alt="Outpatient Clinics" class="poe-location-photo">
 <p id="poe-case2-outpatient-answer" class="response">Outpatient Receptionist: Hello, Detective. Can I help you?</p>
 <form id="poe-case2-outpatient-form"><input id="poe-case2-outpatient-question" aria-label="Ask Outpatient Receptionist" placeholder="Ask a question"><button type="submit">Speak</button></form>
 <button type="button" class="poe-case2-reception">Return to hospital reception</button>
</section>
<section id="poe-case2-transplant" class="context hidden" style="max-width:780px;margin:auto;text-align:center">
 <h2>St Arthelais | Transplant Ward</h2>
 <img src="imagine_images/sIcfo.jpg" alt="Transplant Nurse" class="poe-location-photo">
 <p id="poe-case2-nurse-answer" class="response">Transplant Nurse: Hello, Detective.</p>
 <form id="poe-case2-nurse-form"><input id="poe-case2-nurse-question" aria-label="Ask Transplant Nurse"><button type="submit">Speak</button></form>
 <button type="button" class="poe-case2-reception">Return to hospital reception</button>
</section>
<section id="poe-case2-general-medicine" class="context hidden" style="max-width:780px;margin:auto;text-align:center">
 <h2>St Arthelais | General Medicine</h2>
 <img src="imagine_images/st_art_general_medicine.jpg" alt="Doctor Medrano" class="poe-location-photo">
 <p id="poe-case2-medical-answer"><strong>Doctor Medrano:</strong> What would you like to know, Detective?</p>
 <form id="poe-case2-medical-form"><input id="poe-case2-medical-question" aria-label="Ask Doctor Medrano"><button type="submit">Speak</button></form>
 <button type="button" class="poe-case2-reception">Return to hospital reception</button>
</section>`;
function case2NedReply(scene,raw){
 if(typeof poeWorldNedQuestion==='function' && poeWorldNedQuestion(raw)) return poeWorldSpecialReply(scene,raw);
 return null;
}
// A plain "uniform" question means ordinary medical scrubs. Only a clearly
// period/costume description reaches the specific nurse-costume dialogue.
function case2UniformQuestion(raw){
 const s=poeQuestionSignals(raw);
 return s.costume && !s.plainUniform;
}
function case2PlainUniformQuestion(raw){
 return poeQuestionSignals(raw).plainUniform;
}
const CASE2_SCRUBS_REPLY='You mean scrubs?';
// Case 2-only Marie conversation. Permanent-world dialogue stays in poe-world.js.
function case2MarieReply(raw){
 const sig=poeQuestionSignals(raw);
 const q=sig.q;
 if(!q)return null;
 const prev=state.poeCase2MarieStage||'';
 const seenCostume=!!state.poeCase2MarieCostume;
 const lastName=poeCampaign?.detective?.lastName||'Detective';
 const mark=(stage)=>{state.poeCase2MarieStage=stage;};
 const topic=t=>{state.poeCase2MarieTopic=t;};
 const costume=sig.costume || /\b(?:uniforms?|dresses?|outfits?|costumes?)\b/.test(q) && (sig.nurse||seenCostume||/\b(?:classic|old[- ]fashioned|vintage)\b/.test(q));
 const asksHelp=/\b(help|assist|advice|guidance|lead|leads|point me|what should i do|what do you suggest|what do you recommend|i'm asking|im asking|tell me what you know|tell me more|what do you know|go on|please do|please tell me|tell me|i would like to hear|i'd like to hear|what have you heard|what can you tell me)\b/.test(q) || (prev==='offer' && /^(yes|yeah|yep|please|sure|okay|ok|absolutely|of course|i do|i would|go ahead|i'm listening|im listening)( please)?$/.test(q));
 const confirmsCase=/^(yes|yeah|yep|yup|sure|correct|exactly|it is|yes it is|yes i am|i am|i'm investigating|im investigating|it's a case|its a case|i'm working a case|im working a case|a case|yes this is a case)( detective)?$/.test(q)||/\b(yes|indeed)\b.*\b(case|investigat)/.test(q);
 const asksHow=/\b(how|where|who)\b.*\b(know|hear|heard|find out|told|learn|got (?:that|this) information)\b|\b(who told you|your source|how did you know|how do you know|where did you hear|how did you hear)\b/.test(q);
 const asksDoor=/\b(door|lock|locked|locking|privacy|private|overhear|hear us|hear this)\b/.test(q);
 const priorBuyers=seenCostume || /buyers|customers|costumes/.test(state.poeCase2MarieTopic||'');
 const asksOthers=sig.otherBuyers || (priorBuyers && /^(?:who (?:were|are) (?:the )?others|what about (?:the )?(?:other|rest)|and the other two)\??$/.test(q));
 const asksBuyers=(sig.identity || /\b(?:who (?:bought|purchased|ordered|picked up)|which (?:people|women|buyers|customers))\b/.test(q) || (priorBuyers && /^(?:who (?:were|are) they|who (?:was|is) she|who bought (?:them|it)|who got (?:them|it))\??$/.test(q))) && !sig.records;
 const asksRedhead=sig.description || (priorBuyers && /^(?:what (?:did|does) she look like|describe her|which one|which customer|what about her)\??$/.test(q));
 const asksRecords=sig.records;
 const asksTime=/\b(when|what date|how long ago|which day|what time)\b/.test(q)&&/\b(bought|buy|sold|sell|sale|costume|nurse|purchased|purchase|purchasing|three|them|they|uniform|dress|dresses|outfit|outfits)\b/.test(q);
 const asksChris=/\b(chris|christopher|husband|bookstore|volumes of forgotten lore|forgotten lore)\b/.test(q);
 const asksDamian=/\b(damian|hunter|purple curtain)\b/.test(q);
 const asksGeier=/\b(geier|geiers|mortimer|mort)\b/.test(q);
 const asksPolipo=/\b(eric|polipo)\b/.test(q);
 const asksPoe=/\b(poe|edgar allan|amontillado|cask|floorboard|floorboards|heart|wine)\b/.test(q);
 // Replies concerning the conversation itself override broad topic recognition.
 // Town secrets belong to Marie's permanent dialogue, even if phrased as 'how'.
 if(/\b(?:town(?:'s)? secrets?|secrets? (?:of|about|in) (?:this|the) town)\b/.test(q))return "My family have lived here for a long time, Detective.";
 if(asksDoor)return "I don't want anyone to hear us talk.";
 if(asksHow && (seenCostume||prev==='offer'||prev==='leads'))return "In my line of work, people talk. And more importantly... I'm a very good listener.";
 if(asksGeier)return "I heard what happened to Mr. Geier. I'm glad he's okay.";
 if(asksPolipo)return "I don't know him, but Cheryl comes in all the time.";
 if(asksRecords){topic('records');return "Unfortunately not. I don't keep customer records. Privacy is important to me. But I'll help however I can.";}
 if(asksTime)return "No, I couldn't tell you when they were purchased.";
 if(asksOthers){topic('other-buyers');return "One was a tourist. The other was a nurse somewhere in town.";}
 if(asksChris)return "My husband Chris works at Volumes of Forgotten Lore. He knows Poe's work better than anyone I know.";
 if(asksDamian)return 'He knows everyone in this town.';
 if((asksBuyers || asksRedhead) && priorBuyers){topic('buyers');return "One of the three customers has been here before to buy costumes. A redhead with green eyes. I don't know her name.";}
 if(asksHelp && (seenCostume||prev==='offer'||prev==='leads')){
  mark('leads');topic('buyers');
  return "The connection to Edgar Allan Poe is becoming rather difficult to ignore. You should speak to my husband, Chris, at Volumes of Forgotten Lore. He knows Poe's work better than anyone I know. And about those nurse costumes... I've seen one of the three customers before. She's bought costumes here in the past. A redhead, green eyes. I couldn't tell you her name, though. You might want to speak to Damian Hunter at the Purple Curtain. Damian seems to know practically everyone in Allantown.";
 }
 // An affirmative reply is meaningful only immediately after Marie's invitation.
 if(prev==='case-question' && confirmsCase){
  mark('door-locked');
  return '(Marie walks to the front door, turns the lock, and comes back.) What clue did they leave?';
 }
 if(/\b(amontillado)\b/.test(q)){
  state.poeCase2MarieCostume=true;mark('offer');
  return "(Marie nods slowly.) A heart beneath the floorboards first, and now this... You do see what's happening, don't you? (She stops herself.) I know a great many of this town's secrets, Detective "+lastName+". And I want to help. Would you like to hear what I know?";
 }
 if(/\b(wine|bottle|vino)\b/.test(q) && (seenCostume||prev==='door-locked'||prev==='wine-question'||prev==='offer')){
  mark('wine-question');return 'Wine? What kind?';
 }
 if(costume){
  state.poeCase2MarieCostume=true;mark('case-question');topic('costumes');
  return "Oh, yes. We carry those. Unfortunately, I sold the last three, so we're completely out. Tell me, Detective... is this for a case?";
 }
 if(asksPoe && seenCostume)return "The connection to Poe is difficult to ignore. If you'd like my help, just ask.";
 return null;
}

// Bonnie's established school acquaintance is a Case 2 topic for Chris only.
const CASE2_CHRIS_BONNIE_LINE = "Yeah, I know Bonnie. We went to high school together... used to get into trouble. I don't believe I have spoken to her since.";
const CASE2_CHRIS_TROUBLE_LINE = 'Nothing serious. Typical teenage antics. Drinking, smoking... ah, the follies of a misspent youth.';
function case2ChrisBonnieViewed(name){
 if(poeCampaign?.currentCase!==2 || name!==CASE2_BONNIE_PHOTO ||
    state.ctx!=='poe-world-location' || state.poeWorldAddress!=='741 Virginia Ave' ||
    !(state.inventory||[]).includes(name))return;
 state.poeCase2ChrisBonnieMentioned=true;
 const line=document.querySelector('#poe-world-location p.response');
 if(line){line.textContent='Chris: '+CASE2_CHRIS_BONNIE_LINE;saveGame();}
}
// Chris's Poe guidance belongs to Case 2; his everyday bookstore dialogue is permanent.
function case2ChrisReply(raw){
 const q=String(raw||'').toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9'\s-]/g,' ').replace(/\s+/g,' ').trim();
 if(!q)return null;
 const prior=state.poeCase2ChrisStage||'';
 const setStage=stage=>{state.poeCase2ChrisStage=stage;};
 const bonnieNamed=/\b(?:bonnie|abbott|abbot)\b/.test(q);
 const askingTrouble=/\b(?:trouble|mischief|antics|teenage|high school|school days|what (?:did|kind|sort)|drinking|smoking|misbehav|got up to|did you (?:do|both do)|what happened back then)\b/.test(q);
 // Follow-up questions use the saved Bonnie topic, not an exact sentence.
 if(askingTrouble && (state.poeCase2ChrisBonnieMentioned||bonnieNamed))return CASE2_CHRIS_TROUBLE_LINE;
 if(bonnieNamed){state.poeCase2ChrisBonnieMentioned=true;return CASE2_CHRIS_BONNIE_LINE;}
 if((poeQuestionSignals(raw).costume || /\b(nurse|nurses|nursing)\b/.test(q)&&/\b(costume|costumes|uniform|uniforms|outfit|outfits|dress|dresses|hat|hats|classic|vintage|old fashioned)\b/.test(q))
    || /\b(nurse's costume|nurse costume|nurses uniform)\b/.test(q) || /^(?:the |a )?(?:costume|uniform|nurse costume|nurse uniform)s?$/.test(q))
  return 'You may wish to visit my wife Marie at the Perverse Imp.';
 if(/\b(marie|my wife|your wife|wife sent|sent me|referred me)\b/.test(q))return 'How can I help?';
 if(/\b(tell.tale|tell tale|telltale)\b/.test(q)){
  setStage('story');
  return 'The Tell-Tale Heart is about a narrator who insists he is sane while describing how he murdered an old man, hid the body beneath the floorboards, and was driven to confess by what he believed was the beating of the dead man’s heart.';
 }
 if(/\b(wall|walled|walling|bricks?|mortar|masonry|cement|trowel|supplies|hardware|how (?:was|did).*?(?:die|kill|murder|buried)|what happened to (?:him|fortunato))\b/.test(q)){
  setStage('wall');
  return 'Montresor lures Fortunato into the catacombs, chains him in a recess, and builds a wall of stone and mortar to seal him inside alive. Not exactly things you would have lying about. You would have to venture to a hardware store to accomplish this.';
 }
 if(/\b(fortunato|fortunado|victim|who (?:was|is) (?:he|the victim))\b/.test(q)){
  setStage('victim');
  return "Fortunato is a proud, boastful wine connoisseur whose vanity makes him easy for Montresor to lure into the catacombs with the promise of rare Amontillado. It also happens to be the name of a rather divine Italian restaurant here in Allantown.";
 }
 if((prior==='case-question' || prior==='case-confirmed') && /^(yes|yeah|yep|correct|indeed|it is|a case|yes it is|it's a case|its a case|i am|i'm investigating|im investigating)$/.test(q)){
  setStage('case-confirmed');
  return 'Ah, well then you will want to know more about the victim, Fortunato, and the wall.';
 }
 if(/\b(amontillado|the cask|cask of amontillado)\b/.test(q)){
  setStage('case-question');
  return 'Yes. A tale of petty revenge. Our narrator, Montresor, walls up the bombastic Fortunato in a wine cellar. Is this for a case or just curiosity?';
 }
 if(/\b(poe|edgar allan|his (?:books|work|stories)|the author)\b/.test(q)){
  setStage('poe-question');
  return "Yes, I'm particularly fond of his work. Which story are you inquiring about?";
 }
 return null;
}

// Bonnie Abbott lead at the two existing Allantown clubs.
// The offer is case-local; accepting it gives one physical inventory photograph.
const CASE2_BONNIE_PHOTO='Photo: Bonnie Abbott';
function case2EnsureBonnieDossier(){
 if(!state.dossiers || typeof state.dossiers!=='object')state.dossiers={};
 if(!state.dossiers.bonnie_abbott && dossierBase.bonnie_abbott){
  state.dossiers.bonnie_abbott={...dossierBase.bonnie_abbott,role:'',features:'',known:'',status:'suspect'};
 }
}

function case2BonnieClubReply(key,raw){
 const q=String(raw||'').toLowerCase().replace(/[’‘]/g,"'").trim();
 const asksBonnie=/\bbonnie\b|\babbott\b|\babbot\b/.test(q);
 if(key==='823 3rd St')return null; // Johnny's unknown-name response is permanent world dialogue.
 if(key!=='977 3rd St')return null;
 if(asksBonnie){
  if((state.inventory||[]).includes(CASE2_BONNIE_PHOTO)||(state.evidence||[]).includes(CASE2_BONNIE_PHOTO)){
   return "Yeah, Bonnie used to work for us. She ran off with some guy a few weeks ago.";
  }
  state.poeCase2BonniePhotoOffered=true;
  return 'Yeah, Bonnie used to work for us. She ran off with some guy a few weeks ago. I have a photo of her lying around if you think that would help.';
 }
 const wantsPhoto=/\b(photo|photograph|picture|snapshot|portrait)\b|^(yes|yeah|yep|sure|okay|ok|please|absolutely|of course|that would help|i would like that|i'll take it|ill take it|give it to me|hand it over|yes please)[.! ]*$/.test(q);
 if(state.poeCase2BonniePhotoOffered&&wantsPhoto){
  if((state.inventory||[]).includes(CASE2_BONNIE_PHOTO)||(state.evidence||[]).includes(CASE2_BONNIE_PHOTO))return 'I already gave you the photograph.';
  if(!(state.inventory||[]).includes(null))return 'Your inventory is full.';
  if(poeReceiveItem(CASE2_BONNIE_PHOTO)){
   // Her dossier is filed when the detective returns from the Chief.
   state.poeCase2BonniePhotoOffered=false;
   return 'Here you go.';
  }
  return 'Your inventory is full.';
 }
 return null;
}
// Oblong Box: case-only photograph recognition and single invoice handoff.
const CASE2_OBLONG='1780 Carpenter Street';
const CASE2_INVOICE='Oblong Box Invoice';
function case2OblongReply(raw){
 const q=String(raw||'').toLowerCase().replace(/[’‘]/g,"'").trim();
 if(state.poeCase2OblongInvoiceOffered && /^(yes|yeah|yep|sure|okay|ok|please|yes please|i do|i want it|give it to me|i'll take it|ill take it|the invoice|invoice|receipt|hand it over)[.! ]*$/.test(q)){
  if(state.inventory.includes(CASE2_INVOICE)||state.evidence.includes(CASE2_INVOICE))return 'Here.';
  if(!state.inventory.includes(null))return 'Your inventory is full.';
  if(poeReceiveItem(CASE2_INVOICE)){state.poeCase2OblongInvoiceOffered=false;return 'Here.';}
  return 'Your inventory is full.';
 }
 if(/\b(bricks?|mortar|stones?|masonry|cement|concrete|blocks?)\b/.test(q))return "Son... we're a hardware store. We sell a lot of those to a lot of people.";
 return null;
}
function case2OblongViewed(name){
 if(poeCampaign?.currentCase!==2||state.ctx!=='poe-world-location'||state.poeWorldAddress!==CASE2_OBLONG||!state.inventory.includes(name))return;
 let answer=null;
 if(name===CASE2_BONNIE_PHOTO){
  state.poeCase2OblongInvoiceOffered=true;
  answer="(Whistles.) Yep... you don't forget a face like that. Came in with an older gentleman, bought some stuff. Seemed in a real hurry. I have an invoice. You want it?";
 } else if(name==='Photo: Dr. Eric Polipo')answer='Looks familiar.';
 if(answer!==null){
  const line=document.querySelector('#poe-world-location p.response');
  if(line)line.textContent='Rusty: '+answer;
  saveGame();
 }
}
// Showing the actual bottle to Cheryl is a presentation, not examination.
function case2CherylBottleViewed(name){
 if(poeCampaign?.currentCase!==2 || name!=='Amontillado' ||
    state.ctx!=='poe-world-location' || state.poeWorldAddress!=='251 Oval Ct' ||
    !state.inventory.includes(name))return;
 const line=document.querySelector('#poe-world-location p.response');
 if(line){line.textContent="Cheryl: Yes, that's from the wine club. I'm just not sure which one.";saveGame();}
}
// Showing Bonnie's existing evidence photograph identifies her at these interviews.
function case2BonnieIdentificationViewed(name){
 if(poeCampaign?.currentCase!==2 || state.ctx!=='poe-world-location' || name!==CASE2_BONNIE_PHOTO ||
    !state.inventory.includes(name))return;
 const address=state.poeWorldAddress;
 const reply=address==='469 Grayson St'?"Yeah, that's Bonnie alright.":
             address==='908 3rd St'?"Yeah. That's her.":null;
 if(!reply)return;
 const line=document.querySelector('#poe-world-location p.response');
 if(line){line.textContent=(address==='469 Grayson St'?'Damian: ':'Marie: ')+reply;saveGame();}
}
// Case 2 false leads. These replies are temporary until general dialogue is authored.
const CASE2_TOOL_SUPPLY='3085 Foundry Avenue';
const CASE2_FORTUNATOS='418 Bellmont Avenue';
function case2FalseLeadReply(key,raw){
 if(key!==CASE2_TOOL_SUPPLY && key!==CASE2_FORTUNATOS)return null;
 const q=String(raw||'').toLowerCase().replace(/[’‘]/g,"'").trim();
 const person=/\b(eric|polipo|bonnie|abbott|abbot|mortimer|geier|cheryl|poppy|woman|man|girl|guy|gentleman|lady|person|red\s*head|redheaded|red\s*hair|green\s*eyes|ginger|auburn|older|young|tall|short|description|describe|looked like|looks like|do you know|have you seen|heard of|know someone|recognize|customer)\b/.test(q);
 if(key===CASE2_TOOL_SUPPLY){
  if(/\b(bricks?|mortar|stones?|masonry|cement|concrete|blocks?|supplies|hardware|tools?|materials?|trowels?)\b/.test(q))return 'We sell everything. What are you trying to build?';
  if(person)return 'Never heard of them.';
  return 'Okay.';
 }
 if(/\b(cellar|basement)\b/.test(q))return 'No, sir. Just the dining room and kitchen.';
 if(!/\b(cellar|basement)\b/.test(q) && /\b(wine|wines|amontillado)\b/.test(q))return 'We only have Chianti.';
 // Preserve specific investigative topics, but do not mistake an explicit
 // recognized menu question for an unknown-person inquiry.
 if(person && /\b(eric|polipo|bonnie|abbott|abbot|mortimer|geier|cheryl|poppy|woman|man|girl|guy|gentleman|lady|person|red\s*head|redheaded|red\s*hair|green\s*eyes|ginger|auburn|older|young|tall|short|description|describe|looked like|looks like|have you seen|heard of|know someone|recognize|customer)\b/.test(q))return 'Never heard of them.';
 if(typeof poeWorldMenuAnswer==='function' && poeWorldMenuAnswer(key,raw,poeCampaign?.worldConversation?.[key]?.lastId))return null;
 if(person)return 'Never heard of them.';
 return "We have a lot of reservations right now... Sorry I can't be of more help.";
}
function case2FalseLeadViewed(name){
 if(poeCampaign?.currentCase!==2||state.ctx!=='poe-world-location'||!state.inventory.includes(name))return;
 const key=state.poeWorldAddress;
 if(key!==CASE2_TOOL_SUPPLY&&key!==CASE2_FORTUNATOS)return;
 if(name!=='Photo: Dr. Eric Polipo'&&name!==CASE2_BONNIE_PHOTO)return;
 const line=document.querySelector('#poe-world-location p.response');
 if(line){line.textContent=(key===CASE2_TOOL_SUPPLY?'Tom: ':'Luigi: ')+'Never seen them.';saveGame();}
}
// Damian's Case 2 lead is unlocked by a real departure and return, not by time.
const CASE2_DAMIAN_INFO="Bonnie Abbott. Worked here for a bit. Eric's favorite girl before Poppy came along. She left... not sure where, but one of the other clubs here. Just ask for her by name.";
function case2DamianReply(raw){
 const q=poeQuestionSignals(raw).q;
 const stage=state.poeCase2DamianStage||'';
 if(stage==='ready'){
  state.poeCase2DamianStage='delivered';
  return CASE2_DAMIAN_INFO;
 }
 if(stage==='delivered' && /\b(bonnie|abbott|red\s*head|red\s*hair|redhead|green eyes|green eyed|the woman|the girl|what (?:did you|have you) (?:find|found)|what did you learn)\b/.test(q))return CASE2_DAMIAN_INFO;
 if(/\blooking for a woman\b/.test(q))return "Aren't we all";
 if(stage)return null;
 const red=/\b(red\s*[- ]?\s*head(?:ed)?|red[- ]haired|red hair|ginger|auburn)\b/.test(q);
 const green=/\b(green[- ]?eyed|green eyes?|eyes? (?:are|were|is) green)\b/.test(q);
 if(!red&&!green)return null;
 if(!state.poeCase2DamianDescription||typeof state.poeCase2DamianDescription!=='object')
  state.poeCase2DamianDescription={red:false,green:false};
 if(red)state.poeCase2DamianDescription.red=true;
 if(green)state.poeCase2DamianDescription.green=true;
 if(state.poeCase2DamianDescription.red&&state.poeCase2DamianDescription.green){
  state.poeCase2DamianStage='pending';
  return 'Sounds familiar. Let me do some digging... come back in a bit... I might have something for you.';
 }
 return 'Anything else?';
}
function case2DamianArrival(key){
 if(!Array.isArray(state.poeCase2VisitedAddresses))state.poeCase2VisitedAddresses=[];
 const address=CASE2_VISIT_NOTES[key]?key:null;
 if(address && !state.poeCase2VisitedAddresses.includes(address))state.poeCase2VisitedAddresses.push(address);
 if(key==='purple' && state.poeCase2DamianStage==='pending')state.poeCase2DamianStage='ready';
}
function case2DamianOpening(key){
 if(key!=='purple'||state.poeCase2DamianStage!=='ready')return null;
 const first=String(poeCampaign?.detective?.firstName||'').trim();
 return 'Hey'+(first?', '+first:'')+', I got that info you needed.';
}

// Case-specific answers for the permanent reception and recovery desk interiors.
// Use capture-phase submission so the existing world-owned navigation remains untouched.
function case2SharedHospitalQuestions(event){
 if(poeCampaign?.currentCase!==2 || !event.target.matches('form'))return;
 const hub=event.target.closest('#poe-world-hospital');
 const recovery=event.target.closest('#poe-world-location') && state.poeWorldInterior==='st-arthelais.recovery';
 if(!hub&&!recovery)return;
 const input=event.target.querySelector('input');
 if(!input||!(case2UniformQuestion(input.value)||case2PlainUniformQuestion(input.value)))return;
 event.preventDefault();event.stopImmediatePropagation();
 const reply=case2PlainUniformQuestion(input.value)?CASE2_SCRUBS_REPLY:hub?'I\'m sorry, Detective. I have no idea.':"Like a costume? I mean, I had one in my Halloween box three years ago. It's not very practical. I bought it online.";
 const section=hub||document.getElementById('poe-world-location');
 const line=hub?section.querySelector('p[aria-live="polite"]'):section.querySelector('p.response');
 if(line){const strong=document.createElement('strong');strong.textContent=(hub?'Main Receptionist':'Recovery Desk Nurse')+': ';line.replaceChildren(strong,document.createTextNode(reply));}
 input.value='';saveGame();
}
function mortimerAnswer(raw){
 const ned=case2NedReply('st-arthelais.recovery',raw);if(ned!==null)return ned;
 if(case2PlainUniformQuestion(raw))return CASE2_SCRUBS_REPLY;
 const q=String(raw||'').toLowerCase().trim();
 if(/\b(eric|polipo)\b/.test(q))return "That name sounds familiar, Detective, but I can't quite place why.";
 if(/\byour wife\b/.test(q))return "I assume so, the whole thing is a blur";
 if(/\b(cataract|what (?:kind|type) of (?:surgery|operation)|which (?:surgery|operation)|surgery|operation|procedure)\b/.test(q))return 'I had cataract surgery. Just the right eye. They were supposed to do the left next week.';
 if(/\b(what happened|remember|last thing|taken|take you|kidnap|abduct|before you woke|car)\b/.test(q))return "I don't really know what happened. I came in for minor surgery and then the last thing I remember was being in outpatient and  someone wheeling me out to the car. I was still a little out of it.";
 if(/\b(how are you|how do you feel|feeling|recover|better|health|doing)\b/.test(q))return "I'm recovering, thank you. Just tired and a little confused.";
 return "I'm sorry, Detective. My head's still a little fuzzy. I really don't remember much.";
}
function surgeryAnswer(raw){
 const ned=case2NedReply('st-arthelais.surgery',raw);if(ned!==null)return ned;
 if(case2PlainUniformQuestion(raw))return CASE2_SCRUBS_REPLY;
 const q=String(raw||'').toLowerCase().trim();
 if(case2UniformQuestion(raw))return "No, I don't know anything about that.";
 if(/\b(cataracts?|eye surgery|eye operation)\b/.test(q))return "That's outpatient surgery. We don't have time for that nonsense. We have real work to do.";
 if(/\b(mortimer|geier)\b/.test(q))return 'Never heard of him.';
 return 'We are busy here, Detective. You will need an appointment.';
}
function outpatientAnswer(raw){
 const ned=case2NedReply('st-arthelais.outpatient',raw);if(ned!==null)return ned;
 if(case2PlainUniformQuestion(raw))return CASE2_SCRUBS_REPLY;
 const q=String(raw||'').toLowerCase().trim();
 if(case2UniformQuestion(raw))return "Now, you didn't hear this from me, but... (She looks around and whispers.) I think you can find one of those at a specialty store in town.";
 if(/\b(mortimer|geier)\b/.test(q))return "Mr. Geier? His wife picked him up after his procedure. Now, you didn't hear this from me, but... (She looks around and whispers.) I think his wife is a bit of a gold digger. I mean, a man that old with a woman... Oh, I've said too much. (Giggles.)";
 if(/\b(eric|polipo)\b/.test(q))return "Of course. The transplant surgeon. Now, you didn't hear this from me, but... (She looks around and whispers.) I heard he was thinking about leaving Cheryl.";
 return "I'm sorry, Detective. I don't have anything else to add.";
}
function jenniferAnswer(raw){
 const ned=case2NedReply('nurse',raw);if(ned!==null)return ned;
 if(case2PlainUniformQuestion(raw))return CASE2_SCRUBS_REPLY;
 const q=String(raw||'').toLowerCase().trim();
 if(case2UniformQuestion(raw))return "Oh yeah, we all wear them, and the doctors still believe bloodletting is good for the humours. Go away, we're busy.";
 if(/\b(eric|polipo)\b/.test(q))return "He's not in.";
 return 'I cannot help with that question, Detective.';
}
function case2MedicalAnswer(raw){
 if(poeWorldNedQuestion(raw)) return poeWorldSpecialReply('st-arthelais.general',raw);
 if(case2PlainUniformQuestion(raw))return CASE2_SCRUBS_REPLY;
 const q=String(raw||'').toLowerCase().trim();
 if(case2UniformQuestion(raw))return "No, those aren't practical or sanitary.";
 if(/\b(thanks|thank you)\b/.test(q))return 'You are welcome, Detective.';
 if(/\b(hello|hi|hey)\b/.test(q))return 'Hello, Detective. What medical question can I help with?';
 if(/\b(who are you|your name|what do you do|your job)\b/.test(q))return 'I work in General Medicine. I can explain medical procedures and general principles.';
 if(/\b(dehydrat\w*|water|drink\w*|thirst|fluid\w*|without water)\b/.test(q))return 'Severe dehydration can become life-threatening. How quickly someone deteriorates depends on temperature, exertion, health, and access to fluids. There is no single safe survival time.';
 if(/\b(starv\w*|food|eat|eating|nutrition|hunger|without food|fasting)\b/.test(q))return 'The body can compensate for a lack of food for a time, but prolonged deprivation causes weakness and progressively serious complications. Fluid availability and medical condition matter greatly.';
 if(/\b(surviv\w*|how long|how many days|die|death)\b/.test(q))return 'Survival without adequate food or water varies enormously. A reliable opinion would require circumstances and examination, not a fixed number of days.';
 if(/\b(records|patient files|medical files)\b/.test(q))return 'I cannot disclose patient records without appropriate authorization.';
 return 'I can explain general medical procedures, but I cannot diagnose a patient or comment on the specifics of an investigation without the relevant facts.';
}

function bind(formId,inputId,answerId,speaker,respond,identityKey){
 const form=document.getElementById(formId);
 form.addEventListener('submit',event=>{
  event.preventDefault();
  const input=document.getElementById(inputId);
  if(!input.value.trim())return;
  const reply=poeInterviewIdentity(input.value,identityKey)??respond(input.value);
  document.getElementById(answerId).textContent=speaker+': '+reply;
  input.value='';saveGame();
 });
}
// 187 Lustau Ln, Case 2-only location scenes. Relative hotspots remain aligned at any display size.
const case2HouseHotspots=[
 {x1:.462,y1:.442,x2:.535,y2:.67},    // sherry1, exterior front door
 {x1:.735,y1:.105,x2:.913,y2:.793},  // sherry2, white interior door
 {x1:.396,y1:.283,x2:.646,y2:.708},  // sherry3, foot of basement stairs
 {x1:.817,y1:.493,x2:.946,y2:.706},  // sherry4, right-hand crawlspace
 {x1:.334,y1:.258,x2:.680,y2:.852}   // sherry5, center stones
];
function case2HouseClick(event,index){
 if(poeCampaign?.currentCase!==2 || state.ctx!==CASE2_HOUSE_SCENES[index])return;
 const r=event.currentTarget.getBoundingClientRect();
 const x=(event.clientX-r.left)/r.width,y=(event.clientY-r.top)/r.height;
 const b=case2HouseHotspots[index];
 if(x>=b.x1&&x<=b.x2&&y>=b.y1&&y<=b.y2)go(CASE2_HOUSE_SCENES[index+1]);
}
function case2CallItIn(){
 if(poeCampaign?.currentCase!==2||state.ctx!==CASE2_HOUSE_SCENES[5])return;
 state.poeCase2CalledIn=true;
 go(CASE2_HOUSE_SCENES[6]);
}
const CASE2_VISIT_NOTES={
 '5694 Tikton Way':'Mrs. Geier described the woman who collected Mortimer after surgery.',
 '3285 Broad St':'Hospital staff provided information about Mortimer Geier and the nurse disguise.',
 '251 Oval Ct':'Cheryl Polipo described her missing husband and the wine connection.',
 '908 3rd St':'Marie Villeneuve-Esclapon recalled selling vintage nurse costumes and suggested further inquiries.',
 '741 Virginia Ave':'Chris explained Poe\'s Amontillado story and the materials needed to seal a wall.',
 '469 Grayson St':'Damian Hunter identified Bonnie Abbott as a former club employee.',
 '823 3rd St':'The Came-Alot provided no useful identification.',
 '977 3rd St':'Flirt and Flutter confirmed Bonnie Abbott had worked there.',
 '1780 Carpenter Street':'Rusty Houston recognized Bonnie and offered an invoice.',
 '187 Lustau Ln':'A concealed brick wall was found at the invoice delivery address.'
};
function case2VisitedAddresses(){
 const v=new Set(state.poeCase2VisitedAddresses||[]);
 if((state.visited||[]).some(id=>/^poe-case2-sherry|^poe-case2-chief/.test(id)))v.add('187 Lustau Ln');
 if((state.visited||[]).some(id=>/^poe-case2-(mortimer|surgery|outpatient|transplant|general-medicine)$/.test(id)))v.add('3285 Broad St');
 return Array.from(v);
}
function case2ReportHtml(){
 const seen=new Set(case2VisitedAddresses());
 const lines=Object.entries(CASE2_VISIT_NOTES).filter(([addr])=>seen.has(addr))
  .map(([,note])=>'<div>+ '+poeHtmlEscape(note)+'</div>').join('');
 return '<article class="poe-case-paper">'+
 '<div class="poe-document-masthead"><span>ALLANTOWN POLICE DEPARTMENT</span><span>INVESTIGATIONS DIVISION</span></div>'+
 '<div class="poe-case-file-type">CLOSED CASE REPORT</div>'+
 '<h3 style="margin-top:0;">Case 2: In Pace Requiescat</h3>'+
 '<p><strong>Victim:</strong> Dr. Eric Polipo</p>'+
 '<p><strong>Status:</strong> Rescued alive at 187 Lustau Ln and transported to hospital.</p>'+
 '<p><strong>Suspect:</strong> Bonnie Abbott (whereabouts unknown).</p>'+
 '<p><strong>Notes:</strong><br><span style="font-size:0.9em;">'+(lines||'No locations recorded.')+'</span></p>'+
 '<div class="poe-document-footer">ALLANTOWN POLICE / CASE FILE ARCHIVE</div></article>';
}
function case2CaseFile(prior){
 if(!state.poeCase2RescuedPolipo)return prior||'<p style="color:#999;">No case files yet.</p>';
 return case2ReportHtml()+(prior||'');
}
function case2Finalize(){
 if(poeCampaign?.currentCase!==2 || !state.poeCase2RescuedPolipo || !state.poeCase2CalledIn || state.ctx!==CASE2_HOUSE_SCENES[6])return false;
 poeEnsureAssets();
 if((poeCampaign.completedCases||[]).includes(2))return true;
 const facts={caseId:2,title:'In Pace Requiescat',visited:case2VisitedAddresses(),rescuedPolipo:true,
  collected:{bonniePhoto:state.evidence.includes(CASE2_BONNIE_PHOTO)||state.inventory.includes(CASE2_BONNIE_PHOTO),invoice:state.evidence.includes(CASE2_INVOICE)||state.inventory.includes(CASE2_INVOICE)}};
 poeCampaign.assets.caseFacts['2']=facts;
 poeCampaign.assets.caseFiles['2']={title:'In Pace Requiescat',html:case2ReportHtml(),facts};
 poeArchiveCurrentCaseEvidence();
 poeCampaign.completedCases.push(2);
 poeCampaign.nextCaseUnlocked=3;
 return true;
}
function case2EndCase(){
 if(!case2Finalize())return;
 document.getElementById('poe-case2-close-overlay')?.remove();
 go(CASE2_END);
}
function case2Render(){
 if(poeCampaign?.currentCase!==2)return;
 if(state.ctx==='poe-world-location' && state.poeWorldAddress){
  if(!Array.isArray(state.poeCase2VisitedAddresses))state.poeCase2VisitedAddresses=[];
  if(!state.poeCase2VisitedAddresses.includes(state.poeWorldAddress))state.poeCase2VisitedAddresses.push(state.poeWorldAddress);
 }
 const line=document.getElementById('poe-case2-closing-line');
 if(line)line.textContent="Chief: You've done it again, Detective "+(poeCampaign?.detective?.lastName||'')+". Eric Polipo has been rushed to the hospital, he said he wants to talk to you once he's feeling a little better. I don't know how you did it, but by God, I'm glad you did. Great work";
}

function case2FinishScene(){
 if(poeCampaign?.currentCase!==2||state.ctx!==CASE2_HOUSE_SCENES[6]||!state.poeCase2CalledIn)return;
 state.poeCase2RescuedPolipo=true;
 case2EnsureBonnieDossier();
 state.selectedDossier='bonnie_abbott';
 case2EndCase();
}
function case2MountHouse(host){
 if(host.querySelector('#'+CASE2_HOUSE_SCENES[0]))return;
 CASE2_HOUSE_SCENES.forEach((id,i)=>{
  const section=document.createElement('section');
  section.id=id;section.className='context hidden';section.style.cssText='max-width:1100px;margin:auto;text-align:center';
  const heading=document.createElement('h2');heading.textContent=i===6?'Fortunato\'s | Chief of Police':'187 Lustau Ln';
  const img=document.createElement('img');img.src='imagine_images/'+(i===6?'case2final.jpg':'sherry'+(i+1)+'.jpg');
  img.alt=i===6?'Chief at Fortunato\'s':'187 Lustau Ln, scene '+(i+1);
  img.style.cssText='display:block;width:100%;max-width:100%;height:auto;margin:10px auto;'+(i<5?'cursor:crosshair;':'');
  section.append(heading,img);
  if(i<5)img.addEventListener('click',e=>case2HouseClick(e,i));
  if(i===5){
   const btn=document.createElement('button');btn.type='button';btn.textContent='Call it in';
   btn.addEventListener('click',case2CallItIn);section.appendChild(btn);
  }
  if(i===6){
   const line=document.createElement('p');line.className='response';
   line.id='poe-case2-closing-line';
   section.appendChild(line);
   const btn=document.createElement('button');btn.type='button';btn.textContent='End Case 2';
   btn.addEventListener('click',case2FinishScene);section.appendChild(btn);
  }
  host.appendChild(section);
 });
 const end=document.createElement('section');end.id=CASE2_END;end.className='context hidden';end.style.cssText='text-align:center;padding:40px';
 end.innerHTML='<h1>Case 2 Complete</h1>';
 const next=document.createElement('button');next.type='button';next.textContent='Begin Next Investigation';next.addEventListener('click',()=>poeBeginNextCase());end.appendChild(next);host.appendChild(end);
}

function mount(){
 const host=document.getElementById('poe-case-screen-host');
 if(!host||host.querySelector('#'+MORTIMER))return;
 host.insertAdjacentHTML('beforeend',markup);
 case2MountHouse(host);
 if(!document.documentElement.dataset.poeCase2HospitalCapture){document.addEventListener('submit',case2SharedHospitalQuestions,true);document.documentElement.dataset.poeCase2HospitalCapture='1';}
 bind('poe-case2-mortimer-form','poe-case2-mortimer-question','poe-case2-mortimer-answer','Mortimer',mortimerAnswer,'mortimer');
 bind('poe-case2-surgery-form','poe-case2-surgery-question','poe-case2-surgery-answer','Surgical Receptionist',surgeryAnswer,'surgical_receptionist');
 bind('poe-case2-outpatient-form','poe-case2-outpatient-question','poe-case2-outpatient-answer','Outpatient Receptionist',outpatientAnswer,'outpatient_receptionist');
 bind('poe-case2-nurse-form','poe-case2-nurse-question','poe-case2-nurse-answer','Transplant Nurse',jenniferAnswer,'nurse');
 document.getElementById('poe-case2-medical-form').addEventListener('submit',event=>{
  event.preventDefault();const input=document.getElementById('poe-case2-medical-question');
  if(!input.value.trim())return;
  const line=document.getElementById('poe-case2-medical-answer');
  const speaker=document.createElement('strong');speaker.textContent='Doctor Medrano: ';
  line.replaceChildren(speaker,document.createTextNode((poeInterviewIdentity(input.value,'doctor_medrano')??case2MedicalAnswer(input.value))));
  input.value='';saveGame();
 });
 host.querySelectorAll('.poe-case2-reception').forEach(button=>button.addEventListener('click',()=>poeLocationNavigate(HOSPITAL)));
}
function start(){
 poeCaseActivate(2);
 // A new investigation starts with a clear Police Database query.
 lastDBSearch='';
 poeEnsureAssets();
 const preserved={notes:state.notes||'',evidence:[],board:JSON.parse(JSON.stringify(state.board||[])),labels:JSON.parse(JSON.stringify(state.labels||{})),dossiers:JSON.parse(JSON.stringify(state.dossiers||{}))};
 for(const key of Object.keys(state))delete state[key];
 Object.assign(state,poeInitialCaseState(2),preserved);
 for(const name of ['Case Note','Amontillado','Photo: Dr. Eric Polipo']) if(!state.evidence.includes(name))state.evidence.push(name);
 state.ctx='desk';
 mapPins=[];
 renderPins();saveGame();update();
 showDeskTab('computer');
 openTool('db');
 // Keep the database visible when the shared opening scene finishes rendering.
 queueMicrotask(()=>{if(poeCampaign?.currentCase===2&&state.ctx==='desk'){showDeskTab('computer');openTool('db');}});
}
function welcome(begin){
 const overlay=document.createElement('div');overlay.id='poe-case2-welcome';
 overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');
 overlay.style.cssText='position:fixed;inset:0;z-index:3200;background:rgba(5,6,8,.97);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;overflow:auto';
 const panel=document.createElement('div');panel.style.cssText='width:min(630px,100%);max-height:90vh;overflow-y:auto;padding:clamp(20px,4vw,38px);background:#202125;border:1px solid #a98c65;color:#eee;box-sizing:border-box;line-height:1.6';
 const heading=document.createElement('h2');heading.style.cssText='margin:0 0 18px;color:#d8bf97';heading.textContent='Greetings, Detective '+(poeCampaign?.detective?.lastName||'')+'.';
 panel.appendChild(heading);
 for(const text of [
  "Congratulations on your successful first investigation and the rescue of Mortimer Geier. We're pleased to report that Mr. Geier survived surgery and is now recovering at St Arthelais. His condition has improved, and he is expected to be awake and able to receive visitors.",
  "As you begin your next investigation, you'll find that not every lead follows a straightforward path. New information may shed light on previous conversations, so don't hesitate to revisit witnesses or locations you've already investigated. What someone can tell you may change as you uncover new facts.",
  "More of Allantown is now available for you to explore. Some locations may prove valuable to your investigation, while others may lead nowhere. It's up to you to determine which leads are worth pursuing and which are best left behind.",
  "Someone left a gift for you at the front desk, they moved it into your evidence locker.  We also put a photo of Dr. Eric Polipo in there for use during your investigation.",
  'Good luck, Detective.'
 ]){const p=document.createElement('p');p.textContent=text;panel.appendChild(p);}
 const row=document.createElement('div');row.style.cssText='display:flex;justify-content:flex-end;margin-top:22px';
 const btn=document.createElement('button');btn.type='button';btn.textContent='Begin';btn.style.cssText='padding:10px 24px';
 btn.addEventListener('click',()=>{overlay.remove();begin();},{once:true});
 row.appendChild(btn);panel.appendChild(row);overlay.appendChild(panel);document.body.appendChild(overlay);btn.focus();
}
window.poeRegisterCase({
 id:2,number:2,title:'In Pace Requiescat',openingContext:'desk',contexts,
 initialState:{ctx:'desk',evidence:['Case Note','Amontillado','Photo: Dr. Eric Polipo'],inventory:[null,null,null,null,null],visited:[],notes:'',labels:{},dossiers:{},board:[]},
 initialPins:[],
 activeLocations:[
  '5694 Tikton Way',
  '3285 Broad St','620 Lake Blvd','742 Downers St','498 Bleak Ave','451 Staver St',
  '1022 Plotter St','908 Lilac Ln','251 Oval Ct','695 Cliff Ave','128 Cliff Ave',
  '242 Cliff Ave','908 3rd St','469 Grayson St','8821 Hwhog Ave','704 Keye Ln',
  '213 Bleak Ave','2352 Taler Ln','3011 Taler Ln','629 Bleak Ave',
  '7924 Rivertown Rd, Ste A','4911 Lilliput St','5412 Lilliput St',
  '8854 Rivertown Rd','9431 Main St.','121 Miller St','133 Miller St',
  '823 3rd St','977 3rd St','1780 Carpenter Street','187 Lustau Ln','1052 3rd St',
  CASE2_TOOL_SUPPLY,CASE2_FORTUNATOS,
  '302 Bush Ave','142 Chestnut Ln','741 Virginia Ave','732 Virginia Ave'
 ],
 locationOverrides:{'187 Lustau Ln':{interactionType:'hotspot',sceneId:CASE2_HOUSE_SCENES[0]}},
 completionContext:CASE2_END,
 closingContext:CASE2_HOUSE_SCENES[6],
 beforeGo(ctx){if(state.ctx===CASE2_END)return ctx===CASE2_END;if(state.ctx===CASE2_HOUSE_SCENES[6])return ctx===CASE2_HOUSE_SCENES[6]||ctx===CASE2_END;return true;},
 caseFile:case2CaseFile,
 render:case2Render,
 worldArrival:case2DamianArrival,
 worldOpening:case2DamianOpening,
 worldReply(key,raw){
  // Apply temporary Case 2 topics before the permanent world dialogue.
  // Shared Ned Record replies and all nonmatching permanent dialogue remain intact.
  if(typeof poeWorldNedQuestion==='function' && poeWorldNedQuestion(raw))return null;
  if(key==='purple'){const damian=case2DamianReply(raw);if(damian!==null)return damian;}
  if(key===CASE2_OBLONG){const oblong=case2OblongReply(raw);if(oblong!==null)return oblong;}
  if(key===CASE2_TOOL_SUPPLY||key==='tom_williamson'||key===CASE2_FORTUNATOS||key==='luigi_bastone')return case2FalseLeadReply(key==='tom_williamson'?CASE2_TOOL_SUPPLY:key==='luigi_bastone'?CASE2_FORTUNATOS:key,raw);
  if(key==='823 3rd St'||key==='977 3rd St'){const bonnie=case2BonnieClubReply(key,raw);if(bonnie!==null)return bonnie;}
  if(key==='marie_imp')return case2MarieReply(raw);
  if(key==='chris_lore')return case2ChrisReply(raw);
  if(case2PlainUniformQuestion(raw))return CASE2_SCRUBS_REPLY;
  if(key==='polipo'){
   if(typeof poeWorldNedQuestion==='function' && poeWorldNedQuestion(raw))return null;
   const q=String(raw||'').toLowerCase().replace(/[’‘]/g,"'");
   if(/\b(wine|amontillado)\b/.test(q)){
    if((state.inventory||[]).includes('Amontillado'))return "Yes, that's from the wine club. I'm just not sure which one.";
    return "If you can show me the bottle, I might be able to confirm whether it's from the wine club.";
   }
   if(/\b(mortimer|geier|geiers)\b/.test(q))return 'Oh, yes. I know the Geiers. I met them at a wine club event.';
   if(/\b(eric|polipo|husband|heard from him|heard from eric|where is he|where's he)\b/.test(q))return "No, I still haven't heard from Eric. I'm starting to get a little worried.";
   return null;
  }
  if(typeof poeWorldNedQuestion==='function' && poeWorldNedQuestion(raw))return null;
  if(case2UniformQuestion(raw)){
   const replies={
    inland:'Sounds like something a whore would wear.',
    rtc:"Um... I mean... I think some people might be into it, but we don't use them. Not for the practice. I mean... I don't use them.",
    aah:'We have those for sale. We only have two sizes left: Chihuahua and St. Bernard.',
    medisur:'We just sell basic scrubs. Might have to check online.',
    purple:'Have you checked the Perverse Imp? They do role-play costumes.',
    celeste_petomane:'We do high-end lingerie, not slut attire.',
    '732 Virginia Ave':'We do high-end lingerie, not slut attire.'
   };
   if(Object.prototype.hasOwnProperty.call(replies,key))return replies[key];
  }
  if(key!=='mrs_geier')return null;
  if(typeof poeWorldNedQuestion==='function' && poeWorldNedQuestion(raw))return null;
  const q=String(raw||'').toLowerCase().replace(/[’‘]/g,"'").trim();
  // Permanent social responses belong to the shared world character.
  if(/\b(hello|hi|hey|good morning|good afternoon|good evening|greetings|thanks|thank you|goodbye|good bye|bye|farewell|see you later)\b/.test(q))return null;
  if(/\b(polipo|eric)\b/.test(q))return "Oh, Eric and Mort are in that wine club together... His wife would know more about that.";
  if(/\b(what happened|what's happened|what has happened|tell me what happened|what went on)\b/.test(q))return 'Mort went in for surgery. I dropped him off, and that nice lady picked him up.';
  if(/\b(lady|woman|nurse|white hat|white hats|dress|dresses)\b/.test(q))return "The nurse in the lovely uniform. I don't know why they stopped wearing those white hats and the dresses, but I appreciate her respecting the profession.";
  // Recognize many natural ways to ask who collected Mort from outpatient.
  if(/\b(pick(?:ed|ing|s)?(?:\s+(?:him|mort|mortimer|your husband|mr\.? geier))?\s+up|pick\s+up|pick\s+(?:him|mort|mortimer)\s+up|pick(?:ed|ing)?\s+up\s+(?:him|mort|mortimer)|collect(?:ed|ing)?|fetch(?:ed|ing)?|take\s+(?:him|mort|mortimer)\s+home|took\s+(?:him|mort|mortimer)|taken\s+(?:him|mort|mortimer)|bring\s+(?:him|mort|mortimer)\s+home|brought\s+(?:him|mort|mortimer)\s+home|drive\s+(?:him|mort|mortimer)|drove\s+(?:him|mort|mortimer)|get\s+(?:him|mort|mortimer)\s+(?:home|from)|got\s+(?:him|mort|mortimer)\s+(?:home|from))\b/.test(q))return "No... that nice lady said she would get him. The nurse in the lovely uniform. I don't know why they stopped wearing those white hats and the dresses, but I appreciate her respecting the profession.";
  if(/\b(wife|married|marriage|husband|mrs\.? geier|mrs\.?|spouse)\b/.test(q))return 'Yes, I am.';
  return "I'm sorry I can't be of more help, dearie. I'm just glad Mort is okay.";
 },
 hospitalDirectory:[
  {pattern:/\b(mortimer(?:\s+geier)?|geier)\b/i,label:'Mortimer Geier',destination:'st-arthelais.recovery-room',patient:true,room:'412'},
  {pattern:/\b(jennifer(?:\s+block)?|nurse\s+block)\b/i,label:'Jennifer Block',destination:'st-arthelais.transplant'}
 ],
 interiorOverrides:{
  'st-arthelais.transplant':{sceneId:TRANSPLANT},
  'st-arthelais.recovery-room':{sceneId:MORTIMER},
  'st-arthelais.surgery':{sceneId:SURGERY},
  'st-arthelais.outpatient':{sceneId:OUTPATIENT},
  'st-arthelais.general':{sceneId:GENERAL}
 },
 onEvidenceViewed(name){case2OblongViewed(name);case2FalseLeadViewed(name);case2BonnieIdentificationViewed(name);case2ChrisBonnieViewed(name);case2CherylBottleViewed(name);},
 thumbnail(name,large){
  if(name!=='Photo: Dr. Eric Polipo'&&name!==CASE2_BONNIE_PHOTO&&name!==CASE2_INVOICE&&name!==CASE2_RESCUE_REPORT)return null;
  const size=large?80:36;
  const src=name===CASE2_INVOICE?'imagine_images/case2invoice.png':name===CASE2_BONNIE_PHOTO?'imagine_images/bonnie_abbot.jpg':name===CASE2_RESCUE_REPORT?'imagine_images/polipoTY.jpg':'imagine_images/epolipo.jpg';
  const alt=name===CASE2_INVOICE?'Oblong Box invoice':name===CASE2_BONNIE_PHOTO?'Bonnie Abbott':name===CASE2_RESCUE_REPORT?'Dr. Polipo Thank You Letter':'Dr. Eric Polipo';
  return '<img src="'+src+'" alt="'+alt+'" style="width:'+size+'px;height:'+size+'px;object-fit:cover;">';
 },
 evidenceSrc(name){return name===CASE2_INVOICE?'imagine_images/case2invoice.png':name==='Photo: Dr. Eric Polipo'?'imagine_images/epolipo.jpg':name===CASE2_BONNIE_PHOTO?'imagine_images/bonnie_abbot.jpg':name===CASE2_RESCUE_REPORT?'imagine_images/polipoTY.jpg':null;},
 mount,start,welcome
});
})();
