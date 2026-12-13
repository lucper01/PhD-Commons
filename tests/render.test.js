const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
// Smoke-test the pure rendering functions without browser, using a minimal inert DOM.
const stub=()=>({innerHTML:'',innerText:'',hidden:false,value:'',querySelector:()=>stub(),querySelectorAll:()=>[],addEventListener(){},setAttribute(){},classList:{add(){},remove(){},toggle(){}}});
const main=stub(),adv=stub(),els=new Map([['#main',main],['#advanced-work',adv],['#work',stub()]]);
const document={querySelector:s=>{if(!els.has(s))els.set(s,stub());return els.get(s)},querySelectorAll:()=>[],addEventListener(){}};
const localStorage={getItem:()=>null,setItem(){},removeItem(){}};
const context=vm.createContext({document,localStorage,window:{addEventListener(){}},matchMedia:()=>({matches:false,addEventListener(){}}),console,setTimeout,clearTimeout,queueMicrotask,confirm:()=>false});
for(const f of ['catalog.js','app.js','modules.js','advanced.js'])vm.runInContext(read(f),context,{filename:f});
const result=vm.runInContext(`Object.keys(advFunctions).map(id=>{current=id;advFunctions[id]();let html=A().innerHTML;if(!html.includes('adv-intro')||html.length<300)throw new Error('Empty advanced '+id);return [id,html.length]})`,context);
assert.equal(result.length,19);
console.log('PASS: all 19 advanced workspaces render without runtime errors (inert DOM).');
const expanded=vm.runInContext(`(()=>{let output=[];for(let lang of ['fr','en']){prefs.lang=lang;for(let [id,tabs] of Object.entries(plusTabs)){current=id;for(let [key] of tabs){plusView[id]=key;advFunctions[id]();let html=A().innerHTML;if(!html.includes('adv-intro')||!html.includes('data-plus=')||html.length<300)throw new Error('Empty '+lang+' '+id+' '+key);output.push([lang,id,key])}}}return output})()`,context);
assert.equal(new Set(expanded.map(x=>x[1])).size,19);
console.log('PASS:',expanded.length,'French and English advanced workspace views.');
const computed=vm.runInContext(`(()=>({profile:csvProfile('id,value\\nA,1\\nB,\\nB,',','),timing:timingSummary([100,200],[102,204]),audit:auditSummary([['a'],['b'],['c']],{a:'done',a_note:'Evidence',b:'na',c:'todo'}),graph:mapGraphAudit([{id:'a',parent:'b'},{id:'b',parent:'a'},{id:'c',parent:'x'},{id:'d',parent:''}]),fingerprint:creditFingerprint([{name:'N',role:'0',details:'old'}],'N')!==creditFingerprint([{name:'N',role:'0',details:'new'}],'N')}))()`,context);
assert.equal(computed.profile.dupes,1);assert.equal(computed.profile.columns[1].missing,2);assert.equal(computed.timing.stats.mean,3);assert.equal(computed.audit.partial,1);assert.equal(computed.audit.done,1);assert.equal(computed.graph.cycles.length,2);assert.equal(computed.graph.orphans.length,1);assert.equal(computed.fingerprint,true);
console.log('PASS: data quality, timing, audit evidence, graph dependency checks and contribution review invalidation.');
