# PhD Commons

Un espace commun pour mieux vivre, pratiquer et transmettre la recherche. 
Version 0.4.0, interface bilingue FR / EN, mobile et ordinateur.

## 29 modules
- **Vie doctorale :** ViolenThèse, ThèseScope, ThèseVisible, ThèseDialogue, ThèseDroits, ThèsePilot, PhDNext.
- **Éthique et intégrité :** Éthico, CRediTool, IntégriScience, PreRegLab.
- **Méthodes :** ExperimentLab, StatCompass, ProtoCheck, ChronoLab, PowerLab, DataLab, LabJournal.
- **Organisation et transmission :** ThèseMap, PeerReviewLab, OpenScienceCheck, PosterLab, PhDPass, ScienceBridge, LabHandOver, BiblioLab, ArticleLab, DefenseLab, TeachLab.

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
