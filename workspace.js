'use strict';
// Global navigation, agenda and local backup. No secondary appearance settings.
function wsNorm(value){return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()}
function wsItems(){
  const pages=[
    ['home',L('Accueil','Home'),'home','accueil home directory catalogue'],
    ['dashboard',L('Tableau de bord','Dashboard'),'activity','agenda échéances deadlines planning dashboard'],
    ['favorites',L('Favoris','Favourites'),'star','favoris favourites favorites'],
    ['data',L('Données et sauvegardes','Data and backups'),'box','backup export restore sauvegarde restauration données confidentialité'],
    ['about',L('À propos','About'),'book','about sources limites']
  ].map(([id,title,iconName,keywords])=>({route:id,title,sub:'PhD Commons',iconName,keywords,priority:1}));
  for(const m of MODULES){
    const branch=BRANCHES.find(b=>b.id===m.branch),context=[m.name,...m.desc,...branch.name].join(' ');
    pages.push({route:m.id+'/main',title:m.name,sub:T(m.desc),iconName:m.icon,keywords:context,priority:2,id:m.id});
    if(!ADV[m.id])continue;
    const tabs=plusTabs[m.id]||[['base','Outils avancés','Advanced tools']];
    for(const [key,fr,en] of tabs)pages.push({route:m.id+'/advanced/'+key,title:L(fr,en),sub:m.name,iconName:m.icon,keywords:[m.name,fr,en].join(' '),priority:0,id:m.id});
  }
  return pages;
}
function wsSearch(query){
  const words=wsNorm(query).split(' ').filter(Boolean),items=wsItems();
  if(!words.length)return [...recent,...favs].filter((x,i,a)=>a.indexOf(x)===i).map(id=>items.find(x=>x.route===id+'/main')).filter(Boolean).concat(items.filter(x=>['dashboard','data','home','favorites'].includes(x.route))).slice(0,12);
  return items.map(x=>{const title=wsNorm(x.title),sub=wsNorm(x.sub),hay=wsNorm(x.title+' '+x.sub+' '+x.keywords);if(!words.every(w=>hay.includes(w)))return null;const rank=words.reduce((n,w)=>n+(title===w?20:title.startsWith(w)?12:title.includes(w)?8:sub.includes(w)?4:1),x.priority)+(favs.includes(x.id)?1:0);return {...x,rank}}).filter(Boolean).sort((a,b)=>b.rank-a.rank||a.title.localeCompare(b.title,prefs.lang));
}
let wsReturnFocus=null,wsHighlighted=0,wsSearchRows=[];
function wsSearchShow(){
  const d=$('#workspace-search');if(!d||d.open||$('#prefs')?.open||$('#pwa-dialog')?.open)return;
  wsReturnFocus=document.activeElement;
  d.innerHTML='<div class="dialog-head"><h2 id="ws-search-title">'+L('Accès rapide','Quick access')+'</h2><button class="iconbtn" data-ws="close-search" aria-label="'+L('Fermer','Close')+'">×</button></div><div class="searchbox ws-searchbox">'+icon('search')+'<input autocomplete="off" id="ws-query" aria-label="'+L('Chercher un outil ou un atelier','Search a tool or workspace')+'" placeholder="'+L('Ex. bootstrap, budget, GantThesis…','E.g. bootstrap, budget, GantThesis…')+'"></div><div id="ws-search-count" class="muted" role="status"></div><div id="ws-results" class="ws-results"></div><p class="ws-shortcuts muted">↑ ↓ · '+L('Naviguer','Navigate')+' · Enter · '+L('Ouvrir','Open')+' · Esc · '+L('Fermer','Close')+'</p>';
  d.showModal();wsSearchRender();$('#ws-query').focus();
  d.onclose=()=>{if(wsReturnFocus?.isConnected)wsReturnFocus.focus();wsReturnFocus=null};
}
function wsSearchRender(){
  const results=wsSearch($('#ws-query').value);
  wsSearchRows=results.slice(0,40);wsHighlighted=0;
  $('#ws-search-count').textContent=$('#ws-query').value.trim()?results.length+' '+L('résultat(s)','result(s)')+(results.length>40?' · '+L('40 affichés, précisez la recherche','40 shown, refine your search'):''):L('Reprendre ou accéder à un espace','Resume or open a workspace');
  $('#ws-results').innerHTML=wsSearchRows.map((x,i)=>'<a class="ws-result" href="#'+esc(x.route)+'" data-ws-result="'+i+'">'+icon(x.iconName,20)+'<span><strong>'+esc(x.title)+'</strong><small>'+esc(x.sub)+'</small></span><span aria-hidden="true">›</span></a>').join('')||empty();
  wsHighlight(0,false);
}
function wsHighlight(i,scroll=true){
  if(!wsSearchRows.length)return;wsHighlighted=(i+wsSearchRows.length)%wsSearchRows.length;
  $$('#ws-results [data-ws-result]').forEach((el,k)=>el.classList.toggle('selected',k===wsHighlighted));
  if(scroll)$('#ws-results [data-ws-result="'+wsHighlighted+'"]')?.scrollIntoView({block:'nearest'});
}
function wsRoute(route){
  $('#workspace-search')?.close();const hash='#'+route;
  if(location.hash===hash){render();$('#main').focus({preventScroll:true})}else location.hash=hash;
}
function wsTimeline(stores,today){
  const list=[];
  function add(id,rows,field,include,kind){
    for(const r of rows||[]){const days=sDays(today,r[field]);if(include(r)&&days!==null&&String(r.title||'').trim())list.push({id,title:r.title,day:r[field],days,kind})}
  }
  add('pilot',stores.pilot,'end',r=>r.status!=='done','milestone');
  add('next',stores.next,'deadline',r=>['watch','prepare'].includes(r.status),'application');
  add('pass',stores.pass,'date',r=>r.status==='planned','training');
  add('teach',stores.teach,'day',r=>r.status!=='done','teaching');
  if(stores.article?.deadline)add('article',[stores.article],'deadline',()=>true,'manuscript');
  return list.sort((a,b)=>a.days-b.days||String(a.title).localeCompare(String(b.title)));
}
let wsHorizon='30';
function wsDashboard(){
  const rows=wsTimeline({pilot:data('pilot'),next:data('next'),pass:data('pass'),teach:data('teach'),article:data('article',{})},sLocalDay()),filtered=rows.filter(r=>wsHorizon==='late'?r.days<0:wsHorizon==='all'?true:r.days>=0&&r.days<=Number(wsHorizon)),kinds={milestone:L('Jalon','Milestone'),application:L('Candidature','Application'),training:L('Formation','Training'),teaching:L('Enseignement','Teaching'),manuscript:L('Date cible du manuscrit','Manuscript target')};
  const cards=[...favs,...recent].filter((id,i,a)=>a.indexOf(id)===i).map(id=>MODULES.find(m=>m.id===id)).filter(Boolean).slice(0,8);
  return '<section class="ws-dashboard-head"><div><h1>'+L('Mon tableau de bord','My dashboard')+'</h1><p class="muted">'+L('Échéances et accès à vos espaces de travail.','Deadlines and access to your workspaces.')+'</p></div><button class="btn primary" data-ws="search">'+icon('search')+' '+L('Ouvrir un outil','Open a tool')+'</button></section>'+
    '<div class="ws-metrics">'+[[rows.filter(r=>r.days<0).length,L('Dates dépassées','Past dates'),'late'],[rows.filter(r=>r.days>=0&&r.days<=7).length,L('7 prochains jours','Next 7 days'),'7'],[rows.filter(r=>r.days>=0&&r.days<=30).length,L('30 prochains jours','Next 30 days'),'30'],[rows.length,L('Toutes les dates','All dates'),'all']].map(([n,label,k])=>'<button type="button" class="ws-metric" data-ws-horizon="'+k+'" aria-pressed="'+(k===wsHorizon)+'"><strong>'+n+'</strong><span>'+label+'</span></button>').join('')+'</div>'+
    panel(L('Agenda de travail','Work agenda'),'<div class="toolbar">'+field(L('Période','Period'),sel('ws-horizon',[['late',L('Dépassées','Past')],['7',L('7 prochains jours','Next 7 days')],['30',L('30 prochains jours','Next 30 days')],['all',L('Toutes les dates','All dates')]],wsHorizon))+ '<button class="btn" data-ws="agenda-export">'+L('Exporter CSV','Export CSV')+'</button></div>'+ (filtered.length?'<div class="ws-agenda">'+filtered.slice(0,250).map(r=>'<a class="ws-agenda-row" href="#'+r.id+'/main"><span class="ws-day '+(r.days<0?'ws-overdue':'')+'">'+esc(r.day)+'<small>'+esc(sDeadlineLabel(r.days))+'</small></span><span><strong>'+esc(r.title)+'</strong><small>'+esc(kinds[r.kind])+' · '+esc(MODULES.find(m=>m.id===r.id).name)+'</small></span><span class="ws-days">'+(r.days>0?'+':'')+r.days+' '+L('j','d')+'</span></a>').join('')+'</div>':note(L('Aucune échéance enregistrée pour cette période.','No saved dates in this period.')))+(filtered.length>250?note(L('250 dates affichées. L’export contient toute la sélection.','250 dates shown. The export contains the entire selection.')):'')+'<p class="muted">'+L('Dates issues des registres locaux : ThèsePilot, ArticleLab, PhDNext, PhDPass et TeachLab. Une date dépassée ne prouve pas qu’une tâche est inachevée.','Dates from local registers: ThèsePilot, ArticleLab, PhDNext, PhDPass and TeachLab. A past date does not prove a task is incomplete.')+'</p>')+
    panel(L('Reprendre mes outils','Continue my tools'),cards.length?'<div class="tiles">'+cards.map(tile).join('')+'</div>':'<a class="btn" href="#directory">'+L('Explorer les outils','Explore tools')+'</a>');
}
function wsPlain(o){return o!==null&&typeof o==='object'&&!Array.isArray(o)}
function wsValidPrefs(p){return wsPlain(p)&&Object.keys(p).length===Object.keys(defaults).length&&Object.keys(defaults).every(k=>Object.hasOwn(p,k)&&(k==='lang'?['fr','en'].includes(p[k]):k==='theme'?['light','dark','system'].includes(p[k]):typeof p[k]==='boolean'))}
function wsValidList(list){return Array.isArray(list)&&list.length<=MODULES.length&&new Set(list).size===list.length&&list.every(id=>MODULES.some(m=>m.id===id))}
function wsValidBackup(v){
  return wsPlain(v)&&v.format==='phdc-commons-v1'&&wsPlain(v.native)&&Object.keys(v.native).length<=100&&Object.entries(v.native).every(([k,x])=>/^phdc\.data\.(?:adv_)?[a-z]+$/.test(k)&&validBackup(k.split('.').pop(),x))&&validIntegratedBackup({format:'phdc-integrated-v1',records:v.integrated})&&wsValidPrefs(v.preferences)&&wsValidList(v.favorites)&&wsValidList(v.recent)&&v.recent.length<=8;
}
function wsBuildBackup(storage=localStorage){
  const native={},integrated={};
  for(const k of Object.keys(storage)){if(k.startsWith('phdc.data.'))native[k]=JSON.parse(storage.getItem(k));else if(k.startsWith('phdc.integrated.'))integrated[k]=storage.getItem(k)}
  const v={format:'phdc-commons-v1',created:new Date().toISOString(),native,integrated,preferences:Object.fromEntries(Object.keys(defaults).map(k=>[k,prefs[k]])),favorites:[...favs],recent:[...recent]};
  if(!wsValidBackup(v))throw Error('format');return v;
}
function wsBackupWrites(v,settings){
  if(!wsValidBackup(v))throw Error('format');
  const writes=[...Object.entries(v.native).map(([k,x])=>[k,JSON.stringify(x)]),...Object.entries(v.integrated)];
  if(settings)writes.push(['phdc.preferences',JSON.stringify(v.preferences)],['phdc.favorites',JSON.stringify(v.favorites)],['phdc.recent',JSON.stringify(v.recent)]);
  return writes;
}
function wsCommitBackup(storage,writes){
  const old=writes.map(([k])=>[k,storage.getItem(k)]),changed=[];
  try{for(let i=0;i<writes.length;i++){storage.setItem(...writes[i]);changed.push(i)}}catch(e){let rolledBack=true;for(const i of changed.reverse()){try{const [k,v]=old[i];if(v===null)storage.removeItem(k);else storage.setItem(k,v)}catch{rolledBack=false}}throw Error(rolledBack?'storage':'rollback')}
}
let wsPendingBackup=null;
function wsBackupPanel(){
  wsPendingBackup=null;return panel(L('Sauvegarde complète de Commons','Complete Commons backup'),note(L('Fichier JSON local : données enregistrées des outils natifs et des cinq applications intégrées, favoris, préférences et historique récent. Les données de session, les fichiers non enregistrés et les dépôts autonomes sont exclus. Le fichier n’est pas chiffré.','Local JSON file: saved native and five integrated tool records, favourites, preferences and recent history. Session data, unsaved files and independent repositories are excluded. The file is not encrypted.'))+actions('<button class="btn primary" data-ws="backup-export">'+L('Exporter la sauvegarde complète','Export complete backup')+'</button><label class="btn">'+L('Choisir un fichier à restaurer','Choose a file to restore')+'<input type="file" id="ws-restore-file" accept=".json,application/json" aria-label="'+L('Sauvegarde JSON','JSON backup')+'"></label>')+'<div id="ws-backup-preview" aria-live="polite"></div>');
}
async function wsPreviewBackup(input){
  const f=input.files?.[0],preview=$('#ws-backup-preview');wsPendingBackup=null;if(!preview)return;preview.innerHTML='';if(!f)return;
  try{if(f.size>10000000)throw Error('size');const v=JSON.parse(await f.text());if(!wsValidBackup(v))throw Error('format');if(!preview.isConnected||input.files?.[0]!==f)return;wsPendingBackup=v;
    const native=Object.keys(v.native),integrated=Object.keys(v.integrated),ids=new Set([...native.map(k=>k.split('.').pop().replace(/^adv_/,'')),...integrated.map(k=>k.split('.')[2])]),overwritten=[...native,...integrated].filter(k=>localStorage.getItem(k)!==null).length;
    preview.innerHTML='<h3>'+L('Aperçu de la restauration','Restore preview')+'</h3>'+kv([sSummary(native.length,'Registres natifs','Native records'),sSummary(integrated.length,'Clés intégrées','Integrated keys'),sSummary(overwritten,'Clés déjà présentes','Existing keys')])+'<p>'+esc([...ids].map(id=>MODULES.find(m=>m.id===id)?.name||id).join(', ')||L('Aucune donnée d’outil','No tool data'))+'</p><label class="ws-check"><input type="checkbox" id="ws-restore-settings" checked>'+L('Restaurer aussi les préférences, favoris et accès récents','Also restore preferences, favourites and recent tools')+'</label>'+note(L('Seules les clés présentes dans le fichier seront remplacées. Les autres données enregistrées restent intactes. Les ateliers en mémoire seront réinitialisés.','Only keys present in the file will be replaced. Other saved records remain unchanged. In-memory workspaces will be reset.'))+actions('<button class="btn primary" data-ws="backup-restore">'+L('Restaurer après confirmation','Restore after confirmation')+'</button><button class="btn" data-ws="backup-cancel">'+L('Annuler','Cancel')+'</button>');
  }catch{if(preview.isConnected)preview.innerHTML=note(L('Sauvegarde incompatible, invalide ou supérieure à 10 Mo.','Incompatible or invalid backup, or larger than 10 MB.'),'warning')}finally{if(input.files?.[0]===f)input.value=''}
}
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();wsSearchShow();return}
  if(!$('#workspace-search')?.open)return;
  if(e.target.id==='ws-query'){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();wsHighlight(wsHighlighted+(e.key==='ArrowDown'?1:-1))}else if(e.key==='Enter'&&wsSearchRows[wsHighlighted]){e.preventDefault();wsRoute(wsSearchRows[wsHighlighted].route)}}
});
document.addEventListener('input',e=>{if(e.target.id==='ws-query')wsSearchRender()});
document.addEventListener('change',e=>{if(e.target.name==='ws-horizon'){wsHorizon=e.target.value;$('#main').innerHTML=wsDashboard()}if(e.target.id==='ws-restore-file')wsPreviewBackup(e.target)});
document.addEventListener('click',e=>{
  const result=e.target.closest?.('[data-ws-result]');if(result){e.preventDefault();wsRoute(wsSearchRows[Number(result.dataset.wsResult)].route);return}
  const h=e.target.closest?.('[data-ws-horizon]');if(h){wsHorizon=h.dataset.wsHorizon;$('#main').innerHTML=wsDashboard();$('#main').querySelector('[data-ws-horizon="'+wsHorizon+'"]')?.focus();return}
  const b=e.target.closest?.('[data-ws]');if(!b)return;
  switch(b.dataset.ws){
    case 'search':wsSearchShow();break;
    case 'close-search':$('#workspace-search').close();break;
    case 'agenda-export':{const rows=wsTimeline({pilot:data('pilot'),next:data('next'),pass:data('pass'),teach:data('teach'),article:data('article',{})},sLocalDay()).filter(r=>wsHorizon==='late'?r.days<0:wsHorizon==='all'?true:r.days>=0&&r.days<=Number(wsHorizon));csvDownload('phd-commons-agenda',['module','title','date','days','kind'],rows.map(r=>[r.id,r.title,r.day,r.days,r.kind]));break}
    case 'backup-export':try{let content=JSON.stringify(wsBuildBackup(),null,2);if(new Blob([content]).size>10000000)throw Error('size');download('phd-commons-complete-'+sLocalDay()+'.json',content,'application/json')}catch{toast(L('Export complet impossible : données incompatibles ou plus de 10 Mo. Utilisez les exports séparés.','Complete export unavailable: incompatible data or more than 10 MB. Use separate exports.'))}break;
    case 'backup-cancel':wsPendingBackup=null;$('#ws-backup-preview').innerHTML='';break;
    case 'backup-restore':{const v=wsPendingBackup,settings=$('#ws-restore-settings')?.checked;if(!v||!confirm(L('Remplacer les données correspondantes ? Les ateliers en mémoire seront réinitialisés.','Replace matching data? In-memory workspaces will be reset.')))return;try{wsCommitBackup(localStorage,wsBackupWrites(v,settings));if(settings){prefs={...v.preferences};favs=[...v.favorites];recent=[...v.recent]}memory={};clearAdvancedMemory();wsPendingBackup=null;applyPrefs();refresh();toast(L('Sauvegarde restaurée.','Backup restored.'))}catch(e){toast(e.message==='rollback'?L('Restauration interrompue ; vérifiez vos données, la récupération n’a pas pu être garantie.','Restore interrupted; review your data, recovery could not be guaranteed.'):L('Sauvegarde non restaurée : stockage indisponible.','Backup not restored: storage unavailable.'))}break}
  }
});
