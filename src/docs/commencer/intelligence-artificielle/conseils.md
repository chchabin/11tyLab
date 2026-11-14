---
layout : "layouts/docs.njk"
title : "Conseils"
description : "Les conseils d'utilisation"
group : "intelligence-artificielle"
section : "commencer"
toc : true
date : "2026-01-19T07:14:48+02:00"
draft : false
---
[source](https://substack.com/@antoineleblanc/note/c-383663068?r=9eybox&utm_source=notes-share-action&utm_medium=web)


# Je vous déconseille d'utiliser Claude avant d'avoir lu ces 22 règles.

Vous payez un abonnement. Vous utilisez Claude quelques heures. Et soudain :

« Vous avez atteint votre limite d'utilisation. »

Le problème ne vient pas toujours de votre abonnement.

Vous gaspillez peut-être une grande partie de votre quota sans même le savoir.

Voici 22 règles pour utiliser Claude plus intelligemment et éviter d'atteindre votre limite hebdomadaire trop rapidement.

1. Utilisez Medium par défaut. Pas Max.

→ Low : traductions, corrections, reformulations.

→ Medium : tâches quotidiennes.

→ High : analyses et problèmes complexes.

→ Extra High / Max : uniquement lorsque la difficulté le justifie vraiment.

2. Gardez vos réinitialisations gratuites pour les urgences. Si Claude vous propose un reset gratuit, vérifiez sa date d'expiration avant de l'utiliser.

3. N'utilisez pas Opus 5.5 pour tout. Haiku pour les tâches simples, Sonnet pour le quotidien, Opus pour les problèmes difficiles. Le meilleur modèle n'est pas toujours le plus rentable.

4. Évitez de changer de modèle inutilement au milieu d'une conversation. Choisissez celui qui correspond à votre tâche dès le départ.

5. Arrêtez de ressusciter vos anciennes conversations. Plus un échange est long, plus son contexte peut consommer de ressources. Nouveau sujet = nouvelle conversation.

6. Ajoutez « Sans recherche web ni consultation de fichiers » lorsque vous n'avez besoin que des connaissances du modèle.

7. Demandez d'abord le contenu, ensuite le fichier. Validez votre plan, votre tableau ou votre texte avant de demander un PDF, un Excel ou une présentation.

8. Corrigez une partie, pas tout le document. Au lieu de « Recommence », écrivez : « Modifie uniquement le troisième paragraphe ».

9. Activez vos applications connectées uniquement quand elles sont nécessaires. Gmail, Drive et les autres connecteurs peuvent augmenter la consommation de tokens.

10. Ajoutez cette instruction personnalisée à Claude :

```text
Privilégie les réponses concises et directement exploitables. N'utilise pas d'outils ou de recherches externes sauf si cela améliore réellement la réponse. Ne répète pas ma demande. Pose une question uniquement lorsqu'une information indispensable manque. Pour les tâches complexes, propose d'abord une approche avant d'exécuter.
```

Où la placer ?

→ Claude (web / appli) : Paramètres → Profil → Préférences, ou dans les instructions d'un Projet.

→ Claude Code : dans un fichier `CLAUDE.md` à la racine du projet (ou `~/.claude/CLAUDE.md` pour tous vos projets). Si vous utilisez aussi d'autres agents (Codex, Cursor…), écrivez la consigne dans `AGENTS.md` et mettez simplement la ligne `@AGENTS.md` dans `CLAUDE.md` pour l'importer.

11. Recadrez vos captures d'écran. N'envoyez pas un écran entier si seule une petite zone est utile. Pour les PDF volumineux, transmettez uniquement les pages nécessaires.

12. Désactivez les tâches planifiées inutiles. Une automatisation que vous ne consultez jamais peut consommer votre quota pour rien.

13. Faites clarifier les demandes ambiguës avant de lancer un gros travail. Une bonne question peut éviter plusieurs réponses inutilisables.

14. Regroupez vos consignes dans un seul message. Contexte, objectif, contraintes, format attendu : donnez tout dès le départ.

15. Dictez vos prompts les plus complexes. Vous donnerez souvent davantage de contexte en parlant naturellement qu'en écrivant trois mots.

16. Modifiez votre prompt initial quand il est mauvais. Ne multipliez pas les messages correctifs si vous pouvez simplement éditer votre demande et la relancer.

17. Une conversation = un objectif principal. Évitez de mélanger analyse financière, programmation et rédaction dans le même fil.

18. Raccourcissez vos instructions personnalisées. Conservez uniquement les règles réellement utiles. Un pavé de 2 000 mots n'est pas nécessairement meilleur.

19. Utilisez les Projets pour vos documents récurrents. Centralisez vos ressources importantes au lieu de les importer dans chaque nouvelle conversation.

20. Dans Claude Code, utilisez /clear entre deux tâches indépendantes. Et /compact quand vous devez poursuivre un travail long sans perdre l'essentiel du contexte.

21. Organisez vos grosses sessions de travail. Regroupez les tâches similaires et surveillez votre consommation dans Paramètres → Utilisation. Les quotas de session et hebdomadaires sont distincts.

22. Réservez la génération d'images aux moments où elle apporte une vraie valeur. Ne mobilisez pas des outils coûteux pour des éléments purement décoratifs.

Le principe à retenir :

Plus vous donnez de contexte inutile à Claude, plus vous risquez de consommer votre quota rapidement.

Et plus vous choisissez des paramètres puissants sans en avoir besoin, plus vous réduisez votre marge pour les tâches importantes.

Le meilleur utilisateur de Claude n'est pas celui qui écrit le plus de prompts.

C'est celui qui obtient le bon résultat avec le moins d'allers-retours.

Enregistrez cette note. Vous en aurez besoin la prochaine fois que Claude vous annoncera que votre quota est épuisé.

Et vous, combien de temps tenez-vous avant d'atteindre votre limite sur Claude ?