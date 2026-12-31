# Proposal

## Why

Les apps de roleplay corrigent le slop après coup, ou pas du tout. Cette étape donne une app utilisable tous les jours : dicter, lire un chapitre nettoyé et parler hors de l'histoire dans le même champ.

## What Changes

- Écrire des histoires par chapitres, avec un texte qui arrive en continu et se sauvegarde au fur et à mesure.
- Vérifier chaque phrase avant de l'afficher, et relancer le modèle quand elle est refusée.
- Repérer les répétitions sur toute l'histoire, et refaire un seul passage à la fois.
- Utiliser à chaque génération un skill d'unslop en français, avec ses vérificateurs Python et des règles modifiables.
- Connecter n'importe quel provider en ligne, avec un modèle pour écrire et un petit modèle pour le reste.
- Ajouter le mode HRP dans le champ de saisie.
- Protéger l'app par un login, chiffrer les clés et héberger avec Docker.
- Un suivi global des coûts, avec des limites, des alertes et des blocages.

Hors périmètre : graphe de mémoire, fiches de personnages structurées, agents, images, import de skills, goût personnel, juge de paragraphe et calibrage (voir `add-skills-and-taste`). Une histoire a ici une seule fiche libre en Markdown.

## Capabilities

### New Capabilities

- `story-writing`: histoires, chapitres, texte en continu, sauvegarde, reprise, variantes et export.
- `live-unslop`: contrôle des phrases avant affichage, avec des règles modifiables.
- `model-connections`: providers, clés et rôles des modèles.
- `out-of-story-mode`: questions, précisions et réglages hors de l'histoire.
- `app-access`: login, protection des données et sauvegarde.
- `cost-control`: suivi des dépenses, limites et blocages.

### Modified Capabilities

Aucune.

## Impact

- Nouveau projet Next.js et PostgreSQL, avec Docker Compose, Caddy, un répartiteur et des sandbox Python.
- Décisions à accepter avant de coder : ADR-0001, 0002, 0003, 0007, 0008, 0010 à 0015, 0017 et 0019.
- Coût : le VPS et les appels aux modèles. Chaque coupure renvoie le contexte du chapitre.
