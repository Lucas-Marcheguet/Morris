# Proposal

## Why

La première étape refuse les clichés d'une liste de départ. Elle ne sait pas encore utiliser les skills d'unslop de la communauté, juger ce qu'une règle ne voit pas, ni apprendre les goûts de l'utilisateur.

## What Changes

- Importer des skills `SKILL.md` depuis GitHub et les convertir en règles à valider.
- Exécuter leurs vérificateurs Python, isolés, après validation.
- Faire juger chaque paragraphe par le petit modèle quand un skill le demande.
- Calibrer les règles sur les textes de l'utilisateur.
- Essayer une règle sur les anciens chapitres avant de l'activer.
- Ouvrir les fichiers importés dans une sandbox.
- Apprendre ses goûts à partir de ses extraits préférés et de ses réactions.

Hors périmètre : fiches de personnages, graphe de mémoire, équipe, images.

## Capabilities

### New Capabilities

- `skill-library`: import, mise à jour et usage des skills de la communauté.
- `personal-taste`: extraits modèles et réactions de lecture.

### Modified Capabilities

- `live-unslop`: jugement par paragraphe, calibrage et essai à blanc.

## Impact

- Dépend de `add-live-writing`, archivé.
- S'appuie sur les décisions ADR-0002, ADR-0008, ADR-0009 et ADR-0010.
- Un appel au petit modèle par paragraphe quand le juge est actif.
