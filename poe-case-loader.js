// Shared, extensible case registry and script loader. No case dialogue or clues here.
// Case IDs are sequential. The epilogue occupies ID 13 solely for routing;
// its title, screens, and story will be defined by epilogue_content.js.
const POE_EPILOGUE_ID = 13;
const POE_CASE_MANIFEST = Object.freeze(Object.fromEntries([
  ...Array.from({length: 12}, (_, index) => {
    const id = index + 1;
    return [id, {file: `case${id}-content.js`, contexts: []}];
  }),
  [POE_EPILOGUE_ID, {file: 'epilogue_content.js', contexts: []}]
]));
const POE_CASE_MODULES = Object.create(null);
const POE_CASE_LOADING = Object.create(null);
function poeRegisterCase(module) {
  if(!module || !Number.isInteger(module.id) || !POE_CASE_MANIFEST[module.id] || POE_CASE_MODULES[module.id]) throw Error('Invalid or duplicate case module.');
  POE_CASE_MODULES[module.id]=module;
}
function poeCaseActivate(caseId){
  const mod=POE_CASE_MODULES[caseId];
  if(!mod) throw Error('Case '+caseId+' has not finished loading.');
  mod.mount?.();
  poeCampaign.currentCase=caseId;
  return mod;
}
function poeLoadCase(caseId) {
  const spec=POE_CASE_MANIFEST[caseId];
  if(!spec) return Promise.reject(Error('Unknown case '+caseId));
  if(POE_CASE_MODULES[caseId]) return Promise.resolve(POE_CASE_MODULES[caseId]);
  if(POE_CASE_LOADING[caseId]) return POE_CASE_LOADING[caseId];
  POE_CASE_LOADING[caseId]=new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.src=spec.file+(caseId===2?'?poe_build=cellar2':'');
    script.onload=()=>{if(POE_CASE_MODULES[caseId])resolve(POE_CASE_MODULES[caseId]);else reject(Error('Case file did not register: '+spec.file));};
    script.onerror=()=>reject(Error('Could not load case file: '+spec.file));
    document.head.appendChild(script);
  }).catch(e=>{delete POE_CASE_LOADING[caseId];throw e;});
  return POE_CASE_LOADING[caseId];
}
// Each case script registers its module with poeRegisterCase().
