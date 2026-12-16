// Bộ stub dùng chung cho test (phiên bản đọc từ manifest): DOM/chrome/storage giả trong
// bộ nhớ, fetch toàn cục bị chặn và đếm số lần gọi. Không dữ liệu thật,
// không Chrome, không HIS, không mạng.
const fs=require('fs'),path=require('path'),vm=require('vm');
const EXT=path.join(__dirname,'..','extension');
const MANIFEST=JSON.parse(fs.readFileSync(path.join(EXT,'manifest.json'),'utf8')); // một nguồn phiên bản
class El{constructor(tag='div',id=''){this.tagName=tag.toUpperCase();this.id=id;this.children=[];this.style={};this.dataset={};this.listeners={};this.className='';this.textContent='';this.innerHTML='';this.value='';this.hidden=false;this.disabled=false;this.checked=false;this.scrollHeight=0;this.scrollTop=0;this._classes=new Set();this.classList={add:(...c)=>c.forEach(x=>this._classes.add(x)),remove:(...c)=>c.forEach(x=>this._classes.delete(x)),toggle:(c,f)=>{const on=f===undefined?!this._classes.has(c):!!f;on?this._classes.add(c):this._classes.delete(c);return on},contains:c=>this._classes.has(c)};}
 append(...c){c.forEach(x=>this.appendChild(x))} appendChild(c){c.remove?.();c.parentNode=this;this.children.push(c);return c} prepend(c){c.remove?.();c.parentNode=this;this.children.unshift(c)}
 remove(){if(this.parentNode){this.parentNode.children=this.parentNode.children.filter(x=>x!==this);this.parentNode=null}}
 replaceChildren(...c){this.children=[...c]} setAttribute(k,v){this[k]=v} getAttribute(k){return this[k]}
 addEventListener(t,f){(this.listeners[t]??=[]).push(f)} removeEventListener(){} querySelectorAll(){return[]}
 focus(){} select(){} click(){(this.listeners.click||[]).forEach(f=>f({stopPropagation(){}}))} contains(){return false}
 all(){return [this,...this.children.flatMap(c=>c.all?c.all():[])]}}
function load(opts={}){
 const state={admin:!!opts.admin,store:opts.store||{},tabs:opts.tabs||[],fetchCalls:0,messages:[],screenRoute:opts.screenRoute||null,navLabels:opts.navLabels||null,errorContext:opts.errorContext||null,contentScript:opts.contentScript!==false,injectionFails:!!opts.injectionFails,injections:[],clipboard:'',clipboardCalls:0};
 const els={};
 const document={getElementById(id){if(id.startsWith('unanswered-'))return null;return els[id]??=new El('div',id)},
  createElement:t=>new El(t),querySelectorAll:()=>[],addEventListener:()=>{},activeElement:null,body:new El('body')};
 const storage={local:{
  get(keys,cb){const ks=Array.isArray(keys)?keys:[keys];const o={};ks.forEach(k=>{if(k in state.store)o[k]=structuredClone(state.store[k])});if(cb)cb(o);return Promise.resolve(o)},
  set(v,cb){Object.assign(state.store,structuredClone(v));if(cb)cb();return Promise.resolve()},
  remove(k){delete state.store[k];return Promise.resolve()},onChanged:{addListener(){}}}};
 const chrome={storage,runtime:{getManifest:()=>({version:MANIFEST.version,version_name:MANIFEST.version_name}),onMessage:{addListener(){}},getURL:x=>x},
  permissions:{request:async()=>true,contains:async()=>true},
  tabs:{query(q,cb){if(cb)cb(state.tabs);return Promise.resolve(state.tabs)},
   sendMessage:async(id,m)=>{state.messages.push(m);if(!state.contentScript)throw new Error('no receiver (fake)');
     if(m.type==='his-chatbot-ping')return opts.contentVersion===null?{ok:true}:{ok:true,version:opts.contentVersion||MANIFEST.version_name};
     if(m.type==='his-chatbot-analyze-screen')return state.screenRoute?{ok:true,data:{route:state.screenRoute,module:'x',navLabels:state.navLabels}}:{ok:false};
     if(m.type==='his-chatbot-read-error-context')return state.errorContext?{ok:true,data:state.errorContext}:{ok:false};
     return {ok:true,found:true};}},
  scripting:{executeScript:async(o)=>{state.injections.push(o);if(state.injectionFails)throw new Error('inject failed (fake)');state.contentScript=true;return[]}}};
 const ctx={console,document,chrome,navigator:opts.clipboard===false?{}:{clipboard:{writeText:async(t)=>{state.clipboard=t;state.clipboardCalls++}}},localStorage:{getItem:()=>null,setItem(){}},setInterval:()=>0,clearInterval(){},setTimeout,clearTimeout,
  fetch:async()=>{state.fetchCalls++;throw new Error('fetch blocked in tests')},
  URL,Blob,Intl,TextEncoder,AbortController,crypto:require('crypto').webcrypto,
  HisAdminAuth:{createAdminGate:()=>({isUnlocked:()=>state.admin,handleMessage:async()=>null,lock(){state.admin=false},unlockedUntil:Date.now()+900000})}};
 ctx.globalThis=ctx; vm.createContext(ctx);
 for(const f of ['chatbot-kb.js','chatbot-faq.js','chatbot-intents.js','chatbot-data.js','sensitive-policy.js','chatbot.js','menu-suggestions.js','unanswered.js'])
   vm.runInContext(fs.readFileSync(path.join(EXT,f),'utf8'),ctx,{filename:f});
 vm.runInContext(`globalThis.__api={chatbotAnswerDetailed,askChatbot,recordFeedback,aiKeyScope,aiKeyMatchesScope,faqIndex,normalizeQuestion,FAQ_BANK,STEP_INTENTS,ADMIN_INTENTS,STEP_NAV,stepIntentResult,withVerifiedNav,findHisTab,appendChat,CHAT_RESPONSE_MIN_MS,scrubSensitiveText,assessSensitive,scrubLegacyFeedback,askAi,restrictedTopic,isSystemError,ensureHisContentScript,sendHisMessage,refreshHisStatus,detectHisScreen,startMenuHighlight,cleanHisRouteFromUrl,handleHisPopup,clinicalTopic,validHisMacEndpoint,hostPermissionPattern,HIS_MAC_SYSTEM_PROMPT,HIS_MAC_DEFAULT_ENDPOINT,menuSuggestionsFor,buildSendToAiQuestion,sendToAiBlockReason,chatMessages,submitChatInput,setReplyTo,refreshFeedbackQueue,MENU_MAP_ENTRIES,ADMIN_MENU_ENTRIES,showMenuSuggestion,replyContextResult,renderAdminBadge,copyChatMessage,openFeedbackPanel,openSendToAiPanel,sendMessageToAi,currentScreenNote,showIntentBranch,menuLevelSteps,expandStepsForMenu,shortKbParts,CHATBOT_DOCS,matchFaqBank,intentNav,verifiedMenuLocation,menuGuideResult,errorMenuLabel,HIS_MESSAGES,HIS_PARAMS,msgResult,paramResult,formatKbAnswer,recognizeHisRoute,screenDisplayName,clearChatContext,lockedMenuPath,lockedIntent,entryLocked,visibleMenuEntries,lockedMenuEntries,clinicalDecision,showIntentBranch}`,ctx);
 return {ctx,state,els,api:ctx.__api,log:()=>els['chat-log']};
}
module.exports={load,El,MANIFEST};
