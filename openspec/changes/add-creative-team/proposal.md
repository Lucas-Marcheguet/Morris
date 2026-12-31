# Proposal

## Why

Un modèle seul doit inventer, choisir, faire parler chaque personnage, rester cohérent et bien écrire en une fois. Il va donc vers l'idée la plus attendue. Une équipe aux rôles séparés peut chercher plus large avec des modèles moins chers, à condition de ne pas débattre et de garder une seule plume.

## What Changes

- Un mode Créativité avec deux réglages : Solo ou Équipe, par histoire et par demande.
- Une équipe pour toutes les tâches créatives : scènes, personnages, intrigue et univers. Les images s'y ajoutent avec `add-scene-images`.
- Pour une scène : des idées indépendantes, un showrunner qui choisit, un dialoguiste par personnage, une plume et des relecteurs.
- Un modèle réglable par rôle, et des membres créés à partir d'un skill.
- Une comparaison à l'aveugle entre Solo et Équipe, avec leur coût.
- Un contrôle de continuité et de réalisme avant l'affichage.

Le contrôle de continuité agit pendant l'écriture. Les tests de `add-story-memory` agissent après, sur le chapitre fini. Les deux utilisent les mêmes attributs.

Hors périmètre : débat entre agents, chapitre écrit à plusieurs mains, note de qualité donnée par un modèle.

## Capabilities

### New Capabilities

- `creative-team`: composition, déroulement, coût et mesure de l'équipe, pour toute tâche créative.
- `scene-direction`: travail de l'équipe sur une scène, du choix de l'idée au texte.
- `continuity-check`: contradictions avec les fiches, le graphe et les secrets.

### Modified Capabilities

- `live-unslop`: règles proposées à partir des corrections de l'utilisateur.
- `out-of-story-mode`: tâches créatives demandées en HRP et protection contre les révélations.

## Impact

- Dépend de `add-story-memory`, archivé.
- Décision à accepter : ADR-0005.
- Consommation estimée, pour un contexte de 20 000 tokens et un chapitre de 2 000 : environ 3 fois plus de tokens en rythme Direct, et 4 à 5 fois plus en rythme Soigné. Le cache des providers peut réduire cet écart.
- En rythme Soigné, un chapitre peut dépasser la durée d'une requête : le design devra découper le travail en étapes enregistrées.
- `design.md` et `tasks.md` seront écrits après l'étape 2.
