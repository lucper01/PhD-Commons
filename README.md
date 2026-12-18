# PhD Commons

Un espace commun pour mieux vivre, pratiquer et transmettre la recherche. 
Version 0.6.3, interface bilingue FR / EN, mobile et ordinateur.

## 34 outils
- **Vie doctorale :** ViolenThèse, ThèseScope, ThèseVisible, ThèseDialogue, ThèseDroits, ThèsePilot, PhDNext, GantThesis, DelayCalculator.
- **Éthique et intégrité :** Éthico, CRediTool, IntégriScience, PreRegLab.
- **Méthodes :** ExperimentLab, StatCompass, ProtoCheck, ChronoLab, PowerLab, DataLab, LabJournal, Dilution Calculator, MetaData.
- **Organisation et transmission :** ThèseMap, PeerReviewLab, OpenScienceCheck, PosterLab, PhDPass, ScienceBridge, LabHandOver, BiblioLab, ArticleLab, DefenseLab, TeachLab, CostLab.

## Démarrage
Application statique sans dépendances. Dans la racine du dépôt, exécuter `python -m http.server 8000`, puis ouvrir http://localhost:8000. Pour GitHub Pages, publier la racine de la branche main.

## Architecture
- index.html : structure commune.
- catalog.js : modules, thèmes, pictogrammes.
- app.js : navigation, personnalisation, interface bilingue, utilitaires et stockage.
- modules.js : fonctionnalités propres à chaque outil.
- style.css : système visuel, adaptation responsive et accessibilité.
- violent/ : code de ViolenThèse, intégré depuis le dépôt original de l'auteur.

## Données et limites
Les enregistrements se trouvent dans le stockage local non chiffré du navigateur. Les tests sensibles ne sont pas persistés automatiquement. Export et effacement sont accessibles dans l'application. Aucun serveur de collecte ni compte n'est requis. Les questionnaires sont des outils de sensibilisation non validés psychométriquement. Les propositions juridiques, statistiques et éthiques ne remplacent pas une expertise spécialisée.

Sources : Légifrance (arrêté du 25 mai 2016, art. 13), NISO CRediT, ALLEA, CNIL, Center for Open Science.

## Version 0.2 — Ateliers avancés

Chaque module comporte un espace principal (compatible avec les données V0.1) et un atelier avancé bilingue. Les ajouts sont accessibles par l'onglet « Outils avancés ».

| Module | Atelier |
|---|---|
| ViolenThèse | Fiche de démarche confidentielle en mémoire, sans sauvegarde automatique |
| ThèseScope | Comparaison descriptive de deux bilans |
| ThèseVisible | Analyse de période, catégories, jours renseignés et CSV filtré |
| ThèseDialogue | Accord d'encadrement et calendrier de réévaluation |
| ThèseDroits | Fiche de préparation de démarche, sources officielles |
| Éthico | Analyse des risques, garanties, consentement et protection des données |
| CRediTool | Déclaration CRediT consolidée et contrôle des doublons |
| IntégriScience | Registre des écarts et des décisions analytiques |
| ExperimentLab | Listes d'essais reproductibles multi-participants, blocs, groupes inter-sujets, séquences de Williams |
| StatCompass | Import CSV/TSV, descriptifs, différences entre groupes et appariées |
| ProtoCheck | Registre des risques, critères, contrôles et preuves |
| ChronoLab | Calcul SOA, intervalles, chevauchements, import CSV |
| ThèseMap | Registre de jalons lié à la carte |
| PeerReviewLab | Matrice de commentaires d'expertise |
| OpenScienceCheck | Plan de gestion des données |
| PosterLab | Audit de contenu et export SVG aux formats A0/A1/A2 |
| PhDPass | Objectif personnalisé, heures effectuées/justifiées/prévues |
| ScienceBridge | Estimation de durée de prise de parole et fiche de médiation |
| LabHandOver | Registre de validation, versions et éléments de preuve |

Hébergement officiel : https://lucper01.github.io/PhD-Commons/ — GitHub Pages, branche main. Aucun serveur additionnel.

Les données des nouveaux registres restent dans le stockage local ; les formulaires sensibles (ViolenThèse, ThèseDialogue, ThèseDroits, Éthico, données brutes StatCompass) restent en mémoire et ne sont pas inclus dans les sauvegardes. Les sauvegardes JSON existantes restent compatibles. Les scores et analyses sont des indicateurs de travail, non des diagnostics ou certifications.

Les séquences de Williams sont intégralement équilibrées lorsque les effectifs permettent de couvrir les séquences ; le générateur refuse les combinaisons dépassant les limites de calcul. StatCompass exclut les entrées non numériques / manquantes de manière explicite et ne propose pas de décision statistique automatique.

Tests : `node tests/advanced.test.js` (sans dépendance externe).

## V0.3 — ateliers spécialisés

Les 19 modules conservent leurs ateliers de la V0.2. L'espace Outils avancés propose désormais 64 vues spécialisées (128 rendus FR/EN testés), dont :
- Éthico : audit de préparation, registre des risques, trame d'information et de consentement.
- CRediTool : attribution groupée des 14 rôles, référentiel, suivi des retours et invalidation des confirmations lorsque les contributions changent.
- IntégriScience : audit reproductibilité, registre des corrections et incidents, journal existant préservé.
- PosterLab : audit éditorial, narration et calcul des dimensions d'impression.
- PhDPass : calendrier, justificatifs et objectifs par compétence.
- ExperimentLab : estimation de durée ; StatCompass : profil CSV ; ChronoLab : écarts temporels mesurés ; ThèseVisible : budget-temps ; ThèseMap : audit des liens ; ThèseScope : tendances.
- Les autres espaces proposent des fiches de préparation et des points de vérification spécifiques à leur domaine.

Les fiches sensibles et audits sont en mémoire de session avec export explicite. Les registres de corrections (sans noms ni accusations) et objectifs de compétences utilisent le stockage local et la sauvegarde existante. Les audits mesurent uniquement l'avancement documentaire, jamais une conformité réglementaire ou une approbation institutionnelle. Les calculs de durée et d'impression sont des estimations.

`node tests/advanced.test.js` et `node tests/render.test.js` vérifient les calculs, la compatibilité des sauvegardes et le rendu des ateliers FR/EN avec un DOM de test. L'interface ViolenThèse intégrée reprend la palette, la typographie et les dimensions de composants PhD Commons, en conservant les couleurs de gravité et les fonctions existantes.

## V0.4 — cycle doctoral complet

Dix nouveaux modules, tous bilingues, complètent les 19 outils existants : BiblioLab (import CSL JSON/RIS, bibliothèque et matrice), PowerLab (puissance t non centrale, effectifs, attrition), PreRegLab (projet et instantanés locaux), DataLab (CSV/TSV, transformations explicites, format long), ThèsePilot (jalons, Gantt, dépendances), LabJournal (carnet et historique local), ArticleLab (IMRaD, rédaction et préparation de soumission), DefenseLab (plan, chronomètre, questions), TeachLab (heures, coefficients, préparation pédagogique), PhDNext (candidatures et compétences). Les nouveaux espaces sont définis dans suite.js. Les documents avancés secondaires restent en mémoire et sont exportables; les registres et documents principaux explicitement enregistrés sont stockés localement. DataLab et les répétitions de soutenance ne persistent pas. Les calculs de puissance ne s’appliquent qu’aux tests t spécifiés; les plans complexes exigent une méthode dédiée. Aucun dépôt, envoi ou synchronisation externe automatique.

Tests : `node tests/advanced.test.js`, `node tests/render.test.js`.


## V0.5 — applications intégrées

Cinq applications autonomes sont embarquées dans Commons, sans modification de leur dépôt source. La copie de chaque application conserve sa logique et ses fonctions d'origine, est accessible dans le shell Commons ou en plein écran, et reçoit les préférences communes. Les réglages et données de chaque copie sont isolés sous `phdc.integrated.<id>.` : aucun transfert automatique des données des applications autonomes. Import/export individuel conservé ; sauvegarde, restauration et effacement des copies dans Données & confidentialité. Les services workers des copies disposent de caches et périmètres séparés. Les bibliothèques externes historiques de MetaData sont toujours chargées du CDN (le contenu des fichiers reste traité localement).

| Application | Dépôt source | Version d'origine intégrée |
| --- | --- | --- |
| Dilution Calculator | [Dilution-Calculator](https://github.com/lucper01/Dilution-Calculator) | cf818ee76c0000eddab84fc385266521d214957c |
| GantThesis | [GantThesis](https://github.com/lucper01/GantThesis) | 10ccbb9cd5c7e01a8286ec59ed698039f882ac87 |
| CostLab | [CostLab](https://github.com/lucper01/CostLab) | 16bd5ddf74b19d83cadb3ab89d4c361bf78e4916 |
| MetaData | [MetaData](https://github.com/lucper01/MetaData) | 734df1f75f014163b898336723ad50ba6a83b8f7 |
| DelayCalculator | [DelayCalculator](https://github.com/lucper01/DelayCalculator) | e34518f1fcf1fc38deaa47a5f780ce1d58a46f1a |

Les modules natifs existants (ThèsePilot, etc.) restent disponibles indépendamment de ces cinq espaces complets. La copie intégrée de DelayCalculator utilise le point d'entrée index.html du dépôt source ; les fichiers app.js/app.css historiques restent présents mais ne sont pas chargés par ce point d'entrée. Les sélecteurs de préférences originaux restent accessibles dans les applications pour les réglages spécifiques ; le menu Commons permet d'appliquer les préférences communes.


## V0.5.1 — PWA et harmonisation graphique

PhD Commons est installable en PWA sur mobile et ordinateur via le menu Installer et les mécanismes natifs de Chrome, Edge et Safari. Le manifeste comprend des icônes PNG et maskable, des raccourcis et un périmètre propre à PhD Commons. Les ressources statiques des outils natifs et intégrés sont précachées lors du premier chargement connecté ; les bibliothèques MetaData distantes sont mises en cache si disponibles. Le service worker conserve uniquement les caches de Commons, sans toucher aux applications autonomes. Aucun service worker ne transmet les données de travail.

Les copies intégrées utilisent la DA Commons (navigation, cartes, formulaires, tableaux, dialogues, typographie, boutons et états clairs/sombres). Les sélecteurs de langue internes sont masqués et désactivés ; la langue est pilotée par le menu global. Le mode plein écran conserve le menu Commons. GantThesis commence avec un planning vide ; le modèle doctoral d'exemple n'est généré que sur demande. Les plannings existants non modifiés par cette option sont conservés.


## V0.5.2 — audit ergonomique des couleurs

Les 34 outils et les cinq interfaces embarquées utilisent des accents distincts en mode clair et sombre, calculés pour un contraste minimal de 5:1 sur les surfaces de référence (objectif texte courant 4,5:1). Un test automatisé contrôle les 240 combinaisons de texte/fond de référence. Les boutons sélectionnés adaptent leur premier plan au fond, le changement de thème ne conserve plus un fond clair précédent, et les couleurs d'alerte, de focus, de favoris et de navigation suivent les modes. Les principaux écarts observés sur les cinq copies ont été corrigés : navigation Dilution, titres et icônes de MetaData, cartes et légendes de DelayCalculator, textes et indicateurs de GantThesis et CostLab. Les couleurs de données et de graphiques scientifiques ne sont pas modifiées par cette normalisation. Ce contrôle des palettes et un audit visuel ne constituent pas une certification d'accessibilité exhaustive.

## V0.5.3 — vérification visuelle complémentaire

Correction du fond de la navigation Dilution, du détail de concentration et du texte des boutons primaires en mode sombre.

## V0.5.4 - PowerLab

Trois objectifs distincts : effectif a priori (effectif analysable et recrutement par groupe après attrition), puissance à effectif fixé et effet minimal détectable. Neuf tests : t indépendant (allocation inégale possible), t apparié, t à un échantillon, Pearson (approximation Fisher z), ANOVA inter-sujets équilibrée et intra-sujets à un facteur sous symétrie composée (sphéricité), chi carré (approximation asymptotique), régression multiple (F global à plan fixé) et deux proportions indépendantes (approximation arcsinus). Les tailles d’effet peuvent être converties à partir de paramètres bruts pour les tests concernés. Les hypothèses et limites sont affichées, les plans plus complexes nécessitent une simulation. Tests numériques avec références SciPy, vérification des inversions d’effectif et rendus FR/EN.


## V0.6.0 - nouveaux ateliers et interface commune

Neuf nouveaux ateliers complètent les modules introduits en V0.4 : BiblioLab (couverture du corpus et champs non renseignés), PreRegLab (matrice des décisions enregistrées), DataLab (fréquences et proportions par colonne), ThèsePilot (échéances des jalons), LabJournal (suivi des actions consignées), ArticleLab (cadence de rédaction), DefenseLab (budget de présentation), TeachLab (objectif d'heures comptabilisées), PhDNext (calendrier des candidatures). Les vues exploitent les documents ou registres existants en lecture seule ; les calculs de scénario restent en mémoire. Aucun changement de schéma ni migration destructive.

Les cinq applications intégrées utilisent des surfaces, une navigation et des composants Commons, sans commandes locales de thème, langue, accessibilité ou installation. ViolenThèse adopte également la personnalisation exclusivement globale. Les options métier restent accessibles : notamment devise CostLab, design du diagramme et des exports GantThesis, paramètres de préparation de Dilution Calculator, gestion de projets et fichiers. Les dépôts autonomes ne sont pas modifiés. Les caches PWA de Commons et des copies intégrées sont versionnés séparément.

Tests : `node tests/render.test.js`, `node tests/advanced.test.js`, `node tests/palette.test.js`, `node tests/powerlab.test.js`, `node tests/integrations.test.js`.

## V0.6.1 - contrôle visuel en production

Correction des contrastes du résumé GantThesis et des badges/icônes MetaData, titres bilingues et suppression des éléments d’apparence redondants.

## V0.6.2 - vérification fonctionnelle

Actualisation des fréquences DataLab au changement de colonne ; suppression du numéro historique du bouton Outils avancés.

## V0.6.3 - hiérarchie des styles

Correction des sélecteurs hérités prioritaires afin que les boutons primaires, le bandeau Dilution et les indicateurs GantThesis suivent la palette commune.

## V0.7.0 - espace de travail et contrôles scientifiques

Le tableau de bord rassemble les dates renseignées dans ThèsePilot, ArticleLab, PhDNext, PhDPass et TeachLab. L'accès rapide (Ctrl/Cmd + K ou bouton dans l'en-tête) indexe les 34 outils, les ateliers avancés et les pages communes, avec recherche bilingue et liens directs. Les filtres d'agenda et l'export CSV portent sur les dates enregistrées, sans présumer de la réalisation des tâches.

La sauvegarde complète locale JSON regroupe les enregistrements natifs, les clés des cinq copies intégrées, les préférences communes, les favoris et les accès récents. La restauration prévisualise les clés concernées et exige une confirmation ; les autres clés sont conservées et les préférences peuvent être exclues de la restauration. Le fichier est limité à 10 Mo et n'est pas chiffré. Les ateliers en mémoire, les fichiers non enregistrés et les dépôts autonomes ne sont pas inclus. Les exports séparés restent disponibles.

Nouveaux ateliers : DataLab (pivot long vers large, sans écrasement des cellules dupliquées), ChronoLab (validation d'une table de codes TTL 8 bits avec 0 réservé au repos), StatCompass (bootstrap percentile reproductible de la moyenne pour observations indépendantes), BiblioLab (doublons potentiels par DOI ou titre normalisé), TeachLab (moyenne pondérée sur barème commun), ExperimentLab (audit des effectifs par condition et bloc, doublons d'essais et changements de groupe). Les calculs et audits ne modifient pas les fichiers sources. Les hypothèses et limites sont affichées.

Tests : six suites Node, dont recherche bilingue, sauvegarde avec annulation des écritures en cas d'erreur, cas négatifs des nouveaux ateliers et cohérence des ressources hors ligne. Personnalisation globale inchangée et dépôts autonomes préservés.


## V0.7.1 - GantThesis vierge par défaut

Nouveaux projets sans titre saisi, activité ni catégorie préremplie. La grille temporelle reste disponible (dates et échelle modifiables). Les anciens modèles initiaux identifiables exactement, sans historique de travail, sont remplacés par un projet vide, indépendamment de leur année et de leur langue. Les projets modifiés, importés, archivés et les bibliothèques de plusieurs projets sont conservés. Le modèle doctoral reste une action volontaire.
