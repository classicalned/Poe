/* Optional guided investigation for Eliminating the Impossible.
   Uses the normal game contexts, inventory presentation, evidence locker,
   whiteboard, computer and File Room. Tutorial state is not campaign-saved. */
(function () {
'use strict';
const ID=99;
const ADDRESS='100 Cedar Hall Lane';
const DISPATCH='Repair Dispatch Record';
const KIT='Portable Radio Training Kit';
const C={property:'poe-tut-property',nora:'poe-tut-nora',clara:'poe-tut-center',finish:'poe-tut-chief'};
const contexts=Object.values(C);
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let active=false,prior=null,lessonTimer=null,lastPopupStep=-1;
const has=name=>state.inventory.includes(name)||state.evidence.includes(name)||(state.board||[]).some(item=>(item.name||item)===name);
function message(id,text){const el=$(id+'-message');if(el)el.textContent=text;}
function step(n){if(!active||n<=state.poeTutorialStep)return;state.poeTutorialStep=n;update();}
const hotspotZones={
 property:[
  {action:'clipboard',left:13,right:42,top:56,bottom:90},
  {action:'shelf',left:42,right:57,top:23,bottom:37},
  {action:'mug',left:50,right:59,top:58,bottom:73},
  {action:'cabinet',left:73,right:92,top:20,bottom:79},
  {action:'supply',left:82,right:99,top:67,bottom:95}
 ]
};
window.poeTutSceneClick=function(ev){
 if(!active)return;
 const rect=ev.currentTarget.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const x=(ev.clientX-rect.left)*100/rect.width,y=(ev.clientY-rect.top)*100/rect.height;
 const hit=hotspotZones.property.find(z=>x>=z.left&&x<=z.right&&y>=z.top&&y<=z.bottom);
 if(hit)poeTutHotspot(hit.action);else message(C.property,'Nothing unusual there.');
};
function renderProperty(){
 $(C.property).innerHTML='<h2>Police Property Office</h2><div class="poe-tut-scene"><img src="imagine_images/tutorial_01.jpg" alt="Police property office" style="cursor:crosshair" onclick="poeTutSceneClick(event)"></div><p class="response" id="'+C.property+'-message"></p><p><button type="button" onclick="go(\'poe-tut-nora\')">Speak to Nora Ellis</button></p>';
}
function renderInterview(id,name,image,intro){
 $(id).innerHTML='<h2>'+esc(name)+'</h2><img class="poe-location-photo" src="imagine_images/'+image+'" alt="'+esc(name)+'"><p class="response" id="'+id+'-reply">'+esc(intro)+'</p><form class="poe-tut-interview" onsubmit="poeTutAsk(event,\''+id+'\')"><input aria-label="Ask a question" placeholder="Type your question" required><button type="submit">Speak</button></form>';
}
function renderContexts(){
 renderProperty();
 renderInterview(C.nora,'Nora Ellis, Property Clerk','tutorial_02.jpg','Nora: The radio kit should have come back from repairs. We have not received it. (Ask what happened)');
 renderInterview(C.clara,'Clara Moss, Cedar Hall','tutorial_04.jpg','Clara: A black equipment case was delivered here. Are you looking for that shipment?');
 $(C.finish).innerHTML='<h2>Tutorial Complete</h2><p class="response">The police radio training kit has been recovered. You have followed a lead, presented evidence and organized the investigation.</p><button type="button" onclick="poeTutFinish()">End Tutorial</button>';
}
const lessons=[
 ["EXAMINING LOCATIONS", "Locations contain objects you can investigate. Clicking different areas of a photograph allows you to examine objects, discover clues, and collect evidence.", "Examine the police property office photograph. Find the repair dispatch record and collect it."],
 ["INTERVIEWING PEOPLE", "Interviews let you gather information by asking questions. Type questions into the conversation field and click Speak. Follow-up questions may reveal additional details.", "Speak with Nora Ellis. Ask what happened to the missing radio kit."],
 ["QUICK NOTES", "Quick Notes lets you record information without returning to your desk. Notes entered through the toolbar are saved automatically and can be accessed later on your computer.", "Nora gave you a tracking number. Enter it in the Add note field at the top of the screen and click Add note."],
 ["NOTES", "The Notes application on your computer stores information recorded during investigations. You can review, edit, and add notes directly in the application.", "Return to your desk, open the computer, and select Notes. Find the tracking number you recorded earlier."],
 ["X-PLORE", "X-PLORE is Allantown's internet search engine. It lets you find businesses, organizations, and websites that may contain useful information.", "Open X-PLORE and search for a parcel delivery or tracking service."],
 ["EXPLORING WEBSITES", "Websites may contain searchable records, forms, and interactive features. Information discovered on websites can help you follow leads.", "Open the Northside Parcel Service website. Enter the tracking number to determine where the package was delivered."],
 ["POLICE DATABASE", "The police database contains records of people, businesses, and locations throughout Allantown. Searching a record allows you to identify locations and add their addresses to your map.", "Search for Cedar Hall Community Center. Select its record to add the location to your map."],
 ["USING THE MAP", "The map displays locations you can visit. Selecting a location pin provides options to navigate to the address or remove it from your map.", "Open the map, select the Cedar Hall Community Center pin, and click Navigate."],
 ["FOLLOW-UP QUESTIONS", "Characters may reveal additional information when you ask about details from their earlier answers. You can revisit people and ask new questions as an investigation progresses.", "Ask Clara Moss about the delivery and whether she received a black equipment case."],
 ["PRESENTING EVIDENCE", "Evidence carried in your inventory can be presented to people during an investigation. Clicking an inventory item while at a location shows it to the person you're interviewing. They may recognize it or reveal new information. Evidence can be examined at your desk.", "Click the Repair Dispatch Record image in your inventory to show it to Clara."],
 ["RECEIVING ITEMS", "People may give you documents or physical objects. When an item is offered, it appears on screen. Closing the item display adds it to your inventory, provided space is available.", "Accept the radio kit from Clara and click Close to collect it."],
 ["EVIDENCE LOCKER", "The Evidence Locker stores collected evidence and frees space in your five-slot inventory. With the locker open, click a carried item to store it. To retrieve a stored item, examine it and select Move to Inventory.", "Return to your desk and open the Evidence Locker. Click the dispatch record and recovered radio kit in your inventory to store them."],
 ["EVIDENCE VIEWER", "Click an evidence card to examine it. Use the zoom and rotation controls to inspect its image. Front and Back appear only for double-sided items. You can add an evidence label or note. Copy to Whiteboard places a copy on the board without removing the original from the locker.", "Open the dispatch record and radio kit from the Evidence Locker. Use Copy to Whiteboard for each item. You can also try dragging and transforming the copies."],
 ["RED STRING", "In Select / Move mode, drag evidence to arrange it. Select an image and drag its corner handles to resize it or its rotation handle to turn it in 90-degree steps. Reset restores its default size and orientation. Turn Over appears only for double-sided evidence. Nearby edges can snap together. Click empty space to deselect. Drag a copy to Remove in the bottom-right corner to remove it without losing the original. Red String connects two items; selecting the same pair again removes the connection.", "Select Red String, then click the dispatch record and radio kit on the whiteboard to connect them."],
 ["ADDING TEXT", "Add Text places a written note on the whiteboard. Drag it to move it or double-click to edit it. Draw and Erase let you make and remove freehand marks. Clear Drawings removes only freehand drawings, leaving evidence, text and red strings intact.", "Select Add Text and enter a short note about the connection between the dispatch record and radio kit."],
 ["CASE FILES", "Case Files contain records of investigations, including case information and outcomes. These records remain available as the campaign progresses.", "Open File Room at your desk and select Case Files. Review the tutorial investigation report."],
 ["DOSSIERS", "Dossiers contain information about people encountered during investigations. You can add notes and assign statuses such as Interviewed, Key Witness, or Suspect.", "Select Dossiers, open Clara Moss's dossier, and mark her as Interviewed."]
];
// Auto-show instructional popups only for the first introduction to a mechanic.
// Other steps can be reviewed using the persistent Click for tip control.
// Only introduce actual controls with automatic lessons. Immediate dialogue and in-screen prompts handle other steps.
const automaticLessons=new Set([0,1,2,3,4,6,7,11,12,13,14,15,16]);
function ensureLessonUI(){
 if(!$('poe-tutorial-lesson-style')){
  const style=document.createElement('style');style.id='poe-tutorial-lesson-style';style.textContent=`
   #poe-tutorial-objective{position:fixed!important;left:auto!important;right:16px!important;bottom:16px!important;top:auto!important;width:auto!important;max-width:230px!important;padding:0!important;border:0!important;background:transparent!important;z-index:80!important;text-align:right!important;pointer-events:none}
   #poe-tutorial-objective button{pointer-events:auto;background:#242225!important;border:1px solid #b59a73!important;border-radius:4px;padding:10px 14px!important;box-shadow:0 5px 24px #0009;font:14px Arial,sans-serif!important;color:#f0e5d1!important}
   #poe-tutorial-lesson[hidden]{display:none!important}
   #poe-tutorial-lesson{position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:4500;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:18px}
   #poe-tutorial-lesson-dialog{max-width:550px;width:100%;background:#242329;color:#eee8dd;border:2px solid #ad9066;border-radius:5px;padding:27px;box-sizing:border-box;box-shadow:0 18px 60px #000c;text-align:left;font:17px/1.65 Arial,sans-serif}
   #poe-tutorial-lesson-count{font:12px Arial,sans-serif;letter-spacing:.13em;color:#c9ab83;margin-bottom:10px}
   #poe-tutorial-lesson-title{font:700 22px Georgia,serif;color:#eedbc2;margin:0 0 14px}
   #poe-tutorial-lesson-copy{margin:0 0 12px}
   #poe-tutorial-lesson-instruction{margin:0 0 24px;font-style:italic;line-height:1.55;color:#f0e6d7}
   #poe-tutorial-lesson-dialog button{display:block;margin-left:auto;padding:10px 23px;background:#493a30;color:#fff0dd;border:1px solid #b79b75;cursor:pointer;font-size:16px}
   @media(max-width:580px){#poe-tutorial-lesson-dialog{padding:20px;font-size:16px}#poe-tutorial-lesson-title{font-size:20px}}
  `;document.head.appendChild(style);
 }
 if(!$('poe-tutorial-lesson')){
  const el=document.createElement('div');el.id='poe-tutorial-lesson';el.hidden=true;
  el.innerHTML='<div id="poe-tutorial-lesson-dialog" role="dialog" aria-modal="true" aria-labelledby="poe-tutorial-lesson-title" aria-describedby="poe-tutorial-lesson-copy"><div id="poe-tutorial-lesson-count"></div><h2 id="poe-tutorial-lesson-title"></h2><p id="poe-tutorial-lesson-copy"></p><p id="poe-tutorial-lesson-instruction"></p><button type="button" onclick="poeTutDismissLesson()">Got it</button></div>';
  document.body.appendChild(el);
 }
}
window.poeTutDismissLesson=function(){if($('poe-tutorial-lesson'))$('poe-tutorial-lesson').hidden=true;};
function cancelLessonTimer(){if(lessonTimer!==null){clearTimeout(lessonTimer);lessonTimer=null;}}
window.poeTutShowLesson=function(){
 if(!active)return;cancelLessonTimer();ensureLessonUI();const i=Math.min(state.poeTutorialStep,lessons.length-1);
 $('poe-tutorial-lesson-count').textContent='PLAY TUTORIAL · STEP '+(i+1)+' OF '+lessons.length;
 $('poe-tutorial-lesson-title').textContent=lessons[i][0];
 $('poe-tutorial-lesson-copy').textContent=lessons[i][1];
 $('poe-tutorial-lesson-instruction').textContent=lessons[i][2];
 $('poe-tutorial-lesson').hidden=false;
 $('poe-tutorial-lesson-dialog').querySelector('button').focus();
};
function hintPanel(){
 const panel=$('poe-tutorial-objective');if(!panel)return;
 if(!active||state.ctx===C.finish){cancelLessonTimer();panel.hidden=true;poeTutDismissLesson();return;}
 ensureLessonUI();panel.hidden=false;
 panel.innerHTML='<button type="button" onclick="poeTutShowLesson()">Click for tip</button>';
 const filesHelp=$('poe-tutorial-file-room-help');
 if(filesHelp){filesHelp.hidden=![15,16].includes(state.poeTutorialStep);filesHelp.textContent=state.poeTutorialStep===15?'Tutorial: Select Case Files to review the report. Then return to Dossiers.':'Tutorial: Select Dossiers, open Clara Moss, and click Interviewed.';}
 // The first interview lesson belongs at Nora, not on the property-room clipboard.
 if(state.poeTutorialStep===1 && state.ctx!==C.nora)return;
 if(lastPopupStep!==state.poeTutorialStep){
  lastPopupStep=state.poeTutorialStep;cancelLessonTimer();poeTutDismissLesson();
  const expected=state.poeTutorialStep;
  if(automaticLessons.has(expected)){
   // Give the scene time to appear, and never interrupt someone typing.
   lessonTimer=setTimeout(function reveal(){
    lessonTimer=null;
    if(!active||state.poeTutorialStep!==expected)return;
    const focus=document.activeElement;
    const editing=focus?.matches?.('input,textarea,[contenteditable="true"]') && focus.getClientRects().length>0 && !focus.closest('.hidden');
    if(editing){lessonTimer=setTimeout(reveal,1500);return;}
    poeTutShowLesson();
   },expected===0 || (expected===1 && state.ctx===C.nora)?0:2000);
  }
 }
}
const initial=()=>({ctx:C.property,inventory:[null,null,null,null,null],evidence:[],board:[],notes:'',labels:{},dossiers:{},visited:[],poeTutorialStep:0});
POE_CASE_MODULES[ID]={
 id:ID,title:'The Wrong Delivery',number:0,contexts,openingContext:C.property,initialState:initial(),initialPins:[],
 mount(){for(const id of contexts){if(!$(id)){const el=document.createElement('section');el.id=id;el.className='context hidden';el.style.textAlign='center';($('poe-case-screen-host')||document.body).append(el);}}renderContexts();},
 render(){hintPanel();},onEnter(){renderContexts();},
 thumbnail(name,large){const src=this.evidenceSrc(name);if(!src)return null;const n=large?80:36;return '<img src="'+src+'" alt="'+esc(name)+'" style="width:'+n+'px;height:'+n+'px;object-fit:contain">';},
 evidenceSrc(name){return ({[DISPATCH]:'imagine_images/tutorial_06.png',[KIT]:'imagine_images/tutorial_08.png'})[name]||'';},
 evidenceKind(name){return name===DISPATCH?'document':name===KIT?'object':null;},
 itemDisplayName(name){return name;},
 onEvidenceViewed(name){
  if(!active||state.ctx!==C.clara||name!==DISPATCH||state.poeTutorialStep!==9)return;
  if(!state.dossiers.tut_clara){
   state.dossiers.tut_clara={name:'Clara Moss',label:'Facility Manager',age:'53',img:'imagine_images/tutorial_04.jpg',address:ADDRESS,locationName:'Cedar Hall Community Center',notes:[],policeRecord:['None'],status:''};
  }
  $('poe-tut-center-reply').textContent='Clara: Yes, that was delivered here by mistake. Would you like the kit back?';
  step(10);
 },
 caseFile(){return '<article class="poe-case-paper"><h3>Training Investigation: The Wrong Delivery</h3><p>A repaired police radio training kit was sent back to the wrong location.</p><p>Tracking number: NP-10482. Courier: Northside Parcel Service. Delivery: Cedar Hall Community Center.</p><p>Clara Moss confirmed the delivery and returned the kit.</p></article>';}
};
const originalCaseFile=renderCaseFile;
renderCaseFile=function(){if(active){$('files-case').innerHTML=POE_CASE_MODULES[ID].caseFile();return;}return originalCaseFile.apply(this,arguments);};
function checkTutorialActivities(){
 if(!active)return;
 const s=state.poeTutorialStep,w=poeCampaign?.assets?.whiteboard;
 if(s===2 && /\S/.test(state.notes||''))step(3);
 else if(s===10 && has(KIT))step(11);
 else if(s===11 && state.evidence.includes(DISPATCH)&&state.evidence.includes(KIT))step(12);
 else if(s===12 && [DISPATCH,KIT].every(n=>w?.items?.some(it=>it.type==='evidence'&&it.name===n)))step(13);
 else if(s===13 && (w?.connections?.length||0)>0)step(14);
 else if(s===14 && w?.items?.some(it=>it.type==='text'&&it.text?.trim()))step(15);
}
const originalSave=saveGame;
saveGame=function(){if(active){queueMicrotask(checkTutorialActivities);return true;}return originalSave.apply(this,arguments);};
const originalUpdate=update;
update=function(){const r=originalUpdate.apply(this,arguments);if(active)hintPanel();return r;};
const originalReturn=poeReturnToMainMenu;
poeReturnToMainMenu=function(){if(active){poeTutExit();return;}return originalReturn.apply(this,arguments);};
const originalTool=openTool;
openTool=function(tool){
 const r=originalTool.apply(this,arguments);
 if(active && tool==='notes' && state.ctx==='desk' && state.poeTutorialStep===3 && /\S/.test(state.notes||''))step(4);
 return r;
};
const originalSearch=runSearch;
runSearch=async function(){
 if(!active)return originalSearch.apply(this,arguments);
 const input=$('active-search'),result=$('search-results');if(!input||!result)return;
 const q=input.value.toLowerCase().trim(),isDb=!!result.closest('.poe-db-terminal');
 if(isDb){
  lastDBSearch=input.value;
  result.innerHTML=/cedar|community|moss/.test(q)?'<div style="cursor:pointer" onclick="poeTutAddPin()">&gt; Cedar Hall Community Center | '+ADDRESS+' (click to add to map)</div>':(q?'> NO RECORDS':'');
  return;
 }
 lastSearch=input.value;
 result.innerHTML=/parcel|delivery|courier|tracking|shipping|northside/.test(q)?'<div role="link" tabindex="0" style="cursor:pointer;color:#1a0dab;font-size:1.15em" onclick="poeTutOpenSite()" onkeydown="if(event.key===\'Enter\')poeTutOpenSite()">Northside Parcel Service</div><p style="color:#4d5156">Local package delivery and shipment tracking</p>':(q?'No results':'');
 if(/parcel|delivery|courier|tracking|shipping|northside/.test(q)&&state.poeTutorialStep===4)step(5);
};
const originalNavigate=window.poeLocationNavigate;
window.poeLocationNavigate=function(address,options){
 if(active){
  $('pin-menu')?.remove();
  if(address===ADDRESS&&mapPins.some(p=>p.addr===ADDRESS)&&state.poeTutorialStep>=7){if(state.poeTutorialStep===7)step(8);go(C.clara);return true;}
  poeNotify('Use the tutorial destination shown on your map.');return false;
 }
 return originalNavigate.apply(this,arguments);
};
const originalFilesSub=showFilesSub;
showFilesSub=function(sub){
 const r=originalFilesSub.apply(this,arguments);
 if(active&&state.ctx==='desk'&&sub==='case'&&state.poeTutorialStep===15)step(16);
 return r;
};
const originalStatus=setDossierStatus;
setDossierStatus=function(id,status){
 const r=originalStatus.apply(this,arguments);
 if(active&&id==='tut_clara'&&status==='interviewed'&&state.dossiers.tut_clara?.status==='interviewed'&&state.poeTutorialStep===16){step(17);go(C.finish);}
 return r;
};
window.poeStartGuidedTutorial=function(){
 if(active)return;cancelLessonTimer();lastPopupStep=-1;
 prior={campaign:poeCampaign,s:JSON.parse(JSON.stringify(state)),pins:JSON.parse(JSON.stringify(mapPins))};
 active=true;poeCampaign={currentCase:ID,completedCases:[],detective:{firstName:'Training',lastName:'Detective',hometown:'Allantown'},assets:{},records:{},performance:{}};
 for(const k of Object.keys(state))delete state[k];Object.assign(state,initial());mapPins=[];
 poeEnsureAssets();POE_CASE_MODULES[ID].mount();
 if(!$('poe-tutorial-file-room-help')){
  const files=$('desk-files');if(files){const help=document.createElement('p');help.id='poe-tutorial-file-room-help';help.style.cssText='padding:10px 14px;border:1px solid #987e56;background:#252321;color:#f0e3ca;text-align:left;font:15px/1.5 Arial,sans-serif;margin:0 0 14px';help.hidden=true;files.insertBefore(help,files.firstChild);}
 }
 $('tutorial-screen').classList.add('hidden');$('start-screen').classList.add('hidden');$('poe-main-menu-footer').classList.remove('hidden');
 if(typeof poeAmbienceSync==='function')poeAmbienceSync();update();window.scrollTo(0,0);
};
window.poeTutExit=function(){
 if(!active)return;active=false;cancelLessonTimer();poeTutDismissLesson();lastPopupStep=-1;
 const restore=prior;prior=null;poeCampaign=restore?.campaign||null;
 for(const k of Object.keys(state))delete state[k];Object.assign(state,restore?.s||poeInitialCaseState(POE_FIRST_CASE_ID));
 mapPins=restore?.pins||poeInitialCasePins(POE_FIRST_CASE_ID);
 $('poe-tutorial-objective').hidden=true;if($('poe-tutorial-file-room-help'))$('poe-tutorial-file-room-help').hidden=true;
 for(const c of contexts)$(c)?.classList.add('hidden');
 $('poe-main-menu-footer').classList.add('hidden');$('start-screen').classList.remove('hidden');
 $('poe-notice-overlay').hidden=true;$('evidence-popup-overlay')?.remove();$('poe-received-item-overlay')?.remove();$('pin-menu')?.remove();
 poeCampaignShowMenu();if(typeof poeAmbienceSync==='function')poeAmbienceSync();window.scrollTo(0,0);
};
window.poeTutHotspot=function(action){
 if(!active)return;
 const messages={shelf:'The shelf where the kit belongs is empty.',mug:'An ordinary coffee mug. No useful evidence.',cabinet:'Routine equipment inventory files.',supply:'Cleaning supplies and printer paper.'};
 if(action==='clipboard'){
  if(!has(DISPATCH)){collect(DISPATCH);if(state.poeTutorialStep===0)step(1);message(C.property,'You collected the repair dispatch record. Click Speak to Nora Ellis.');}
  else message(C.property,'You already have that record. At the desk, you can examine evidence in your inventory.');
  return;
 }
 message(C.property,messages[action]||'Nothing relevant here.');
};
const broadQuestion=/\b(what happened|what's happened|whats happened|what went wrong|what do you know|tell me|any idea|any news|anything else|what about it|where did it go|where is it|do you know|explain|what is going on|what's going on)\b/;
window.poeTutAsk=function(event,id){
 event.preventDefault();const input=event.target.querySelector('input');const q=(input.value||'').toLowerCase().trim();input.value='';input.blur();
 let reply='Could you tell me a little more about what you are looking for?';
 if(id===C.nora){
  if(broadQuestion.test(q)||/delivery|deliver|parcel|package|shipment|ship|missing|equipment|kit|radio|repair|carrier|where|track|lost|return|sent|arriv|order|courier|happened/.test(q)){
   reply='Nora: The repair shop sent the kit back, but it never arrived here. The tracking number is NP-10482. I cannot remember the delivery company. Use Add note at the top of the screen to record the number.';
   if(state.poeTutorialStep===1)step(2);
  }else reply='Nora: The equipment never came back from repair. What would you like to know?';
 }else if(id===C.clara){
  if(state.poeTutorialStep===10&&/^(yes|yeah|yep|yup|sure|certainly|absolutely|please|of course|i do|i would|yes please|please do|ill take it|i'll take it|i want it|thank you|thanks|okay|ok)\b/.test(q)){
   reply='Clara: Here you go, Detective. I am glad we could return it.';
   $(id+'-reply').textContent=reply;
   poeReceiveItem(KIT);
   return;
  }
  if(state.poeTutorialStep>=10 && /\b(no|no thanks|not yet|later)\b/.test(q)){
   reply='Clara: All right. Just say the word if you want to take it.';
  }else if(state.poeTutorialStep===10){
   reply='Clara: Would you like the training kit returned to you?';
  }else if((state.poeTutorialStep===8 && /^(yes|yeah|yep|yup|sure|certainly|of course|yes please|correct|that's right|thats right|we are|i am|i'm|indeed|okay|ok)\b/.test(q)) || broadQuestion.test(q) || /delivery|deliver|package|parcel|equipment|case|radio|police|receive|receiv|storage|box|tracking|arriv|shipment|ship|courier|mistake|missing|happened/.test(q)){
   reply='Clara: A black case was delivered here and I thought it was equipment for the meeting room. Do you have the dispatch slip? (Click the image in your inventory).';
   if(state.poeTutorialStep===8)step(9);
  }else reply='Clara: We accept a lot of deliveries. Which one are you asking about?';
 }
 $(id+'-reply').textContent=reply;
};
window.poeTutAddPin=function(){
 if(!active)return;selectAddress(ADDRESS,'Cedar Hall Community Center');if(state.poeTutorialStep===6)step(7);
};
window.poeTutOpenSite=function(){
 if(!active)return;const el=$('computer-screen-desk');if(!el)return;
 el.innerHTML='<div style="background:#fff;min-height:500px"><iframe title="Northside Parcel Service website" src="sites/northside-parcel-service.html" style="width:100%;height:520px;border:0"></iframe><div style="text-align:center;padding:8px"><button onclick="openTool(\'search\')">Back to X-PLORE</button></div></div>';
};
window.addEventListener('message',function(e){
 if(!active)return;
 const iframe=$('computer-screen-desk')?.querySelector('iframe[src="sites/northside-parcel-service.html"]');
 if(!iframe||e.source!==iframe.contentWindow)return;
 if(e.data?.type!=='poe-tutorial-parcel-tracked'||e.data.number!=='NP-10482')return;
 if(state.poeTutorialStep===5)step(6);
});
window.poeTutFinish=function(){
 if(!active)return;
 if(state.poeTutorialStep<17||state.ctx!==C.finish||!has(KIT)){poeNotify('Finish the training steps and recover the equipment first.');return;}
 poeNotify('Tutorial complete. You recovered the missing equipment using the investigative tools.');
 const btn=$('poe-notice-ok');if(btn){btn.onclick=function(){btn.onclick=null;poeCloseNotice();poeTutExit();};}
};
})();
