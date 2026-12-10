/* POE experimental Stage 3: Case 1 content extracted from the approved Stage 2 experimental build.
   Do not edit the canonical Case 1 beta. Existing dialogue and story logic below are preserved. */


// Case registration is intentionally limited to Case 1 in Stage 3.
// Later cases can register their own content without activating new mechanics here.
const POE_CASES = Object.freeze({
  1: Object.freeze({
    id: 1,
    title: 'The Hideous Heart',
    initialContext: 'poe-case1-arrival',
    initialPins: [{ addr: '121 Miller St', name: '121 Miller (crime scene)' }],
    features: Object.freeze({}),
    legacyContext: 'crime-scene'
  })
});

// Permanent Allantown characters, searchable businesses and addresses now live in poe-world.js.

// Interview handlers contain only Case 1 responses.
// The shared engine must resolve permanent general dialogue and genericResponse on no match.
// The module deliberately does not supply a second fallback or fuzzy-match genericResponse.
// interview handlers and dialogue rules
function askRTC() {
  const qElse = document.getElementById('rtc-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('rtc-line').innerHTML = '<strong>Staff:</strong> No, Detective.';
    document.getElementById('rtc-q').value = '';
    return;
  }
  const q = document.getElementById('rtc-q').value.toLowerCase();
  let resp = '';
  if (q.match(/heart|found|what do i do|machine|this/)) resp = 'This is an urgent care. You should try an actual hospital.';
  if (resp) document.getElementById('rtc-line').innerHTML = '<strong>Staff:</strong> ' + resp;
  document.getElementById('rtc-q').value = '';
}
function askAAH() {
  const animalRequest = poeWorldSpecialReply('aah', document.getElementById('aah-q').value);
  if (animalRequest !== null) {
    document.getElementById('aah-line').textContent = 'Staff: ' + animalRequest;
    document.getElementById('aah-q').value = '';
    return;
  }
  const qElse = document.getElementById('aah-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('aah-line').innerHTML = '<strong>Staff:</strong> No, Detective.';
    document.getElementById('aah-q').value = '';
    return;
  }
  const q = document.getElementById('aah-q').value.toLowerCase();
  let resp = '';
  if (q.match(/heart|found|what do i do|machine|this/)) resp = 'Have you considered trying a human hospital?';
  if (resp) document.getElementById('aah-line').innerHTML = '<strong>Staff:</strong> ' + resp;
  document.getElementById('aah-q').value = '';
}
function askInland() {
  const qElse = document.getElementById('inland-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('inland-line').innerHTML = '<strong>Staff:</strong> No, Detective.';
    document.getElementById('inland-q').value = '';
    return;
  }
  const q = document.getElementById('inland-q').value.toLowerCase();
  let resp = '';
  if (q.match(/heart|found|what do i do|machine|this/)) resp = 'We don’t have a transplant ward. You should go to St Arthelais.';
  if (resp) document.getElementById('inland-line').innerHTML = '<strong>Staff:</strong> ' + resp;
  document.getElementById('inland-q').value = '';
}
// Perverse Imp: Case 1-specific answer about Eric Polipo.
function askPerverseImp() {
  const input = document.getElementById('perverse-q');
  const line = document.getElementById('perverse-line');
  if (!input || !line) return;
  const q = input.value.toLowerCase();
  const response = poeInterviewIdentity(input.value,'marie_imp') ?? (/\b(eric|polipo)\b/.test(q)
    ? "I don't know him, but Cheryl comes in all the time."
    : '');
  if (!response) return;
  line.textContent = '';
  const speaker = document.createElement('strong');
  speaker.textContent = 'Marie: ';
  line.append(speaker, document.createTextNode(response));
  input.value = '';
}

// Jennifer Block — topic-based, contextual interview. No external service required.
// Dialogue subjects and facts remain those established in Case 1.
function askNurse() {
  const input = document.getElementById('hq');
  const line = document.getElementById('nurse-line');
  const action = document.getElementById('nurse-action');
  const raw = (input.value || '').trim();
  if (!raw) return;
  // This arrival stage direction is shown only until the first spoken question.
  state.nurseActionDismissed = true;
  if (action) action.textContent = '';
  const identity=poeInterviewIdentity(raw,'nurse');
  if(identity!==null){line.textContent='Transplant Nurse: '+identity;input.value='';saveGame();return;}
  if (poeWorldNedQuestion(raw)) {
    line.textContent = 'Transplant Nurse: ' + poeWorldSpecialReply('nurse', raw);
    input.value = ''; saveGame(); return;
  }
  const q = raw.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[’']/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  // All state lives in the normal game save, including context across revisits.
  if (!state.nurseDialogue || typeof state.nurseDialogue !== 'object') {
    state.nurseDialogue = { topic: '', person: '', counts: {}, heard: {} };
  }
  const d = state.nurseDialogue;
  if (!d.counts) d.counts = {};
  if (!d.heard) d.heard = {};
  const has = pattern => pattern.test(q);
  const names = /\b(fine|polipo|casker)\b/g;
  const explicitNames = [...q.matchAll(names)].map(m => m[1]);
  let person = explicitNames.length === 1 ? explicitNames[0] : '';
  const isFollowup = has(/\b(he|him|his|they|them|their|that one|that doctor|what about him|what about that|and him|and them)\b/) ||
    has(/^(when|where|why|how|who|what about|and|last|any|did|have|was|is|can you)\b/);
  if (!person && !explicitNames.length && isFollowup && d.person &&
      !has(/\b(authoriz|authorized|authorization|authorizes|approve|permission|records|schedule|machine|heart|transplant|patient|patients|staff|busy|doctors|three|3|why so busy)\b/) && !/\b(?:who|which|what)\s+(?:has\s+)?called\s+(?:out|in)\b/.test(q)) person = d.person;
  const contextSubject = person;
  let topic = '';
  let response = '';
  let fact = '';
  const detail = has(/\b(where|when|why|how|last|heard|seen|contact|called|phone|reach|return|back|long|since|days|day|vacation|sick|missing|absent|unavailable|gone|left|location|know)\b/);
  const repeat = key => (d.counts[key] || 0) > 0;
  const pick = (key, first, again) => repeat(key) ? (again || first) : first;

  // Refer broad medical-procedure questions without changing any Case 1 clue handling.
  if (/\b(how long|how many|what happens|medical question|medical advice|explain medically|procedure for|physiology)\b/.test(q) &&
      /\b(heart|organ|preserv\w*|outside the body|surg\w*|transplant\w*)\b/.test(q) &&
      !/\b(machine|device|equipment|found|where did you get|recognize)\b/.test(q)) {
    const speaker=document.createElement('strong');speaker.textContent='Transplant Nurse: ';
    line.replaceChildren(speaker,document.createTextNode('For the medical details, speak with a physician in General Medicine. Main Reception can send you there.'));
    input.value='';saveGame();return;
  }
  // Prioritize conversational intent and named subjects over generic words like "doctor".
  if (has(/\b(thanks|thank you|thankyou|appreciate|cheers)\b/)) {
    topic = 'courtesy';
    response = pick(topic, 'Right. I need to get back to work, Detective.', 'You’re welcome. I really do have to get back to the ward.');
  } else if (has(/\b(hello|hi|good morning|good afternoon|good evening|hey)\b/) && q.split(' ').length < 5) {
    topic = 'greeting';
    response = pick(topic, 'Detective. Make it quick, if you can.', 'I’m listening.');
  } else if (has(/\b(whats your name|your name|who are you|introduce yourself|what do you do|your job)\b/)) {
    topic = 'identity';
    response = pick(topic, 'Jennifer Block. I’m a nurse here. And right now I’m covering more than I should be.', 'Jennifer Block. Nursing staff.');
  } else if (has(/\b(heart|heart machine|organ|transplant|device|equipment|apparatus|pump)\b/) &&
             has(/\b(patient|patients|waiting|waitlist|waiting list|recipient|needs|need|anyone|who|whose)\b/)) {
    topic = 'recipients';
    response = pick(topic,
      'This is a transplant ward. People are waiting for all sorts of organs. But as far as I know, no one here is waiting for a heart. Where did you get that thing?',
      'No heart recipient on our current list, to my knowledge. I can’t tell you more about individual patients.');
    fact = 'To my knowledge no one here is currently waiting for a heart.';
  } else if (has(/\b(machine|device|equipment|apparatus|pump|heart)\b/) &&
             (has(/\b(what|recognize|identify|kind|type|work|used|use|for|where|why|this|that|transplant)\b/) || d.topic !== 'heart')) {
    topic = 'heart';
    response = pick(topic,
      'It’s a heart machine. We use equipment like that to preserve organs for long-distance transplants. I still want to know where you found it.',
      'It’s used to keep an organ viable in transit. We don’t normally have detectives delivering them.');
    fact = 'It’s a heart machine, used for long distance transplantation.';
  } else if (has(/\b(schedule|roster|records|files|charts|patient information|patient records|medical records|confidential|court order|warrant|access)\b/)) {
    topic = 'records';
    response = pick(topic,
      'I can’t give you hospital records or schedules without proper authorization. Doctor-patient confidentiality isn’t optional.',
      'Same answer: get the proper authorization, and the hospital can deal with your request.');
    fact = 'Hospital records and schedules require a court order or authorization.';
  } else if (has(/\b(authorize|authorizes|authorized|authorization|approval|approve|permission|sign off|who runs|who decides|in charge|supervisor|chief medical)\b/) && !person) {
    topic = 'authority';
    response = pick(topic,
      'Medical decisions go through the doctors and the Chief Medical Officer. I’m handling this ward right now, if that’s what you’re asking.',
      'The doctors and the Chief Medical Officer handle authorization. I’m the person trying to keep the ward running.');
    fact = 'The doctors and Chief Medical Officer handle medical authorization.';
  } else if (explicitNames.length > 1) {
    topic = 'doctors';
    response = 'Dr. Fine is on vacation and was due back today. Dr. Polipo called in sick five days ago. Dr. Casker hasn’t been answering our calls.';
    fact = 'Dr. Fine is on vacation and due back today; Dr. Polipo has been out sick five days; Dr. Casker is not answering calls.';
    person = '';
  } else if (person === 'fine') {
    topic = 'fine';
    if (has(/\b(contact|contacted|call|called|reach|reached|phone|answer|heard|spoke|spoken)\b/)) {
      response = 'I haven’t got anything more recent for you. Dr. Fine’s on vacation and was due back today.';
    } else {
      response = pick(topic, 'Dr. Fine’s on vacation. He was supposed to be back today.', 'He was due back today. That’s all I know.');
    }
    fact = 'Dr. Fine is on vacation, due back today.';
  } else if (person === 'polipo') {
    topic = 'polipo';
    if (has(/\b(contact|contacted|call|called|reach|reached|phone|answer|heard|spoke|spoken|talked)\b/)) {
      response = 'No. We haven’t been in contact with him. He called in sick five days ago and hasn’t returned.';
      fact = 'No contact with Dr. Polipo; he called in sick five days ago.';
    } else {
      response = pick(topic, 'Dr. Polipo called in sick five days ago. He still hasn’t come back.', 'Five days out sick, no return. That’s where things stand.');
      fact = 'Dr. Polipo called in sick five days ago and has not returned.';
    }
  } else if (person === 'casker') {
    topic = 'casker';
    if (has(/\b(last|when|heard|spoke|contact|talked|since)\b/)) {
      response = 'Last we heard from Dr. Casker was two days ago. We’ve called since, but he isn’t answering.';
      fact = 'Last heard from Dr. Casker two days ago; he is not answering calls.';
    } else {
      response = pick(topic, 'We don’t know where Dr. Casker is. We’ve tried calling, but he isn’t answering.', 'Still no answer from Dr. Casker. Last contact was two days ago.');
      fact = 'Dr. Casker is missing from work and not answering calls.';
    }
  } else if (has(/\b(where are they|what happened to them|what about them|why are they gone|where have they gone|all three|all 3|each of them|those doctors)\b/) ||
             (d.topic === 'doctors' && has(/\b(where|what happened|why|details|tell me more|explain|anything else)\b/))) {
    topic = 'absences';
    response = 'Fine’s on vacation and due back today. Polipo called in sick five days ago. Casker’s whereabouts are anyone’s guess; last contact was two days ago.';
    fact = 'Fine due back today; Polipo sick five days; Casker last heard from two days ago.';
  } else if ((has(/\b(who|which|names|name|identify|list|tell me about)\b/) &&
             has(/\b(doctor|doctors|three|3|missing|absent|gone|physicians|staff)\b/)) ||
             /\b(?:who|which|what)\s+(?:has\s+)?called\s+(?:out|in)\b/.test(q)) {
    topic = 'doctors';
    response = pick(topic, 'Dr. Fine, Dr. Polipo, and Dr. Casker. All three are out.', 'Fine, Polipo, Casker. Those are the three.');
    fact = 'Dr. Fine, Dr. Polipo, and Dr. Casker are out.';
    person = '';
  } else if (has(/\b(why|how come|whats|what is|what s|explain|reason|because)\b/) &&
             has(/\b(busy|chaos|hectic|swamped|madhouse|short staffed|understaffed|crowded|overworked|so many|going on)\b/)) {
    topic = 'busy';
    response = pick(topic, 'We’re down three doctors. That tends to make a hospital busy.', 'Three doctors out. We’re stretched thin enough as it is.');
    fact = 'Hospital is down three doctors.';
    person = '';
  } else if (has(/\b(busy|chaos|hectic|swamped|madhouse|short staffed|understaffed|overworked|staffing|what s going on|whats going on)\b/)) {
    topic = 'busy';
    response = pick(topic, 'We’re down three doctors. Everyone else is picking up the slack.', 'We’re short three doctors, Detective.');
    fact = 'Hospital is down three doctors.';
    person = '';
  } else if (has(/\b(missing|absent|out|gone|doctors|physicians|three|3)\b/)) {
    topic = 'doctors';
    response = pick(topic, 'Three doctors are out: Fine, Polipo, and Casker.', 'Fine, Polipo, and Casker. Three people we could use right now.');
    fact = 'Dr. Fine, Dr. Polipo, and Dr. Casker are out.';
    person = '';
  } else if (has(/\b(miller|crime scene|found it|found this|where it came from|where i found|where we found|address)\b/)) {
    topic = 'miller';
    response = pick(topic, 'Miller Street? No, I don’t recognize the address.', 'No. I don’t know anything about Miller Street.');
    fact = 'Nurse does not recognize Miller Street.';
  } else if (has(/\b(who else|works here|other staff|other nurses|on this floor|other people)\b/)) {
    topic = 'staff';
    response = pick(topic, 'Plenty of people work here. Right now, most of them are doing two jobs at once.', 'I don’t have time to run through the entire staff, Detective.');
  } else if (has(/\b(patient|patients|waiting list|waiting|transplant ward|recipient)\b/)) {
    topic = 'recipients';
    response = 'It’s a transplant ward. People are waiting for organs, but I don’t know of anyone currently waiting for a heart.';
    fact = 'To my knowledge no one here is currently waiting for a heart.';
  } else if (has(/\b(anything else|something else|what else|more information|other leads|other details)\b/)) {
    topic = 'more';
    response = d.heard.doctors
      ? 'That’s what I know about the doctors. If you want details on one of them, ask me about that person.'
      : 'Other than being down three doctors? I’m trying to keep the ward running.';
  } else if (has(/\b(what|why|how|when|where|who|tell me|explain|more|really)\b/) && d.topic && isFollowup) {
    topic = d.topic;
    const followups = {
      fine: 'He was due back today. I don’t have anything newer.',
      polipo: 'Five days. He called in sick, and we haven’t had him back.',
      casker: 'Last contact was two days ago. He hasn’t answered our calls.',
      busy: 'Three doctors out, and everyone else is covering for them.',
      doctors: 'Fine is on vacation, Polipo called in sick, and Casker isn’t answering calls.',
      heart: 'It’s used for long-distance organ transplants. I don’t know where yours came from.',
      recipients: 'No one currently waiting for a heart, as far as I know.',
      records: 'You’d need the proper authorization to get those records.'
    };
    response = followups[topic] || 'You’ll need to be more specific, Detective.';
  } else {
    topic = 'unknown';
    // Self-contained Case 1 interview: copy the short generic response here.
    // The active scene never needs to consult the permanent-world dialogue.
    response = ['I’m not following. Can you ask me a more specific question?',
      'Detective, I’m listening, but I’m not sure what you mean.',
      'You’ll have to narrow that down for me. The ward is busy.'][d.counts.unknown % 3 || 0];
  }

  if (topic !== 'unknown' && topic !== 'courtesy' && topic !== 'greeting' && topic !== 'more') {
    d.topic = topic;
    if (person) d.person = person;
    else d.person = '';
    d.heard[topic] = true;
  }
  d.counts[topic] = (d.counts[topic] || 0) + 1;
  if (fact && !state.nurseSpoken.includes(fact)) {
    state.nurseSpoken.push(fact);
    state.spoken.push(fact);
  }
  action.textContent = '';
  if (response) line.innerHTML = '<strong>Transplant Nurse:</strong> ' + response;
  input.value = '';
  saveGame();
}

// Optional questions for the five early interviews. The original question handlers run
// unchanged for every question not explicitly handled here. Story/clue branches take priority.
function poeExtraInterview(id, raw) {
  const q = String(raw || '').toLowerCase().replace(/[’]/g, "'").trim();
  if (!q) return false;
  // Protect every existing story path. In particular, Cheryl's 'yes' must always
  // award the note; Casker's work/day exchange must remain unchanged.
  const original = {
    fine: /fine|doctor|dr\.?|howard|thank|anything else|\belse\b/,
    casker: /thank|anything else|\belse\b|today|work|why|arent|aren't|didnt|didn't|go in/,
    polipo: /thank|anything else|\belse\b|jewel|store|what store|\b(yes|yeah|yep|husband|him|eric|polipo|doctor|where|seen|here|missing)\b/,
    finesse: /thank|anything else|\belse\b|\bno\b|nope|nah|polipo|eric/,
    eldorado: /thank|anything else|\belse\b|polipo|eric/
  };
  if (original[id]?.test(q)) return false;
  // Direct questions about Eric's account or note should take the original
  // full-disclosure path, including the actual item award and exit flag.
  if (id === 'polipo' && /\b(bank|account|finances|credit card|password|login|log in|note|paper)\b/.test(q)) {
    document.getElementById('polipo-q').value = 'eric';
    return false;
  }
  const answers = {
    fine: [
      [/\b(are you (a |the )?neighbor|live next door|live nearby|live here)\b/, 'Next door. Been here long enough to know when someone’s home.'],
      [/\b(house|front door|doorbell|knock|anyone home|is anyone home|empty house)\b/, 'You can knock, but I wouldn’t expect an answer. House has been quiet.'],
      [/\b(mail|letters|packages|deliveries|newspaper)\b/, 'He asked me to collect the mail. Nothing unusual about that.'],
      [/\b(plane|flight|airline|airport|arrival|landing|travel|trip|vacation|holiday|return|coming back|back yet|schedule|itinerary)\b/, 'He gave me his flight details so I’d know when to stop collecting his mail. Flight LF394. He should have been back yesterday.'],
      [/\b(suspicious|strange|unusual|odd|anything happen|anything notice|notice anything)\b/, 'Not that I noticed. I’ve been keeping an eye on the mail, not watching the place around the clock.'],
      [/\b(how long|how many days|last time|last saw|last seen|when did you see)\b/, 'I haven’t seen him since he left on his trip. He should have been back yesterday.'],
      [/\b(have a key|spare key|let us in|access to the house|inside)\b/, 'No, I collect the mail. He didn’t leave me a key to his house.'],
      [/\b(phone|call|text|contact|reach|heard from|message)\b/, 'I haven’t heard anything new from him. All I have is the flight information he left me.'],
      [/\b(is he married|wife|family|children|relatives)\b/, 'I really couldn’t tell you about his private life. We’re neighbors, not family.'],
      [/\b(how well|know him|what's he like|what is he like|good neighbor)\b/, 'Polite enough. Mostly keeps to himself.']
    ],
    casker: [
      [/\b(heart|transplant|organ|equipment|machine)\b/, 'What about it? If this is a medical emergency, call the hospital.'],
      [/\b(hospital|st arthelais|staff|nurses|patients)\b/, 'Is something wrong at the hospital?'],
      [/\b(heard about|news|police investigation|investigation|case|crime scene)\b/, 'No. I’ve been out of the loop. What happened?'],
      [/\b(sick|ill|feeling|health)\b/, 'I’m fine, Detective. Just trying to have a quiet day.'],
      [/\b(know polipo|know fine|other surgeons|colleagues)\b/, 'We work at the same hospital. Beyond that, you’d have to ask them.'],
      [/\b(what time|clock|watch|date|calendar)\b/, 'What? Is my watch wrong?'],
      [/\b(alibi|where were you|last night|last week)\b/, 'I haven’t done anything. Are you accusing me of something?']
    ],
    polipo: [
      [/\b(does he have friends|friends of the family|any visitors|visitors|guests)\b/, 'He has his own life, Detective. I don’t keep a guest book.'],
      [/\b(are you worried|worried about|concerned|afraid|scared|fear for)\b/, 'Of course I’m concerned. He comes and goes, but it’s been longer than usual.'],
      [/\b(purchases|spending|expensive gifts|money|finances|accounts|credit card|bank|password|login|log in|note|paper)\b/, 'He has his own money and his own accounts. I stopped trying to keep track of his spending.'],
      [/\b(should we search|permission to search|search the house|look around|look inside|look upstairs)\b/, 'Not without a very good reason, and preferably a warrant.'],
      [/\b(someone else|another woman|affair|cheating|unfaithful)\b/, 'If I had an answer to that, Detective, I probably wouldn’t be standing here talking to you.'],
      [/\b(when did you last speak|last phone call|has he called|telephone|cell phone|mobile phone)\b/, 'No recent call that I can tell you about. He disappears sometimes. That’s not new.']
    ],
    finesse: [
    ],
    eldorado: [
    ]
  };
  const found = (answers[id] || []).find(([test]) => test.test(q));
  if (!found) return false;
  const idToElement = {fine:'fine',casker:'casker',polipo:'polipo',finesse:'finesse',eldorado:'eldorado'};
  const who = {fine:'Voice on other side of fence',casker:'James',polipo:'Cheryl',finesse:'Cheri',eldorado:'Salesman'};
  const line = document.getElementById(idToElement[id] + '-line');
  if (!line) return false;
  // Casker's original two-stage exchange cannot be intercepted in the middle.
  if (id === 'casker' && (line.dataset.done || line.dataset.askedDay)) return false;
  // Once a reasonable question is answered, the neighbor has introduced themself.
  if (id === 'fine' && !line.dataset.started) line.dataset.started = '1';
  line.innerHTML = '<strong>' + who[id] + ':</strong> ' + found[1];
  document.getElementById(idToElement[id] + '-q').value = '';
  return true;
}

function askFine() {
  // Identity is permanent-world dialogue, including during Case 1.
  const fineInput = document.getElementById('fine-q');
  const fineIdentity = poeWorldSpecialReply('fine', fineInput.value);
  if (fineIdentity !== null) {
    const fineLine = document.getElementById('fine-line');
    fineLine.innerHTML = '<strong>Voice on other side of fence:</strong> ' + fineIdentity;
    fineLine.dataset.started = '1';
    fineInput.value = '';
    return;
  }
  if (poeExtraInterview("fine", document.getElementById("fine-q").value)) return;
  const qElse = document.getElementById('fine-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('fine-line').innerHTML = '<strong>Howard Fine:</strong> No, Detective.';
    document.getElementById('fine-q').value = '';
    return;
  }
  const line = document.getElementById('fine-line');
  const q = document.getElementById('fine-q').value.toLowerCase().trim();
  if (q.match(/thank/)) {
    line.innerHTML = '<strong>Voice on other side of fence:</strong> No problem. Sorry I couldn’t help more.';
    document.getElementById('fine-q').value = '';
    return;
  }
  if (!line.dataset.started) {
    line.innerHTML = '<strong>Voice on other side of fence:</strong> Can I help you?';
    line.dataset.started = '1';
  } else if (q.match(/fine|doctor|dr\.?|howard/)) {
    line.innerHTML = '<strong>Voice on other side of fence:</strong> He isn’t there. He was supposed to get back yesterday. He gave me his flight info, asked me to get his mail. It’s... hold on. It’s flight LF394.';
    state.spoken.push('He isn’t there. He was supposed to get back yesterday. He gave me his flight info, asked me to get his mail. It’s... hold on. It’s flight LF394.');
  } else if (q) {
    line.innerHTML = '<strong>Voice on other side of fence:</strong> Sorry I can’t be of more help.';
  }
  document.getElementById('fine-q').value = '';
}

function poeCase1SyncCaskerExit() {
  const line = document.getElementById('casker-line');
  const form = document.querySelector('#casker .poe-permanent-interview-form');
  if (line && state.caskerDeparted) {
    line.dataset.done = '1';
    line.textContent = 'James: SHIT!! I gotta go.';
  }
  if (form) form.hidden = !!state.caskerDeparted;
}
function askCasker() {
  if (state.caskerDeparted) { poeCase1SyncCaskerExit(); return; }
  if (poeExtraInterview("casker", document.getElementById("casker-q").value)) return;
  const qElse = document.getElementById('casker-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('casker-line').innerHTML = '<strong>James:</strong> No, Detective.';
    document.getElementById('casker-q').value = '';
    return;
  }
  const line = document.getElementById('casker-line');
  const q = document.getElementById('casker-q').value.toLowerCase().trim();
  if (q.match(/thank/)) {
    line.innerHTML = '<strong>James:</strong> Yeah. Take care.';
    document.getElementById('casker-q').value = '';
    return;
  }
  if (line.dataset.done) {
    document.getElementById('casker-q').value = '';
    return;
  }
  if (line.dataset.askedDay) {
    line.innerHTML = '<strong>James:</strong> SHIT!! I gotta go.';
    line.dataset.done = '1';
    state.caskerDeparted = true;
    if (!state.spoken.includes('SHIT!! I gotta go.')) state.spoken.push('SHIT!! I gotta go.');
    poeCase1SyncCaskerExit();
    saveGame();
  } else if (q.match(/today|work|why|arent|aren’t|didnt|didn’t|go in/)) {
    line.innerHTML = '<strong>James:</strong> What day is it?';
    line.dataset.askedDay = '1';
  }
  document.getElementById('casker-q').value = '';
}

function askPolipo() {
  if (poeExtraInterview("polipo", document.getElementById("polipo-q").value)) return;
  const qCheck = document.getElementById('polipo-q').value.toLowerCase().trim();
  if (qCheck.match(/anything else|\belse\b/)) {
    document.getElementById('polipo-line').innerHTML = '<strong>Cheryl:</strong> Depends... you single? Just kidding, I don\'t care.';
    document.getElementById('polipo-q').value = '';
    return;
  }
  const line = document.getElementById('polipo-line');
  const q = document.getElementById('polipo-q').value.toLowerCase().trim();
  let spoken = '';
  if (q.match(/jewel|store|what store/)) {
    line.innerHTML = '<strong>Cheryl:</strong> I don\'t know where he gets it from. ‘Only the BEST,’ he always says... You might ask around.';
    spoken = 'I don\'t know where he gets it from. ‘Only the BEST,’ he always says... You might ask around.';
  } else if (q.match(/\b(yes|yeah|yep|husband|him|eric|polipo|doctor|where|seen|here|missing)\b/)) {
    line.innerHTML = '<strong>Cheryl:</strong> I haven\'t seen him for about a week. But this is nothing new. He disappears from time to time and came back exhausted...but with jewelry...I assume it\'s expensive, but I don\'t know where he gets it... He keeps a separate bank account. I don\'t know the bank, but the jewelry store might have a bill of sale. Here is his login info.';
    spoken = 'I haven\'t seen him for about a week. But this is nothing new. He disappears from time to time and came back exhausted...but with jewelry...i assume its expensive, but i don\'t know where he gets it... he keeps a separate bank account i dont know the bank but the jewelry store might have a bill of sale.  here is his log in info.';
    state.polipoRequiredSaid = true;
    if (!state.inventory.includes('Polipo Note') && !state.evidence.includes('Polipo Note')) {
      poeReceiveItem('Polipo Note', true);
    }
  }
  if (spoken) state.spoken.push(spoken);
  document.getElementById('polipo-q').value = '';
  update();

}

function askFinesse() {
  if (poeExtraInterview("finesse", document.getElementById("finesse-q").value)) return;
  const qElse = document.getElementById('finesse-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('finesse-line').innerHTML = '<strong>Cheri:</strong> No, Detective.';
    document.getElementById('finesse-q').value = '';
    return;
  }
  const line = document.getElementById('finesse-line');
  const q = document.getElementById('finesse-q').value.toLowerCase().trim();
  if (q.match(/\bno\b|nope|nah/)) {
    line.innerHTML = '<strong>Cheri:</strong> What do you want?';
    document.getElementById('finesse-q').value = '';
    return;
  }
  if (q.match(/polipo|eric/)) {
    line.innerHTML = '<strong>Cheri:</strong> Yes, he comes in all the time... pays with his Bank of Allantown card.';
    state.spoken.push('Yes, he comes in all the time... pays with his Bank of Allantown card.');
  }
  document.getElementById('finesse-q').value = '';
}

function askElDorado() {
  if (poeExtraInterview("eldorado", document.getElementById("eldorado-q").value)) return;
  const qElse = document.getElementById('eldorado-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('eldorado-line').innerHTML = '<strong>Salesman:</strong> No, Detective.';
    document.getElementById('eldorado-q').value = '';
    return;
  }
  const line = document.getElementById('eldorado-line');
  const q = document.getElementById('eldorado-q').value.toLowerCase().trim();
  const items = [
    'a 2lb gold locket',
    'a solid gold toothpick',
    'a gold-plated bottle opener',
    'a 5lb gold paperweight',
    'a gold-encrusted keychain',
    'a pure gold letter opener'
  ];
  const item = items[Math.floor(Math.random() * items.length)];
  if (q.match(/polipo|eric/)) {
    line.innerHTML = '<strong>Salesman:</strong> Haven’t heard of him. Can I interest you in ' + item + '?';
  }
  document.getElementById('eldorado-q').value = '';
}

function askPurple() {
  const qElse = document.getElementById('purple-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('purple-line').innerHTML = '<strong>Damian:</strong> No, Detective.';
    document.getElementById('purple-q').value = '';
    return;
  }
  const line = document.getElementById('purple-line');
  const q = document.getElementById('purple-q').value.toLowerCase().trim();
  if (q.match(/polipo|eric/)) {
    line.innerHTML = '<strong>Damian:</strong> Eric is in here all the time. Last time was five days ago. He came in here round 11:23 and sat down at table nine. He had a box in his hands, looked like it was from Finesse Jewelers, as well as a bag from MediSur+. He seemed anxious and had a bandage over his left temple. There was some bruising coming through. Best guess, he was hit with a small blunt object about the size of a reflex hammer. He spent 11 minutes here and spoke almost exclusively to Poppy LaFleur';
    state.spoken.push(line.textContent.replace(/^Damian:/,'Damian Hunter:'));
  } else if (q.match(/poppy/)) {
    line.innerHTML = '<strong>Damian:</strong> Poppy went home sick. You can catch her there.';
    state.spoken.push(line.textContent.replace(/^Damian:/,'Damian Hunter:'));
  } else if (q.match(/home|address|where.*(live|house)/)) {
    line.innerHTML = '<strong>Damian:</strong> Isn\'t that why you have a police database?';
  }
  document.getElementById('purple-q').value = '';
}

function askPoppy() {
  const qCheck = document.getElementById('poppy-q').value.toLowerCase().trim();
  if (qCheck.match(/anything else|\belse\b/)) {
    document.getElementById('poppy-line').innerHTML = '<strong>Poppy:</strong> He’s gonna leave his wife for me…he promised (coughs)';
    document.getElementById('poppy-q').value = '';
    return;
  }
  const line = document.getElementById('poppy-line');
  const q = document.getElementById('poppy-q').value.toLowerCase().trim();
  if (q.match(/thank/)) {
    line.innerHTML = '<strong>Poppy:</strong> You\'re welcome, sugar. (She sneezes.)';
    document.getElementById('poppy-q').value = '';
    return;
  }
  if (q.match(/sick|feel better|get well|health/)) {
    line.innerHTML = '<strong>Poppy:</strong> I\'m sure it will pass. (She sneezes and farts at the same time.) Um... sorry.';
    document.getElementById('poppy-q').value = '';
    return;
  }
  if (q.match(/polipo|eric/)) {
    line.innerHTML = '<strong>Poppy:</strong> Oh yeah, I know everything about Eric. So, Eric was born in 1971. His parents were both in the medical industry, although neither was a doctor. His mother worked as a pharmaceutical rep for 15 years before switching over to fundraising for Inland Hope. His dad worked as a nurse right up until he died of a stroke 6 years ago. It was a tragedy. The man was brilliant but had a predilection for custards and candies and had driven himself to diabetes. They said that’s what caused the stroke. Now Eric also had 2 brothers and a sister. One of the brothers died in a car accident when Eric was 13, but the other two siblings are still alive. His older sister, Mary, is a cruise ship captain and is currently in the Adriatic. Eric said he’d take me some day, said a cruise would be really good for our…constitutions. Anyway, his younger brother moved out to California to become a sports commentator; he commentates on surfing. Eric always got good grades through school, solid B+s, and he was known to make honor roll on more than one occasion. He also had his extracurricular activities, such as drama club and model UN, and got a decent scholarship to Western Lutheran College. I guess you could say he’s a pretty well-rounded individual. He was pre-med there and received his medical degree from the same school. It was there he found his affinity for transplant medicine. He even wrote a paper hypothesizing the potential advancements in lung transplanting, titled ‘Every Breath You Took.’ It was published in The Lancet, but never gained any notoriety. Isn’t that always just the way? Oh well. Since then, he told me he’s completed over 235 successful transplants, Anything else you want to know?';
    state.spoken.push(line.textContent.replace(/^Poppy:/,'Poppy LaFleur:'));
  }
  document.getElementById('poppy-q').value = '';
}

function askSaS() {
  const qElse = document.getElementById('sas-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('sas-line').innerHTML = '<strong>Clerk:</strong> No, Detective.';
    document.getElementById('sas-q').value = '';
    return;
  }
  const line = document.getElementById('sas-line');
  const q = document.getElementById('sas-q').value.toLowerCase().trim();
  if (!q) return;
  if (!line.dataset.clerkSpoken) {
    // First reply is always the clerk
    if (q.match(/polipo|eric/)) {
      line.innerHTML = '<strong>Clerk:</strong> A lot of people come through here.';
    } else if (q.match(/thank/)) {
      line.innerHTML = '<strong>Clerk:</strong> No problem.';
    } else {
      line.innerHTML = '<strong>Clerk:</strong> Can I help you with something?';
    }
    line.dataset.clerkSpoken = '1';
  } else if (!line.dataset.switched) {
    // Second reply switches to bagger
    // Keep the same combined clerk-and-bagger photograph while the speaker changes.
    line.innerHTML = '<strong>Bagger:</strong> I heard what you said back there. I don\'t know anything about it, but I heard what you said... Can I write a song about it?';
    line.dataset.switched = '1';
  } else {
    line.innerHTML = '<strong>Bagger:</strong> You should check us out. Mac and the Guffins. We’re on, like, SoundCloud.';
  }
  document.getElementById('sas-q').value = '';
}

function askMedisur() {
  const qElse = document.getElementById('medisur-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('medisur-line').innerHTML = '<strong>Leon:</strong> No, Detective.';
    document.getElementById('medisur-q').value = '';
    return;
  }
  const line = document.getElementById('medisur-line');
  const q = document.getElementById('medisur-q').value.toLowerCase().trim();
  if (q.match(/polipo|eric/)) {
    line.innerHTML = '<strong>Leon:</strong> Yep. Looks like he spent $83.43 here not that long ago. Normal order. Gauze, gloves, basics... Oh. That’s weird. Says here he had it delivered to a storage facility out on Taler Ln.';
    state.spoken.push(line.textContent);
  } else if (q.match(/storage|taler/)) {
    line.innerHTML = '<strong>Leon:</strong> I have no idea.';
  }
  document.getElementById('medisur-q').value = '';
}

function askConcealed() {
  const qCheck = document.getElementById('concealed-q').value.toLowerCase().trim();
  if (qCheck.match(/anything else|\belse\b/)) {
    document.getElementById('concealed-line').innerHTML = '<strong>John:</strong> Beat it Pig';
    document.getElementById('concealed-q').value = '';
    return;
  }
  const line = document.getElementById('concealed-line');
  const q = document.getElementById('concealed-q').value.toLowerCase().trim();
  if (q.match(/thank/)) {
    line.innerHTML = '<strong>John:</strong> Yeah. We’re done here.';
    document.getElementById('concealed-q').value = '';
    return;
  }
  if (q.match(/\b(yes|yeah|yep)\b/) && !line.dataset.paid) {
    line.innerHTML = '<strong>John:</strong> Liar. I ask again... do you have a warrant?';
  } else if (!line.dataset.paid && q) {
    line.innerHTML = '<strong>John:</strong> Are you sure? (Holds out his hand, asking for money. You give him $100.) Who are you curious about?';
    line.dataset.paid = '1';
  } else if (line.dataset.paid && q.match(/polipo|eric/)) {
    line.innerHTML = '<strong>John:</strong> Follow me. (You follow him to a storage unit, which he opens to reveal it is empty.)';
    line.dataset.seenLocker = '1';
  } else if (line.dataset.seenLocker && q.match(/empty|why|storage|unit|where|gone/)) {
    line.innerHTML = '<strong>John:</strong> They came by a few days ago... those purple moving trucks.';
    state.concealedRequiredSaid = true;
    state.spoken.push(line.textContent.replace(/^John:/,'John Simian:'));
  } else if (state.concealedRequiredSaid && q.match(/purple|moving|truck/)) {
    line.innerHTML = '<strong>John:</strong> Check online.';
  }
  document.getElementById('concealed-q').value = '';
}

function askHDLM() {
  const line = document.getElementById('hdlm-line');
  const input = document.getElementById('hdlm-q');
  const q = input.value.toLowerCase().trim();
  let matched = false;
  if (q.match(/anything else|\belse\b/)) {
    matched = true;
    matched = true;
    line.innerHTML = '<strong>Terrence:</strong> No, Detective.';
  } else if (/\bpurple\b/.test(q) && /\b(trucks?|vans?|moving|movers?|vehicles?)\b/.test(q)) {
    matched = true;
    line.innerHTML = '<strong>Terrence:</strong> We rent out trucks from the Usher Twins. We haven\'t purchased our own yet.';
  } else if (/\b(trucks?|vans?|moving|movers?)\b/.test(q)) {
    // A question about Eric renting a truck is a truck question, not just an Eric question.
    matched = true;
    line.innerHTML = '<strong>Terrence:</strong> No... he wasn’t here for the moving half of our business.';
  } else if (q.match(/polipo|eric/)) {
    matched = true;
    line.innerHTML = '<strong>Terrence:</strong> Yeah, came in two weeks ago.';
  } else if (q.match(/divorce/)) {
    matched = true;
    line.innerHTML = '<strong>Terrence:</strong> Come back tomorrow!';
  }
  // Questions not recognized above are handled by the engine's permanent
  // general dialogue, then Terrence's permanent generic response.
  input.value = '';
  return matched;
}

function askUsherW() {
  const qElse = document.getElementById('usherw-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('usherw-line').innerHTML = '<strong>Rod:</strong> No, Detective.';
    document.getElementById('usherw-q').value = '';
    return;
  }
  const line = document.getElementById('usherw-line');
  const q = document.getElementById('usherw-q').value.toLowerCase().trim();

  document.getElementById('usherw-q').value = '';
}

function askUsherE() {
  const qElse = document.getElementById('ushere-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('ushere-line').innerHTML = '<strong>Maddy:</strong> No, Detective.';
    document.getElementById('ushere-q').value = '';
    return;
  }
  const line = document.getElementById('ushere-line');
  const q = document.getElementById('ushere-q').value.toLowerCase().trim();
  if (q.match(/polipo|eric/)) {
    line.innerHTML = '<strong>Maddy:</strong> (Typing on computer.) Yes... here we go... oh... that\'s odd.';
    line.dataset.odd = '1';
  } else if (line.dataset.odd && q.match(/what|odd|why|huh/)) {
    line.innerHTML = '<strong>Maddy:</strong> It was due back 3 days ago. It\'s got a GPS locator on it, though. It\'s currently parked at 133 Miller St.';
    poeShowAddressActions(line, '133 Miller St');
    state.ushereRequiredSaid = true;
    state.spoken.push(line.textContent);
  }
  document.getElementById('ushere-q').value = '';
}

function askMiller133() {
  const qElse = document.getElementById('miller133-q').value.toLowerCase().trim();
  if (qElse.match(/anything else|\belse\b/)) {
    document.getElementById('miller133-line').innerHTML = '<strong>Kate:</strong> No, Detective.';
    document.getElementById('miller133-q').value = '';
    return;
  }
  const line = document.getElementById('miller133-line');
  const q = document.getElementById('miller133-q').value.toLowerCase().trim();
  if (q.match(/\bdetective\b/)) {
    line.innerHTML = '<strong>Kate:</strong> Sorry, Officer Detective.';
  } else if (q.match(/polipo|eric/)) {
    line.innerHTML = '<strong>Kate:</strong> Never heard of him.';
  } else if (q.match(/moving|van|truck/)) {
    line.innerHTML = '<strong>Kate:</strong> That thing has been parked in front of my house for days... but they were moving stuff in and out of the house on the corner. 302 Bush Ave.';
    state.spoken.push(line.textContent);
  }
  document.getElementById('miller133-q').value = '';
}

// case-specific conclusion, ranking, and case-file text
function callItIn() {
  if (poeCampaign?.currentCase !== 1 || state.ctx !== 'bush3') return;
  go('bush4');
}

function finishCaseScene() {
  if (!poeCase1CompletionReady()) return;
  state.caseFileAdded = true;
  if (dossierBase.epolipo) {
    if (!state.dossiers.epolipo) state.dossiers.epolipo = { ...dossierBase.epolipo, role: '', features: '', known: '', status: 'suspect' };
    state.dossiers.epolipo.status = 'suspect';
    state.selectedDossier = 'epolipo';
  }
  if (poeFinalizeCase1()) go('endcase');
}


function setEndMessage() {
  const v = state.visited || [];
  const has = id => v.includes(id);
  const el = document.getElementById('end-message');
  if (!el) return;

  // 1. Only crime scene (among tracked locations)
  const tracked = ['crime-scene','hospital','rtc','aah','inland','fine','casker','polipo','finesse','eldorado','purple','poppy','sas','medisur','concealed','hdlm','usherw','ushere','miller133'];
  const others = tracked.filter(id => id !== 'crime-scene' && has(id));
  if (has('crime-scene') && others.length === 0) {
    el.textContent = "You found the most hidden clue. d'OR has its eye on you.";
    return;
  }

  // 2. Required path except Finesse (extra locations allowed)
  const required = ['hospital','polipo','medisur','concealed','ushere','miller133'];
  const hasRequiredNoFinesse = required.every(id => has(id)) && !has('finesse');
  if (hasRequiredNoFinesse) {
    el.textContent = "You found a hidden clue...way to use that search function.";
    return;
  }

  // 3. Stock and Store, but none of ConSealed / Usher / 133 Miller
  if (has('sas') && !has('concealed') && !has('usherw') && !has('ushere') && !has('miller133')) {
    el.textContent = "You found a hidden clue...you're gonna be promoted in no time.";
    return;
  }

  el.textContent = '';
}

function renderCaseFile() {
  const el = document.getElementById('files-case');
  if (!el) return;
  if (!state.caseFileAdded) {
    el.innerHTML = '<p style="color:#999;">No case files yet.</p>';
    return;
  }
  const notes = {
    'crime-scene': 'Heart found just around the corner from where the victim was located. Note found here.',
    'hospital': 'Nurse informed about the absence of Drs Fine, Polipo and Casker.',
    'rtc': 'No useful information obtained here.',
    'aah': 'No useful information obtained here.',
    'inland': 'County hospital. No transplant ward.',
    'fine': 'Dr Fine was out of town, flight tracking number given by his neighbor.',
    'casker': 'Dr was unaware of what day it was. Unreliable at best.',
    'polipo': 'Cheryl Polipo implied that she was unaware of her husband\'s whereabouts.',
    'finesse': 'Confirmed Dr Polipo had purchased jewelry from their location recently.',
    'eldorado': 'No useful information obtained here.',
    'purple': 'Damian Hunter confirmed that Dr Polipo had visited, and spent time exclusively with Poppy LaFleur.',
    'poppy': 'Poppy LaFleur knows entirely too much about Dr Polipo.',
    'sas': 'Grocery bagger is a musician in a band called Mac and the Guffins.',
    'medisur': 'Leon confirmed that Dr Polipo had purchased supplies.',
    'concealed': 'John Simian confirmed that Dr Polipo did have a storage unit, but it had been emptied out.',
    'hdlm': 'No useful information obtained here.',
    'usherw': 'No useful information obtained here.',
    'ushere': 'Maddy aka Madeline Usher confirmed moving truck rental, and gave GPS location.',
    'miller133': 'Kate said people were moving in and out of house on 302 Bush St.'
  };
  const visited = state.visited || [];
  const noteLines = visited
    .filter(loc => notes[loc])
    .map(loc => '+ ' + notes[loc])
    .join('<br>');
  el.innerHTML = `
    <article class="poe-case-paper">
      <div class="poe-document-masthead"><span>ALLANTOWN POLICE DEPARTMENT</span><span>INVESTIGATIONS DIVISION</span></div>
      <div class="poe-case-file-type">CLOSED CASE REPORT</div>
      <h3 style="margin-top:0;">Case 1 — The Hideous Heart</h3>
      <p><strong>Victim:</strong> Mortimer Geier</p>
      <p><strong>Status:</strong> Recovered at 302 Bush Ave, transferred to St Arthelais Memorial Hospital</p>
      <p><strong>Suspect:</strong> Dr. Eric Polipo (at large, FBI notified)</p>
      <p><strong>Notes:</strong><br><span style="font-size:0.9em;">${noteLines || 'No locations recorded.'}</span></p>
      <div class="poe-document-footer">ALLANTOWN POLICE / CASE FILE ARCHIVE</div>
    </article>
  `;
}

// Case 1 scene hotspots
function poeBushDoorClick(ev, scene) {
  const rect = ev.currentTarget.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = (ev.clientX - rect.left) * 100 / rect.width;
  const y = (ev.clientY - rect.top) * 100 / rect.height;
  const zone = scene === 'exterior'
    ? {left:56.5, right:69, top:38, bottom:81}
    : {left:60, right:87, top:14, bottom:88};
  if (x >= zone.left && x <= zone.right && y >= zone.top && y <= zone.bottom) {
    go(scene === 'exterior' ? 'bush2' : 'bush3');
  }
}

/* Same percentage-coordinate hotspot pattern as the Bush Street doors. */
function poeCase1FrontDoorClick(ev) {
  const rect = ev.currentTarget.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const x = (ev.clientX - rect.left) * 100 / rect.width;
  const y = (ev.clientY - rect.top) * 100 / rect.height;
  if (x >= 51.5 && x <= 59.5 && y >= 40 && y <= 67) poeEnterCase1Door();
}

const poeCase1OpeningMarkup = `<!-- CASE 1: ONE-TIME OPENING, BEFORE THE CRIME SCENE -->
<div id="poe-case1-arrival" class="context hidden" style="max-width:940px;margin:20px auto;text-align:center;">
  <h2>121 Miller Street | Front Entrance</h2>
  <div style="max-width:900px;margin:10px auto;position:relative;">
    <img src="imagine_images/121miller.jpg" alt="121 Miller Street, with the Chief of Police standing in front. Click the front door to enter." data-front-door-hotspot="true" onclick="poeCase1FrontDoorClick(event)" style="display:block;width:100%;height:auto;cursor:crosshair;">
  </div>
  <div style="max-width:840px;margin:12px auto 14px;border:1px solid #776d60;background:#202126;padding:16px 22px;text-align:left;">
    <p style="margin:0 0 8px;color:#c9ae83;font-weight:bold;">Chief of Police</p>
    <p style="margin:0;">Detective <span id="poe-chief-lastname"></span>, welcome to Allantown PD. We were so thrilled that you chose to transfer here from <span id="poe-chief-hometown"></span>. Your reputation precedes you. We got an anonymous tip about this place...when we went inside well... you'll just have to see it for yourself</p>
  </div>
  <p style="color:#bbb;">Click the front door to enter the crime scene.</p>
</div>

<!-- STAGE 1: CRIME SCENE -->
<div id="crime-scene" class="context hidden" style="text-align:center;">
  <h2>Crime Scene — 121 Miller St</h2>
  <img id="room-img" class="scene" src="imagine_images/kibij.jpg?v=2" alt="Room" onclick="clickRoom(event)" style="display:block; margin:10px auto;">
  <p id="hotspot-note"></p>
  <div id="collect-controls" class="hidden">
    <p class="response" id="collect-status"></p>
  </div>
  <button id="crime-photo-btn" onclick="takePhoto('crime-scene')">Take Photo</button>
</div>

`;

const poeCase1ScenesMarkup = `<!-- STAGE 3: HOSPITAL -->
<section id="poe-case1-general-medicine" class="context hidden" style="max-width:780px;margin:12px auto;text-align:center">
  <h2>St Arthelais | General Medicine</h2>
  <img src="imagine_images/st_art_general_medicine.jpg" alt="Doctor Medrano" class="poe-location-photo">
  <p id="poe-case1-medical-answer"><strong>Doctor Medrano:</strong> I can explain general medical principles, Detective. What would you like to know?</p>
  <form id="poe-case1-medical-form"><input id="poe-case1-medical-question" aria-label="Ask Doctor Medrano"><button type="submit">Speak</button></form>
  <button type="button" onclick="poeLocationNavigate('3285 Broad St')">Return to Reception</button>
</section>
<div id="hospital" class="context hidden" style="text-align:center;">
  <div id="nurse-dialogue">
    <p id="nurse-action">(The nurse takes the heart machine from you and hands it to an orderly)</p>
    <p id="nurse-line"><strong>Transplant Nurse:</strong> Where did you get this... never mind, I don't have time for this, it's too busy.</p>
    </div>
  <button type="button" onclick="poeLocationNavigate('3285 Broad St')">Return to Reception</button>
</div>

<div id="rtc" class="context hidden" style="text-align:center;">
  <p id="rtc-line"><strong>Staff:</strong> What is that?</p>
</div>

<div id="aah" class="context hidden" style="text-align:center;">
  <p id="aah-line"><strong>Staff:</strong> Is...that a human heart?</p>
</div>

<div id="inland" class="context hidden" style="text-align:center;">
  <p id="inland-line"><strong>Staff:</strong> Can I help you?</p>
</div>

<!-- DEAD END: Al's Discount Clinic -->
<div id="adc" class="context hidden" style="text-align:center;">
  
</div>

<!-- DOCTOR: Howard Fine -->
<div id="fine" class="context hidden" style="text-align:center;">
  <div id="fine-dialogue">
    <p id="fine-line"></p>
  </div>
</div>

<!-- DOCTOR: James Casker -->
<div id="casker" class="context hidden" style="text-align:center;">
  <div id="casker-dialogue">
    <p id="casker-line"><strong>James:</strong> Can I help you?</p>
  </div>
</div>

<!-- DOCTOR: Eric Polipo -->
<div id="polipo" class="context hidden" style="text-align:center;">
  <div id="polipo-dialogue">
    <p id="polipo-line"><strong>Cheryl:</strong> I didn’t ask for role play, and I am not paying for it this time...oh...wait...is this about Eric?</p>
  </div>
</div>

<!-- JEWELER: Al's Discount Jewelry (dead-end) -->
<div id="adj" class="context hidden" style="text-align:center;">
  
</div>

<!-- JEWELER: Finesse -->
<div id="finesse" class="context hidden" style="text-align:center;">
  <div id="finesse-dialogue">
    <p id="finesse-line"><strong>Cheri:</strong> Listen...Everything here is above the board, and we do not deal in stolen wares. The lawsuit was settled out of court, and we have ceased our relations with the company that sold us those conflict diamonds. Lastly, the gold we use is certified, and we have made reparations for selling that jewelry from…you're not here about us are you?</p>
  </div>
</div>

<!-- JEWELER: El Dorado -->
<div id="eldorado" class="context hidden" style="text-align:center;">
  <div id="eldorado-dialogue">
    <p id="eldorado-line"><strong>Salesman:</strong> Welcome! Can I interest you in a 2lb gold locket?</p>
  </div>
</div>

<!-- PERVERSE IMP -->
<div id="perverse" class="context hidden" style="text-align:center;">
  <p id="perverse-line"><strong>Marie:</strong></p>
</div>

<!-- PURPLE CURTAIN -->
<div id="purple" class="context hidden" style="text-align:center;">
  <div id="purple-dialogue">
    <p id="purple-line"><strong>Damian:</strong> Detective...Always a pleasure</p>
  </div>
</div>

<!-- POPPY LAFLEUR -->
<div id="poppy" class="context hidden" style="text-align:center;">
  <div id="poppy-dialogue">
    <p id="poppy-line"><strong>Poppy:</strong> </p>
  </div>
</div>

<!-- STOCK AND STORE -->
<div id="sas" class="context hidden" style="text-align:center;">
  <div id="sas-dialogue">
    <p id="sas-line"><strong>Clerk:</strong> </p>
  </div>
</div>

<!-- MEDISUR+ -->
<div id="medisur" class="context hidden" style="text-align:center;">
  <div id="medisur-dialogue">
    <p id="medisur-line"><strong>Leon:</strong> What can I do you for?</p>
  </div>
</div>

<!-- STORAGE: Al's Discount Storage (dead-end) -->
<div id="alstorage" class="context hidden" style="text-align:center;">
  
</div>

<!-- STORAGE: ConSealed -->
<div id="concealed" class="context hidden" style="text-align:center;">
  <div id="concealed-dialogue">
    <p id="concealed-line"><strong>John:</strong> You got a warrant?</p>
  </div>
</div>

<!-- MOVERS -->
<div id="adm" class="context hidden" style="text-align:center;">
  
</div>

<div id="hdlm" class="context hidden" style="text-align:center;">
  <div id="hdlm-dialogue">
    <p id="hdlm-line"><strong>Terrence:</strong> Breaking up or Packing up? What brings you in?</p>
  </div>
</div>

<div id="haulin" class="context hidden" style="text-align:center;">
  
</div>

<div id="usherc" class="context hidden" style="text-align:center;">
  
</div>

<div id="usherw" class="context hidden" style="text-align:center;">
  <div id="usherw-dialogue">
    <p id="usherw-line"><strong>Rod:</strong> Hey. Sorry. Phone and internet is down. Check the Central or East branch.</p>
  </div>
</div>

<div id="ushere" class="context hidden" style="text-align:center;">
  <div id="ushere-dialogue">
    <p id="ushere-line"><strong>Maddy:</strong> Hiya! How can I help?</p>
  </div>
</div>

<!-- 133 MILLER -->
<div id="miller133" class="context hidden" style="text-align:center;">
  <div id="miller133-dialogue">
    <p id="miller133-line"><strong>Kate:</strong> Can I help you detective</p>
  </div>
</div>

<!-- BUSH AVE SEQUENCE -->
<div id="bush1" class="context hidden" style="text-align:center;">
  <h2>302 Bush Ave</h2>
  <img src="imagine_images/bush1.jpg" style="max-width:50%; display:block; margin:10px auto; cursor:pointer;" alt="Bush exterior" onclick="poeBushDoorClick(event, 'exterior')">
  <p style="color:#999;">Enter the house.</p>
</div>

<div id="bush2" class="context hidden" style="text-align:center;">
  <h2>302 Bush Ave — Inside</h2>
  <img src="imagine_images/bush2.jpg" style="max-width:50%; display:block; margin:10px auto; cursor:pointer;" alt="Bush inside" onclick="poeBushDoorClick(event, 'interior')">
  <p style="color:#999;">Search the room.</p>
</div>

<div id="bush3" class="context hidden" style="text-align:center;">
  <h2>302 Bush Ave — Basement</h2>
  <img src="imagine_images/bush3.jpg" style="max-width:50%; display:block; margin:10px auto;" alt="Bush basement">
  <br><button onclick="callItIn()" style="margin-top:10px; padding:8px 16px;">Call it in</button>
</div>

<div id="bush4" class="context hidden" style="text-align:center;">
  <h2>302 Bush Ave</h2>
  <img src="imagine_images/bush4.jpg" style="max-width:50%; display:block; margin:10px auto;" alt="Bush exterior with police">
  <div id="bush4-dialogue">
    <p id="bush4-line"><strong>Chief:</strong> The victim's name is Mortimer Geier. His wife had filed a missing person report. He’s at St Arthelais Memorial now, and they are working to reconnect him to his heart. It looks promising, detectives. We have put out an APB on Dr. Eric Polipo, and added him to your dossier. We’ve let the FBI know what’s going on; they’ll be on the lookout. He’ll turn up. They always make a mistake, and it’s usually their pride that gets ‘em.  Job well done Detective <span id="poe-case1-closing-surname"></span>, we're lucky to have you.</p>
  </div>
  <br><button onclick="finishCaseScene()">End Case 1</button>
</div>

<!-- SUMMIT BANK -->
<div id="summit" class="context hidden" style="text-align:center;">
  
  
  
</div>
<div id="endcase" class="context hidden" style="text-align:center; padding:40px;">
  <h1>Case 1 Complete</h1>
  <p>Congratulations. You have solved Case 1: The Hideous Heart.</p>
  <p id="end-message" style="margin-top:16px; font-style:italic; color:#ccc;"></p>
  <br>
<button id="poe-next-case" type="button" onclick="poeBeginNextCase()" style="display:none; margin:12px;">Begin Next Investigation</button>
</div>


`;

// Mount the untouched Case 1 location markup after the shared HTML has been parsed.
function poeCase1Mount() {
  const openingHost = document.getElementById('poe-opening-host');
  const scenesHost = document.getElementById('poe-scenes-host');
  if (openingHost && !openingHost.querySelector('#crime-scene')) openingHost.innerHTML = poeCase1OpeningMarkup;
  if (scenesHost && !scenesHost.querySelector('#hospital')) scenesHost.innerHTML = poeCase1ScenesMarkup;
}
poeCase1Mount();

// Case 1 visual rules are installed by the case module, not the shared engine.
  if (!document.getElementById('poe-case1-hotspot-style')) {
    const style = document.createElement('style');
    style.id = 'poe-case1-hotspot-style';
    style.textContent = '#bush1 img[alt="Bush exterior"], #bush2 img[alt="Bush inside"] { cursor:crosshair !important; } #poe-case1-arrival img[data-front-door-hotspot] { cursor:crosshair; }';
    style.textContent += '\n/* Consistent photographs: environmental/interview views are 3:2, dead ends are 1671:941.\n   object-fit:contain avoids cropping the clues, signage or people in existing photographs. */\n.context:is(#hospital,#rtc,#aah,#inland,#fine,#casker,#polipo,#finesse,#eldorado,#purple,#poppy,#sas,#medisur,#concealed,#hdlm,#usherw,#ushere,#miller133) > img {\n  display:block !important;\n  width: min(100%, 680px) !important;\n  max-width: 100% !important;\n  height: auto !important;\n  aspect-ratio: 3 / 2;\n  object-fit: contain;\n  margin: 16px auto 20px !important;\n  background: #101113;\n  border: 1px solid #62584c;\n  box-shadow: 0 12px 30px rgba(0,0,0,.35);\n  border-radius: 3px;\n}\n.context:is(#adc,#adj,#alstorage,#adm,#haulin,#usherc,#summit) > img {\n  display:block !important;\n  width: min(100%, 1000px) !important;\n  max-width: 100% !important;\n  height: auto !important;\n  aspect-ratio: 1671 / 941;\n  object-fit: contain;\n  margin: 16px auto 20px !important;\n  background: #101113;\n  border: 1px solid #62584c;\n  box-shadow: 0 12px 30px rgba(0,0,0,.35);\n  border-radius: 3px;\n}\n@media (max-width: 700px) {\n  .context:is(#hospital,#rtc,#aah,#inland,#fine,#casker,#polipo,#finesse,#eldorado,#purple,#poppy,#sas,#medisur,#concealed,#hdlm,#usherw,#ushere,\n    #adc,#adj,#alstorage,#adm,#haulin,#usherc,#summit) > img {\n    margin: 10px auto 14px !important;\n  }\n}\n\n\n';
    document.head.appendChild(style);
  }


function poeCase1RouteRecord() {
  const v = state.visited || [], has = id => v.includes(id);
  const tracked = ['crime-scene','hospital','rtc','aah','inland','fine','casker','polipo','finesse','eldorado','purple','poppy','sas','medisur','concealed','hdlm','usherw','ushere','miller133'];
  if (has('crime-scene') && tracked.every(id => id === 'crime-scene' || !has(id))) return 'deep-hidden-route';
  if (['hospital','polipo','medisur','concealed','ushere','miller133'].every(has) && !has('finesse')) return 'search-shortcut';
  if (has('sas') && ['concealed','usherw','ushere','miller133'].every(id => !has(id))) return 'stock-and-store-shortcut';
  return 'standard';
}

function poeFinalizeCase1() {
  if (!poeCampaign || poeCampaign.currentCase !== 1) return false;
  poeEnsureAssets();
  if ((poeCampaign.completedCases || []).includes(1)) return true;
  if (!poeCase1CompletionReady() || !state.caseFileAdded) return false;
  poeCase1ReleaseHeartAtConclusion();
  // Record original Case 1 results, without replacing the existing ranking logic.
  const facts = {
    caseId: 1, title: 'The Hideous Heart',
    visited: [...new Set(state.visited || [])],
    encounters: {
      cherylPolipo: !!(state.polipoRequiredSaid || (state.spoken || []).some(s => /cheryl/i.test(s))) ,
      nurse: (state.nurseSpoken || []).length > 0,
      concealed: !!state.concealedRequiredSaid,
      usherEast: !!state.ushereRequiredSaid
    },
    discoveries: { letter: !!state.letterCollected, heart: !!(state.hasHeart || state.heartTaken) },
    route: poeCase1RouteRecord()
  };
  poeCampaign.assets.caseFacts['1'] = facts;
  poeCampaign.performance = poeCampaign.performance || {};
  poeCampaign.performance['1'] = {route: facts.route};
  // Preserve the existing readable report by rendering its original function.
  renderCaseFile();
  poeCampaign.assets.caseFiles['1'] = {
    title: 'The Hideous Heart',
    html: document.getElementById('files-case').innerHTML,
    facts
  };
  poeArchiveCurrentCaseEvidence();
  poeCampaign.completedCases.push(1);
  poeCampaign.nextCaseUnlocked = 2;
  return true;
}

function poeEnterCase1Door() {
  if (!poeCampaign || poeCampaign.currentCase !== 1 || state.ctx !== 'poe-case1-arrival') return;
  state.poeIntroSeen = true;
  go(POE_CASES[1].legacyContext);
}

function poeHeartCollected() {
  return !!(state.hasHeart || state.heartTaken || state.inventory.includes('Heart machine'));
}

function poeNoteCollected() {
  // This flag persists even if the letter leaves the inventory for the evidence locker.
  return !!(state.letterCollected || state.inventory.includes('Letter 1a') ||
    state.evidence.includes('Letter 1a') ||
    (state.board || []).some(item => (item.name || item) === 'Letter 1a'));
}

function poeCloseupImage() {
  const note = poeNoteCollected(), heart = poeHeartCollected();
  if (note && heart) return 'imagine_images/nbDjC_empty.jpg';
  if (note) return 'imagine_images/no_note.jpg';
  if (heart) return 'imagine_images/no_heart.jpg';
  return 'imagine_images/nbDjC.jpg';
}

function poeShowCrimeCloseup() {
  const img = document.getElementById('room-img');
  img.src = poeCloseupImage();
  img.style.maxWidth = '100%';
  img.style.margin = '10px auto';
  img.style.display = 'block';
  document.getElementById('collect-controls').classList.remove('hidden');
  document.getElementById('crime-photo-btn').classList.add('hidden');
}

function clickRoom(e) {
  const img = document.getElementById('room-img');

  if (state.floorFound) {
    const rect = img.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const noteHit = x >= .67 && x <= .89 && y >= .53 && y <= .79;
    const heartHit = x >= .12 && x <= .73 && y >= .13 && y <= .76;
    const info = document.getElementById('hotspot-note');

    if (noteHit && !poeNoteCollected()) {
      const before = poeNoteCollected();
      collect('Letter 1a');
      if (!before && poeNoteCollected()) {
        // Keep the crime-scene closeup in place and show the newly collected letter.
        poeShowCrimeCloseup();
        info.innerHTML = 'Letter added to inventory. <button onclick="returnToRoom()">Return to room</button>';
        poeShowCollectedCrimeLetter();
      }
    } else if (heartHit && !poeHeartCollected()) {
      collect('Heart machine');
      // If the inventory is full, collect() leaves it in the scene.
      if (state.inventory.includes('Heart machine')) {
        state.hasHeart = true;
        saveGame();
        poeShowCrimeCloseup();
        info.innerHTML = 'Heart machine added to inventory. <button onclick="returnToRoom()">Return to room</button>';
      }
    } else if (poeNoteCollected() && poeHeartCollected()) {
      info.innerHTML = 'Both items collected. <button onclick="returnToRoom()">Return to room</button>';
    }
    return;
  }

  // The original floorboard discovery stays in place.
  const rect = img.getBoundingClientRect();
  const x = (e.clientX - rect.left) / rect.width;
  const y = (e.clientY - rect.top) / rect.height;
  if (x > .35 && x < .65 && y > .55 && y < .85) {
    state.floorFound = true;
    poeShowCrimeCloseup();
    document.getElementById('hotspot-note').innerHTML = 'Click to examine the items. <button onclick="returnToRoom()">Return to room</button>';
    saveGame();
  } else {
    const info = document.getElementById('hotspot-note');
    info.textContent = 'Nothing unusual there.';
    setTimeout(() => { if (!state.floorFound && info.textContent === 'Nothing unusual there.') info.textContent = ''; }, 1200);
  }
}

function poeShowCollectedCrimeLetter() {
  document.getElementById('poe-crime-letter-preview')?.remove();
  const overlay = document.createElement('div');
  overlay.id = 'poe-crime-letter-preview';
  overlay.style.cssText = 'position:fixed;inset:0;z-index:250;background:rgba(0,0,0,.85);display:flex;flex-direction:column;align-items:center;padding:12px;box-sizing:border-box;';
  overlay.setAttribute('role','dialog');
  overlay.setAttribute('aria-modal','true');
  overlay.setAttribute('aria-label','Collected letter');
  const close = document.createElement('button');
  close.textContent = 'Return to crime scene';
  close.onclick = () => { overlay.remove(); document.removeEventListener('keydown', escape); };
  const escape = event => { if (event.key === 'Escape') close.click(); };
  document.addEventListener('keydown', escape);
  const stage = document.createElement('div');
  stage.style.cssText = 'flex:1;min-height:0;width:min(900px,100%);overflow:auto;background:#181510;';
  const image = document.createElement('img');
  image.src = 'imagine_images/letter1a.png';
  image.alt = 'Letter collected from beneath the floorboards';
  image.style.cssText = 'display:block;width:100%;height:auto;margin:0 auto;';
  stage.appendChild(image);
  overlay.append(close,stage);
  document.body.appendChild(overlay);
  close.focus();
}

function checkReturnToRoom() {
  const info = document.getElementById('hotspot-note');
  if (poeNoteCollected() && poeHeartCollected()) {
    info.innerHTML = 'Both items collected. <button onclick="returnToRoom()">Return to room</button>';
  }
}

function returnFromLetter() {
  poeShowCrimeCloseup();
  const info = document.getElementById('hotspot-note');
  info.innerHTML = 'Click the remaining item, or return to the room. <button onclick="returnToRoom()">Return to room</button>';
  checkReturnToRoom();
}

function returnToRoom() {
  const img = document.getElementById('room-img');
  img.src = 'imagine_images/kibij.jpg';
  img.style.maxWidth = '100%';
  img.style.margin = '10px auto';
  document.getElementById('hotspot-note').textContent = '';
  document.getElementById('collect-controls').classList.add('hidden');
  document.getElementById('crime-photo-btn').classList.remove('hidden');
  state.floorFound = false;
  saveGame();
}

function poeCase1CompletionReady() {
  return poeCampaign?.currentCase === 1 && state.ctx === 'bush4' &&
    !(poeCampaign.completedCases || []).includes(1);
}

function poeCase1AskPartner() {
  const q = (document.getElementById('pq')?.value || '').toLowerCase();
  let resp = 'Can you rephrase the question?';

  // Hint mode: ask for help on current scene
  if (q.match(/hint|help|stuck|what.*ask|what next|clue/)) {
    if (state.ctx === 'polipo' && !state.polipoRequiredSaid) {
      resp = 'Try asking about her husband or where he is.';
    } else if (state.ctx === 'concealed' && !state.concealedRequiredSaid) {
      resp = 'He wants to know who you’re looking for. And later, ask about the empty storage unit.';
    } else if (state.ctx === 'ushere' && !state.ushereRequiredSaid) {
      resp = 'Ask about Polipo. Then ask what’s odd.';
    } else if (state.ctx === 'fine') {
      resp = 'Ask about Dr. Fine.';
    } else if (state.ctx === 'casker') {
      resp = 'Ask why he isn’t at work today.';
    } else if (state.ctx === 'purple') {
      resp = 'Ask about Eric Polipo.';
    } else if (state.ctx === 'medisur') {
      resp = 'Ask about Eric Polipo.';
    } else if (state.ctx === 'miller133') {
      resp = 'Ask about the moving van.';
    } else if (state.spoken.length === 0) {
      resp = 'No one has said anything useful yet. Try asking about the doctors or the heart.';
    } else {
      resp = 'I think we’ve got what we need here. Check your notes.';
    }
  } else if (state.spoken.length === 0) {
    resp = 'No one has said anything useful yet.';
  } else if (q) {
    const match = state.spoken.find(line => {
      const l = line.toLowerCase();
      return q.split(/\s+/).some(word => word.length > 3 && l.includes(word));
    }) || state.spoken[state.spoken.length - 1];
    resp = '(opens notebook) "' + match + '"';
  }

  document.getElementById('presp').textContent = resp;
  update();
}

const POE_CASE1_BASE_STATE = {
  ctx: 'crime-scene',
  poeIntroSeen: true,
  evidence: [],
  inventory: [null, null, null, null, null],
  partnerAsks: 0,
  spoken: [],
  polipoRequiredSaid: false,
  concealedRequiredSaid: false,
  ushereRequiredSaid: false,
  floorFound: false,
  letterCollected: false,
  heartTaken: false,
  hasHeart: false,
  nurseSpoken: [],
  notes: '',
  labels: {},
  dossiers: {},
  selectedDossier: null,
  dossierStatusFilter: 'all',
  selectedDossier: null,
  dossierStatusFilter: 'all',
  visited: []
};

// Compatibility entry point for Case 1's existing investigation screens.
// The HTML dispatcher checks availability and location type before calling this.
function poeCase1NavigatePin(addr) {
  const address = String(addr || '').trim().replace(/\.$/, '').toLowerCase();
  const entry = Object.entries(POE_CASE1_LOCATION_SCENES).find(([key]) =>
    key.replace(/\.$/, '').toLowerCase() === address);
  if (!entry) return false;
  document.getElementById('pin-menu')?.remove();
  go(entry[1]);
  return true;
}

const POE_CASE1_LOCATION_SCENES = Object.freeze({
    '3285 Broad St':'hospital',
    '1022 Plotter St':'fine',
    '908 Lilac Ln':'casker',
    '251 Oval Ct':'polipo',
    '128 Cliff Ave':'finesse',
    '242 Cliff Ave':'eldorado',
    '469 Grayson St':'purple',
    '8821 Hwhog Ave':'poppy',
    '704 Keye Ln':'sas',
    '213 Bleak Ave':'medisur',
    '3011 Taler Ln':'concealed',
    '7924 Rivertown Rd, Ste A':'hdlm',
    '8854 Rivertown Rd':'usherw',
    '9431 Main St.':'ushere',
    '121 Miller St':'crime-scene',
    '133 Miller St':'miller133',
    '302 Bush Ave':'bush1',
});

// Explicit Case 1 availability. Existing investigation destinations and the two
// already-enabled permanent interviews remain available. All other addresses are
// inactive until their case configuration allows them.
const POE_CASE1_ACTIVE_LOCATIONS = Object.freeze([
    '3285 Broad St',
    '620 Lake Blvd',
    '742 Downers St',
    '498 Bleak Ave',
    '451 Staver St',
    '1022 Plotter St',
    '908 Lilac Ln',
    '251 Oval Ct',
    '695 Cliff Ave',
    '128 Cliff Ave',
    '242 Cliff Ave',
    '908 3rd St',
    '469 Grayson St',
    '8821 Hwhog Ave',
    '704 Keye Ln',
    '213 Bleak Ave',
    '2352 Taler Ln',
    '3011 Taler Ln',
    '629 Bleak Ave',
    '7924 Rivertown Rd, Ste A',
    '4911 Lilliput St',
    '5412 Lilliput St',
    '8854 Rivertown Rd',
    '9431 Main St.',
    '121 Miller St',
    '133 Miller St',
    '302 Bush Ave',
    '142 Chestnut Ln'
]);

function poeCase1BeforeGo(ctx) {
  if (state.ctx === 'endcase' && ctx !== 'endcase') return false;
  if (state.ctx === 'bush4' && ctx !== 'bush4' && ctx !== 'endcase') return false;
  if (state.ctx === 'poe-case1-arrival' && !state.poeIntroSeen) {
    poeNotify('Enter the house through the front door first.');
    return false;
  }
  if (state.ctx === 'crime-scene' && ctx !== 'crime-scene' && (!poeHeartCollected() || !poeNoteCollected())) {
    poeNotify('There is more to find here.');
    return false;
  }
  if (state.ctx === 'polipo' && ctx !== 'polipo' && !state.polipoRequiredSaid) {
    poeNotify('There\'s more to find out here.');
    return false;
  }
  if (state.ctx === 'concealed' && ctx !== 'concealed' && !state.concealedRequiredSaid) {
    poeNotify('There\'s more to find out here.');
    return false;
  }
  if (state.ctx === 'ushere' && ctx !== 'ushere' && !state.ushereRequiredSaid) {
    poeNotify('There\'s more to find out here.');
    return false;
  }
  // Auto-take heart machine when first arriving at hospital
  if (ctx === 'hospital' && state.hasHeart && !state.heartTaken) {
    state.hasHeart = false;
    state.heartTaken = true;
    const idx = state.inventory.indexOf('Heart machine');
    if (idx !== -1) state.inventory[idx] = null;
    state.nurseSpoken.push('She took the heart machine from you.');
    document.getElementById('nurse-action').textContent = state.nurseActionDismissed ? '' : '(The nurse takes the heart machine from you and hands it to an orderly)';
    document.getElementById('nurse-line').innerHTML = '<strong>Transplant Nurse:</strong> Where did you get this... never mind, I don\'t have time for this, it\'s too busy.';
  }
  return true;
}

function poeCase1OnEnter(ctx) {
  if (ctx === 'purple') {
    const line = document.getElementById('purple-line');
    if (line && line.textContent.includes('Detective...Always a pleasure')) {
      line.innerHTML = '<strong>Damian:</strong> ' + poeWorldDamianAddress('Detective...Always a pleasure');
    }
  }
  if (ctx === 'crime-scene') {
    if (state.floorFound) poeShowCrimeCloseup();
    else {
      const scene = document.getElementById('room-img');
      scene.src = 'imagine_images/kibij.jpg';
      scene.style.maxWidth = '100%';
      document.getElementById('crime-photo-btn').classList.remove('hidden');
      document.getElementById('collect-controls').classList.add('hidden');
    }
  }
}

function poeCase1OnEnd() { poeCase1ReleaseHeartAtConclusion(); setEndMessage(); }

function poeCase1Render() {
  poeCase1SyncCaskerExit();
  const surname = document.getElementById('poe-case1-closing-surname');
  if (surname) surname.textContent = poeCampaign?.detective?.lastName || '';
  if (state.ctx === 'poe-case1-arrival' && poeCampaign?.detective) {
    document.getElementById('poe-chief-lastname').textContent = poeCampaign.detective.lastName;
    document.getElementById('poe-chief-hometown').textContent = poeCampaign.detective.hometown;
  }
}

// Complete Case 1 General Medicine interview. World dialogue is not mixed in.
function poeCase1GeneralMedicalAnswer(raw){
  if (poeWorldNedQuestion(raw)) return poeWorldSpecialReply('st-arthelais.general', raw);
  const q=String(raw||'').toLowerCase().trim();
  if(/\b(thanks|thank you)\b/.test(q))return 'You are welcome, Detective.';
  if(/\b(hello|hi|hey)\b/.test(q))return 'Hello, Detective. What medical question can I help with?';
  if(/\b(who are you|your name|what do you do|your job)\b/.test(q))return 'I work in General Medicine. I can explain medical procedures and general principles.';
  if(/\b(heart|organ|cardiac|transplant\w*|preserv\w*|perfusion|storage|viab\w*|outside the body|keep alive|last|how long)\b/.test(q) && /\b(heart|organ|cardiac|transplant\w*|preserv\w*|perfusion|storage|viab\w*|outside the body)\b/.test(q)){
    if(/\b(remove|removal|extract|harvest|take out|cut out|surgery|surgical|operate)\b/.test(q))return 'Removing a heart is major surgery. In medical practice it requires trained surgical staff, controlled conditions, and careful management of blood circulation and the organ afterward. It is not a routine procedure.';
    if(/\b(how long|time|last|viab\w*|outside|preserv\w*|storage|keep alive|surviv\w*)\b/.test(q))return 'A heart outside the body has a limited window of viability. Temperature, preservation method, and how well the organ is supplied with oxygen all matter. I cannot give you one reliable time without knowing those conditions.';
    if(/\b(machine|device|pump|perfusion|transport|equipment)\b/.test(q))return 'Some preservation systems circulate specially prepared fluid through an organ during transport. That can change how it is preserved, but it does not make the organ indefinitely viable.';
    return 'For a transplant, organ condition, preservation, and timely medical coordination all matter. Are you asking about removal, preservation, or the transplant procedure?';
  }
  if(/\b(remove|removal|extract|harvest|take out|cut out)\b/.test(q) && /\b(heart|organ)\b/.test(q))return 'Organ removal is a major surgical undertaking with substantial medical and ethical requirements. It is not something that could be mistaken for ordinary first aid.';
  if(/\b(records|patient files|medical files|patient information)\b/.test(q))return 'I can discuss medical principles, but I cannot disclose patient records without proper authorization.';
  return 'I can explain general medical procedures, but I cannot diagnose a patient or comment on the specifics of an investigation without the relevant facts.';
}
document.addEventListener('submit',function(event){
  if(event.target?.id!=='poe-case1-medical-form')return;
  event.preventDefault();
  const input=document.getElementById('poe-case1-medical-question');
  const line=document.getElementById('poe-case1-medical-answer');
  if(!input||!line||!input.value.trim())return;
  line.replaceChildren();
  const label=document.createElement('strong');label.textContent='Doctor Medrano: ';
  line.append(label,document.createTextNode((poeInterviewIdentity(input.value,'doctor_medrano')??poeCase1GeneralMedicalAnswer(input.value))));
  input.value='';saveGame();
});

const POE_CASE1_CONTEXTS = ['poe-case1-arrival','crime-scene','vehicle','hospital','poe-case1-general-medicine','desk','rtc','aah','inland','adc','fine','casker','polipo','adj','finesse','eldorado','perverse','purple','poppy','sas','medisur','alstorage','concealed','adm','hdlm','haulin','usherc','usherw','ushere','miller133','bush1','bush2','bush3','bush4','summit','endcase'];

window.POE_CASE1_MODULE = {
  id:1,
  number:1,
  title:'The Hideous Heart',
  openingContext:'poe-case1-arrival',
  vehicleReturnContext:'crime-scene',
  vehicleReturnLabel:'Back to crime scene',
  completionContext:'endcase',
  closingContext:'bush4',
  contexts:POE_CASE1_CONTEXTS,
  // Active/inactive is the only case-wide location gate.
  activeLocations:POE_CASE1_ACTIVE_LOCATIONS,
  // These residences are ordinary in the world; Case 1 activates their investigation scenes.
  locationOverrides:Object.freeze({
    '121 Miller St':Object.freeze({interactionType:'hotspot',sceneId:'crime-scene'}),
    '133 Miller St':Object.freeze({sceneId:'miller133',img:'imagine_images/133miller.jpg'}),
    '302 Bush Ave':Object.freeze({interactionType:'hotspot',sceneId:'bush1'})
  }),
  // Legacy investigation scenes keep their original dialogue and progression.
  locationScenes:POE_CASE1_LOCATION_SCENES,
  hospitalDirectory:Object.freeze([
    Object.freeze({pattern:/\b(jennifer(?:\s+block)?|nurse\s+block)\b/i,label:'Jennifer Block',destination:'st-arthelais.transplant'})
  ]),
  // The hospital address always opens reception. This interior selects the
  // untouched Case 1 Jennifer scene, including its original clue triggers.
  interiorOverrides:Object.freeze({
    'st-arthelais.transplant':Object.freeze({sceneId:'hospital'}),
    'st-arthelais.general':Object.freeze({sceneId:'poe-case1-general-medicine'})
  }),
  // Case 1 clues take priority over the world-owned conversation at Perverse Imp.
  // Preserve the exact Eric/Polipo recognition and response from askPerverseImp().
  worldReply(key, question) {
    // Preserve all original RTC / Animal Hospital / Inland Case 1 keywords.
    // Generic medical-facility conversation is owned by poe-world.js.
    const q = String(question || '').toLowerCase().trim();
    if (key === 'rtc' || key === 'aah' || key === 'inland') {
      if (/anything else|\belse\b/.test(q)) return 'No, Detective.';
      if (/heart|found|what do i do|machine|this/.test(q)) {
        if (key === 'rtc') return 'This is an urgent care. You should try an actual hospital.';
        if (key === 'aah') return 'Have you considered trying a human hospital?';
        return 'We don’t have a transplant ward. You should go to St Arthelais.';
      }
    }
    if (key === 'marie_imp' && /\b(eric|polipo)\b/i.test(question)) {
      return "I don't know him, but Cheryl comes in all the time.";
    }
    return null;
  },
  // Existing case handlers, plus optional permanent-world replies when written.
  locationInterviews:Object.freeze({
    '3285 Broad St':{handler:'askNurse',input:'hq',line:'nurse-line'},
    '620 Lake Blvd':{handler:'askRTC',input:'rtc-q',line:'rtc-line'},
    '742 Downers St':{handler:'askAAH',input:'aah-q',line:'aah-line'},
    '498 Bleak Ave':{handler:'askInland',input:'inland-q',line:'inland-line'},
    '1022 Plotter St':{handler:'askFine',input:'fine-q',line:'fine-line'},
    '908 Lilac Ln':{handler:'askCasker',input:'casker-q',line:'casker-line'},
    '251 Oval Ct':{handler:'askPolipo',input:'polipo-q',line:'polipo-line'},
    '128 Cliff Ave':{handler:'askFinesse',input:'finesse-q',line:'finesse-line'},
    '242 Cliff Ave':{handler:'askElDorado',input:'eldorado-q',line:'eldorado-line'},
    '469 Grayson St':{handler:'askPurple',input:'purple-q',line:'purple-line'},
    '8821 Hwhog Ave':{handler:'askPoppy',input:'poppy-q',line:'poppy-line'},
    '704 Keye Ln':{handler:'askSaS',input:'sas-q',line:'sas-line'},
    '213 Bleak Ave':{handler:'askMedisur',input:'medisur-q',line:'medisur-line'},
    '3011 Taler Ln':{handler:'askConcealed',input:'concealed-q',line:'concealed-line'},
    '7924 Rivertown Rd, Ste A':{handler:'askHDLM',input:'hdlm-q',line:'hdlm-line',fallbackToWorld:true},
    '8854 Rivertown Rd':{handler:'askUsherW',input:'usherw-q',line:'usherw-line'},
    '9431 Main St.':{handler:'askUsherE',input:'ushere-q',line:'ushere-line'},
    '133 Miller St':{handler:'askMiller133',input:'miller133-q',line:'miller133-line'},
  }),
  initialPins:POE_CASES[1].initialPins,
  mount:poeCase1Mount,
  initialize:poeCase1InitializeConversations,
  initialState:POE_CASE1_BASE_STATE,
  ambience:{src:'sounds/heartbeat.wav',context:'crime-scene',volume:0.32},
  canArchiveItem:poeCase1CanArchiveItem,
  partnerReply:poeCase1AskPartner,
  onCollect:poeCase1OnCollect,
  itemDisplayName:poeCase1ItemDisplayName,
  render:poeCase1Render,
  beforeGo:poeCase1BeforeGo,
  onEnter:poeCase1OnEnter,
  onEnd:poeCase1OnEnd,
  onRestore:poeCase1OnRestore,
  legacySaveAction:{
    label:'Copy completed Stage 4 save (test only)',
    available:poeCase1HasLegacySave,
    run:poeCase1CopyLegacySave
  },
  navigate:poeCase1NavigatePin,
  thumbnail:poeCase1ItemThumb,
  evidenceSrc:poeCase1EvidenceSrc,
  evidenceKind:poeCase1EvidenceKind,
  onEvidenceViewed:poeCase1EvidenceViewed,
  photoName:poeCase1PhotoName
};

// Case 1 evidence imagery only. Permanent location photos are resolved by the engine from poe-world.js.
function poeCase1ItemThumb(name, large) {
  const s = large ? 80 : 36;
  const caseImages = {
    'Photo: Crime Scene':'imagine_images/kibij.jpg',
    'Polipo Note':'imagine_images/polipo_note.png',
    'Case Note':'imagine_images/case1note.png',
    'Amontillado':'imagine_images/amontillado.png'
  };
  const src = name === 'Letter 1a' ? 'imagine_images/letter1a.png' :
              name.includes('Heart') ? 'imagine_images/heart.png' : caseImages[name];
  return src ? `<img src="${src}" style="width:${s}px; height:${s}px; object-fit:cover;">` : null;
}
function poeCase1EvidenceSrc(name) {
  const images = {
    'Letter 1a':'imagine_images/letter1a.png',
    'Heart machine':'imagine_images/heart.png',
    'Photo: Crime Scene':'imagine_images/kibij.jpg',
    'Polipo Note':'imagine_images/polipo_note.png',
    'Case Note':'imagine_images/case1note.png',
    'Amontillado':'imagine_images/amontillado.png'
  };
  return images[name] || '';
}

function poeCase1EvidenceViewed(name) {
  if (name === 'Case Note' || name === 'Amontillado') {
    if (!state.viewedCaseItems) state.viewedCaseItems = [];
    if (!state.viewedCaseItems.includes(name)) state.viewedCaseItems.push(name);
    saveGame();
  }
}

// Case-specific fallback. Standard location photograph names come from poe-world.js.
function poeCase1PhotoName(loc) {
  return 'Photo: Crime Scene';
}

/* POE conversational interpretation layer.
 * This layer alters the *recognition* of a question, not the original witness
 * replies, clue-award code, location controls, or map UI. Original ask*
 * functions remain the sole authority for story outcomes.
 */
function poeCase1InitializeConversations() {
  if (poeCase1InitializeConversations.done) return;
  poeCase1InitializeConversations.done = true;
  const interviews = {
    rtc: {fn:'askRTC', input:'rtc-q', line:'rtc-line'},
    aah: {fn:'askAAH', input:'aah-q', line:'aah-line'},
    inland: {fn:'askInland', input:'inland-q', line:'inland-line'},
    hospital: {fn:'askNurse', input:'hq', line:'nurse-line'},
    fine: {fn:'askFine', input:'fine-q', line:'fine-line', defaultPerson:'fine'},
    casker: {fn:'askCasker', input:'casker-q', line:'casker-line'},
    polipo: {fn:'askPolipo', input:'polipo-q', line:'polipo-line', defaultPerson:'eric'},
    finesse: {fn:'askFinesse', input:'finesse-q', line:'finesse-line'},
    eldorado: {fn:'askElDorado', input:'eldorado-q', line:'eldorado-line'},
    purple: {fn:'askPurple', input:'purple-q', line:'purple-line'},
    poppy: {fn:'askPoppy', input:'poppy-q', line:'poppy-line', defaultPerson:'eric'},
    sas: {fn:'askSaS', input:'sas-q', line:'sas-line'},
    medisur: {fn:'askMedisur', input:'medisur-q', line:'medisur-line'},
    concealed: {fn:'askConcealed', input:'concealed-q', line:'concealed-line'},
    hdlm: {fn:'askHDLM', input:'hdlm-q', line:'hdlm-line'},
    usherw: {fn:'askUsherW', input:'usherw-q', line:'usherw-line'},
    ushere: {fn:'askUsherE', input:'ushere-q', line:'ushere-line'},
    miller133: {fn:'askMiller133', input:'miller133-q', line:'miller133-line'}
  };
  const norm = s => String(s || '').toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'")
    .replace(/\b(where's|wheres)\b/g,'where is').replace(/\b(who's|whos)\b/g,'who is')
    .replace(/\b(what's|whats)\b/g,'what is').replace(/\b(haven't)\b/g,'have not')
    .replace(/\b(hasn't)\b/g,'has not').replace(/\b(didn't)\b/g,'did not')
    .replace(/\b(aren't)\b/g,'are not').replace(/\b(isn't)\b/g,'is not')
    .replace(/[^a-z0-9\s']/g,' ').replace(/\s+/g,' ').trim();
  const has=(q,regex)=>regex.test(q);
  const personNamed=q=>{
    if (/\b(eric|polipo)\b/.test(q)) return 'eric';
    if (/\b(fine|howard)\b/.test(q)) return 'fine';
    if (/\b(casker|james)\b/.test(q)) return 'casker';
    if (/\b(poppy|lafleur)\b/.test(q)) return 'poppy';
    if (/\b(damian|hunter)\b/.test(q)) return 'damian';
    return '';
  };
  const mentionHe = /\b(he|him|his|husband|that man|that guy|that doctor|the doctor|surgeon|physician|the patient)\b/;
  const mentionShe = /\b(she|her|that woman|that girl|the dancer|the employee)\b/;
  const inquiry = /\b(where|when|who|what|how|why|whether|any|tell|know|seen|see|meet|met|visit|visited|come|came|heard|speak|spoke|talk|called|call|reach|contact|return|back|went|gone|left|last|found|trace|locate|recognize|remember|buy|bought|purchase|purchased|pay|paid|spend|spent|work|working|do|did|is|has|have|was|were|could|would|can|does)\b/;
  const whereabouts=/\b(where|location|locate|find|found|missing|gone|disappear|disappeared|vanish|seen|last seen|last saw|been here|come by|came by|show up|around|at home|back yet|returned|return|went|left|staying|stay|visit|visited)\b/;
  const history=/\b(how long|since when|how often|when|last|recent|ago|yesterday|today|day|week|time)\b/;
  const purchase=/\b(buy|bought|purchase|purchased|customer|client|transaction|receipt|invoice|sale|sold|shopping|order|ordered|buyer|visited|come in|been here|recognize|know)\b/;
  const payment=/\b(pay|paid|payment|card|credit|debit|cash|bank|account|bill|charged|transaction|finance|finances|money|spend|spent|purchase|invoice|receipt)\b/;
  const why=/\b(why|how come|what happened|what is going on|explain|reason|how so|what about that|what do you mean|what is odd|odd|strange|weird|unusual|what|huh)\b/;
  const firstWords=/^(and |but |well |so |then |also )/;
  const bareFollowup=/^(where|where is|when|why|how|how come|who|who is|what about him|what about her|and him|and her|what happened|what do you mean|how so|have you|did he|did she|was he|was she|is he|is she|what next|tell me more|anything else|more details)\??$/;
  const thanks=/\b(thank|thanks|appreciate|cheers)\b/;
  const greeting=/^(hi|hello|hey|good morning|good afternoon|good evening)$/;
  const explicitElse=/\b(anything else|something else|other information|any more|what else|else)\b/;
  const yes=/^(yes|yeah|yep|yup|uh huh|sure|correct|that's right|that is right|affirmative|absolutely|of course|i am|i do|i did|please|okay|ok)$/;
  const no=/^(no|nope|nah|not really|negative|i'm not|i am not)$/;

  function contextFor(id){
    if(!state.poeConversation) state.poeConversation={};
    return state.poeConversation[id] ||= {person:'', topic:'', last:''};
  }
  function interpret(id, raw, line){
    const c=contextFor(id), q=norm(raw);
    if(!q || thanks.test(q) || greeting.test(q) || explicitElse.test(q)) return {text:raw, subject:'', topic:''};
    const direct=personNamed(q), he=mentionHe.test(q), she=mentionShe.test(q);
    // Remember subjects within *each* interview. Avoid guessing a pronoun's referent
    // if the conversation genuinely hasn't established one.
    const active=direct || (he ? (c.person && c.person!=='poppy' ? c.person : (interviews[id].defaultPerson||''))
      : she ? (c.person==='poppy'?'poppy':'') : '');
    let subject=active;
    if(!subject && (bareFollowup.test(q)||firstWords.test(q)||/\b(he|him|his|she|her)\b/.test(q))) subject=c.person;
    if(!subject && id==='polipo' && inquiry.test(q) && /\b(husband|married|marriage|missing|away|absent)\b/.test(q)) subject='eric';
    if(!subject && id==='fine' && inquiry.test(q) && whereabouts.test(q)) subject='fine';
    if(!subject && id==='poppy' && /\b(he|him|his|doctor)\b/.test(q)) subject='eric';
    if(!subject && ['finesse','eldorado','purple','medisur','hdlm','concealed','ushere','sas','miller133'].includes(id)
       && /\b(surgeons?|transplant doctors?|st arthelais doctors?|hospital doctors?)\b/.test(q)) subject='eric';
    // Let the original branches handle the first 'yes' and 'no' in context.
    if(id==='polipo' && yes.test(q)) return {text:'yes',subject:'eric',topic:'eric'};
    if(id==='finesse' && no.test(q)) return {text:'no',subject:c.person,topic:c.topic};

    let rewritten=raw;
    let topic='';
    const whoEric=subject==='eric';
    const whoFine=subject==='fine';
    // The following aliases are ONLY input aliases. They route to the existing
    // script's response and side effects; no story facts are newly invented.
    switch(id){
      case 'fine':
        if((whoFine || /\b(flight|plane|airline|airport|trip|travel|vacation|back|return|mail|neighbor|house)\b/.test(q))
            && (inquiry.test(q)||whereabouts.test(q)||history.test(q))) {
          rewritten='fine'; topic='fine';
          // The original handler had a mandatory no-information first turn.
          // A specific question should receive the already-authored answer immediately.
          if(line && !line.dataset.started) line.dataset.started='1';
        }
        break;
      case 'casker':
        if(!line?.dataset.done && /\b(why|how come|work|working|hospital|shift|duty|schedule|supposed to be|off today|day off|not at work|shouldn't you|should you)\b/.test(q)
            && !/\b(what day is it|which day is it)\b/.test(q) && !line?.dataset.askedDay){rewritten='work';topic='work';}
        break;
      case 'polipo':
        if(whoEric && (inquiry.test(q)||whereabouts.test(q)||history.test(q)||payment.test(q)||purchase.test(q))) {rewritten='eric';topic='eric';}
        else if(/\b(log in|login|password|bank|banking|account|financial|finances|paper|note|documents|information|anything useful|help us|help the investigation)\b/.test(q)){
          rewritten='eric';subject='eric';topic='eric';
        } else if(/\b(where|missing|disappeared|gone|last saw|last seen)\b/.test(q) && (!c.person || c.person==='eric')){
          rewritten='eric';subject='eric';topic='eric';
        }
        break;
      case 'finesse':
        if(whoEric && (inquiry.test(q)||payment.test(q)||purchase.test(q)||whereabouts.test(q)||bareFollowup.test(q))) {rewritten='eric';topic='eric';}
        else if(/\b(surgeons?|doctors?|physicians?)\b/.test(q) && /\b(hospital|st arthelais|jewelry|customer|buy|bought|purchase|purchased|been here|visit)\b/.test(q)){
          rewritten='eric'; subject='eric'; topic='eric';
        }
        break;
      case 'eldorado':
        if(whoEric && (inquiry.test(q)||purchase.test(q)||payment.test(q)||whereabouts.test(q))) {rewritten='eric';topic='eric';}
        break;
      case 'purple':
        if(whoEric && (inquiry.test(q)||whereabouts.test(q)||purchase.test(q)||payment.test(q)||bareFollowup.test(q))){rewritten='eric';topic='eric';}
        else if(subject==='poppy' && (inquiry.test(q)||whereabouts.test(q))){rewritten='poppy';topic='poppy';}
        else if(/\b(girl|dancer|woman|employee|she|her)\b/.test(q) && c.person==='poppy' && inquiry.test(q)){
          rewritten='poppy';subject='poppy';topic='poppy';
        }
        else if(/\b(home|address|where does she live|where does he live|where can i find her|where can i find him)\b/.test(q) && !subject){rewritten='address';topic='address';}
        break;
      case 'poppy':
        if(whoEric && (inquiry.test(q)||whereabouts.test(q)||history.test(q)||bareFollowup.test(q))){rewritten='eric';topic='eric';}
        break;
      case 'sas':
        if(whoEric && (inquiry.test(q)||purchase.test(q)||whereabouts.test(q))){rewritten='eric';topic='eric';}
        break;
      case 'medisur':
        if(whoEric && (inquiry.test(q)||purchase.test(q)||payment.test(q)||whereabouts.test(q)||bareFollowup.test(q))){rewritten='eric';topic='eric';}
        else if(/\b(delivery|delivered|ship|shipped|destination|where did it go|sent to|storage unit|storage facility|warehouse)\b/.test(q)
           && c.person==='eric'){rewritten='eric';subject='eric';topic='eric';}
        break;
      case 'concealed':
        if(line?.dataset.seenLocker && /\b(where|what|why|empty|cleared|gone|missing|move|moved|who|happened|when|removed|took|vanished|nothing|no stuff|no boxes)\b/.test(q)){
          rewritten='empty';topic='locker';
        }else if(line?.dataset.paid && (whoEric||/\b(doctor|surgeon|hospital|storage renter|customer)\b/.test(q))){
          rewritten='eric';subject='eric';topic='eric';
        }
        break;
      case 'hdlm':
        // Case 1 subject context must not swallow a question about rentals.
        // Transport topic wins even when Eric is the subject of 'he' or 'him'.
        if(/\bpurple\b/.test(q) && /\b(trucks?|vans?|moving|movers?|vehicles?|rentals?|transport|hauling)\b/.test(q)){
          rewritten='purple trucks';topic='moving';
        } else if(/\b(trucks?|vans?|vehicles?|moving|movers?|move|moved|haul|hauling|haulage|transport|transporting|rental|rent|rented|renting|delivery)\b/.test(q)){
          rewritten='moving';topic='moving';
        } else if(whoEric && (inquiry.test(q)||purchase.test(q)||whereabouts.test(q))){
          rewritten='eric';topic='eric';
        } else if(/\b(divorce|separation|marriage|lawyer|attorney|legal)\b/.test(q)){
          rewritten='divorce';topic='divorce';
        }
        break;
      case 'ushere':
        if(line?.dataset.odd && (why.test(q)||/\b(gps|locator|tracking|track|where|vehicle|truck|rental|van|late|overdue|return)\b/.test(q))){
          rewritten='odd'; topic='odd';
        }else if(whoEric && (inquiry.test(q)||purchase.test(q)||whereabouts.test(q))){rewritten='eric';topic='eric';}
        break;
      case 'miller133':
        if(/\b(truck|van|mover|moving|vehicle|parked|purple|transport|company)\b/.test(q)
            || (c.topic==='moving' && /\b(where|who|why|how long|when|that|it|they|them|happened)\b/.test(q))){rewritten='truck';topic='moving';}
        else if(whoEric && (inquiry.test(q)||whereabouts.test(q))){rewritten='eric';topic='eric';}
        break;
      case 'hospital':
        // Jennifer already has a context-aware interpreter; leave her wording
        // untouched so its more extensive question parsing takes precedence.
        break;
      case 'rtc': case 'aah': case 'inland':
        if(/\b(transplant|organ|pump|perfusion|medical equipment|device|apparatus|preserv|cardiac|this thing|what is this|save a life|keep alive)\b/.test(q)){
          rewritten='heart';topic='heart';
        }
        break;
    }
    if(direct) subject=direct;
    return {text:rewritten,subject,topic};
  }

  for(const [id,cfg] of Object.entries(interviews)) {
    const original=window[cfg.fn];
    if(typeof original!=='function') continue;
    window[cfg.fn]=function (...args){
      const el=document.getElementById(cfg.input);
      const line=document.getElementById(cfg.line);
      if(!el) return original.apply(this,args);
      const raw=el.value;
      const q=norm(raw);
      const c=contextFor(id);
      const result=interpret(id,raw,line);
      // Existing handlers read from their original input elements.
      if(result.text!==raw) el.value=result.text;
      const previous=line?.innerHTML;
      let output;
      try { output=original.apply(this,args); }
      finally {
        if(result.subject) c.person=result.subject;
        if(result.topic) c.topic=result.topic;
        if(q) c.last=q;
        // If an original handler leaves the question in its input, retain the
        // user's wording rather than expose the internal alias.
        if(el.value===result.text && result.text!==raw) el.value=raw;
        // Preserve all flags and evidence through the original handler itself.
      }
      return output;
    };
  }
}

function poeCase1CanArchiveItem(item) {
  if (!item.includes('Heart')) return true;
  poeNotify('You should probably take this to a medical facility.');
  return false;
}
function poeCase1OnCollect(name) {
  if (name.includes('Letter')) state.letterCollected = true;
}
// The heart is physical custody, not an item that can travel to a new case.
// Its discovery is preserved by the case facts and completion report.
function poeCase1ReleaseHeartAtConclusion() {
  if (!Array.isArray(state.inventory)) return;
  for (let i = 0; i < state.inventory.length; i++) {
    if (state.inventory[i] === 'Heart machine') state.inventory[i] = null;
  }
}

function poeCase1OnRestore() {
  if (poeCampaign?.currentCase === 1 && state.nurseActionDismissed) {
    const action = document.getElementById('nurse-action');
    if (action) action.textContent = '';
  }
  if (poeCampaign?.currentCase !== 1 || !(poeCampaign.completedCases || []).includes(1)) return;
  const before = state.inventory.filter(Boolean).length;
  poeCase1ReleaseHeartAtConclusion();
  if (state.inventory.filter(Boolean).length !== before) { update(); saveGame(); }
}

// Register this investigation with the shared loader.
poeRegisterCase(window.POE_CASE1_MODULE);

function poeCase1EvidenceKind(name) {
  return name && (name.includes('Letter') || name === 'Polipo Note' || name === 'Case Note') ? 'document' : null;
}

function poeCase1CopyLegacySave() {
  try {
    const raw=localStorage.getItem('poe-experiment-campaign-v4');
    if(!raw)throw Error('No Stage 4 save found on this browser origin.');
    const payload=JSON.parse(raw);
    if(payload.format!==POE_CAMPAIGN_FORMAT || payload.version!==2 || !payload.campaign?.completedCases?.includes(1) || payload.activeCase?.state?.ctx!=='endcase')throw Error('A completed Stage 4 Case 1 save is required.');
    if(localStorage.getItem(POE_CAMPAIGN_KEY) && !confirm('Replace the separate modular test save with a COPY of completed Stage 4 progress? Stage 4 will remain unchanged.'))return;
    payload.version=POE_CAMPAIGN_VERSION;
    poeCampaignValidate(payload);
    localStorage.setItem(POE_CAMPAIGN_KEY,JSON.stringify(payload));
    if(!loadGame())throw Error('Could not restore copied state.');
    poeCampaignEnterGame();
  }catch(e){poeCampaignError('Copy Stage 4 progress: '+e.message);}
}

function poeCase1HasLegacySave() {
  const previous=localStorage.getItem('poe-experiment-campaign-v4');
  if(!previous) return false;
  try {
    const p=JSON.parse(previous);
    return p.format===POE_CAMPAIGN_FORMAT && p.version===2 && p.campaign?.completedCases?.includes(1) && p.activeCase?.state?.ctx==='endcase';
  } catch(e) { return false; }
}

function poeCase1ItemDisplayName(name) {
  return name === 'Letter 1a' ? 'letter' : name;
}
