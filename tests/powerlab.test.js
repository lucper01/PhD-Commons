const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
const stub=()=>({innerHTML:'',innerText:'',hidden:false,value:'',querySelector:()=>stub(),querySelectorAll:()=>[],addEventListener(){},setAttribute(){},classList:{add(){},remove(){},toggle(){}}});
const main=stub(),adv=stub(),els=new Map([['#main',main],['#advanced-work',adv],['#work',stub()]]);
const document={querySelector:s=>{if(!els.has(s))els.set(s,stub());return els.get(s)},querySelectorAll:()=>[],addEventListener(){}};
const localStorage={getItem:()=>null,setItem(){},removeItem(){}};
const context=vm.createContext({document,localStorage,window:{addEventListener(){}},matchMedia:()=>({matches:false,addEventListener(){}}),console,setTimeout,clearTimeout,queueMicrotask,confirm:()=>false});
for(const f of ['catalog.js','app.js','modules.js','advanced.js','suite.js'])vm.runInContext(read(f),context,{filename:f});
const run=x=>vm.runInContext(x,context);
const result=run(`(()=>{
const cfg=(type,more={})=>({...plDefaults,type,...more});
const refs=[
 ['independent',28,.5,{ratio:1.5},.5241309981363178],
 ['anova',30,.25,{groups:3},.5396133415765976],
 ['rm',30,.25,{measures:3,rho:.5},.8414051380799844],
 ['chi',100,.3,{df:4},.6634860717513963],
 ['regression',80,.15,{predictors:3},.8190542479154891],
 ['correlation',40,.3,{},.4692812386297202],
 ['proportions',50,.3,{ratio:1.5},.3758562844732209]
 ];
const checks=refs.map(([type,n,d,c,expected])=>({type,p:plPower(cfg(type,c),n,d),expected}));
const plans=plTests.map(([type])=>{const v=cfg(type,{d:type==='correlation'?'.3':type==='regression'?'.15':type==='anova'||type==='rm'?'.25':'.5'}),d=+v.d,s=plFindN(v,d,.8),prior=s.n>plMinN(v)?plPower(v,s.n-1,d):0,sensitivity=plFindEffect(v,s.n,.8);return {type,n:s.n,p:s.power,prior,sensitivity:sensitivity.d,requested:d,expected:plPower(v,s.n,sensitivity.d)}});
const effectChecks=[
 plEffect(cfg('independent',{source:'raw',diff:5,sd:10})),
 plEffect(cfg('paired',{source:'pairedSD',diff:5,sd1:10,sd2:10,rho:.5})),
 plEffect(cfg('anova',{source:'raw',eta:.2})),
 plEffect(cfg('rm',{source:'raw',meansSD:2.5,sd:10})),
 plEffect(cfg('regression',{source:'raw',r2:.2})),
 plEffect(cfg('chi',{source:'raw',df:4,dimension:2,cramer:.3})),
 plEffect(cfg('proportions',{source:'raw',p1:.5,p2:.75}))
 ];
const cases=[];
for(const lang of ['fr','en']){prefs.lang=lang;for(const [type] of plTests){for(const [mode] of plModes){const v=cfg(type,{mode,d:type==='correlation'?'.3':'.5',n:'40'});suiteMemory.power={input:v};powerMain();let html=W().innerHTML;if(!html.includes('power-form')||html.includes('callout warning'))throw Error('Failed '+lang+' '+type+' '+mode);const fields=plFieldsFor(v);if((mode==='sample')===fields.some(x=>x.k==='n'))throw Error('N field for '+mode);if((mode==='sensitivity')===fields.some(x=>x.k==='d'))throw Error('effect field for '+mode);cases.push(lang+'/'+type+'/'+mode)}}}
const rawCases=[];for(const [type,opts] of Object.entries(plRawOptions)){for(const [source] of opts){const v=cfg(type,{mode:'sample',source});const result=plSafe(v);if(!result.ok)throw Error('raw '+type+' '+source);rawCases.push(type+'/'+source)}}
return {checks,plans,effectChecks,cases,rawCases,pairedEquivalence:[plPower(cfg('rm',{measures:2,rho:.5}),34,.25),powerT(34,.5,.05,'paired','two')],counts:plCounts(cfg('independent',{ratio:1.5}),10),sampleHtml:plResult(cfg('independent',{d:.5,drop:10})),nullP:plPower(cfg('anova'),30,0),minInvalid:plSafe(cfg('rm',{rho:-.9})).ok,invalidEffect:plSafe(cfg('paired',{source:'raw',sd:0})).ok}
})()`);
for(const check of result.checks) assert.ok(Math.abs(check.p-check.expected)<3e-6,JSON.stringify(check));
for(const p of result.plans){assert.ok(p.p>=.8&&p.prior<.8,JSON.stringify(p));assert.ok(p.sensitivity<=p.requested+1e-8&&Math.abs(p.expected-.8)<1e-7,JSON.stringify(p))}
const expectedEffects=[.5,.5,.5,.25,.25,.3*Math.sqrt(2),Math.PI/6];result.effectChecks.forEach((v,i)=>assert.ok(Math.abs(v-expectedEffects[i])<1e-10));
assert.ok(Math.abs(result.pairedEquivalence[0]-result.pairedEquivalence[1])<3e-6);
assert.ok(Math.abs(result.nullP-.05)<1e-7);assert.equal(result.minInvalid,false);assert.equal(result.invalidEffect,false);
assert.deepEqual([...result.counts],[10,15]);assert.ok(result.sampleHtml.includes('128')&&result.sampleHtml.includes('144'));
assert.equal(result.cases.length,54);console.log('PASS: seven SciPy reference powers, 9 inverse sample-size and sensitivity tests, effect conversions, 54 bilingual renders, '+result.rawCases.length+' direct/raw inputs, attrition and rejection of invalid parameters.');
console.log(JSON.stringify(result.plans));
