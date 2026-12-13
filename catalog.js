const BRANCHES=[
 {id:'life',name:['Vivre le doctorat','Doctoral life'],desc:['Conditions de travail, accompagnement et droits.','Working conditions, supervision and rights.'],color:'#a34f58',light:'#f9e6e3',icon:'heart'},
 {id:'ethics',name:['Éthique & intégrité','Ethics & integrity'],desc:['Des pratiques responsables et transparentes.','Responsible and transparent research practices.'],color:'#704691',light:'#efe5fa',icon:'scale'},
 {id:'methods',name:['Méthodes & expérimentation','Methods & experiments'],desc:['Construire et analyser des recherches rigoureuses.','Design and analyse rigorous research.'],color:'#16736d',light:'#d7efea',icon:'flask'},
 {id:'share',name:['Organisation & transmission','Organisation & communication'],desc:['Structurer, transmettre et valoriser ses travaux.','Organise, share and communicate research.'],color:'#8f5d17',light:'#f9eacb',icon:'book'}
];
const MODULES=[
 ['violent','life','ViolenThèse',['Identifier les violences et trouver des appuis.','Recognise violence and find support.'],'#a73b50','#fce0e7','shield','spectrum'],
 ['scope','life','ThèseScope',['Suivre l’évolution de ses conditions doctorales.','Track your doctoral working conditions.'],'#855b93','#f1e5f7','activity','orbit'],
 ['visible','life','ThèseVisible',['Rendre visible le temps consacré à chaque activité.','Make time spent on each activity visible.'],'#a84e30','#fbe5da','clock','bars'],
 ['dialogue','life','ThèseDialogue',['Comparer les attentes du doctorant et de son encadrement.','Compare doctoral and supervisor expectations.'],'#315f8d','#e0ecfc','chat','waves'],
 ['rights','life','ThèseDroits',['Identifier les démarches et interlocuteurs en France.','Find appropriate contacts and procedures in France.'],'#59638e','#e7e9f9','compass','compass'],
 ['ethico','ethics','Éthico',['Explorer les dilemmes et décisions éthiques.','Explore ethical dilemmas and decisions.'],'#744b87','#eedcf5','scale','orbit'],
 ['credit','ethics','CRediTool',['Documenter les contributions avec CRediT.','Document contributions with CRediT.'],'#715625','#f5eacb','users','grid'],
 ['integrity','ethics','IntégriScience',['Apprendre à reconnaître les pratiques discutables.','Learn to recognise questionable research practices.'],'#923e6b','#f9e1ef','shield','spectrum'],
 ['experiment','methods','ExperimentLab',['Construire un plan et un déroulement expérimental.','Design an experimental plan and trial sequence.'],'#16736d','#d5f1e9','flask','grid'],
 ['stats','methods','StatCompass',['Explorer les modèles adaptés à son plan.','Explore models suited to your design.'],'#304db0','#e0e7ff','chart','bars'],
 ['proto','methods','ProtoCheck',['Auditer les choix méthodologiques du protocole.','Audit protocol methodology.'],'#386c35','#e5f2d9','check','grid'],
 ['chrono','methods','ChronoLab',['Créer des chronogrammes et exporter en SVG.','Build experimental timelines and export SVG.'],'#126b85','#d9f1fb','activity','waves'],
 ['map','share','ThèseMap',['Relier axes, hypothèses, études et manuscrits.','Connect aims, hypotheses, studies and papers.'],'#5f51a1','#e9e3fc','network','orbit'],
 ['review','share','PeerReviewLab',['Structurer et pratiquer l’expertise scientifique.','Structure and practise scientific peer review.'],'#194e83','#dce9f8','file','grid'],
 ['open','share','OpenScienceCheck',['Évaluer la transparence et la reproductibilité.','Assess transparency and reproducibility.'],'#0f716e','#def4ec','unlock','compass'],
 ['poster','share','PosterLab',['Composer une affiche scientifique exportable.','Compose an exportable scientific poster.'],'#a13e54','#fbe0e6','layout','grid'],
 ['pass','share','PhDPass',['Centraliser formations, compétences et heures.','Track training, skills and hours.'],'#8d6222','#fff0d4','award','bars'],
 ['bridge','share','ScienceBridge',['Adapter une présentation à différents publics.','Adapt a presentation for different audiences.'],'#955015','#f9e7ce','megaphone','waves'],
 ['handover','share','LabHandOver',['Documenter la transmission d’un équipement ou protocole.','Document equipment or protocol handover.'],'#42634c','#e3efdf','box','grid'],
 ['biblio','share','BiblioLab',['Organiser les articles, lectures et synthèses bibliographiques.','Organise articles, reading and literature syntheses.'],'#51518b','#e8e7f7','book','grid'],
 ['power','methods','PowerLab',['Calculer la puissance et planifier les effectifs.','Calculate statistical power and plan sample sizes.'],'#1c766b','#d7efea','chart','orbit'],
 ['prereg','ethics','PreRegLab',['Structurer et versionner un préenregistrement.','Structure and version a preregistration.'],'#694387','#efe3fa','check','grid'],
 ['datawork','methods','DataLab',['Explorer, restructurer et exporter des données locales.','Explore, restructure and export local datasets.'],'#236869','#d9efef','box','grid'],
 ['pilot','life','ThèsePilot',['Planifier les jalons, échéances et dépendances de thèse.','Plan doctoral milestones, deadlines and dependencies.'],'#9f4b52','#fae5e3','clock','bars'],
 ['journal','methods','LabJournal',['Tenir un cahier de laboratoire versionné.','Maintain a versioned laboratory notebook.'],'#8b6322','#f8e9c8','file','grid'],
 ['article','share','ArticleLab',['Construire un manuscrit et suivre ses sections.','Build a manuscript and track its sections.'],'#304b9d','#e2e8fc','file','waves'],
 ['defense','share','DefenseLab',['Préparer la soutenance et répéter ses réponses.','Prepare the defence and rehearse responses.'],'#9f4260','#fbe2ec','layout','waves'],
 ['teach','share','TeachLab',['Préparer les enseignements et suivre les heures.','Plan teaching and track hours.'],'#88601b','#f9edce','award','grid'],
 ['next','life','PhDNext',['Préparer les candidatures et l’après-thèse.','Prepare applications and the post-PhD transition.'],'#5e518f','#ede8fb','compass','compass']
].map(([id,branch,name,desc,color,light,icon,pattern])=>({id,branch,name,desc,color,light,icon,pattern}));
const ICONS={heart:'M20 5c-3-3-7-1-8 2-1-3-5-5-8-2-5 5 1 11 8 15 7-4 13-10 8-15',scale:'M12 3v18M5 21h14M3 7h18M6 7 2 15h8L6 7m12 0-4 8h8l-4-8',flask:'M9 3h6M10 3v7L4 20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1l-6-10V3M7 15h10',book:'M12 5c-3-3-7-3-10-2v16c4-1 7 0 10 2 3-2 6-3 10-2V3c-3-1-7-1-10 2v16',shield:'M12 2 3 6v7c0 5 9 9 9 9s9-4 9-9V6l-9-4M8 12l3 3 5-6',activity:'M2 12h5l3-8 4 16 3-8h5',clock:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20m0-16v6l4 2',chat:'M3 3h18v14h-7l-6 4v-4H3zM7 8h10M7 12h7',compass:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20m4-14-2 6-6 2 2-6z',users:'M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8m-6 9v-3a6 6 0 0 1 12 0v3M16 4a4 4 0 0 1 0 8m1 3a5 5 0 0 1 5 5',chart:'M3 3v18h18M7 16l4-5 4 3 6-9',check:'M4 3h16v18H4zM7 11l3 3 7-7',network:'M12 3v5M5 16v-3h14v3M12 8v5M2 16h6v6H2zM16 16h6v6h-6zM9 1h6v7H9z',file:'M5 2h10l4 4v16H5zM14 2v6h5M8 12h8M8 16h8',unlock:'M5 10h14v12H5zM8 10V6a4 4 0 0 1 8 0',layout:'M2 3h20v18H2zM2 8h20M10 8v13',award:'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12m-4-1-2 8 6-3 6 3-2-8',megaphone:'M3 9h5l12-5v16L8 15H3zM8 15l2 7h4l-2-5',box:'M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10',search:'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16m6-2 5 5',settings:'M4 6h16M4 12h16M4 18h16M8 3v6M16 9v6M10 15v6',home:'M2 11 12 2l10 9M5 9v13h14V9M10 22v-7h4v7',star:'m12 2 3 6 7 1-5 5 1 8-6-4-6 4 1-8-5-5 7-1z',menu:'M3 5h18M3 12h18M3 19h18'};
