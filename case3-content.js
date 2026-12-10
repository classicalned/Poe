// Case 3: Life in Death. Straight-pass build through the first university interviews.
(function(){
'use strict';
const LIVING='poe-case3-polipo-living-room';
const POST='poe-case3-post-office';
const OLD_TEST='poe-case3-test-office';
const NOTE='Case 3 Note';
const NOTE_IMAGE='imagine_images/case3note.png';
// Provisional filename for the other side of the postal claim slip.
const NOTE_BACK='imagine_images/case3note_back.png';
const LIVING_IMAGE='imagine_images/case3polipo.jpg';
const POST_IMAGE='imagine_images/case3postoffice.jpg';
const POST_FALLBACK_IMAGE='imagine_images/allantown_post_office.jpg';
const PAINTING1='Painting 1';
const PAINTING2='Painting 2';
const FIRE='poe-case3-fire-station';
const FIRE_ADDRESS='515 Engine House Street';
const FIRE_BASE='imagine_images/allantown_fire_department_station_no_1.jpg';
const FIRE_TUBE='imagine_images/case3firestation.png';
function hasPainting2(){return !!state.case3Painting2Collected||state.inventory.includes(PAINTING2)||state.evidence.includes(PAINTING2);}
function syncFire(){
 const img=document.getElementById('poe-case3-fire-image');if(!img)return;
 const collected=hasPainting2();
 const src=collected?FIRE_BASE:FIRE_TUBE;
 if(img.getAttribute('src')!==src)img.src=src;
 img.style.cursor=collected?'default':'crosshair';
}
function fireClick(event){
 if(poeCampaign?.currentCase!==3||state.ctx!==FIRE||hasPainting2())return;
 const r=event.currentTarget.getBoundingClientRect();if(!r.width||!r.height)return;
 const x=(event.clientX-r.left)/r.width,y=(event.clientY-r.top)/r.height;
 if(x<.528||x>.622||y<.815||y>.852)return;
 if(!state.inventory.includes(null)){poeNotify('Inventory full.');return;}
 collect(PAINTING2);
 syncFire();
}
function mountFire(host){
 const section=document.createElement('section');section.id=FIRE;section.className='context hidden';section.style.cssText='max-width:1100px;margin:auto;text-align:center';
 const heading=document.createElement('h2');heading.textContent='Allantown Fire Department, Station No. 1 | '+FIRE_ADDRESS;
 const img=document.createElement('img');img.id='poe-case3-fire-image';img.alt='Allantown Fire Station No. 1';img.style.cssText='display:block;width:100%;max-width:100%;height:auto;margin:10px auto;';
 img.addEventListener('click',fireClick);section.append(heading,img);host.appendChild(section);
}

const PAINTING3='Painting 3';
const TEMPLE='poe-case3-temple';
const TEMPLE_ADDRESS='3440 Sanctuary Lane';
const TEMPLE_BASE='imagine_images/temple_of_israfel.jpg';
const TEMPLE_TUBE='imagine_images/case3temple.png';
// The lab notification belongs to this investigation, not the current scene.
let labNoticeTimer=null;
const LAB_NOTICE="MESSAGE FROM UNIVERSITY SCIENCE LAB\n\nDetective, I've got your lab results. Stop by when you get a chance.";
function scheduleLabNotice(){
 if(labNoticeTimer!==null){clearTimeout(labNoticeTimer);labNoticeTimer=null;}
 if(poeCampaign?.currentCase!==3||!state.case3LabSampleTaken||!state.case3Painting3Collected||state.case3LabNoticeShown||!state.case3LabNoticeDue)return;
 const due=state.case3LabNoticeDue;
 function deliver(){
  labNoticeTimer=null;
  if(poeCampaign?.currentCase!==3||!state.case3LabSampleTaken||!state.case3Painting3Collected||state.case3LabNoticeShown||state.case3LabNoticeDue!==due)return;
  const menu=document.getElementById('start-screen');
  const overlay=document.getElementById('poe-notice-overlay');
  if(!menu?.classList.contains('hidden'))return; // onRestore resumes it on Continue
  if(!overlay||!overlay.hidden){labNoticeTimer=setTimeout(deliver,250);return;}
  state.case3LabNoticeShown=true;
  state.case3LabResultsReady=true;
  poeNotify(LAB_NOTICE);
  saveGame();
 }
 labNoticeTimer=setTimeout(deliver,Math.max(0,due-Date.now()));
}
function painting3LabNotice(){
 if(!state.case3LabSampleTaken||state.case3LabNoticeShown||state.case3LabNoticeDue)return;
 state.case3LabNoticeDue=Date.now()+5000;
 scheduleLabNotice();
}
function hasPainting3(){return !!state.case3Painting3Collected||state.inventory.includes(PAINTING3)||state.evidence.includes(PAINTING3);}
function syncTemple(){
 const img=document.getElementById('poe-case3-temple-image');if(!img)return;
 const collected=hasPainting3();
 const src=collected?TEMPLE_BASE:TEMPLE_TUBE;
 if(img.getAttribute('src')!==src)img.src=src;
 img.style.cursor=collected?'default':'crosshair';
}
function templeClick(event){
 if(poeCampaign?.currentCase!==3||state.ctx!==TEMPLE||hasPainting3())return;
 const r=event.currentTarget.getBoundingClientRect();if(!r.width||!r.height)return;
 const x=(event.clientX-r.left)/r.width,y=(event.clientY-r.top)/r.height;
 // The tube slopes right from the top beside the sign to the ground.
 if(y<.679||y>.924)return;
 const center=.293+(y-.684)*.19;
 if(Math.abs(x-center)>.015)return;
 if(!state.inventory.includes(null)){poeNotify('Inventory full.');return;}
 collect(PAINTING3);
 syncTemple();
}
function mountTemple(host){
 const section=document.createElement('section');section.id=TEMPLE;section.className='context hidden';section.style.cssText='max-width:1100px;margin:auto;text-align:center';
 const heading=document.createElement('h2');heading.textContent='Temple of Israfel | '+TEMPLE_ADDRESS;
 const img=document.createElement('img');img.id='poe-case3-temple-image';img.alt='Temple of Israfel';img.style.cssText='display:block;width:100%;max-width:100%;height:auto;margin:10px auto;';
 img.addEventListener('click',templeClick);section.append(heading,img);host.appendChild(section);
}

const CEMETERY_ADDRESS='2600 Evergreen Terrace';
const CLARENCE='clarence_bowman';
const GRAVE='poe-case3-winged-skull-grave';
const PAINTING4='Painting 4';
const GRAVE_TUBE='imagine_images/case3grave.jpg';
const GRAVE_EMPTY='imagine_images/case3grave_empty.jpg';
const GRAVE_OFFER='We actually only have one grave with that symbol, would you like to see it?';
const GRAVE_PAINTING_OFFER="I'm not one for art, but that skull with wings is interesting, would you like to go see it?";
function hasPainting4(){return !!state.case3Painting4Collected||state.inventory.includes(PAINTING4)||state.evidence.includes(PAINTING4);}
function syncGrave(){
 const img=document.getElementById('poe-case3-grave-image');if(!img)return;
 const src=hasPainting4()?GRAVE_EMPTY:GRAVE_TUBE;
 if(img.getAttribute('src')!==src)img.src=src;
 img.style.cursor=hasPainting4()?'default':'crosshair';
}
function graveHit(x,y){
 // Tube slopes upwards to the right in the supplied 1536 x 1024 image.
 return x>=.475&&x<=.745&&Math.abs(y-(.881-(x-.49)*.29))<=.041;
}
function graveClick(event){
 if(poeCampaign?.currentCase!==3||state.ctx!==GRAVE||hasPainting4())return;
 const r=event.currentTarget.getBoundingClientRect();if(!r.width||!r.height)return;
 if(!graveHit((event.clientX-r.left)/r.width,(event.clientY-r.top)/r.height))return;
 if(!state.inventory.includes(null)){poeNotify('Inventory full.');return;}
 collect(PAINTING4);syncGrave();
}
function mountGrave(host){
 const section=document.createElement('section');section.id=GRAVE;section.className='context hidden';section.style.cssText='max-width:1100px;margin:auto;text-align:center';
 const heading=document.createElement('h2');heading.textContent='Allantown Cemetery | '+CEMETERY_ADDRESS;
 const img=document.createElement('img');img.id='poe-case3-grave-image';img.alt='Gravestone with a winged skull';img.style.cssText='display:block;width:100%;max-width:100%;height:auto;margin:10px auto;';
 img.addEventListener('click',graveClick);section.append(heading,img);host.appendChild(section);
}
function clarenceReply(raw){
 const q=normalize(raw);
 if(poeWorldNedQuestion(raw))return 'Ah yeah, the modern day Burke and Hare';
 if(state.case3GraveOffer&&(YES.test(q)||/^(?:yes|yeah|yep|sure|please|ok|okay|absolutely|of course|show me|take me|let.s go|lead the way)\b/.test(q))){state.case3GraveOffer=false;go(GRAVE);return 'Follow me.';}
 if(state.case3GraveOffer&&NO.test(q)){state.case3GraveOffer=false;return 'All right.';}
 if(/\b(?:winged skulls?|skull with wings|skull and wings|skull.*wing|wing.*skull|death.s head|deaths head|death head)\b/.test(q)){state.case3GraveOffer=true;return GRAVE_OFFER;}
 if(/\b(?:symbol\w*|imagery|carv\w*|markings?|design\w*|gravestones?|headstones?|tombstones?)\b/.test(q))return 'Lotta gravestones here, can you be more specific?';
 if(/\b(?:grave\w*|buried|burial|tomb\w*|cemetery)\b/.test(q))return 'Lotta graves here, can you be more specific.';
 return null;
}
function clarenceEvidence(name){
 if(poeCampaign?.currentCase!==3||state.ctx!=='poe-world-location'||state.poeWorldAddress!==CEMETERY_ADDRESS||name!==PAINTING3||!state.inventory.includes(name))return;
 const line=document.querySelector('#poe-world-location p.response');if(!line)return;
 state.case3GraveOffer=true;line.textContent='Clarence: '+GRAVE_PAINTING_OFFER;
 const conversations=poeCampaign.worldConversation||(poeCampaign.worldConversation={});
 const ctx=conversations[CLARENCE]||(conversations[CLARENCE]={});ctx.lastResponse=GRAVE_PAINTING_OFFER;ctx.lastId='';saveGame();
}
const SCHOOL_ADDRESS='275 Willowbrook Lane';
const KIMBERLY='kimberly_burr';
const WORKSHEET='Connect-the-Dots Worksheet';
const WORKSHEET_FILE='imagine_images/case3worksheet.pdf';
const SCHOOL_IMAGE='imagine_images/hop_frog_elementary.jpg';
const COURT_ADDRESS='220 Justice Avenue';
const COURT='poe-case3-courthouse';
const COURT_TUBE='imagine_images/case3courthouse.jpg';
const COURT_EMPTY='imagine_images/allantown_courthouse.jpg';
const PAINTING5='Painting 5';
const LAUREN4_REPLY="Ah, a Picasso. It's called Figure in Motion. What do you see when you look at it?";
const KIMBERLY_GREETING='Look class a detective!  Hello Mr Detective, what brings you here';
const KIMBERLY_PAINTING="Oh my goodness! That's the picture that was on the envelope someone dropped off this morning.";
const KIMBERLY_OFFER='It contained a connect-the-dots activity sheet. I assumed it was meant for my students. Would you like to see it?';
function downloadWorksheet(){
 const link=document.createElement('a');
 link.href=WORKSHEET_FILE;link.download='case3worksheet.pdf';link.style.display='none';
 document.body.appendChild(link);
 try{link.click();}finally{link.remove();}
}
function removeLegacyWorksheet(){
 let changed=false;
 for(let i=0;i<state.inventory.length;i++)if(state.inventory[i]===WORKSHEET){state.inventory[i]=null;changed=true;}
 if(state.evidence.includes(WORKSHEET)){state.evidence=state.evidence.filter(name=>name!==WORKSHEET);changed=true;}
 if(state.case3WorksheetCollected){delete state.case3WorksheetCollected;changed=true;}
 if(changed){saveGame();update();}
}
function kimberlyReply(raw){
 const q=normalize(raw);
 if(poeWorldNedQuestion(raw))return null;
 if(state.case3WorksheetOffer&&NO.test(q)){state.case3WorksheetOffer=false;return 'All right.';}
 if(state.case3WorksheetOffer&&(YES.test(q)||/^(?:yes|sure|please|show me|let me see|may i see|can i see|i would|i want it|give it to me)\b/.test(q))){
  downloadWorksheet();state.case3WorksheetOffer=false;return 'Of course, here you go.';
 }
 if(/\b(?:who|person|sender|visitor|messenger)\b/.test(q)&&/\b(?:deliver\w*|drop\w*|left|bring|brought|envelope|sheet|send|sent|person|sender)\b/.test(q))return "I'm afraid I didn't see anyone.";
 if(/\b(?:unusual|strange|odd|weird|suspicious)\b/.test(q))return "Well, it's a rather strange activity sheet for elementary school children.";
 if(/\b(?:envelope|contents?|contain\w*|deliver\w*|drop\w*|worksheet|activity|dots|sheet|puzzle|package|inside)\b/.test(q)||/\b(?:what was in it|what was in there|what did they leave|what did they bring)\b/.test(q)){
  state.case3WorksheetOffer=true;return KIMBERLY_OFFER;
 }
 if((state.case3KimberlySawPainting4||state.case3GayleSawPainting4)&&/\b(?:painting|picture|frog|recogniz\w*)\b/.test(q))return KIMBERLY_PAINTING;
 return null;
}
function hasPainting5(){return !!state.case3Painting5Collected||state.inventory.includes(PAINTING5)||state.evidence.includes(PAINTING5);}
function syncCourt(){
 const img=document.getElementById('poe-case3-court-image');if(!img)return;
 const src=hasPainting5()?COURT_EMPTY:COURT_TUBE;if(img.getAttribute('src')!==src)img.src=src;
 img.style.cursor=hasPainting5()?'default':'crosshair';
}
function courtCollect(){
 if(poeCampaign?.currentCase!==3||state.ctx!==COURT||hasPainting5())return;
 if(!state.inventory.includes(null)){poeNotify('Inventory full.');return;}
 collect(PAINTING5);syncCourt();
}
function courtClick(event){
 const r=event.currentTarget.getBoundingClientRect();if(!r.width||!r.height)return;
 const x=(event.clientX-r.left)/r.width,y=(event.clientY-r.top)/r.height;
 // Horizontal tube on the ledge left of the stairs.
 if(x<.360||x>.433||y<.862||y>.889)return;
 courtCollect();
}
function mountCourt(host){
 const section=document.createElement('section');section.id=COURT;section.className='context hidden';section.style.cssText='max-width:1100px;margin:auto;text-align:center';
 const heading=document.createElement('h2');heading.textContent='Allantown Courthouse | '+COURT_ADDRESS;
 const img=document.createElement('img');img.id='poe-case3-court-image';img.alt='Allantown Courthouse';img.style.cssText='display:block;width:100%;max-width:100%;height:auto;margin:10px auto;';
 img.addEventListener('click',courtClick);section.append(heading,img);host.appendChild(section);
}
function lauren4Reply(q){
 if(/\b(?:stolen|steal\w*|theft\w*|missing|lost|disappear\w*|history|provenance|1974)\b/.test(q))return 'It was stolen in 1974. Two men dressed as painters convinced the gallery staff that they were there to repaint the wall. They took the Picasso and never came back.';
 if(/\b(?:worth|value|valuable|price|cost|how much)\b/.test(q))return "It's a Picasso. It's worth a fortune.";
 if(/\b(?:when|what year|what date|how old|1937)\b/.test(q))return 'Picasso painted this in 1937.';
 if(/\b(?:artist|painter|who painted|who made|by whom|who is the artist)\b/.test(q)||/^(?:pablo )?picasso$/.test(q))return 'Pablo Picasso.';
 if(/\b(?:title|called|name)\b/.test(q))return 'Figure in Motion.';
 if(/\b(?:frog\w*|toad\w*|frg)\b/.test(q)){state.case3Lauren4InterpretationDone=true;return 'Most people do see a frog.';}
 if(/\b(?:mean\w*|symbol\w*|represent\w*|depict\w*|subject|what do you see|what is it|what does it show|what is it supposed to be)\b/.test(q))return state.case3Lauren4InterpretationDone?'Most people see a jumping frog.':'What do you see when you look at it?';
 if(/\b(?:another|next|different)\b.*\b(?:painting|picture|one)\b/.test(q))return 'Let me see it.';
 if(!state.case3Lauren4InterpretationDone){
  if(/^(?:hi|hello|hey|thanks|thank you|bye|goodbye|yes|no|okay|ok|sure)$/.test(q))return null;
  state.case3Lauren4Attempts=(state.case3Lauren4Attempts||0)+1;
  if(state.case3Lauren4Attempts===1)return 'Interesting interpretation. What else?';
  state.case3Lauren4InterpretationDone=true;return 'OK... most people just see a jumping frog. You have a very strange mind.';
 }
 return null;
}
const CINEMA='poe-case3-cinema-booth';
const AUDITORIUM='poe-case3-cinema-auditorium';
const CINEMA_ADDRESS='2450 Silver Screen Drive';
const CINEMA_BOOTH_IMAGE='imagine_images/case3cinema.jpg';
const CINEMA_AUDITORIUM_IMAGE='imagine_images/case3auditorium.jpg';
const CINEMA_FILM='imagine_images/case3film.mp4';
const TICKET_GREETING='Would you like to buy a ticket?';
const TICKET_FALLBACK="I don't know about that. Would you like to buy a ticket?";
const TICKET_LIST='Mr. Wrong, Nope, and A Crime in Progress. Which would you like to see?';
const TICKET_CONFIRM='One ticket, correct?';
const TICKET_SOLD="Sorry, that one's sold out.";
function ticketYes(q){return YES.test(q)||/^(?:yes|yeah|yep|yup|sure|okay|ok|please|absolutely|of course)\b/.test(q)||/^(?:i would|i do|i want a ticket|i'd like a ticket|one ticket|correct|that's right|right|indeed|sounds good)$/.test(q);}
function ticketReply(raw){
 const q=normalize(raw), stage=state.case3TicketStage||'offer';
 if(stage==='offer'){
  if(ticketYes(q)){state.case3TicketStage='choice';return TICKET_LIST;}
  return TICKET_FALLBACK;
 }
 if(stage==='choice'){
  if(/\b(?:a crime in progress|crime in progress|crime|in progress)\b/.test(q)){state.case3TicketStage='confirm';return TICKET_CONFIRM;}
  if(/\b(?:mr wrong|mister wrong|wrong|nope)\b/.test(q))return TICKET_SOLD;
  return TICKET_LIST;
 }
 if(stage==='confirm'){
  if(ticketYes(q)){go(AUDITORIUM);return null;}
  if(NO.test(q)){state.case3TicketStage='choice';return TICKET_LIST;}
  return TICKET_CONFIRM;
 }
 return TICKET_FALLBACK;
}
function cinemaLine(text){const line=document.getElementById('poe-case3-ticket-answer');if(line)line.textContent='Ticket Booth Clerk: '+text;state.case3TicketLast=text;}
function stopFilm(){const video=document.getElementById('poe-case3-film');if(video)video.pause();}
function playFilm(){
 const video=document.getElementById('poe-case3-film');if(!video)return;
 try{video.currentTime=0;}catch(_){}
 const playing=video.play();if(playing&&typeof playing.catch==='function')playing.catch(()=>{});
}
function mountCinema(host){
 const booth=document.createElement('section');booth.id=CINEMA;booth.className='context hidden';booth.style.cssText='max-width:780px;margin:auto;text-align:center';
 booth.innerHTML='<h2>Coliseum Cinema | 2450 Silver Screen Drive</h2><img class="poe-location-photo" alt="Cinema ticket booth"><p class="response" id="poe-case3-ticket-answer" aria-live="polite">Ticket Booth Clerk: Would you like to buy a ticket?</p><form><input aria-label="Speak to the ticket booth clerk" placeholder="Ask a question"><button type="submit">Speak</button></form>';
 const boothImage=booth.querySelector('img');boothImage.addEventListener('error',()=>{boothImage.hidden=true;});boothImage.src=CINEMA_BOOTH_IMAGE;
 booth.querySelector('form').addEventListener('submit',event=>{
  event.preventDefault();if(poeCampaign?.currentCase!==3||state.ctx!==CINEMA)return;
  const input=booth.querySelector('input');if(!input.value.trim())return;
  const reply=ticketReply(input.value);input.value='';if(reply!==null)cinemaLine(reply);saveGame();
 });host.appendChild(booth);
 const auditorium=document.createElement('section');auditorium.id=AUDITORIUM;auditorium.className='context hidden';auditorium.style.cssText='max-width:1100px;margin:auto;text-align:center';
 const title=document.createElement('h2');title.textContent='A Crime in Progress';
 const frame=document.createElement('div');frame.style.cssText='position:relative;width:100%;margin:10px auto;background:#000;overflow:hidden';
 const background=document.createElement('img');background.alt='View from inside the auditorium';background.style.cssText='display:block;width:100%;height:auto';
 const video=document.createElement('video');video.id='poe-case3-film';video.controls=false;video.loop=true;video.disablePictureInPicture=true;video.playsInline=true;video.preload='metadata';
 // Screen bounds measured from the supplied 1536 x 1024 auditorium image.
 video.style.cssText='position:absolute;left:14.91%;top:12.99%;width:70.77%;height:50.10%;object-fit:contain;background:black;pointer-events:none';
 const status=document.createElement('p');status.hidden=true;status.setAttribute('role','status');
 background.addEventListener('error',()=>{background.hidden=true;background.style.display='none';video.style.cssText='display:block;width:100%;max-height:70vh;background:black;pointer-events:none';});
 video.addEventListener('error',()=>{status.hidden=false;status.textContent='Film asset not installed or unavailable.';});
 video.addEventListener('loadeddata',()=>{status.hidden=true;});
 background.src=CINEMA_AUDITORIUM_IMAGE;video.src=CINEMA_FILM;frame.append(background,video);
 const leave=document.createElement('button');leave.type='button';leave.textContent='Leave Theater';leave.onclick=()=>go(CINEMA);
 auditorium.append(title,frame,status,leave);host.appendChild(auditorium);
}
const SCIENCE='allantown-university.sciences';
const ARTS='allantown-university.fine-arts';
const MUSEUM='815 Gallery Boulevard';
const SPHINX='4015 Motorway Drive';
const RUDY='rudy_markham';
const CALENDAR='Sphinx Calendar';
const CALENDAR_IMAGE='imagine_images/case3calendar.png';
const CALENDAR_OFFER="Hey, I've seen that before. Someone was handing out calendars with that picture on them. I've got one hanging up in the back. Want it?";
const LAB_HANDOFF="Let me take a sample. Nice painting... Looks like a Rembrandt. You should take it to an art expert. I'll message you when I get results";
const POST_WORKER='case3_postal_worker';
const POST_PHOTO='Photo: Postal Worker';
const POST_GREETING='How may I assist you?';
const ERIC_GREETING="Detective. I'm glad you're here. I have something I need to give you.";
const OFFER='When I was in the hospital I had a note delivered to me... think its meant for you. Can I give it to you?';
const INVITE="He's here. Do you want to come in?";
const NOTE_CLOSE="I was afraid to get it myself. And I don't know who they are referring to.";
const NOTE_ORIGIN='This morning, it was in my discharge folder. The recovery nurse seemed very confused';
const NED_REPLY="Ned Record the man with no name....wait...that doesn't make sense";
const POLIPO=/\b(?:eric|polipo|polippo)\b/i;
const YES=/^(?:yes|yeah|yep|yup|sure|okay|ok|certainly|absolutely|please|of course|i would|i do|i'd like to|i would like to|go ahead|sounds good|yes i would|yes i do|yes you can|let me in|come in)(?: please| thanks| thank you)?$/;
const NO=/^(?:no|nope|nah|not now|not yet|no thanks|no thank you|maybe later)$/;
function normalize(raw){return String(raw||'').toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9'\s-]/g,' ').replace(/\s+/g,' ').trim();}
const CHILI_REPLY='I think there was something about it on the town website.';
function chiliQuestion(q){return /\b(?:chili|chilli|chile|cook[ -]?off|cook off|chili competition)\b/.test(q);}
function ensureCase3Data(){
 if(typeof dossierBase!=='object')return;
 if(!dossierBase[POST_WORKER])dossierBase[POST_WORKER]={name:'Ruby Reynolds',label:'Postal Worker',locationName:'Allantown Post Office',address:'1120 Courier Street',img:POST_IMAGE,age:'75',height:"5'5\"",weight:'200'};
}
function ownsNote(){return !!state.case3NoteCollected||state.inventory.includes(NOTE)||state.evidence.includes(NOTE);}
function offerNote(){
 if(ownsNote())return 'I already gave you the note, Detective.';
 state.case3NoteOffer=true;
 return OFFER;
}
function receiveNote(){
 if(ownsNote()){state.case3NoteOffer=false;return 'I already gave you the note, Detective.';}
 if(!state.inventory.includes(null)){state.case3NoteOffer=true;return 'You need room in your inventory before I can give it to you.';}
 if(!poeReceiveItem(NOTE)){state.case3NoteOffer=true;return OFFER;}
 // Add a case-local turn-over control to the existing handoff overlay.
 // Keep its original Close handler, inventory commit, and collection sound.
 const overlay=document.getElementById('poe-received-item-overlay');
 const image=overlay?.querySelector('img');
 const close=overlay?.querySelector('button');
 if(image&&close){
  let back=false;
  const missing=document.createElement('p');
  missing.hidden=true;
  image.after(missing);
  const flip=document.createElement('button');
  flip.type='button';flip.textContent='Turn Over';
  flip.style.cssText=close.style.cssText;
  const showMissing=()=>{image.style.display='none';image.hidden=true;missing.hidden=false;missing.textContent='Case 3 Note ('+(back?'reverse':'front')+' image asset not installed)';};
  image.addEventListener('error',showMissing);
  image.addEventListener('load',()=>{image.style.display='block';image.hidden=false;missing.hidden=true;});
  flip.addEventListener('click',()=>{
   back=!back;image.alt=NOTE+(back?' (reverse)':' (front)');
   image.style.display='block';image.hidden=false;missing.hidden=true;image.src=back?NOTE_BACK:NOTE_IMAGE;
   if(image.complete&&!image.naturalWidth)showMissing();
  });
  close.before(flip);
  if(image.complete&&!image.naturalWidth)showMissing();
 }
 // The line changes to NOTE_CLOSE on collection, not when the overlay opens.
 return OFFER;
}
function ericReply(raw){
 const q=normalize(raw);
 if(!q)return null;
 if(chiliQuestion(q))return CHILI_REPLY;
 if(state.case3NoteOffer&&YES.test(q))return receiveNote();
 if(state.case3NoteOffer&&NO.test(q)){state.case3NoteOffer=false;return 'All right, Detective.';}
 // An unrelated question does not accept the handoff.
 state.case3NoteOffer=false;
 const identity=poeInterviewIdentity(raw,'epolipo');if(identity!==null)return identity;
 if(poeWorldNedQuestion(raw))return NED_REPLY;
 // Sender questions must take precedence over the note handover, even after collection.
 const noteContext=ownsNote()||state.case3EricLastReply===OFFER;
 const noteSubject=/\b(?:note|not|letter|leter|ltter|message|claim slip|postal slip|discharge folder)\b/.test(q);
 const senderQuestion=/\b(?:who|whom|ho)\b/.test(q)&&/\b(?:sent|snt|wrote|wrot|delivered|deliver|left|lft|put|from|sender|gave|gav|give|giv|given|handed|hand|brought|bring)\b/.test(q);
 if((noteSubject||noteContext&&/\b(?:it|this|that)\b/.test(q))&&senderQuestion)return 'I have no idea.';
 // Recognize the note by contextual pronouns after it has been offered or received.
 if((ownsNote()||state.case3EricLastReply===OFFER)&&/\b(?:where|how|when)\b/.test(q)&&/\b(?:received|receive|got|get|delivered|deliver|found|find|arrived|come|given|give)\b/.test(q)&&/\b(?:this|that|it)\b/.test(q)&&!/\b(?:package|parcel|post office|hospital|home|here)\b/.test(q))return NOTE_ORIGIN;
 if(/\b(?:bonnie|abbott|abbot)\b/.test(q))return "I don't believe so.";
 if(/\b(?:when|what time|how long ago|what day)\b/.test(q)&&/\b(?:discharg\w*|released|leave|left|got out)\b/.test(q))return 'I was discharged this morning.';
 if(/\b(?:who else|anyone else|anybody else|who have you|who did you)\b/.test(q)&&/\b(?:told|tell|shown|show|know|talked|spoken|mentioned)\b/.test(q))return "You're the only one I've told, Detective. I trust you will know what to do with it";
 if(!/\bwhy\b/.test(q)&&/\b(?:cheryl|wife)\b/.test(q)&&/\b(?:spoken|speak|talked|talk|seen|see|contact\w*|call\w*|visit\w*|went|go|stop\w*)\b/.test(q))return "I haven't seen or spoken to Cheryl since leaving the hospital. I came straight here.";
 if(/\b(?:why|reason|what made)\b/.test(q)&&/\b(?:police|station|report|red tape|came here|come here|poppy first)\b/.test(q))return "I needed to make sure Poppy was safe. Besides... the note implied that time might be a factor and I didn't want it to get caught up in red tape.";
 if(/\b(?:why|reason|what made)\b/.test(q)&&/\b(?:cheryl|wife|marriage|leave her|left her|leaving her)\b/.test(q))return 'All of this put things in perspective. I should be with the one I love.';
 if(/\b(?:relationship|dating|together|couple|love affair)\b/.test(q)&&/\b(?:poppy|you two|your|her)\b/.test(q))return "We are...happy. I don't have a definition";
 if(/\b(?:connect\w*|related|link\w*|same people|same group|same kidnappers|same ones)\b/.test(q)&&/\b(?:kidnap\w*|abduct\w*|note|letter|message|people|group|this|it|happened)\b/.test(q))return "...I mean...I assume so. Something's going on. Isn't that your job to figure out?";
 if(/\b(?:note|letter|message|claim slip|postal slip|discharge folder)\b/.test(q)&&!/\b(?:threats?|threatened|threatening)\b/.test(q)){
  if(/\b(?:who)\b/.test(q)&&/\b(?:sent|wrote|delivered|left|put|from|sender|gave|give|given|handed|hand)\b/.test(q))return 'I have no idea.';
  if(/\b(?:when|how|where)\b/.test(q)&&/\b(?:received|receive|got|get|delivered|deliver|found|find|arrived|come|given|give)\b/.test(q))return NOTE_ORIGIN;
  if(/\b(?:claim slip|postal slip)\b/.test(q)&&/\b(?:what|why|purpose|for|mean)\b/.test(q))return "I have no clue. I'm scared to find out";
  if(/\b(?:told|tell|shown|show)\b/.test(q)&&/\b(?:anyone|anybody|else)\b/.test(q))return "You're the only one I've told, Detective. I trust you will know what to do with it";
  if(/\b(?:what does|what did|what is written|what's written|what was written)\b/.test(q)&&ownsNote())return 'I already gave you the note, Detective.';
  return offerNote();
 }
 if(/\b(?:post office|postal office)\b/.test(q)&&/\b(?:been|went|go|visit\w*|did|have)\b/.test(q))return "I haven't been to the post office.";
 if(/\b(?:package|parcel)\b/.test(q)&&/\b(?:contains?|contents?|inside|in it|know|what)\b/.test(q))return "I don't know what's inside the package.";
 if(/\b(?:who)\b/.test(q)&&/\b(?:taken|missing|abducted|kidnapped)\b/.test(q)&&! /\b(?:who kidnapped you|who abducted you|who took you|your kidnappers|your abductor|did it|did this)\b/.test(q))return 'I have no clue';
 if(/\b(?:anyone|anybody|someone|any person)\b/.test(q)&&/\b(?:missing|disappeared|unaccounted)\b/.test(q))return "I don't know of anyone who's missing.";
 if(/\b(?:concerned|worried|care about|love the most|love most)\b/.test(q)&&/\b(?:who|anyone|anybody|someone|else|poppy)\b/.test(q))return "Poppy...she's my world.";
 if(/\b(?:threat\w*|threatening)\b/.test(q))return 'Was being buried in a wall not enough of a threat?';
 if(/\b(?:afraid|scared|frightened|fear|terrified)\b/.test(q))return 'These people are good Detective. They can get in and out of places that should be secure and that scares me.';
 if(/\b(?:unusual|strange|odd|suspicious|anything else|local events)\b/.test(q)&&! /\b(?:mask|kidnapper|captor)\b/.test(q))return "I've been in a wall detective. I haven't really been caught up with local events.";
 if(/\b(?:who kidnapped|who abducted|who took you|who captured|who did this|who did it|who were they|who are they|kidnappers?|captors?|masks?|masked|describe them|description|what did they look like|how many|how tall|height|gold|baroque)\b/.test(q))return "I couldn't identify them. They wore these strange masks. Gold and like...baroque looking. I remember there were three of them. One was about 6 feet tall. Others were...I dunno. 4-5 inches shorter than that? They didn't let me see them clearly";
 if(/\b(?:what happened|what took place|what do you remember|do you remember|remember what|kidnapping|abduction|kidnapped|abducted|unconscious|behind the wall|old man's heart|remove.*heart|geier|mortimer)\b/.test(q))return "I was kidnapped and forced at gunpoint to remove that poor old mans heart. They told me he's ok. After that I was knocked unconscious and woke up behind that wall.";
 if(/\b(?:you (?:(?:wanted|want|needed|need|asked|requested) (?:to (?:see|speak|talk|meet|tell|give|show)|me|us|the detective)|asked for (?:me|us|the detective)|called for (?:me|us|the detective)|have something)|(?:hospital|nurse|chief)\b.*\b(?:wanted|asked|needed|requested)|(?:want|wanted|need|needed) to (?:see|speak|talk|meet|tell|give|show)|(?:what|anything|something)\b.*\b(?:give|show|tell) (?:me|us)|what (?:did|do) you (?:want|need)|what(?:'s|s| is) (?:going on|up|the matter)|what (?:can|could|may) i do for you|how (?:can|could|may) i help|why am i here|why (?:did|have) you (?:call|ask|send)|what brings me here)\b/.test(q)||(!ownsNote()&&/^(?:what is it|what's it|whats it|what is that|what's that|what|something|go on|tell me|let me see|show me|sure|yes|okay|ok)$/.test(q)))return offerNote();
 if(/\b(?:why|what)\b/.test(q)&&/\b(?:speak|talk|contact|see|meet|called|wanted|need|needed|ask|tell)\b/.test(q)&&/\b(?:me|detective|you|us)\b/.test(q))return offerNote();
 if(/\b(?:how are you|how do you feel|how are you feeling|how have you been|how is your recovery|feeling better|are you okay|are you ok|are you alright|your health|your recovery)\b/.test(q))return 'Better. Thank you. Really thank you. I owe you my life.';
 return poeWorldSpecialReply('epolipo',raw)??poeWorldUniversalReply(raw,'Eric Polipo')??"I don't know, Detective.";
}
function postOfficePlayerName(){
 const first=String(poeCampaign?.detective?.firstName||'').trim();
 const last=String(poeCampaign?.detective?.lastName||'').trim();
 return (first+' '+last).trim()||'the detective';
}
function postOfficeReply(raw){
 const q=normalize(raw);
 if(!q)return null;
 if(chiliQuestion(q))return CHILI_REPLY;
 const identity=poeInterviewIdentity(raw,POST_WORKER);if(identity!==null)return identity;
 if(poeWorldNedQuestion(raw))return 'Yes. He keeps trying to mail himself to Los Angeles, but refuses to pay sufficient postage prices';
 if(state.case3PostRecipientPrompt&&/^(?:that(?: is|'s|s) me|it(?: is|'s|s) me|i am|i'm)(?:[\s].*)?$/.test(q)){
  state.case3PostRecipientPrompt=false;return 'Oh.';
 }
 state.case3PostRecipientPrompt=false;
 const last=state.case3PostLastReply||'';
 if(/^(?:when|what time|how long ago)$/.test(q)&&/package|mailed|collected|let me see|addressed|here it is/i.test(last))return 'The package arrived this morning.';
 if(/\b(?:addressed to|recipient|whose (?:package|parcel|mail)|who (?:is|was) (?:the (?:package|parcel|mail)|it|this) (?:for|addressed to)|who (?:does|did) (?:it|the package) belong to)\b/.test(q)){
  state.case3PostRecipientPrompt=true;
  return "That's what is weird. It's addressed to "+postOfficePlayerName()+". I don't know who that is";
 }
 if(/\b(?:when|what time|how long ago|what day)\b/.test(q)&&/\b(?:delivered|delivery|arriv\w*|mailed|mail|sent|package|parcel|dropped|received|got|get|come|came)\b/.test(q))return 'The package arrived this morning.';
 if(/\b(?:who\b.*\b(?:left|dropped|brought|mailed|sent|delivered|posted|from)|sender|return address)\b/.test(q))return "I don't know who sent it. It was mailed here...it's a post office not a storage locker.";
 if(/\b(?:inside|contents?|contain\w*|what (?:is|was) in|what's in|whats in|what is it|what's it|what is the package|what's the package|open(?:ed)? (?:it|the package|the parcel))\b/.test(q))return "I don't know what's inside. Under Title 18, United States Code, Section 1702, it is a federal offense to open or interfere with mail addressed to another person before it has been delivered to its intended recipient.";
 if(/\b(?:slip|package|parcel|pickup|pick up|collect|claim|postal notice)\b/.test(q))return 'Let me see your claim slip.';
 return poeWorldUniversalReply(raw,'Ruby Reynolds')??"I can't help you with that.";
}
function hasPainting1(){return !!state.case3Painting1Collected||state.inventory.includes(PAINTING1)||state.evidence.includes(PAINTING1);}
function syncChief(){const button=document.getElementById('poe-case3-call-chief');if(button)button.hidden=!hasPainting1();}
function postSay(reply){state.case3PostLastReply=reply;const line=document.getElementById('poe-case3-post-answer');if(line)line.textContent='Postal Worker: '+reply;}
function case3ViewPostOfficeSlip(name){
 if(poeCampaign?.currentCase!==3||state.ctx!==POST||name!==NOTE||!state.inventory.includes(name))return;
 if(hasPainting1()){postSay('You already collected it.');syncChief();saveGame();return;}
 if(!state.inventory.includes(null)){postSay('You need room in your inventory before I can hand that over.');saveGame();return;}
 // Direct collection, not the preview-based handoff used for Eric's note.
 postSay('Here it is.');
 collect(PAINTING1);
 syncChief();
}
function callChief(){
 if(poeCampaign?.currentCase!==3||state.ctx!==POST||!hasPainting1())return;
 poeNotify('Chief: Take the painting back to your desk and examine it closely. Make sure you look at both the front and the back. If you find anything that requires scientific analysis, check with the lab in the Sciences building at Allantown University.');
}
// Fresh department visits start with a greeting, not a cached interview answer.
// Preserve all evidence and progression flags.
function beforeGo(ctx){
 if(ctx!==AUDITORIUM)stopFilm();
 if(ctx!=='poe-world-university-department')return;
 const conversations=poeCampaign?.worldConversation;
 if(conversations){delete conversations[SCIENCE];delete conversations[ARTS];}
}
function labResultsAvailable(){
 return !!(state.case3LabSampleTaken&&state.case3LabResultsReady&&hasPainting3());
}
function labResultsGreeting(){
 const last=String(poeCampaign?.detective?.lastName||'').trim();
 return 'Ah, Detective'+(last?' '+last:'')+". I have the results back. It's blood, type A+.";
}
const LAUREN3_REPLY="Ah, this one is by Wassily Kandinsky. It's actually based on one of Poe's works... It's called The Imp of the Perverse.";
const LAUREN3_CORRECTED="(Looks again) Oh... that's my fault, I am so sorry. Yes. This is Against the Darkness. Kandinsky became fascinated with New England funerary art after receiving a collection of cemetery photographs. The Imp of the Perverse has a similar feel to it, but the skull is facing the other way and it's more distorted overall.";
const MARIE3_REPLY="Oh my God, Kandinsky's lost piece, Against the Darkness. Rumor has it he was given a photo album of a Massachusetts cemetery and became fascinated with the gravestone symbols. But why are you showing me this?";
const MARIE3_CORRECTION="I'm not one to correct an expert, but you should talk to her about this... she was definitely wrong. And remember, you can always come to me for help.";
function worldOpening(key){
 if(key===KIMBERLY)return KIMBERLY_GREETING;
 if(key==='marie_imp'){
  const first=String(poeCampaign?.detective?.firstName||'').trim();
  return (first?first+', good':'Good')+" to see you again. What's up?";
 }
 if(key===ARTS&&state.case3LaurenSawPainting1)return 'Hi Detective, do you have another painting for me to look at?';
 if(key===SCIENCE&&labResultsAvailable())return labResultsGreeting();
 if(key===SCIENCE||key===ARTS)return 'Can I help you?';
 if(key==='poppy')state.case3PoppyOffer=false;
 if(key===RUDY)state.case3CalendarOffer=false;
 return null;
}
function universityReply(key,raw){
 const q=normalize(raw);
 if(key===SCIENCE){
  const last=poeCampaign?.worldConversation?.[SCIENCE]?.lastResponse||'';
  if(poeWorldNedQuestion(raw))return 'Yeah. Did you know he was exposed to a large amount of gamma radiation?';
  if(labResultsAvailable()){
   if(/\b(?:other|another|second|third|next|more|additional|these|those)\b.*\b(?:painting\w*|artwork\w*|picture\w*)\b|\b(?:paintings|painting [2-6]|lauren|arts department|art expert)\b/.test(q))return 'Have you talked with Lauren over in the Arts Department?';
   if(/\b(?:age|sex|gender|male|female|man|woman|boy|girl)\b/.test(q)&&!/\b(?:blood|sample|stain)\b.*\b(?:age|old)\b/.test(q)&&!/\b(?:age of (?:the )?(?:blood|sample|stain))\b/.test(q)||/\b(?:how old (?:is|was) (?:the )?(?:person|victim)|age or sex)\b/.test(q))return "The tests I've performed don't tell me the person's age or sex.";
   if(/\b(?:alive|dead|death|died|living|surviv\w*|still alive)\b/.test(q))return "I can't determine whether the person is still alive from a blood sample.";
   if(/\b(?:fresh|recent|old|age|how long|dried|when.*(?:blood|sample|stain))\b/.test(q))return "It's relatively recent. Certainly not as old as the painting.";
   if(/\b(?:whose|dna|identity|identify|belongs? to|belong\w* to|match\w*|who(?:se)? blood|who it came from|who is it from|who it is from)\b/.test(q))return "I can't determine whose blood it is without a DNA sample to compare it to.";
   if(/\b(?:human|animal)\b/.test(q))return 'It is human blood.';
   if(/\b(?:why|how did|how come|reason)\b/.test(q)&&/\b(?:blood|stain|painting|markings?)\b/.test(q))return "I don't know why the blood is on the painting. That's your department, Detective.";
   if(/\b(?:results?|blood|type|analysis|test\w*|sample|substance|residue|markings?|stain\w*|find|found|discover\w*|ready)\b/.test(q))return "It's blood, type A+.";
  }
  if((/\b(?:how|why)\b/.test(q)&&/\b(?:rembrandt|recogniz\w*|familiar|know about art|know about paintings|know so much about art)\b/.test(q))||(/^(?:how do you know|how did you know|how so|how come|why|really|how can you tell|how could you tell|how do you know that)$/.test(q)&&/rembrandt/i.test(last)))return 'My wife got us a membership to the art museum.';
  if((/\b(?:results?|analysis|test\w*|sample)\b/.test(q)&&/\b(?:when|how long|how soon|ready|time|hear back|get back)\b/.test(q))||/\b(?:how long will it take|how long does it take|when will you know|when will i hear back)\b/.test(q))return "Hard to say. I'll message you immediately when I get the results";
  if(/\b(?:sample|analy[sz]\w*|test\w*|substance|residue|markings?|stain\w*|material|chemical\w*|trace\w*|scrap\w*)\b/.test(q))return "I can analyze a sample for you. Might take a bit to get back to you. Let's see it.";
  if(/\b(?:recogniz\w*|rembrandt|artist|painted|who painted)\b/.test(q))return state.case3LabSampleTaken?"Looks like a Rembrandt, but I can't be sure. You'd have to ask an expert.":'Sure whatcha got?';
  if(/\b(?:look|show|see|examine|check|inspect|painting|help|favor|favour|question)\b/.test(q))return 'Sure whatcha got?';
 }
 if(key===ARTS){
  if(poeWorldNedQuestion(raw))return 'Yeah. We were in a band together called The Andronakeys';
  const last=poeCampaign?.worldConversation?.[ARTS]?.lastResponse||'';
  // The most recently presented painting controls follow-up questions. Explicit
  // Painting 1 references still use the original Rembrandt responses.
  const first=/\b(?:rembrandt|sphinx|painting 1|first painting|1886)\b/.test(q);
  const second=/\b(?:monet|colosseum|coliseum|painting 2|second painting|1923)\b/.test(q);
  const third=/\b(?:kandinsky|wassily|imp of the perverse|against the darkness|painting 3|third painting|1928|1943)\b/.test(q);
  const fourth=/\b(?:picasso|figure in motion|painting 4|fourth painting)\b/.test(q);
  if(state.case3LaurenSawPainting4&&!first&&!second&&!third&&(fourth||state.case3LaurenCurrentPainting===4))return lauren4Reply(q);
  const unrelatedTheft=/\b(?:other|others|any|locally|local|allantown|museum)\b/.test(q)&&/\b(?:stolen|steal\w*|theft\w*|missing|lost)\b/.test(q)&&!second&&!third;
  // Normalize negative contractions locally, without changing other interviews.
  const challenge=q.replace(/\b(is|are|was|were|do|does|did|can|could|would|should|has|have|had)n'?t\b/g,'$1 not');
  const trueTitle=/\bagainst\s+(?:the\s+)?darkness\b/.test(challenge);
  const correction= trueTitle||/\b(?:wrong|incorrect|mistak\w*|misidentif\w*|marie|perverse imp|lied|lie|mislead\w*|mixed up|mix up|confus\w*|disagree\w*|are you sure|you sure|look again|look closer|take another look|check again|double check|different title|different painting)\b/.test(challenge)||/\b(?:not|never)\b.{0,65}\b(?:imp|correct|right|called|title|name|painting|what you said|what it is)\b/.test(challenge)||/\b(?:imp|title|name|identification)\b.{0,45}\b(?:not|wrong|incorrect)\b/.test(challenge);
  const painting3Context=state.case3LaurenSawPainting3||((trueTitle||/\b(?:imp|kandinsky|painting 3|third painting)\b/.test(challenge))&&hasPainting3());
  if(painting3Context&&!first&&!second&&!unrelatedTheft&&(correction||state.case3LaurenCorrectedPainting3&&(third||state.case3LaurenCurrentPainting===3))){
   if(!state.case3LaurenCorrectedPainting3&&correction){state.case3LaurenCorrectedPainting3=true;state.case3LaurenCurrentPainting=3;return LAUREN3_CORRECTED;}
   if(/\b(?:lied|lie|deliberat\w*|intentional\w*|mislead\w*|on purpose)\b/.test(q))return 'It was an honest mistake, Detective.';
   if(/\b(?:mistak\w*|wrong|confus\w*|mix up)\b/.test(q)&&/\b(?:how|why|could|make|made)\b/.test(q))return 'Kandinsky produced a number of similar works during that period. I should have looked more carefully.';
   if(/\b(?:know|met|familiar)\b/.test(q)&&/\bmarie\b/.test(q))return "I know who she is. I wasn't aware she had such an interest in art.";
   if(/\b(?:symbol\w*|mean\w*|skull|imagery|represent\w*|interpret\w*)\b/.test(q))return 'They are traditional gravestone symbols. Kandinsky incorporated them into his abstract work.';
   if(/\b(?:where|location|place|lead\w*|next|look)\b/.test(q)&&!/\b(?:stolen|theft|missing|disappear\w*)\b/.test(q)){if(/\b(?:painted|created|living|lived|origin)\b/.test(q))return 'Kandinsky was living in Germany at the time.';return "Given the subject matter, I'd suggest looking at one of the local cemeteries.";}
   if(/\b(?:stolen|theft|lost|missing|disappear\w*|history|provenance|1943)\b/.test(q))return 'Against the Darkness disappeared from a private collection during the Second World War.';
   if(/\b(?:worth|value|valuable|price|cost|how much)\b/.test(q))return "It's virtually impossible to put a value on a lost Kandinsky.";
   if(/\b(?:when|what year|what date|how old|1928)\b/.test(q))return 'Kandinsky painted this in 1928.';
   if(/\b(?:title|called|name|what is it|what's it)\b/.test(q))return 'The painting is called Against the Darkness.';
   if(/\b(?:artist|painter|painted|who|kandinsky|by whom)\b/.test(q))return 'It was painted by Wassily Kandinsky, one of the pioneers of abstract art.';
   if(correction||third||/\b(?:painting|artwork|recogniz\w*|identify|this|that|it)\b/.test(q))return LAUREN3_CORRECTED;
  }
  if(state.case3LaurenSawPainting1&&(YES.test(q)||/^(?:yes|yeah|yep|sure|i do|i have|absolutely|of course)\b.*\b(?:painting|one|another)\b/.test(q)))return 'Let me see it.';
  if(state.case3LaurenSawPainting3&&!first&&!second&&!unrelatedTheft&&(third||state.case3LaurenCurrentPainting===3)){
   if(/\b(?:worth|value|valuable|price|cost|how much)\b/.test(q))return "It's virtually impossible to put a value on a lost Kandinsky.";
   if(/\b(?:stolen|steal\w*|theft\w*|lost|missing|disappear\w*|1943)\b/.test(q))return 'The painting disappeared in 1943, during the Second World War.';
   if(/\b(?:when|what year|what date|how old|1928)\b/.test(q))return 'Kandinsky painted this in 1928.';
   if(/\b(?:mean\w*|symbol\w*|represent\w*|interpret\w*|meaning|significance|skull|why|what is it about)\b/.test(q))return "It represents the human impulse to do something we know we shouldn't. The skull symbolizes the destructive consequences of giving in to that impulse.";
   if(/\b(?:title|called|name|what is it|what's it)\b/.test(q))return 'The painting is called The Imp of the Perverse, after Poe\'s short story of the same name.';
   if(/\b(?:artist|painter|painted|who|kandinsky|by whom)\b/.test(q))return 'It was painted by Wassily Kandinsky, one of the pioneers of abstract art.';
   if(third||/\b(?:painting|artwork|recogniz\w*|identify|this|that|it)\b/.test(q))return LAUREN3_REPLY;
  }
  if(state.case3LaurenSawPainting2&&!first&&!unrelatedTheft&&(second||(!third&&state.case3LaurenCurrentPainting===2))){
   if(/\b(?:worth|value|valuable|price|cost|how much)\b/.test(q))return 'The painting is priceless.';
   if(/\b(?:title|called|name|what is it|what's it)\b/.test(q))return 'The painting is called The Colosseum, Afternoon Light.';
   if(/\b(?:when|stolen|steal\w*|theft\w*|lost|missing|history|origin|provenance|where did it come from|1923)\b/.test(q)||/^(?:why|why impossible|how come|really)$/.test(q))return "The painting was stolen in 1923. It's been missing ever since.";
   if(/\b(?:artist|painter|painted|who|monet)\b/.test(q))return 'It was painted by Claude Monet.';
   if(second||/\b(?:painting|artwork|recogniz\w*|identify|what|where|this|that|it)\b/.test(q))return "Another stolen painting? That's a Monet. It's a painting of the Colosseum in Rome.";
  }
  if(state.case3LaurenSawPainting1&&(/\b(?:impossible|presumed lost|not possible|cannot be|can't be|how (?:can|could) that be|how (?:can|could) it be)\b/.test(q)||(/^(?:why|how|really|what do you mean|what makes you say that|explain|how so|why so|why's that|whys that|how come|why not|why is that|why is it|why do you say that|why do you think so)$/.test(q)&&/impossible|rembrandt/i.test(last))))return 'It was stolen in 1886 and presumed lost. The Sphinx at Dawn. Reminds me of that auto shop...sphinx auto...over on the east side.';
  const theft=/\b(?:stolen|steal\w*|theft\w*|rob\w*|missing|lost|unrecovered|disappear\w*)\b/.test(q);
  const local=/\b(?:locally|local|allantown|museum|ama|here|in town|this town|this city)\b/.test(q);
  const specific=/\b(?:rembrandt|sphinx|this painting|that painting|this artwork|that artwork)\b/.test(q);
  const general=/\b(?:any|other|others|paintings|artworks|works of art|art thefts|art theft|art)\b/.test(q);
  if((theft||/^(?:locally|local|here|in allantown|allantown|from the museum|the museum|museum|from here|in town|any locally)$/.test(q)&&/missing|stolen/i.test(last))&&local&&!specific)return "I don't believe any paintings have been stolen locally.";
  if(theft&&general&&!specific)return "You'll need to be more specific. There are like over 100,000 paintings still missing.";
  if(state.case3LaurenSawPainting1&&/\b(?:where|origin|provenance|history|come from|came from|belong\w*|originally|previous whereabouts)\b/.test(q)&&/\b(?:rembrandt|sphinx|paint\w*|artwork|it|this|that)\b/.test(q))return 'The painting was stolen in 1886 and presumed lost.';
  if(/\b(?:paint\w*|artwork|rembrandt|sphinx|artist|title|called|name|stolen|steal|theft|worth|valuable|value|price|cost|recogniz\w*|identify|it|this|that|how much|by whom|who made|who did|authentic|genuine|real|original|fake|forgery|lost|missing|1886)\b/.test(q)){
   if(!state.case3LaurenSawPainting1)return "Let's see it.";
   if(/\b(?:stolen|steal|theft|robbed|1886|when|lost|missing)\b/.test(q))return 'The painting was stolen in 1886.';
   if(/\b(?:worth|valuable|value|price|cost|priceless|how much)\b/.test(q))return 'The painting is priceless.';
   if(/\b(?:who made|who did|who painted|by whom|painter|artist)\b/.test(q))return 'It was painted by Rembrandt.';
   if(/\b(?:title|called|name|sphinx|what is it|what's it|what is the painting)\b/.test(q))return "The Sphinx at Dawn. I wonder if it has anything to do with Sphinx Auto here in town.";
   if(/\b(?:who|artist|painter|painted|by whom)\b/.test(q))return 'It was painted by Rembrandt.';
   if(/\b(?:authentic|genuine|real|original|fake|forgery)\b/.test(q))return "It looks like a Rembrandt, but I can't be certain it's genuine. The painting was stolen in 1886.";
   if(/\b(?:recogniz\w*|identify|rembrandt|painting|artwork|look|know|see|this|that|it|authentic|genuine|real|original|fake|forgery)\b/.test(q))return "It looks like a Rembrandt, but that's impossible";
  }
 }
 return null;
}
function universityEvidence(name){
 if(poeCampaign?.currentCase!==3||state.ctx!=='poe-world-university-department'||state.poeWorldAddress!=='300 College Parkway'||!/^Painting [1-6]$/.test(name)||!state.inventory.includes(name))return;
 const key=state.poeWorldHotspotTarget||state.poeUniversityDepartment;
 let reply,person;
 if(key===SCIENCE&&name===PAINTING1){
  person='Ryan';
  if(labResultsAvailable())reply="It's blood, type A+.";
  else if(state.case3LabSampleTaken)reply="Hard to say. I'll message you immediately when I get the results";
  else {state.case3LabSampleTaken=true;reply=LAB_HANDOFF;}
 }else if(key===SCIENCE){
  person='Ryan';reply='Have you talked with Lauren over in the Arts Department?';
 }else if(key===ARTS&&(name===PAINTING1||name===PAINTING2||name===PAINTING3||name===PAINTING4)){
  person='Lauren';
  if(name===PAINTING4){state.case3LaurenSawPainting4=true;state.case3LaurenCurrentPainting=4;reply=LAUREN4_REPLY;}
  else if(name===PAINTING3){state.case3LaurenSawPainting3=true;state.case3LaurenCurrentPainting=3;reply=state.case3LaurenCorrectedPainting3?LAUREN3_CORRECTED:LAUREN3_REPLY;}
  else if(name===PAINTING2){state.case3LaurenSawPainting2=true;state.case3LaurenCurrentPainting=2;reply="Another stolen painting? That's a Monet. It's a painting of the Colosseum in Rome.";}
  else{state.case3LaurenSawPainting1=true;state.case3LaurenCurrentPainting=1;reply="Yes. It looks like a Rembrandt, but that's impossible";}
 }
 else return;
 const line=document.querySelector('#poe-world-university-department [data-poe-hotspot-reply]');
 if(line)line.textContent=person+': '+reply;
 if(!poeCampaign.worldConversation)poeCampaign.worldConversation={};
 const ctx=poeCampaign.worldConversation[key]||(poeCampaign.worldConversation[key]={});ctx.lastResponse=reply;ctx.lastId='';
 saveGame();
}
function docentReply(raw){
 const q=normalize(raw);
 if(poeWorldNedQuestion(raw))return 'Yeah... the kid with the badges. We flew to Paradise Falls together.';
 if(/\b(?:stolen|steal\w*|theft\w*|rob\w*|missing)\b/.test(q)&&/\b(?:paint\w*|art\w*|museum|here|anything|any|theft\w*)\b/.test(q))return 'No paintings have been stolen from here.';
 if(/\b(?:expert\w*|specialist\w*|art historian|art history|lauren|fisher|university|who can identify|who can help|who should i (?:ask|talk to|speak to)|someone who knows)\b/.test(q))return 'Lauren is the resident expert but she teaches at the University most days.';
 if(/\brembrandt\b/.test(q))return "I've never heard of him... is he one of those Teenage Ninja Tortoises?";
 if(/\b(?:seen|familiar|recogniz\w*|recognis\w*)\b/.test(q)&&/\b(?:painting|artwork|this|it|that)\b/.test(q))return "I'd need to see the painting first.";
 if(/\b(?:identif\w*|recogniz\w*|recognis\w*|look at|show you|examine|take a look|seen|familiar|help|tell me about|know about|check)\b/.test(q)&&/\b(?:painting|artwork|art|something|this|it|that)\b/.test(q))return "I can take a look at the painting for you.";
 return null;
}
function docentEvidence(name){
 if(poeCampaign?.currentCase!==3||state.ctx!=='poe-world-location'||state.poeWorldAddress!==MUSEUM||name!==PAINTING1||!state.inventory.includes(name))return;
 const line=document.querySelector('#poe-world-location p.response');
 if(line){line.textContent='Docent: Never seen that painting before.';saveGame();}
}
function ownsCalendar(){return !!state.case3CalendarCollected||state.inventory.includes(CALENDAR)||state.evidence.includes(CALENDAR);}
function rudyOffer(){if(ownsCalendar())return 'I already gave you the calendar.';state.case3CalendarOffer=true;return CALENDAR_OFFER;}
function receiveCalendar(){
 if(ownsCalendar()){state.case3CalendarOffer=false;return 'I already gave you the calendar.';}
 if(!state.inventory.includes(null)){state.case3CalendarOffer=true;return 'You need room in your inventory before I can give it to you.';}
 if(!poeReceiveItem(CALENDAR)){state.case3CalendarOffer=true;return CALENDAR_OFFER;}
 return 'Sure. Let me grab it for you.';
}
function rudyReply(raw){
 const q=normalize(raw);
 if(chiliQuestion(q)||/\b(?:hormel|whore mel)\b/.test(q))return 'I think there was something about the cook-off on the town website. I want to enter my Hooker Melanie Chili...Get it..Whore Mel?  Hormel!';
 if(poeWorldNedQuestion(raw))return null;
 if(state.case3CalendarOffer&&(YES.test(q)||/^(?:yes|yeah|sure|okay|ok|please|absolutely|of course|yep|yup)\b/.test(q)||/^(?:i would|i do|i'll take it|i want it|i'd love it|i'd like it|that would be great|sounds great)$/.test(q)))return receiveCalendar();
 if(state.case3CalendarOffer&&NO.test(q)){state.case3CalendarOffer=false;return 'All right.';}
 if(state.case3RudySawPainting1){
  if(/\b(?:circled|circle|marked|red mark)\b/.test(q)||/\bdate\b/.test(q)&&!/\b(?:received|receive|got|get|gave|given|delivered)\b/.test(q))return 'The date was already circled when I got the calendar. I figured it was advertising some event.';
  if(/\b(?:when|how long ago|what day|what date)\b/.test(q))return 'I received the calendar a few days ago.';
  if(/\b(?:who|whom|sender|distribut\w*|handing out|gave you|where did you get|where did it come from|what did he look like)\b/.test(q))return "Some guy came in handing them out to local businesses. Didn't get his name.";
  if(/\b(?:calendar|calender|take it|have it|see it|show me|grab it|get it|give it|give me|let me see|can i have|can i take|can i see|may i have|may i see|i'll take it|i want it|i'd like it)\b/.test(q))return receiveCalendar();
  if(/\b(?:painting|artwork|sphinx|rembrandt|recogniz\w*|seen it)\b/.test(q))return rudyOffer();
 }
 if(/\b(?:look|show|examine|check|inspect|help|favor|favour)\b/.test(q)&&/\b(?:something|painting|artwork|this|it|that|me|favor|favour)\b/.test(q))return 'Sure. What have you got?';
 if(/\b(?:painting|artwork|rembrandt|art)\b/.test(q))return "Can't say I know much about art.";
 return null;
}
function rudyEvidence(name){
 if(poeCampaign?.currentCase!==3||state.ctx!=='poe-world-location'||state.poeWorldAddress!==SPHINX||name!==PAINTING1||!state.inventory.includes(name))return;
 state.case3RudySawPainting1=true;
 const reply=rudyOffer();
 const line=document.querySelector('#poe-world-location p.response');
 if(line)line.textContent='Rudy: '+reply;
 if(!poeCampaign.worldConversation)poeCampaign.worldConversation={};
 const ctx=poeCampaign.worldConversation[RUDY]||(poeCampaign.worldConversation[RUDY]={});ctx.lastResponse=reply;ctx.lastId='';
 saveGame();
}
const PAINTING2_INTERVIEWS={marie_imp:{address:'908 3rd St',label:'Marie',reply:"That's the Colosseum in Rome, isn't it?",artist:"I don't know who painted it."},chris_lore:{address:'741 Virginia Ave',label:'Chris',reply:"That's the Roman Colosseum.",artist:"I'm afraid I don't recognize the artist."}};
function painting2WorldEvidence(name){
 if(poeCampaign?.currentCase!==3||state.ctx!=='poe-world-location'||name!==PAINTING2||!state.inventory.includes(name))return;
 const entry=Object.entries(PAINTING2_INTERVIEWS).find(([,data])=>data.address===state.poeWorldAddress);if(!entry)return;
 const [key,data]=entry;
 const line=document.querySelector('#poe-world-location p.response');if(!line)return;
 if(key==='marie_imp')state.case3MarieCurrentPainting=2;
 state.case3Painting2Witnesses=state.case3Painting2Witnesses||{};state.case3Painting2Witnesses[key]=true;
 line.textContent=data.label+': '+data.reply;
 const conversations=poeCampaign.worldConversation||(poeCampaign.worldConversation={});
 const ctx=conversations[key]||(conversations[key]={});ctx.lastResponse=data.reply;ctx.lastId='';saveGame();
}
function marie3Evidence(name){
 if(poeCampaign?.currentCase!==3||state.ctx!=='poe-world-location'||state.poeWorldAddress!=='908 3rd St'||name!==PAINTING3||!state.inventory.includes(name))return;
 const line=document.querySelector('#poe-world-location p.response');if(!line)return;
 state.case3MarieSawPainting3=true;state.case3MarieCurrentPainting=3;
 line.textContent='Marie: '+MARIE3_REPLY;
 const conversations=poeCampaign.worldConversation||(poeCampaign.worldConversation={});
 const ctx=conversations.marie_imp||(conversations.marie_imp={});ctx.lastResponse=MARIE3_REPLY;ctx.lastId='';saveGame();
}
function marie3Reply(q){
 const historian=/\b(?:lauren|fisher|art historian|art history|art expert|art professor|art teacher|art specialist|art lady|art woman|fine arts|arts department|art department|imp of the perverse|(?:professor|teacher|expert|historian) (?:of|in) (?:the )?(?:art|fine arts)|(?:woman|lady|person) (?:who )?(?:teaches|teaching) art|(?:woman|lady|professor|expert|historian|teacher) (?:at|from|in) (?:the )?(?:university|college|arts|art|fine arts)|(?:university|college) (?:professor|expert|historian|teacher|woman|lady))\b/.test(q);
 if(historian&&state.case3MarieSawPainting3)return MARIE3_CORRECTION;
 if(state.case3MarieSawPainting3&&!/\b(?:monet|colosseum|coliseum|painting 2|second painting)\b/.test(q)&&state.case3MarieCurrentPainting===3){
  if(/\b(?:where|lead\w*|direction|whereabouts|start|next|location|place)\b/.test(q))return 'I would start with a cemetery.';
  if(/\b(?:winged skull|skull with wings|death's head|deaths head|death head)\b/.test(q))return "That's known as a death's head. It's a symbol commonly found on old New England gravestones.";
  if(/\b(?:symbol\w*|gravestone\w*|headstone\w*|tombstone\w*|imagery|skull\w*|cemeter\w*|grave\w*)\b/.test(q))return "Winged skulls, hourglasses, weeping willows, broken columns, urns. You'll find all sorts of interesting symbols on old gravestones.";
  if(/\b(?:title|called|name|artist|painter|painted|kandinsky|against the darkness|painting 3|third painting)\b/.test(q))return "It's Kandinsky's lost piece, Against the Darkness.";
 }
 if(historian&&!state.case3MarieSawPainting3)return 'Let me see it.';
 if(/\b(?:painting|artwork|picture)\b/.test(q)&&/\b(?:look|see|show|recogniz\w*|identify|know|help|examine)\b/.test(q))return 'Let me see it.';
 return null;
}
function worldReply(key,raw){
 const q=normalize(raw);
 if(key!==RUDY&&chiliQuestion(q))return CHILI_REPLY;
 if(key===CLARENCE)return clarenceReply(raw);
 if(key===KIMBERLY)return kimberlyReply(raw);
 if(key===MUSEUM)return docentReply(raw);
 if(key===RUDY)return rudyReply(raw);
 if(key===SCIENCE||key===ARTS)return universityReply(key,raw);
 if(key==='marie_imp'&&!poeWorldNedQuestion(raw)){const answer=marie3Reply(q);if(answer!==null)return answer;}
 const witness=PAINTING2_INTERVIEWS[key];
 if(witness&&state.case3Painting2Witnesses?.[key]&&!poeWorldNedQuestion(raw)){
  if(/\b(?:artist|painter|painted|monet)\b/.test(q))return witness.artist;
  if(/\b(?:colosseum|coliseum|painting 2|second painting)\b/.test(q))return witness.reply;
 }
 if(poeWorldNedQuestion(raw))return null;
 if(key==='polipo'){
  if(/\b(?:eric|husband|where is he|where's he|where did he go|where he is|heard from him|is he here|polipo)\b/.test(q))return "He's not here. He's run off with that whore who played Trinity in The Matrix at the community theater.";
 }
 if(key==='poppy'){
  if(state.case3PoppyOffer&&YES.test(q)){
   state.case3PoppyOffer=false;go(LIVING);return INVITE;
  }
  if(state.case3PoppyOffer&&NO.test(q)){state.case3PoppyOffer=false;return 'All right, sugar.';}
  if(/\b(?:eric|polipo|your boyfriend|speak to him|talk to him|see him)\b/.test(q)){
   state.case3PoppyOffer=true;return INVITE;
  }
  state.case3PoppyOffer=false;
 }
 return null;
}
// Same case-local capture extension used in Case 2. Other hospital questions
// continue through the original shared hospital handlers.
function paintingReferral(name){
 if(poeCampaign?.currentCase!==3||!/^Painting [1-6]$/.test(name)||!state.inventory.includes(name))return;
 const address=state.poeWorldAddress;
 if(state.ctx==='poe-world-university-department'){
  const key=state.poeWorldHotspotTarget||state.poeUniversityDepartment;
  if(key===SCIENCE||key===ARTS&&/^Painting [1-4]$/.test(name))return;
 }
 if(state.ctx==='poe-world-location'){
  if(address===MUSEUM&&name===PAINTING1||address===SPHINX&&name===PAINTING1||address===CEMETERY_ADDRESS&&name===PAINTING3||address==='908 3rd St'&&/^Painting [23]$/.test(name)||address==='741 Virginia Ave'&&name===PAINTING2)return;
  if(address===SCHOOL_ADDRESS&&name===PAINTING4){
   const line=document.querySelector('#poe-world-location p.response');if(!line)return;
   state.case3KimberlySawPainting4=true;line.textContent='Kimberly: '+KIMBERLY_PAINTING;
   const conversations=poeCampaign.worldConversation||(poeCampaign.worldConversation={});
   const ctx=conversations[KIMBERLY]||(conversations[KIMBERLY]={});ctx.lastResponse=KIMBERLY_PAINTING;ctx.lastId='';saveGame();return;
  }
 }
 const scene=document.getElementById(state.ctx);if(!scene||!scene.querySelector('form input, input[placeholder]'))return;
 const line=scene.querySelector('[data-poe-hotspot-reply], p.response, p[aria-live="polite"]');if(!line)return;
 const prefix=/^([^:]{1,65}):/.exec(line.textContent||'');if(!prefix)return;
 const reply='You should probably show this to an art historian.';
 line.textContent=prefix[1]+': '+reply;
 if(state.ctx===LIVING)state.case3EricLastReply=reply;
 if(state.ctx===POST)state.case3PostLastReply=reply;
 if(state.ctx===CINEMA)state.case3TicketLast=reply;
 // Generic world and hotspot interviews use saved conversation state.
 let key=state.poeWorldHotspotTarget||state.poeUniversityDepartment;
 if(state.ctx==='poe-world-location'){
  const loc=locations.find(l=>l.address===address);
  key=state.poeWorldInterior|| (address===SCHOOL_ADDRESS?KIMBERLY:address===CEMETERY_ADDRESS?CLARENCE:loc?.generalDialogue||loc?.proprietor||address);
 }
 if(key&&(state.ctx==='poe-world-location'||state.ctx==='poe-world-university-department')){
  const conversations=poeCampaign.worldConversation||(poeCampaign.worldConversation={});const ctx=conversations[key]||(conversations[key]={});ctx.lastResponse=reply;ctx.lastId='';
 }
 saveGame();
}
function hospitalQuestions(event){
 if(poeCampaign?.currentCase!==3||state.poeWorldAddress!=='3285 Broad St'||!event.target.matches('form'))return;
 const hub=event.target.closest('#poe-world-hospital');
 const recovery=event.target.closest('#poe-world-location')&&state.poeWorldInterior==='st-arthelais.recovery';
 if(!hub&&!recovery)return;
 const input=event.target.querySelector('input');
 if(!input||chiliQuestion(normalize(input.value))||!POLIPO.test(input.value)||poeInterviewIdentity(input.value,recovery?'st-arthelais.recovery':'st-arthelais.reception')!==null||poeWorldNedQuestion(input.value))return;
 const line=hub?hub.querySelector('p[aria-live="polite"]'):document.querySelector('#poe-world-location p.response');
 if(!line)return;
 event.preventDefault();event.stopImmediatePropagation();
 if(recovery){delete state.poeRecoveryPending;line.textContent='Recovery Desk Nurse: Sorry. He was discharged this morning';}
 else {
  const message='Please check with Patient Recovery on the fourth floor. Would you like to go there?';
  state.poeHospitalPending={destination:'st-arthelais.recovery',type:'department',label:'Patient Recovery',message};
  line.textContent='Main Receptionist: '+message;
 }
 input.value='';saveGame();
}
function mount(){
 ensureCase3Data();
 const host=document.getElementById('poe-case-screen-host');
 if(!host||document.getElementById(LIVING))return;
 mountFire(host);
 mountTemple(host);
 mountGrave(host);
 mountCourt(host);
 mountCinema(host);
 const post=document.createElement('section');post.id=POST;post.className='context hidden';post.style.cssText='max-width:780px;margin:auto;text-align:center';
 post.innerHTML='<h2>Allantown Post Office | 1120 Courier Street</h2><img class="poe-location-photo" id="poe-case3-post-image" alt="Postal Worker"><p id="poe-case3-post-answer" class="response" aria-live="polite">Postal Worker: How may I assist you?</p><form id="poe-case3-post-form"><input id="poe-case3-post-question" aria-label="Ask the postal worker" placeholder="Ask a question"><button type="submit">Speak</button></form><button type="button" id="poe-case3-call-chief" hidden>Call the Chief</button><div class="poe-permanent-actions"><button type="button" id="poe-case3-post-photo">Take Photo</button><button type="button" id="poe-case3-post-dossier">Add to Dossier</button></div>';
 host.appendChild(post);
 const postImage=post.querySelector('img');
 postImage.addEventListener('error',()=>{if(!postImage.dataset.fallback){postImage.dataset.fallback='1';postImage.src=POST_FALLBACK_IMAGE;postImage.alt='Allantown Post Office';}else postImage.hidden=true;});
 postImage.src=POST_IMAGE;
 post.querySelector('form').addEventListener('submit',event=>{
  event.preventDefault();const input=post.querySelector('input');if(!input.value.trim())return;
  const reply=postOfficeReply(input.value);state.case3PostLastReply=reply;post.querySelector('.response').textContent='Postal Worker: '+reply;
  input.value='';saveGame();
 });
 post.querySelector('#poe-case3-post-photo').addEventListener('click',()=>{
  postSay('No Photos inside the post office');
  takePhoto(POST);
  saveGame();
 });
 post.querySelector('#poe-case3-call-chief').addEventListener('click',callChief);
 post.querySelector('#poe-case3-post-dossier').addEventListener('click',()=>addToDossier(POST_WORKER));
 const section=document.createElement('section');section.id=LIVING;section.className='context hidden';section.style.cssText='max-width:780px;margin:auto;text-align:center';
 section.innerHTML='<h2>Poppy LaFleur | Living Room | 8821 Hwhog Ave</h2><img class="poe-location-photo" id="poe-case3-living-image" alt="Eric Polipo in Poppy’s living room"><p id="poe-case3-eric-answer" class="response" aria-live="polite">Eric: Detective. I&#39;m glad you&#39;re here. I have something I need to give you.</p><form id="poe-case3-eric-form"><input id="poe-case3-eric-question" aria-label="Ask Eric Polipo" placeholder="Ask a question"><button type="submit">Speak</button></form><div class="poe-permanent-actions"><button type="button" id="poe-case3-eric-dossier">Add to Dossier</button></div>';
 host.appendChild(section);
 const image=section.querySelector('img');
 image.addEventListener('error',()=>{if(!image.dataset.fallback){image.dataset.fallback='1';image.src='imagine_images/epolipo.jpg';image.alt='Eric Polipo (temporary portrait)';}else image.hidden=true;});
 image.src=LIVING_IMAGE;
 const form=section.querySelector('form');
 form.addEventListener('submit',event=>{
  event.preventDefault();const input=section.querySelector('input');if(!input.value.trim())return;
  const reply=ericReply(input.value);if(reply!==null){state.case3EricLastReply=reply;section.querySelector('.response').textContent='Eric: '+reply;}
  input.value='';saveGame();
 });
 section.querySelector('#poe-case3-eric-dossier').addEventListener('click',()=>addToDossier('epolipo'));
 document.addEventListener('submit',hospitalQuestions,true);
}
function enter(ctx){
 if(ctx===COURT){state.poeWorldAddress=COURT_ADDRESS;delete state.poeWorldInterior;syncCourt();}
 if(ctx===GRAVE){state.poeWorldAddress=CEMETERY_ADDRESS;delete state.poeWorldInterior;syncGrave();}
 if(ctx===CINEMA){state.poeWorldAddress=CINEMA_ADDRESS;delete state.poeWorldInterior;state.case3TicketStage='offer';cinemaLine(TICKET_GREETING);}
 if(ctx===AUDITORIUM){state.poeWorldAddress=CINEMA_ADDRESS;delete state.poeWorldInterior;playFilm();}
 if(ctx===TEMPLE){state.poeWorldAddress=TEMPLE_ADDRESS;delete state.poeWorldInterior;syncTemple();}
 if(ctx===FIRE){state.poeWorldAddress=FIRE_ADDRESS;delete state.poeWorldInterior;syncFire();}
 if(ctx===POST){
  state.case3PostRecipientPrompt=false;
  state.case3PostLastReply=POST_GREETING;syncChief();
  const line=document.getElementById('poe-case3-post-answer');if(line)line.textContent='Postal Worker: '+state.case3PostLastReply;
  state.case3NoteOffer=false;
  return;
 }
 if(ctx!==LIVING){state.case3NoteOffer=false;return;}
 state.case3NoteOffer=false;state.case3EricLastReply=ownsNote()?'Detective.':ERIC_GREETING;
 const line=document.getElementById('poe-case3-eric-answer');if(line)line.textContent='Eric: '+state.case3EricLastReply;
}
function restore(){
 removeLegacyWorksheet();
 scheduleLabNotice();
 if(state.ctx===CINEMA)cinemaLine(state.case3TicketLast||TICKET_GREETING);
 if(state.ctx===AUDITORIUM)stopFilm();
 if(state.ctx===FIRE)syncFire();
 if(state.ctx===TEMPLE)syncTemple();
 if(state.ctx===GRAVE)syncGrave();
 if(state.ctx===COURT)syncCourt();
 // Fill newly supplied permanent dossier fields in existing Case 3 saves.
 // Do not replace player notes, status, or previously recorded information.
 let dossierUpdated=false;
 for(const id of ['ryan_busby','lauren_fisher']){
  const saved=state.dossiers?.[id],base=dossierBase[id];
  if(!saved||!base)continue;
  for(const field of ['age','height','weight','policeRecord','knownAssociates']){
   if(saved[field]==null&&base[field]!=null){saved[field]=JSON.parse(JSON.stringify(base[field]));dossierUpdated=true;}
  }
 }
 if(dossierUpdated)saveGame();
 // Migrate the explicitly noncanonical placeholder if the tester already
 // saved in it. Do not change campaign records or any earlier-case state.
 if(state.ctx===OLD_TEST){state.ctx='desk';saveGame();update();}
 if(state.ctx===POST){const line=document.getElementById('poe-case3-post-answer');if(line)line.textContent='Postal Worker: '+(state.case3PostLastReply==='Can I help you?'?POST_GREETING:state.case3PostLastReply||POST_GREETING);syncChief();}
 if(state.ctx===LIVING){if(!ownsNote()&&(!state.case3EricLastReply||state.case3EricLastReply==='Detective.'))state.case3EricLastReply=ERIC_GREETING;const line=document.getElementById('poe-case3-eric-answer');if(line)line.textContent='Eric: '+(state.case3EricLastReply||'Detective.');}
}
function start(){
 ensureCase3Data();
 poeCaseActivate(3);lastDBSearch='';poeEnsureAssets();
 const preserved={notes:state.notes||'',evidence:[],board:JSON.parse(JSON.stringify(state.board||[])),labels:JSON.parse(JSON.stringify(state.labels||{})),dossiers:JSON.parse(JSON.stringify(state.dossiers||{}))};
 for(const key of Object.keys(state))delete state[key];
 Object.assign(state,poeInitialCaseState(3),preserved);
 if(!state.evidence.includes('Dr. Polipo Thank You Letter'))state.evidence.push('Dr. Polipo Thank You Letter');
 mapPins=[];renderPins();saveGame();update();showDeskTab('computer');
}
function welcome(begin){
 const overlay=document.createElement('div');overlay.id='poe-case3-welcome';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');
 overlay.style.cssText='position:fixed;inset:0;z-index:3200;background:rgba(5,6,8,.97);display:flex;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;overflow:auto';
 const panel=document.createElement('div');panel.style.cssText='width:min(630px,100%);max-height:90vh;overflow-y:auto;padding:clamp(20px,4vw,38px);background:#202125;border:1px solid #a98c65;color:#eee;box-sizing:border-box;line-height:1.6';
 const heading=document.createElement('h2');heading.style.cssText='margin:0 0 18px;color:#d8bf97';heading.textContent='Greetings, Detective '+(poeCampaign?.detective?.lastName||'')+'.';panel.appendChild(heading);
 for(const text of [
  "With two successful investigations behind you, you've had some time to become acquainted with Allantown and its residents.",
  "From this point forward, all locations in Allantown will be accessible to you. You'll no longer be guided toward particular locations as you were during your previous investigations. Where you go and whom you speak with will be entirely up to you.",
  "As you get to know more of Allantown's residents, you'll find that some may not be as helpful as they first appear. There are those who would rather see you fail than succeed and may deliberately send you in the wrong direction.",
  "Fortunately, you've got friends in Allantown, if you know where to look.",
  "We're pleased to report that Dr. Eric Polipo is awake and has asked to speak with you.",
  'Good luck, Detective.'
 ]){const p=document.createElement('p');p.textContent=text;panel.appendChild(p);}
 const row=document.createElement('div');row.style.cssText='display:flex;justify-content:flex-end;margin-top:22px';const btn=document.createElement('button');btn.type='button';btn.textContent='Begin';btn.style.cssText='padding:10px 24px';btn.addEventListener('click',()=>{overlay.remove();begin();},{once:true});row.appendChild(btn);panel.appendChild(row);overlay.appendChild(panel);document.body.appendChild(overlay);btn.focus();
}
window.poeRegisterCase({
 id:3,number:3,title:'Life in Death',openingContext:'desk',contexts:[LIVING,POST,OLD_TEST,FIRE,CINEMA,AUDITORIUM,TEMPLE,GRAVE,COURT],
 initialState:{ctx:'desk',evidence:['Dr. Polipo Thank You Letter'],inventory:[null,null,null,null,null],visited:[],notes:'',labels:{},dossiers:{},board:[],case3NoteCollected:false,case3Painting1Collected:false,case3Painting2Collected:false,case3Painting3Collected:false,case3Painting4Collected:false},initialPins:[],
 locationOverrides:{[SCHOOL_ADDRESS]:{interactionType:'dialogue',proprietor:KIMBERLY,generalDialogue:KIMBERLY,person:'Kimberly',img:SCHOOL_IMAGE},[COURT_ADDRESS]:{interactionType:'hotspot',sceneId:COURT},[CEMETERY_ADDRESS]:{interactionType:'dialogue',proprietor:CLARENCE,generalDialogue:CLARENCE,person:'Clarence',img:'imagine_images/case3cemetery.jpg'},[TEMPLE_ADDRESS]:{interactionType:'hotspot',sceneId:TEMPLE},[CINEMA_ADDRESS]:{sceneId:CINEMA},[FIRE_ADDRESS]:{interactionType:'hotspot',sceneId:FIRE},'735 Spotlight Avenue':{interactionType:'dead-end',visitMessage:'The theater is closed.'},'1120 Courier Street':{sceneId:POST},[MUSEUM]:{person:'Docent',img:'imagine_images/case3ama.jpg'}},
 worldHotspotContent:{[SCIENCE]:{interview:true},[ARTS]:{interview:true}},
 websiteOverrides:{'Allantown.html':'Allantown-case3.html'},
 xploreSearchMatches(query){return /\b(?:chili|chilli|chile|cook[ -]?(?:off|out))\b/.test(query)?['Allantown (City Website)']:[];},
 beforeGo,worldArrival(key){if(key===CLARENCE)state.case3GraveOffer=false;if(key===KIMBERLY)state.case3WorksheetOffer=false;},worldOpening,worldReply,worldUniversalReply(raw){return chiliQuestion(normalize(raw))?CHILI_REPLY:null;},onEnter:enter,onRestore:restore,
 onCollect(name){if(name===PAINTING5){state.case3Painting5Collected=true;syncCourt();}if(name===PAINTING4){state.case3Painting4Collected=true;syncGrave();}if(name===PAINTING3){state.case3Painting3Collected=true;syncTemple();painting3LabNotice();}if(name===PAINTING2){state.case3Painting2Collected=true;syncFire();}if(name===CALENDAR){state.case3CalendarCollected=true;state.case3CalendarOffer=false;}if(name===NOTE){state.case3NoteCollected=true;state.case3NoteOffer=false;state.case3EricLastReply=NOTE_CLOSE;const line=document.getElementById('poe-case3-eric-answer');if(line)line.textContent='Eric: '+NOTE_CLOSE;} if(name===PAINTING1)state.case3Painting1Collected=true;},
 onEvidenceViewed(name){case3ViewPostOfficeSlip(name);universityEvidence(name);docentEvidence(name);rudyEvidence(name);painting2WorldEvidence(name);marie3Evidence(name);clarenceEvidence(name);paintingReferral(name);},
 photoName(ctx){return ctx===POST?POST_PHOTO:null;},
 evidenceKind(name){return name===NOTE||name===CALENDAR?'document':null;},
 evidenceSrc(name){if(name===CALENDAR)return CALENDAR_IMAGE;if(name===POST_PHOTO)return POST_IMAGE;const m=/^painting\s*([1-6])$/i.exec(String(name));return name===NOTE?NOTE_IMAGE:m?'imagine_images/painting'+m[1]+'_front.png':null;},
 evidenceBackSrc(name){const m=/^painting\s*([1-6])$/i.exec(String(name));return name===NOTE?NOTE_BACK:m?'imagine_images/painting'+m[1]+'_back.png':null;},
 thumbnail(name,large){const m=/^painting\s*([1-6])$/i.exec(String(name)); const src=name===CALENDAR?CALENDAR_IMAGE:name===POST_PHOTO?POST_IMAGE:name===NOTE?NOTE_IMAGE:m?'imagine_images/painting'+m[1]+'_front.png':null;if(!src)return null;const size=large?80:36;return '<img src="'+src+'" alt="'+(name===NOTE?'Case 3 Note':'')+'" style="width:'+size+'px;height:'+size+'px;object-fit:contain">';},
 mount,start,welcome
});
})();
