# PhD Commons

Un espace commun pour mieux vivre, pratiquer et transmettre la recherche. 
Version initiale 0.1.0, interface bilingue FR / EN, mobile et ordinateur.

## 19 modules
- **Vie doctorale :** ViolenThèse, ThèseScope, ThèseVisible, ThèseDialogue, ThèseDroits.
- **Éthique et intégrité :** Éthico, CRediTool, IntégriScience.
- **Méthodes :** ExperimentLab, StatCompass, ProtoCheck, ChronoLab.
- **Organisation et transmission :** ThèseMap, PeerReviewLab, OpenScienceCheck, PosterLab, PhDPass, ScienceBridge, LabHandOver.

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
