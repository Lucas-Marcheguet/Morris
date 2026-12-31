# Proposal

## Why

Un modèle seul doit inventer, choisir, faire parler chaque personnage, rester cohérent et écrire en une fois. Il prend alors l'idée la plus attendue. Une équipe aux rôles séparés cherche plus large avec des modèles moins chers, sans débat et avec une seule plume.

## What Changes

- Un mode Créativité avec deux réglages : Solo ou Équipe, par histoire et par demande.
- Une équipe pour toutes les tâches créatives : scènes, personnages, intrigue et univers. Les images s'y ajoutent avec `add-scene-images`.
- Pour une scène : des idées indépendantes, un showrunner qui choisit, un dialoguiste par personnage, une plume et des relecteurs.
- Un modèle réglable par rôle, et des membres créés à partir d'un skill.
- Une comparaison à l'aveugle entre Solo et Équipe, avec leur coût.
- Un contrôle de continuité et de réalisme avant l'affichage.
- Des conditions sur les pistes, proposées par l'équipe et validées par l'utilisateur.

Hors périmètre : débat entre agents, chapitre écrit à plusieurs, note de qualité donnée par un modèle.

## Capabilities

### New Capabilities

- `creative-team`: composition, déroulement, coût et mesure de l'équipe, pour toute tâche créative.
- `scene-direction`: travail de l'équipe sur une scène, du choix de l'idée au texte.
- `continuity-check`: contradictions avec les fiches, le graphe et les secrets.

### Modified Capabilities

- `live-unslop`: règles proposées à partir des corrections de l'utilisateur.
- `out-of-story-mode`: tâches créatives demandées en HRP et protection contre les révélations.
- `story-graph`: conditions proposées par l'équipe.

## Impact

- Dépend de `add-story-memory`, archivé. Le contrôle de continuité agit pendant l'écriture, et les tests de `add-story-memory` après, sur les mêmes attributs.
- Décisions à accepter : ADR-0005 et ADR-0013.
- Pour un contexte de 20 000 tokens et un chapitre de 2 000, compter environ 3 fois plus de tokens en rythme Direct, et 4 à 5 fois plus en rythme Soigné. Le cache des providers peut réduire l'écart.
- `design.md` et `tasks.md` seront écrits au moment de commencer.
