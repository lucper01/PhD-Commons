"use strict";
const en = {
 skip:"Skip to content",brandSubtitle:"The doctoral violence awareness scale",navLabel:"Main navigation",navScale:"Awareness scale",navHelp:"Resources",customize:"Personalization",close:"Close personalization",language:"Language",appearance:"Appearance",light:"Light",dark:"Dark",system:"System",accessibility:"Accessibility",
 largeText:"Larger text",largeTextHelp:"Increase the text size.",highContrast:"High contrast",highContrastHelp:"Strengthen the contrast between text and backgrounds.",dyslexia:"Dyslexia-friendly reading",dyslexiaHelp:"Simpler typeface, increased line and word spacing.",reduceMotion:"Reduce motion",reduceMotionHelp:"Disable transitions and animated scrolling.",enableAll:"Select all",resetAll:"Clear all",saved:"Your preferences are stored only on this device.",
 eyebrow:"DOCTORAL STUDIES · WORKING CONDITIONS",title:"The PhD violence awareness scale.",lead:"Identify behaviours, recognize boundaries and find support.",explore:"Explore the situations",help:"Find support",visualTitle:"THE LEVELS",level1:"Respectful environment",level2:"Be alert",level3:"Warning signs",level4:"Violence and danger",visualFoot:"A qualitative guide, not a score.",context:"UNDERSTAND",introTitle:"A PhD in a respectful environment",introText:"The supervisory relationship involves an institutional power imbalance. Scientific rigour does not require humiliation, coercion or violations of integrity. This awareness tool helps put words to situations you have experienced or witnessed.",note:"Awareness prototype, not psychometrically validated. The levels are indicative guidelines, not a diagnosis or a legal classification.",step1:"02 / IDENTIFY",scaleTitle:"The situations",print:"Print / PDF",filter:"Topic",allThemes:"All topics",step2:"03 / FIND SUPPORT",helpTitle:"Who can you turn to?",resource1Title:"Doctoral school",resource1:"Individual monitoring committee, doctoral school management or a contact person independent of your supervisors.",resource2Title:"Institution and employer",resource2:"Reporting service, occupational health service, preventive medicine service, staff representatives or trade union.",resource3Title:"External support",resource3:"Specialist organizations, healthcare professionals or victim support services. If there is immediate danger, prioritize getting to safety and contacting emergency services.",supportNote:"You do not need to wait for a situation to get worse before talking about it. Choose someone you trust and find out how confidentiality is handled.",footer:"Working version 0.5 · No personal data collected.",backTop:"Back to top ↑"
};
Object.assign(en, {navTest:"Take the test",testKicker:"01 / SELF-ASSESSMENT · PRIVATE",testTitle:"Reflect on my situation",testCount:"15 questions · No account",officialTitle:"Official resources in France",officialMap:"Reporting services in higher education",officialVictim:"Victim support: 116 006",officialEmergency:"Emergency: police 17 / 112"});
const fr = {};
document.querySelectorAll("[data-i18n]").forEach(el => {fr[el.dataset.i18n] = el.textContent;});
document.querySelectorAll("[data-i18n-aria]").forEach(el => {if(!fr[el.dataset.i18nAria])fr[el.dataset.i18nAria]=el.getAttribute("aria-label");});
const topics = {
 supervision:["Encadrement","Supervision"], communication:["Communication","Communication"], time:["Temps de travail","Working hours"], recognition:["Reconnaissance","Recognition"], autonomy:["Autonomie","Autonomy"], integrity:["Intégrité","Integrity"]
};
const levels = [
 {id:1,advice:["Des relations de travail compatibles avec le développement de l’autonomie.","Working relationships that support the development of autonomy."],items:[
 ["supervision","Les attentes, les objectifs et les modalités de suivi sont explicités et discutés.","Expectations, objectives and supervision arrangements are clarified and discussed."],
 ["communication","Les critiques portent sur le travail scientifique, sans dévalorisation de la personne.","Criticism focuses on scientific work without belittling the person."],
 ["time","Les temps de repos et les absences sont respectés.","Rest periods and absences are respected."],
 ["recognition","Les contributions scientifiques sont reconnues et les désaccords peuvent être discutés.","Scientific contributions are acknowledged and disagreements can be discussed."],
 ["autonomy","Tu peux poser des questions et solliciter un avis extérieur sans crainte de représailles.","You can ask questions and seek outside advice without fear of retaliation."]]},
 {id:2,advice:["Des dysfonctionnements à identifier et à discuter, selon le contexte et leur répétition.","Problems to identify and discuss, taking their context and recurrence into account."],items:[
 ["supervision","Les objectifs changent fréquemment sans explication ni réévaluation de la charge.","Objectives frequently change without explanation or reassessment of the workload."],
 ["communication","Les demandes restent régulièrement sans réponse et le suivi est imprévisible.","Requests regularly go unanswered and supervision is unpredictable."],
 ["time","Des sollicitations hors horaires deviennent habituelles, sans urgence identifiée.","Out-of-hours requests become routine without any identified urgency."],
 ["recognition","Les règles relatives aux signatures de publications restent floues.","Rules regarding publication authorship remain unclear."],
 ["autonomy","Il devient difficile d’exprimer un désaccord ou de fixer une limite.","It becomes difficult to express disagreement or set boundaries."]]},
 {id:3,advice:["Des comportements préoccupants. Il peut être utile de solliciter un appui indépendant.","Concerning behaviours. Seeking independent support may be helpful."],items:[
 ["supervision","Le renouvellement du financement ou l’avenir de la thèse est utilisé comme moyen de pression.","Funding renewal or the future of your PhD is used as leverage."],
 ["communication","Tu subis des humiliations, des cris ou des remarques dénigrantes.","You are subjected to humiliation, shouting or disparaging remarks."],
 ["time","On exige une disponibilité permanente ou on te culpabilise lorsque tu prends du repos.","You are expected to be constantly available or made to feel guilty for taking time off."],
 ["recognition","Tes contributions sont écartées ou appropriées sans discussion.","Your contributions are dismissed or appropriated without discussion."],
 ["autonomy","On cherche à t’isoler de tes collègues ou à t’empêcher de solliciter un avis extérieur.","Someone tries to isolate you from colleagues or prevent you from seeking outside advice."]]},
 {id:4,advice:["Des situations graves qui justifient un soutien et, si nécessaire, une mise en sécurité.","Serious situations that warrant support and, where necessary, getting to safety."],items:[
 ["communication","Tu subis des menaces, insultes discriminatoires ou intimidations.","You are subjected to threats, discriminatory insults or intimidation."],
 ["integrity","Tu subis des gestes sexuels non consentis, du chantage sexuel ou des agressions physiques.","You experience non-consensual sexual contact, sexual coercion or physical assault."],
 ["integrity","On te contraint à falsifier, dissimuler ou fabriquer des données scientifiques.","You are coerced into falsifying, concealing or fabricating scientific data."],
 ["autonomy","Des représailles sont exercées après un refus, un signalement ou une demande d’aide.","Retaliation occurs after a refusal, a report or a request for help."],
 ["time","Des contraintes sont imposées malgré un danger manifeste pour ta santé ou ta sécurité.","Demands are imposed despite an obvious risk to your health or safety."]]}
];
const key="violenthese-preferences-v1";
const defaults={lang:"fr",theme:"light",largeText:false,highContrast:false,dyslexia:false,reduceMotion:false};
const optionKeys=["largeText","highContrast","dyslexia","reduceMotion"];
function load(){
 try{
  const saved=JSON.parse(localStorage.getItem(key))||{};
  return {lang:saved.lang==="en"?"en":"fr",theme:["light","dark","system"].includes(saved.theme)?saved.theme:"light",...Object.fromEntries(optionKeys.map(k=>[k,saved[k]===true]))};
 }catch{return {...defaults};}
}
const prefs=load();
const t=k=>(prefs.lang==="en"?en:fr)[k]||fr[k]||k;
const darkMedia=window.matchMedia("(prefers-color-scheme: dark)");
const root=document.documentElement;
const filter=document.querySelector("#theme");
const dialog=document.querySelector("#preferences");
const trigger=document.querySelector("#customize");
function save(){try{localStorage.setItem(key,JSON.stringify(prefs));}catch{/* The page remains usable if storage is unavailable. */}}
function appearance(){
 root.dataset.theme=prefs.theme==="system"?(darkMedia.matches?"dark":"light"):prefs.theme;
 root.dataset.largeText=String(prefs.largeText);root.dataset.contrast=String(prefs.highContrast);root.dataset.dyslexia=String(prefs.dyslexia);root.dataset.motion=String(prefs.reduceMotion);
 document.querySelectorAll("[data-theme]").forEach(el=>{if(el.tagName==="BUTTON")el.setAttribute("aria-pressed",String(el.dataset.theme===prefs.theme));});
 document.querySelectorAll("[data-option]").forEach(el=>{el.checked=prefs[el.dataset.option];});
 document.querySelector('meta[name="theme-color"]').content=root.dataset.theme==="dark"?"#101f21":"#075b63";
}
function node(tag,cls,content){const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el;}
function render(){
 const idx=prefs.lang==="en"?1:0;
 const host=document.querySelector("#levels");host.replaceChildren();
 let count=0;
 for(const level of levels){
  const items=level.items.filter(i=>!filter.value||i[0]===filter.value);
  if(!items.length)continue;
  count+=items.length;
  const article=node("article","level");article.dataset.level=String(level.id);
  const title=node("h3","",t("level"+level.id));title.id="level-title-"+level.id;article.setAttribute("aria-labelledby",title.id);
  const head=node("div","level-header");const numeral=node("span","level-num",String(level.id).padStart(2,"0"));numeral.setAttribute("aria-hidden","true");head.append(numeral,title,node("p","",level.advice[idx]));
  const list=node("ul","level-list");
  for(const item of items){const li=node("li","scenario"),marker=node("span","scenario-marker"),body=node("div");marker.setAttribute("aria-hidden","true");body.append(node("span","tag",topics[item[0]][idx]),node("div","scenario-text",item[idx+1]));li.append(marker,body);list.append(li);}
  article.append(head,list);host.append(article);
 }
 document.querySelector("#results").textContent=prefs.lang==="en"?count+" "+(count===1?"situation":"situations"):count+" "+(count===1?"situation":"situations");
}
function language(){
 root.lang=prefs.lang;
 document.title=prefs.lang==="en"?"ViolenThese | PhD violence awareness scale":"ViolenThese | Le violentomètre de la thèse";
 document.querySelector('meta[name="description"]').content=prefs.lang==="en"?"An awareness tool for violence and problematic working relationships during a PhD.":"Un outil de sensibilisation aux violences et aux relations de travail problématiques pendant le doctorat.";
 document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n);});
 document.querySelectorAll("[data-i18n-aria]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.i18nAria)));
 document.querySelectorAll("[data-lang]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.lang===prefs.lang)));
 const selected=filter.value;filter.replaceChildren(new Option(t("allThemes"),""));
 const idx=prefs.lang==="en"?1:0;
 Object.keys(topics).sort((a,b)=>topics[a][idx].localeCompare(topics[b][idx],prefs.lang)).forEach(k=>filter.add(new Option(topics[k][idx],k)));
 filter.value=selected;render();renderTest(false);
}
trigger.addEventListener("click",()=>{dialog.showModal();trigger.setAttribute("aria-expanded","true");document.querySelector("#close-pref").focus();});
document.querySelector("#close-pref").addEventListener("click",()=>dialog.close());
dialog.addEventListener("close",()=>{trigger.setAttribute("aria-expanded","false");trigger.focus();});
dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
document.querySelectorAll("[data-lang]").forEach(el=>el.addEventListener("click",()=>{prefs.lang=el.dataset.lang;language();save();}));
document.querySelectorAll("button[data-theme]").forEach(el=>el.addEventListener("click",()=>{prefs.theme=el.dataset.theme;appearance();save();}));
document.querySelectorAll("[data-option]").forEach(el=>el.addEventListener("change",()=>{prefs[el.dataset.option]=el.checked;appearance();save();}));
document.querySelector("#enable-all").addEventListener("click",()=>{optionKeys.forEach(k=>prefs[k]=true);appearance();save();});
document.querySelector("#reset-all").addEventListener("click",()=>{optionKeys.forEach(k=>prefs[k]=false);appearance();save();});
darkMedia.addEventListener?.("change",()=>{if(prefs.theme==="system")appearance();});
filter.addEventListener("change",render);
document.querySelector("#print").addEventListener("click",()=>window.print());

// V0.3: answers live only in memory and are never transmitted or persisted.
const questions = levels.filter(l=>l.id>1).flatMap(l=>l.items.map(item=>({level:l.id,topic:item[0],text:[item[1],item[2]]})));
const test = {mode:"intro",index:0,answers:Array(questions.length).fill(null)};
const testText = {
 fr:{
   headline:"Où en es-tu dans ta thèse ?",intro:"Repère les situations de vigilance, d’alerte et de violence que tu as vécues ou que tu vis actuellement. Réponds à ton rythme, en fonction de ta propre expérience.",privacy:"Ce test ne recueille aucune identité. Tes réponses restent dans cette page et sont effacées si tu la recharges ou recommences. Il ne s’agit pas d’une échelle validée.",start:"Commencer le test",question:"Question",of:"sur",prompt:"Cette situation correspond-elle à ton expérience ?",yes:"Oui",no:"Non",unsure:"Je ne sais pas",skip:"Je préfère ne pas répondre",back:"Précédent",next:"Suivant",finish:"Voir mon résultat",restart:"Recommencer",goBack:"Revoir mes réponses",result:"TON RÉSULTAT INDICATIF",support:"Démarches possibles",reasons:"Situations signalées ou incertaines",noFlag:"Aucun signal identifié dans tes réponses",noFlagDesc:"Tu n’as pas déclaré de situation préoccupante parmi celles proposées. Cela ne garantit pas que ton environnement soit exempt de difficultés. Tu peux demander conseil à tout moment.",unknown:"Des situations restent à clarifier",unknownDesc:"Tu n’as pas confirmé de situation préoccupante, mais certaines réponses sont incertaines ou non renseignées. Il n’est pas nécessaire d’être certain de ce que tu vis pour en parler.",vigilance:"Points de vigilance",vigilanceDesc:"Tu as indiqué au moins une difficulté parmi les situations de vigilance. Ces éléments peuvent être discutés avec une personne de confiance ou un interlocuteur indépendant.",alert:"Signaux d’alerte",alertDesc:"Tu as signalé au moins une situation préoccupante. Il peut être utile de rechercher un soutien indépendant et de réfléchir aux options qui te conviennent, sans te sentir obligé d’affronter la personne concernée.",serious:"Situations graves signalées",seriousDesc:"Tu as indiqué au moins une situation de niveau 4. Un soutien indépendant peut être particulièrement important. Si tu es en danger immédiat, privilégie ta sécurité et les secours.",uncertainSerious:"Certaines situations potentiellement graves restent incertaines ou sans réponse. Elles ne sont pas considérées comme confirmées ; tu peux néanmoins demander un avis ou une aide.",limitations:"Ce résultat dépend uniquement de tes réponses et ne constitue ni une évaluation clinique, ni une qualification juridique. Aucun niveau n’est une condition préalable pour demander de l’aide.",confirmed:"Oui",uncertain:"Incertain",notAnswered:"Question non renseignée",urgent:"En cas de danger immédiat, éloigne-toi si possible et contacte les secours locaux. En France : 17 ou 112.",urgentLink:"Informations officielles sur les urgences",talkTitle:"En parler à une personne de confiance",talk:"Un collègue, un membre de ton comité de suivi individuel ou une personne indépendante de l’encadrement peut t’aider à clarifier la situation.",schoolTitle:"Solliciter un interlocuteur doctoral indépendant",school:"Contacte ton école doctorale, ton comité de suivi individuel ou une personne référente qui n’est pas impliquée dans la situation. Demande quelles sont les modalités de confidentialité avant de communiquer des détails.",workTitle:"Demander un appui sur tes conditions de travail",work:"Un service de santé au travail, un représentant du personnel ou un syndicat peut t’aider à examiner la charge, les horaires et les conditions de travail.",reportTitle:"Explorer les possibilités de signalement",report:"Le dispositif de signalement de ton établissement peut t’informer, t’accompagner et t’orienter. Tu peux également solliciter une association d’aide aux victimes.",reportLink:"Dispositifs de signalement dans l’enseignement supérieur (France)",integrityTitle:"Demander conseil sur l’intégrité scientifique",integrity:"Si la difficulté concerne les données ou les contributions scientifiques, tu peux contacter le référent à l’intégrité scientifique de ton établissement ou demander un avis indépendant.",victimsTitle:"Soutien spécialisé",victims:"Une association d’aide aux victimes peut t’écouter et t’orienter. En France métropolitaine, le 116 006 est gratuit.",victimsLink:"Informations sur le 116 006",noCoercion:"Si tu le souhaites, conserve uniquement les éléments factuels que tu peux garder sans risque. Ne te mets pas en danger pour obtenir des preuves.",answerRequired:"Sélectionne une réponse, ou choisis de ne pas répondre.",completed:"réponses renseignées",linkResources:"Voir toutes les ressources"
 },
 en:{
   headline:"How are things going in your PhD?",intro:"Identify warning signs and experiences of violence that you have encountered or are experiencing now. Answer at your own pace, based on your own experience.",privacy:"This test does not collect your identity. Your answers remain on this page and are cleared if you reload or restart. This is not a validated scale.",start:"Start the test",question:"Question",of:"of",prompt:"Does this situation reflect your experience?",yes:"Yes",no:"No",unsure:"I'm not sure",skip:"I prefer not to answer",back:"Previous",next:"Next",finish:"See my result",restart:"Start again",goBack:"Review my answers",result:"YOUR INDICATIVE RESULT",support:"Possible next steps",reasons:"Reported or uncertain situations",noFlag:"No warning sign identified in your answers",noFlagDesc:"You did not report a concerning situation among those presented. This does not guarantee that your environment is free of difficulties. You can seek advice at any time.",unknown:"Some situations remain unclear",unknownDesc:"You did not confirm a concerning situation, but some answers are uncertain or missing. You do not need to be certain about what you are experiencing before talking about it.",vigilance:"Points to watch",vigilanceDesc:"You identified at least one difficulty among the situations to watch. You may discuss these with someone you trust or an independent contact.",alert:"Warning signs",alertDesc:"You reported at least one concerning situation. It may help to seek independent support and consider options that suit you, without feeling obliged to confront the person involved.",serious:"Serious situations reported",seriousDesc:"You identified at least one level 4 situation. Independent support may be particularly important. If you are in immediate danger, prioritize safety and emergency assistance.",uncertainSerious:"Some potentially serious situations remain uncertain or unanswered. They are not treated as confirmed, but you can still seek advice or help.",limitations:"This result depends solely on your answers and is neither a clinical assessment nor a legal classification. No particular level is required before seeking support.",confirmed:"Yes",uncertain:"Uncertain",notAnswered:"Unanswered question",urgent:"If you are in immediate danger, move to safety if possible and contact local emergency services. In France: 17 or 112.",urgentLink:"Official emergency information",talkTitle:"Talk to someone you trust",talk:"A colleague, a member of your individual monitoring committee or someone independent of your supervision can help you clarify the situation.",schoolTitle:"Contact an independent doctoral support person",school:"Contact your doctoral school, individual monitoring committee or a designated contact who is not involved in the situation. Ask about confidentiality before sharing details.",workTitle:"Seek support for working conditions",work:"An occupational health service, staff representative or union can help you examine workload, working hours and working conditions.",reportTitle:"Explore reporting options",report:"Your institution’s reporting service can inform, support and direct you to appropriate assistance. You can also contact a victim support organization.",reportLink:"Reporting services in higher education (France)",integrityTitle:"Seek research integrity advice",integrity:"If the difficulty involves data or scientific contributions, you can contact your institution’s research integrity officer or seek independent advice.",victimsTitle:"Specialist support",victims:"A victim support organization can listen and help you find assistance. In metropolitan France, 116 006 is free to call.",victimsLink:"Information about 116 006",noCoercion:"If you wish, retain factual material only when you can do so safely. Do not put yourself at risk to collect evidence.",answerRequired:"Select an answer, or choose not to answer.",completed:"answers provided",linkResources:"See all resources"
 }
};
const official={
 report:"https://www.enseignementsup-recherche.gouv.fr/fr/un-renforcement-des-dispositifs-de-signalement-et-de-leur-fonctionnement-95934",
 victims:"https://lannuaire.service-public.gouv.fr/centres-contact/R167",
 urgent:"https://www.service-public.gouv.fr/particuliers/vosdroits/F33953"
};
function assess(answers) {
 const confirmed=questions.map((q,i)=>({...q,answer:answers[i]})).filter(q=>q.answer==="yes");
 const uncertain=questions.map((q,i)=>({...q,answer:answers[i]})).filter(q=>q.answer==="unsure");
 const withheld=questions.filter((q,i)=>answers[i]==="skip"||answers[i]===null);
 const max=confirmed.reduce((n,q)=>Math.max(n,q.level),0);
 const unknown=uncertain.length>0||withheld.length>0;
 const kind=max===4?"serious":max===3?"alert":max===2?"vigilance":unknown?"unknown":"noFlag";
 return {confirmed,uncertain,withheld,max,kind,unknown,uncertainSerious:uncertain.concat(withheld).some(q=>q.level===4)};
}
function testButton(label,action,style="primary"){const b=node("button","button "+style,label);b.type="button";b.addEventListener("click",action);return b;}
function external(url,label){const a=node("a","",label);a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;}
function focusTest(host){const heading=host.querySelector("h3");if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}host.scrollIntoView({block:"nearest",behavior:"auto"});}
function startTest(){test.mode="question";test.index=0;test.answers.fill(null);renderTest(true);}
function renderTest(moveFocus=false){
 const host=document.getElementById("test-widget");
 if(!host)return;
 const lang=prefs.lang, u=testText[lang], idx=lang==="en"?1:0;
 host.replaceChildren();
 if(test.mode==="intro"){
  const row=node("div","test-start"),copy=node("div","test-start-copy");
  copy.append(node("h3","",u.headline),node("p","",u.intro));
  row.append(copy,testButton(u.start,startTest));
  host.append(row,node("p","test-privacy",u.privacy));
 }else if(test.mode==="question"){
  const q=questions[test.index],last=test.index===questions.length-1,progress=node("div","test-progress-row");
  progress.append(node("span","",u.question+" "+(test.index+1)+" "+u.of+" "+questions.length),node("span","",test.answers.filter(a=>a!==null).length+"/"+questions.length));
  const bar=node("div","test-progress"),fill=node("span");
  bar.setAttribute("role","progressbar");bar.setAttribute("aria-label",u.question);bar.setAttribute("aria-valuemin","0");bar.setAttribute("aria-valuemax",String(questions.length));bar.setAttribute("aria-valuenow",String(test.index+1));
  fill.style.width=((test.index+1)/questions.length*100)+"%";bar.append(fill);
  const title=node("h3","",q.text[idx]);title.id="test-question";
  const choices=node("div","test-answers");choices.setAttribute("role","radiogroup");choices.setAttribute("aria-labelledby","test-question");
  const actions=node("div","test-actions");
  const previous=testButton(u.back,()=>{if(test.index>0)test.index--;else test.mode="intro";renderTest(true);},"subtle");
  const next=testButton(last?u.finish:u.next,()=>{if(test.answers[test.index]===null)return;if(last)test.mode="result";else test.index++;renderTest(true);});
  next.disabled=test.answers[test.index]===null;
  for(const [value,label] of [["yes",u.yes],["no",u.no],["unsure",u.unsure],["skip",u.skip]]){
   const wrapper=node("label","test-answer"),radio=node("input");radio.type="radio";radio.name="test-answer";radio.value=value;radio.checked=test.answers[test.index]===value;
   radio.addEventListener("change",()=>{test.answers[test.index]=value;next.disabled=false;progress.lastElementChild.textContent=test.answers.filter(a=>a!==null).length+"/"+questions.length;});
   wrapper.append(radio,node("span","",label));choices.append(wrapper);
  }
  actions.append(previous,next);
  host.append(progress,bar,node("span","test-question-tag",topics[q.topic][idx]),title,node("p","test-prompt",u.prompt),choices,node("p","test-privacy",u.answerRequired),actions);
 }else{
  const result=assess(test.answers),panel=node("div","test-result");
  if(result.max)panel.dataset.level=String(result.max);else if(result.kind==="noFlag")panel.dataset.level="1";
  panel.append(node("span","kicker",u.result),node("h3","",u[result.kind]),node("p","",u[result.kind+"Desc"]));
  if(result.uncertainSerious&&result.max!==4)panel.append(node("p","test-privacy",u.uncertainSerious));
  host.append(panel);
  const guidance=node("div","test-guidance");
  const add=(title,desc,url,label)=>{const a=node("article");a.append(node("h4","",u[title]),node("p","",u[desc]));if(url)a.append(external(url,u[label]));guidance.append(a);};
  add("talkTitle","talk");
  const relevant=[...result.confirmed,...result.uncertain];
  const topicsPresent=new Set(relevant.map(q=>q.topic));
  if(result.max||result.unknown)add("schoolTitle","school");
  if(topicsPresent.has("time")||topicsPresent.has("supervision"))add("workTitle","work");
  if(topicsPresent.has("integrity")||topicsPresent.has("recognition"))add("integrityTitle","integrity");
  if(result.max>=3||result.uncertainSerious)add("reportTitle","report",official.report,"reportLink");
  if(result.max===4||result.uncertainSerious)add("victimsTitle","victims",official.victims,"victimsLink");
  host.append(node("h3","",u.support),guidance);
  if(result.max>=3)host.append(node("p","test-privacy",u.noCoercion));
  if(relevant.length){
   const details=node("details","test-result-summary"),summary=node("summary","",u.reasons),list=node("ul");
   for(const q of relevant)list.append(node("li","",(q.answer==="yes"?u.confirmed:u.uncertain)+" : "+q.text[idx]));
   details.append(summary,list);host.append(details);
  }
  const urgency=node("div","test-urgent");urgency.append(node("p","",u.urgent),external(official.urgent,u.urgentLink));
  host.append(urgency,node("p","test-privacy",u.limitations));
  const resources=node("a","button subtle",u.linkResources);resources.href="#ressources";
  const actions=node("div","test-actions");actions.append(testButton(u.goBack,()=>{test.mode="question";test.index=questions.length-1;renderTest(true);},"subtle"),resources,testButton(u.restart,()=>{test.mode="intro";test.index=0;test.answers.fill(null);renderTest(true);}));
  host.append(actions);
 }
 if(moveFocus)focusTest(host);
}
appearance();language();

window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===parent&&e.data?.type==='phdc-prefs'){Object.assign(prefs,e.data.prefs);appearance();language();}});
const originalSave=save;
save=function(){originalSave();if(parent!==window)parent.postMessage({type:'phdc-child-prefs',prefs},location.origin)};
