# Proposal

## Why

Après quelques dizaines de chapitres, l'histoire ne tient plus dans le contexte du modèle. Des résumés seuls perdent les causes, les secrets et les indices, qui tiennent une intrigue comme « Non plus ».

## What Changes

- Des fiches de personnages, avec une voix tenue par des répliques d'exemple.
- Un graphe de l'histoire : choix, événements, faits, secrets et indices, reliés entre eux.
- Une mémoire qui résume les anciens chapitres par niveaux, toujours depuis le texte d'origine.
- Des attributs visibles sur les fiches, dont des paliers de relation que l'utilisateur fixe dès le départ.
- Des conditions sur les pistes, pour qu'elles ne soient ni oubliées ni révélées trop tôt.
- Des tests de non-régression de l'histoire, et un banc d'essai pour les changements de modèle ou de skill.
- Des tests d'univers : une règle décrite en HRP devient un test Python, lu et validé avant de tourner.
- Un tableau de style à côté des fiches : tournures, rythme et voix des personnages.
- Un calendrier et des fiches de lieux : dates, heures, anniversaires, rendez-vous et trajets.
- Un skill `vie-hors-champ`, lancé à la demande, qui part des intrigues existantes d'un personnage.
- Le HRP peut consulter le graphe, modifier une fiche et corriger le passé.

Hors périmètre : agents qui préparent la scène, contrôle de continuité pendant l'écriture, images, calendriers inventés, cartes dessinées et service de cartes.

## Capabilities

### New Capabilities

- `character-sheets`: fiches, voix et état des personnages au fil des chapitres.
- `story-graph`: choix, conséquences, secrets et indices, avec leur source.
- `memory-compaction`: résumés par niveaux, choix de ce que le rédacteur relit et rappel à la reprise.
- `story-checks`: tests de non-régression et banc d'essai.
- `offscreen-life`: ce que vit un personnage absent, à la demande.
- `style-dashboard`: habitudes d'écriture et voix comparées.
- `calendar-and-places`: dates, heures, âges, rendez-vous, lieux et trajets.

### Modified Capabilities

- `skill-library`: skills autorisés à lire l'histoire et appel avec `$`.
- `out-of-story-mode`: consultation du graphe, modification des fiches, correction rétroactive et commandes.
- `story-writing`: contexte fait de résumés et de chapitres récents.
- `model-connections`: modèle pour la recherche par le sens.

## Impact

- Dépend de `add-live-writing` et `add-skills-and-taste`, archivés.
- Décisions à accepter : ADR-0004 et ADR-0006.
- Les tests d'univers et les mesures de style tournent dans les sandbox (ADR-0008 et 0009).
- Le modèle du graphe et les consignes d'extraction partent de Topo-Narrator (Apache 2.0), adaptés en TypeScript. Garder sa licence et signaler les modifications.
- Le skill `vie-hors-champ` est déjà rédigé dans `skills/`.
- Les branches (« Repartir d'un choix ») demandent un modèle de données que `add-live-writing` n'a pas. Le design doit le prévoir, avec la migration.
- Quelques appels au petit modèle après chaque chapitre.
- `design.md` et `tasks.md` seront écrits après `add-live-writing`, une fois connus la longueur des chapitres et le coût des appels.
