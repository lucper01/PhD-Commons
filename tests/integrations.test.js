const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,n),'utf8');
const dom=()=>({innerHTML:'',hidden:false,querySelector:()=>dom(),querySelectorAll:()=>[],addEventListener(){},setAttribute(){},classList:{add(){},remove(){},toggle(){}}});
const els=new Map(),document={documentElement:dom(),querySelector:s=>{if(!els.has(s))els.set(s,dom());return els.get(s)},querySelectorAll:()=>[],addEventListener(){}};
const storage={getItem:()=>null,setItem(){},removeItem(){}};
const ctx=vm.createContext({document,URLSearchParams,location:{search:''},localStorage:storage,window:{addEventListener(){}},matchMedia:()=>({matches:false,addEventListener(){}}),console,setTimeout,clearTimeout,queueMicrotask,confirm:()=>false});
for(const f of ['catalog.js','app.js','modules.js','advanced.js','suite.js','integrations.js'])vm.runInContext(read(f),ctx,{filename:f});
const result=vm.runInContext(`(()=>{let outputs=[];for(let lang of ['fr','en']){prefs.lang=lang;for(let id of Object.keys(integrationApps)){current=id;renderModule(id);if(!W().innerHTML.includes('integrated/'+id+'/index.html')||!W().innerHTML.includes('integrated-frame'))throw Error(id);outputs.push(id)}}return {moduleCount:MODULES.length,outputs,backup:validIntegratedBackup({format:'phdc-integrated-v1',records:{'phdc.integrated.cost.key':'{}'}}),invalid:validIntegratedBackup({format:'phdc-integrated-v1',records:{'costlab-original':'{}'}})}})()`,ctx);
assert.equal(result.moduleCount,34);assert.equal(result.outputs.length,10);assert.equal(result.backup,true);assert.equal(result.invalid,false);
const keys={};const native={getItem:k=>keys[k]??null,setItem:(k,v)=>keys[k]=v,removeItem:k=>delete keys[k]};const st=new Proxy(native,{ownKeys:()=>Object.keys(keys),getOwnPropertyDescriptor:(_,k)=>({enumerable:true,configurable:true,value:keys[k]} )}); // test facade with enumerable data keys
const listeners={},docRoot={dataset:{commons:'cost'},classList:{toggle(){}}},win={localStorage:st,sessionStorage:st,addEventListener:(k,fn)=>listeners[k]=fn};
const parent={},bridge=vm.createContext({window:win,document:{documentElement:docRoot},location:{origin:'https://test'},parent,matchMedia:()=>({matches:false,addEventListener(){}}),console});
vm.runInContext(read('integrated/commons-bridge.js'),bridge);win.commonsStorage.setItem('test','new');assert.equal(keys['phdc.integrated.cost.test'],'new');assert.equal(native.getItem('test'),null);let p;win.commonsApplyPrefs(x=>p=x);listeners.message({origin:'https://other',source:parent,data:{type:'phdc-prefs',prefs:{lang:'en'}}});assert.equal(p.lang,'fr');listeners.message({origin:'https://test',source:parent,data:{type:'phdc-prefs',prefs:{lang:'en',theme:'dark',highContrast:true}}});assert.equal(p.lang,'en');assert.equal(docRoot.dataset.commonsTheme,'dark');
for(const id of ['dilution','gant','cost','metadata','delay']){const html=read('integrated/'+id+'/index.html');assert.ok(html.includes('data-commons="'+id+'"'));assert.ok(html.includes('commons-theme.css'));assert.ok(html.includes('commonsApplyPrefs'));assert.ok(!/\blocalStorage\.(getItem|setItem|removeItem)\b/.test(html));if(fs.existsSync(path.join(root,'integrated',id,'sw.js'))){const sw=read('integrated/'+id+'/sw.js');assert.ok(sw.includes('phdc-integrated-'+id));assert.ok(sw.includes('k.startsWith(PREFIX)'));}}
console.log('PASS: 34 catalog entries, 10 bilingual integration routes, storage isolation, secure preference messaging, backup validation and scoped offline caches.');
const gant=read('integrated/gant/index.html');
assert.ok(gant.includes('function template(withExample=false)'));
assert.ok(gant.includes('tasks:withExample?'));
assert.ok(gant.includes('newProject(template(true))'));
for(const id of ['dilution','gant','cost','metadata'])assert.ok(read('integrated/'+id+'/index.html').includes('data-commons-language-control hidden inert'));
assert.ok(read('integrated/commons-theme.css').includes('[data-commons-language-control]{display:none!important}'));
const manifest=JSON.parse(read('manifest.webmanifest'));assert.equal(manifest.display,'standalone');assert.equal(manifest.scope,'./');assert.ok(manifest.icons.some(x=>x.sizes==='192x192'));assert.ok(manifest.icons.some(x=>x.sizes==='512x512'));
for(const i of manifest.icons){let b=fs.readFileSync(path.join(root,i.src));assert.equal(b.readUInt32BE(16),parseInt(i.sizes));assert.equal(b.readUInt32BE(20),parseInt(i.sizes))}
const sw=read('sw.js');const precache=JSON.parse(sw.match(/const ASSETS=([\s\S]*?);\nconst OPTIONAL_LIBS/)[1]);for(const a of precache){let f=a.split('?')[0];if(f==='./')continue;assert.ok(fs.existsSync(path.join(root,f)),a)}
assert.ok(sw.includes("k.startsWith(PREFIX)"));assert.ok(sw.includes("!u.href.startsWith(scope)"));assert.ok(read('index.html').includes('manifest.webmanifest'));assert.ok(read('pwa.js').includes('beforeinstallprompt'));
console.log('PASS: global language control, empty Gantt default, optional doctoral template, installation manifest, PNG icon dimensions, offline assets and scope isolation.');
const theme=read('integrated/commons-theme.css');
assert.ok(theme.includes('[data-commons-global-control] {display:none!important}'));
assert.ok(read('integrated/dilution/index.html').includes('customization-trigger-group" data-commons-global-control hidden inert'));
assert.ok(read('integrated/cost/index.html').includes('data-page="settings" data-commons-global-control hidden inert'));
assert.ok(read('integrated/cost/index.html').includes('class="commons-currency"'));
assert.ok(read('integrated/metadata/index.html').includes('data-page="settings" data-commons-global-control hidden inert'));
assert.ok(read('integrated/delay/index.html').match(/id="themeBtn"[^>]+data-commons-global-control hidden inert/));
assert.ok(gant.includes("localized('Options du diagramme','Chart options')"));
assert.ok(!gant.includes("p.uiMode=v;render()"));
assert.ok(read('violent/index.html').match(/id="customize"[^>]+data-commons-global-control hidden inert/));
assert.ok(sw.includes('phdc-shell-v0.6.3'));
console.log('PASS: centralized visual preferences, currency and chart-specific options retained, cache revision.');
