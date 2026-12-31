# Traçabilité des specs et des décisions

Une ADR justifie une spec quand une exigence de cette spec applique la décision. Les liens vivent dans les en-têtes des specs. Ce fichier réserve les numéros et garde la raison de chaque lien.

## Liens

| Spec | Capacité | Changement | ADR | Exigences qui appliquent la décision |
| --- | --- | --- | --- | --- |
| SPEC-0001 | `app-access` | `add-live-writing` | 0011 | Accès réservé au propriétaire |
| SPEC-0002 | `live-unslop` | `add-live-writing` | 0002, 0008, 0010, 0013, 0015 | Phrase vérifiée avant affichage, Règles de départ, Vérification sous charge, Mots dictés acceptés |
| SPEC-0003 | `model-connections` | `add-live-writing` | 0002, 0012 | Capacités mesurées, Un modèle par rôle, Ajout d'un provider |
| SPEC-0004 | `out-of-story-mode` | `add-live-writing` | 0003 | Séparation avec le rédacteur, Mode jamais deviné, Question sans effet |
| SPEC-0005 | `personal-taste` | `add-skills-and-taste` | 0002 | Extraits modèles |
| SPEC-0006 | `skill-library` | `add-skills-and-taste` | 0008, 0009, 0015, 0019 | Script validé avant exécution, Script isolé, Fichiers ouverts à l'écart, Conversion en règles |
| SPEC-0007 | `story-writing` | `add-live-writing` | 0002, 0003, 0014 | Chapitre écrit en continu, Export de l'histoire, Écriture qui survit à une déconnexion |
| SPEC-0008 | `character-sheets` | `add-story-memory` | 0006 | Attributs visibles, Paliers de relation |
| SPEC-0009 | `story-graph` | `add-story-memory` | 0004, 0006 | Éléments du graphe, Rappel par le sens et par les liens, Conditions sur les pistes |
| SPEC-0010 | `memory-compaction` | `add-story-memory` | aucune |  |
| SPEC-0011 | `story-checks` | `add-story-memory` | 0006, 0008, 0009 | Résultat décidé sans modèle, Quatre résultats possibles, Tests d'univers |
| SPEC-0012 | `offscreen-life` | `add-story-memory` | 0004 | Intrigues existantes d'abord, Ajout au graphe |
| SPEC-0013 | `creative-team` | `add-creative-team` | 0005, 0013 | Idées indépendantes, Une seule plume, Demande de l'utilisateur prioritaire |
| SPEC-0014 | `scene-direction` | `add-creative-team` | 0002, 0005 | Rythme Soigné, Plan de scène |
| SPEC-0015 | `continuity-check` | `add-creative-team` | 0002, 0006, 0013 | Contradiction avec un fait établi, Secret respecté, Dictée prioritaire |
| SPEC-0016 | `scene-images` | `add-scene-images` | aucune |  |
| SPEC-0017 | `image-direction` | `add-scene-images` | 0005 | Images préparées en équipe |
| SPEC-0018 | `image-requests` | `add-scene-images` | 0003 | Aucun effet sur l'histoire |
| SPEC-0019 | `image-connections` | `add-scene-images` | aucune |  |
| SPEC-0020 | `voice` | `add-voice` | aucune |  |
| SPEC-0021 | `style-dashboard` | `add-story-memory` | 0006, 0008 | Tableau à côté des fiches, Voix comparées |
| SPEC-0022 | `game-mechanics` | `add-game-mechanics` | 0006, 0008, 0009, 0013, 0016 | Source d'une valeur, Résultat calculé avant l'écriture, Validation avant l'histoire |
| SPEC-0023 | `book-export` | `add-book-export` | 0008 | Export EPUB et PDF |
| SPEC-0024 | `calendar-and-places` | `add-story-memory` | 0004, 0006, 0013 | Repères de chaque scène, Temps écoulé, Repères donnés au rédacteur |
| SPEC-0025 | `cost-control` | `add-live-writing` | 0012, 0017 | Toute dépense comptée, Blocage à la limite, Refus avant le dépassement |

Les ADR-0001 et 0007 ne justifient aucune spec : une spec ne nomme ni bibliothèque ni base.

## Liens ajoutés par un changement suivant

Ces liens ne sont pas encore dans les en-têtes. Ajoutez-les à l'archivage du changement cité.

| Spec | Changement | ADR à ajouter | Exigence |
| --- | --- | --- | --- |
| SPEC-0003 | `add-story-memory` | 0004 | Modèle pour la recherche par le sens |
| SPEC-0004 | `add-story-memory` | 0004 | Réponse depuis la mémoire |
| SPEC-0004 | `add-creative-team` | 0005 | Tâche créative en HRP |
| SPEC-0006 | `add-story-memory` | 0004 | Skills qui consultent l'histoire |

## À l'archivage d'un changement

`openspec archive` crée la spec sans en-tête, et la copie archivée garde le sien. Pour chaque capacité créée :

1. Déplacez l'en-tête de `openspec/changes/archive/<date>-<changement>/specs/<capacité>/spec.md` vers `openspec/specs/<capacité>/spec.md`.
2. Ajoutez les ADR du second tableau.
3. Lancez `sara check`, puis `adr-check`. `adr-check` échoue tant qu'une ADR liée n'est pas acceptée.
