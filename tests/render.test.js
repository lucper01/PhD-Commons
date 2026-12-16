const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
// Smoke-test the pure rendering functions without browser, using a minimal inert DOM.
const stub=()=>({innerHTML:'',innerText:'',hidden:false,value:'',querySelector:()=>stub(),querySelectorAll:()=>[],addEventListener(){},setAttribute(){},classList:{add(){},remove(){},toggle(){}}});
const main=stub(),adv=stub(),els=new Map([['#main',main],['#advanced-work',adv],['#work',stub()]]);
const document={querySelector:s=>{if(!els.has(s))els.set(s,stub());return els.get(s)},querySelectorAll:()=>[],addEventListener(){}};
const localStorage={getItem:()=>null,setItem(){},removeItem(){}};
const context=vm.createContext({document,localStorage,window:{addEventListener(){}},matchMedia:()=>({matches:false,addEventListener(){}}),console,setTimeout,clearTimeout,queueMicrotask,confirm:()=>false});
for(const f of ['catalog.js','app.js','modules.js','advanced.js','suite.js'])vm.runInContext(read(f),context,{filename:f});
const result=vm.runInContext(`Object.keys(advFunctions).map(id=>{current=id;advFunctions[id]();let html=A().innerHTML;if(!html.includes('adv-intro')||html.length<300)throw new Error('Empty advanced '+id);return [id,html.length]})`,context);
assert.equal(result.length,29);
console.log('PASS: all 29 advanced workspaces render without runtime errors (inert DOM).');
const expanded=vm.runInContext(`(()=>{let output=[];for(let lang of ['fr','en']){prefs.lang=lang;for(let [id,tabs] of Object.entries(plusTabs)){current=id;for(let [key] of tabs){plusView[id]=key;advFunctions[id]();let html=A().innerHTML;if(!html.includes('adv-intro')||!html.includes('data-plus=')||html.length<300)throw new Error('Empty '+lang+' '+id+' '+key);output.push([lang,id,key])}}}return output})()`,context);
assert.equal(new Set(expanded.map(x=>x[1])).size,29);
console.log('PASS:',expanded.length,'French and English advanced workspace views.');
const computed=vm.runInContext(`(()=>({profile:csvProfile('id,value\\nA,1\\nB,\\nB,',','),timing:timingSummary([100,200],[102,204]),audit:auditSummary([['a'],['b'],['c']],{a:'done',a_note:'Evidence',b:'na',c:'todo'}),graph:mapGraphAudit([{id:'a',parent:'b'},{id:'b',parent:'a'},{id:'c',parent:'x'},{id:'d',parent:''}]),fingerprint:creditFingerprint([{name:'N',role:'0',details:'old'}],'N')!==creditFingerprint([{name:'N',role:'0',details:'new'}],'N')}))()`,context);
assert.equal(computed.profile.dupes,1);assert.equal(computed.profile.columns[1].missing,2);assert.equal(computed.timing.stats.mean,3);assert.equal(computed.audit.partial,1);assert.equal(computed.audit.done,1);assert.equal(computed.graph.cycles.length,2);assert.equal(computed.graph.orphans.length,1);assert.equal(computed.fingerprint,true);
console.log('PASS: data quality, timing, audit evidence, graph dependency checks and contribution review invalidation.');
const suite=vm.runInContext(`(()=>{let base=0;for(let lang of ['fr','en']){prefs.lang=lang;for(let id of Object.keys(suiteRenderers)){current=id;renderModule(id);if(W().innerHTML.length<300)throw Error('Empty base '+id);base++}}let p=powerSize(.5,.05,.8,'independent','two'),paired=powerSize(.5,.05,.8,'paired','two'),d=dlParse('id,a,b\\nA, 1,2\\nA, 1,2\\nB,,3',','),trim=dlTransform(d,'trim','',''),long=dlLong(trim,'id','a;b'),bib=importCSL(JSON.stringify([{title:'Paper',author:[{family:'Smith',given:'J'}],DOI:'10.1/test'}])),ris=importRIS('TY  - JOUR\\nTI  - Paper\\nAU  - Smith, J\\nER  -'),rows=[{title:'A',start:'2026-01-02',end:'2026-01-03',deps:'B',status:'todo'},{title:'B',start:'2026-01-02',end:'2026-01-03',deps:'A',status:'todo'}];return {base,p,paired,p0:powerT(10,0,.05),d,trim,long,dupes:dlProfile(d).duplicates,bib,ris,merge:mergeBib(bib,ris),pilot:pilotAnalysis(rows,'2026-01-01'),teach:teachTotals([{hours:'20',factor:'.5',status:'done'},{hours:'10',factor:'1',status:'todo'}]),backup:validBackup('biblio',[{...bib[0],id:'test'}]),bad:validBackup('biblio',[{id:'x',title:'x',status:'read'}])}})()`,context);
assert.equal(suite.base,20);assert.equal(suite.p.n,64);assert.equal(suite.paired.n,34);assert.ok(Math.abs(suite.p0-.05)<.00001);
assert.equal(suite.d.rows[0][1],' 1');assert.equal(suite.trim.rows[0][1],'1');assert.equal(suite.long.rows.length,6);assert.equal(suite.dupes,1);
assert.equal(suite.bib[0].authors,'Smith, J');assert.equal(suite.ris[0].title,'Paper');assert.equal(suite.merge.duplicates,1);assert.equal(suite.teach.counted,10);assert.equal(suite.teach.planned,10);assert.equal(suite.pilot.length,4);assert.equal(suite.backup,true);assert.equal(suite.bad,false);
console.log('PASS: 20 main-workspace renders, t-test power benchmarks, exact CSV data preservation, reshaping, bibliography import, dependency cycles, teaching totals and backup validation.');
const extension=vm.runInContext(`(()=>({
 coverage:bibCoverage([{tags:'EEG; EEG; Cognition',year:'2025',doi:''},{tags:'eeg',year:'2024',doi:'10.test'}]),
 freq:dlFrequency({head:['group'],rows:[['A'],[''],['A'],['B']]},'group'),
 deadlines:sDeadlineRows([{title:'B',end:'2026-01-03',status:'todo'},{title:'A',end:'2026-01-01',status:'done'},{title:'C',end:'2025-12-31',status:'todo'}],'2026-01-01','end',x=>x.status!=='done'),
 pace:articlePace({words:'100',intro:'one two',deadline:'2026-01-04'},'2026-01-01'),
 expired:articlePace({words:'100',deadline:'2025-12-31'},'2026-01-01'),
 budget:defenseBudget([{title:'B',order:'2',minutes:'12'},{title:'A',order:'1',minutes:'5'}],15)
}))()`,context);
assert.equal(extension.coverage.tags[0][0],'eeg');assert.equal(extension.coverage.tags[0][1],2);
assert.equal(extension.freq[0][0],'A');assert.equal(extension.freq[0][1],2);assert.equal(extension.freq.reduce((s,x)=>s+x[1],0),4);
assert.equal(extension.deadlines.length,2);assert.equal(extension.deadlines[0].days,-1);assert.equal(extension.deadlines[1].days,2);
assert.equal(extension.pace.written,2);assert.equal(extension.pace.remaining,98);assert.equal(extension.pace.perDay,25);assert.equal(extension.expired.perDay,null);
assert.equal(extension.budget.total,17);assert.equal(extension.budget.remaining,-2);assert.equal(extension.budget.rows[0][0],'A');assert.equal(extension.budget.rows[1][1],5);
console.log('PASS: V0.6 coverage, frequencies, deadline ordering, writing pace and presentation budget.');
let frequencyChange;
const originalQuery=adv.querySelector;
adv.querySelector=selector=>selector==='#dl-frequency-col'?{addEventListener:(evt,cb)=>{if(evt==='change')frequencyChange=cb}}:originalQuery(selector);
vm.runInContext(`current='datawork';prefs.lang='fr';suiteMemory.datawork={work:dlParse('id,groupe\\n1,A\\n2,A\\n3,B\\n4,',',')};plusView.datawork='frequency';advFunctions.datawork()`,context);
assert.equal(typeof frequencyChange,'function');
frequencyChange({target:{value:'groupe'}});
assert.ok(adv.innerHTML.includes('<td>A</td><td>2</td><td>50 %</td>'),adv.innerHTML);
assert.ok(adv.innerHTML.includes('<td>B</td><td>1</td><td>25 %</td>'));
console.log('PASS: DataLab advanced-workspace change event recomputes selected-column frequencies.');
