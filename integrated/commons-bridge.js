/* PhD Commons embedded-app bridge, isolated storage and shared preferences. */
(() => {
  'use strict';
  const root=document.documentElement;
  const id=root.dataset.commons;
  const prefix='phdc.integrated.'+id+'.';
  const makeStorage=native=>({
    getItem:key=>native.getItem(prefix+String(key)),
    setItem:(key,value)=>native.setItem(prefix+String(key),String(value)),
    removeItem:key=>native.removeItem(prefix+String(key)),
    key:i=>Object.keys(native).filter(k=>k.startsWith(prefix))[i]?.slice(prefix.length)??null,
    get length(){return Object.keys(native).filter(k=>k.startsWith(prefix)).length},
    clear(){Object.keys(native).filter(k=>k.startsWith(prefix)).forEach(k=>native.removeItem(k))}
  });
  window.commonsStorage=makeStorage(window.localStorage);
  window.commonsSessionStorage=makeStorage(window.sessionStorage);
  const defaults={lang:'fr',theme:'system',largeText:false,highContrast:false,dyslexia:false,reduceMotion:false,hideDocumentPreviews:false};
  const media=matchMedia('(prefers-color-scheme: dark)');
  const read=()=>{try{return JSON.parse(window.localStorage.getItem('phdc.preferences'))||{}}catch{return {}}};
  let saved={...defaults,...read()},callbacks=[],last='';
  function apply(value={},force=false){
    saved={...defaults,...value};const dark=saved.theme==='dark'||saved.theme==='system'&&media.matches;
    const p={...saved,lang:saved.lang==='en'?'en':'fr',resolvedTheme:dark?'dark':'light'};
    const key=JSON.stringify(p);root.lang=p.lang;root.dataset.commonsLang=p.lang;root.dataset.commonsTheme=p.resolvedTheme;
    root.classList.toggle('commons-large',!!p.largeText);root.classList.toggle('commons-contrast',!!p.highContrast);root.classList.toggle('commons-dyslexia',!!p.dyslexia);root.classList.toggle('commons-reduce',!!p.reduceMotion);root.classList.toggle('commons-hide-preview',!!p.hideDocumentPreviews);
    if(force||key!==last){last=key;callbacks.forEach(fn=>{try{fn(p)}catch(err){console.error('Commons preference bridge',id,err)}})}
    return p;
  }
  window.commonsApplyPrefs=fn=>{callbacks.push(fn);fn(apply(saved));};
  window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===parent&&e.data?.type==='phdc-prefs')apply(e.data.prefs)});
  window.addEventListener('storage',e=>{if(e.key==='phdc.preferences')apply(read())});
  media.addEventListener('change',()=>apply(saved));
  apply(saved);
})();
