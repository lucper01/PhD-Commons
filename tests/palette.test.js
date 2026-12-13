const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8'),rgb=h=>h.slice(1).match(/../g).map(x=>parseInt(x,16)/255);
const luminance=h=>rgb(h).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
const ratio=(a,b)=>{let [x,y]=[luminance(a),luminance(b)].sort((a,b)=>a-b);return (y+.05)/(x+.05)};
const catalog=read('catalog.js'),ids=[...catalog.matchAll(/\['([^']+)','[^']+','[^']+',\[[^\]]+\],'#[a-fA-F0-9]{6}','#[a-fA-F0-9]{6}'/g)].map(x=>x[1]);
const css=read('style.css'),child=read('integrated/commons-theme.css');let min=Infinity,checks=0;
function check(a,b,label){const val=ratio(a,b);min=Math.min(min,val);checks++;assert.ok(val>=4.5,label+' '+val.toFixed(2))}
for(const id of ['home',...ids]){
 const m=css.match(new RegExp('html\\[data-module="'+id+'"\\]\\{--accent-base:(#[0-9a-f]{6});--accent-light:(#[0-9a-f]{6});--accent-dark:(#[0-9a-f]{6});--tint-light:(#[0-9a-f]{6});--tint-dark:(#[0-9a-f]{6})'));
 assert.ok(m,id);const [,base,light,dark,tintL,tintD]=m;for(const bg of ['#ffffff','#f7f7fb',tintL])check(light,bg,id+' light');
 for(const bg of ['#141728','#202438',tintD])check(dark,bg,id+' dark');
}
for(const id of ['dilution','gant','cost','metadata','delay']){
 const m=child.match(new RegExp('html\\[data-commons="'+id+'"\\]\\{--pc-light-accent:(#[0-9a-f]{6});--pc-dark-accent:(#[0-9a-f]{6});--pc-light-tint:(#[0-9a-f]{6});--pc-dark-tint:(#[0-9a-f]{6})'));assert.ok(m,id);
 const [,light,dark,tintL,tintD]=m;for(const bg of ['#ffffff','#f7f7fb',tintL])check(light,bg,id+' embedded light');
 for(const bg of ['#171a2d','#232640',tintD])check(dark,bg,id+' embedded dark');
}
console.log('PASS:',checks,'palette foreground/background checks, minimum contrast',min.toFixed(2)+':1 (normal text target 4.5:1).');
