# Traçabilité des specs et des décisions

Une ADR justifie une spec quand une exigence de cette spec applique la décision. Les liens vivent dans les en-têtes des specs. Ce fichier réserve les numéros et garde la raison de chaque lien.

## Liens

| Spec | Capacité | Changement | ADR | Exigences qui appliquent la décision |
| --- | --- | --- | --- | --- |
| SPEC-0001 | `app-access` | `add-live-writing` | 0001 | Accès réservé au propriétaire |
| SPEC-0002 | `live-unslop` | `add-live-writing` | 0002, 0008, 0010 | Phrase vérifiée avant affichage, Reprise après un refus, Retouche pour les autres modèles, Règles de départ, Vérification sous charge |
| SPEC-0003 | `model-connections` | `add-live-writing` | 0002 | Capacités mesurées |
| SPEC-0004 | `out-of-story-mode` | `add-live-writing` | 0003 | Séparation avec le rédacteur, Mode jamais deviné, Question sans effet |
| SPEC-0005 | `personal-taste` | `add-skills-and-taste` | 0002 | Extraits modèles (phrase recopiée refusée) |
| SPEC-0006 | `skill-library` | `add-skills-and-taste` | 0008, 0009 | Script validé avant exécution, Script isolé, Fichiers ouverts à l'écart |
| SPEC-0007 | `story-writing` | `add-live-writing` | 0001, 0002, 0003 | Écriture qui survit à une déconnexion, Chapitre écrit en continu, Export de l'histoire |
| SPEC-0008 | `character-sheets` | `add-story-memory` | 0006 | Attributs visibles, Paliers de relation |
| SPEC-0009 | `story-graph` | `add-story-memory` | 0004, 0006 | Éléments du graphe, Rappel par le sens et par les liens, Conditions sur les pistes |
| SPEC-0010 | `memory-compaction` | `add-story-memory` | aucune | |
| SPEC-0011 | `story-checks` | `add-story-memory` | 0006, 0009 | Résultat décidé sans modèle, Quatre résultats possibles, Tests d'univers |
| SPEC-0012 | `offscreen-life` | `add-story-memory` | 0004 | Intrigues existantes d'abord, Ajout au graphe |
| SPEC-0013 | `creative-team` | `add-creative-team` | 0005 | Idées indépendantes, Critique indépendante, Une seule plume |
| SPEC-0014 | `scene-direction` | `add-creative-team` | 0002, 0005 | Rythme Soigné (mêmes contrôles), Plan de scène |
| SPEC-0015 | `continuity-check` | `add-creative-team` | 0002 | Contradiction avec un fait établi |
| SPEC-0016 | `scene-images` | `add-scene-images` | aucune | |
| SPEC-0017 | `image-direction` | `add-scene-images` | 0005 | Images préparées en équipe |
| SPEC-0018 | `image-requests` | `add-scene-images` | 0003 | Aucun effet sur l'histoire |
| SPEC-0019 | `image-connections` | `add-scene-images` | aucune | |
| SPEC-0020 | `voice` | `add-voice` | aucune | |
| SPEC-0021 | `style-dashboard` | `add-story-memory` | 0006, 0008 | Voix comparées, Tableau à côté des fiches |
| SPEC-0022 | `game-mechanics` | `add-game-mechanics` | 0006, 0009 | Résultat calculé avant l'écriture, Validation avant l'histoire |
| SPEC-0023 | `book-export` | `add-book-export` | 0008 | Export EPUB et PDF |
| SPEC-0024 | `calendar-and-places` | `add-story-memory` | 0004, 0006, 0008 | Repères de chaque scène, Temps écoulé, Fiches de lieux |

## Liens ajoutés par un changement suivant

Ces liens ne sont pas encore dans les en-têtes. Ajoutez-les à l'archivage du changement cité.

| Spec | Changement | ADR à ajouter | Exigence |
| --- | --- | --- | --- |
| SPEC-0004 | `add-story-memory` | 0004 | Réponse depuis la mémoire |
| SPEC-0004 | `add-creative-team` | 0005 | Tâche créative en HRP |
| SPEC-0006 | `add-story-memory` | 0004 | Skills qui consultent l'histoire |

## À l'archivage d'un changement

`openspec archive` crée la spec sans en-tête, et la copie archivée garde le sien. Pour chaque capacité créée :

1. Déplacez l'en-tête de `openspec/changes/archive/<date>-<changement>/specs/<capacité>/spec.md` vers `openspec/specs/<capacité>/spec.md`.
2. Ajoutez les ADR du second tableau.
3. Lancez `sara check`, puis `adr-check`. `adr-check` échoue tant qu'une ADR liée n'est pas acceptée.
