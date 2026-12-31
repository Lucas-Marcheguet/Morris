# Proposal

## Why

Les apps de roleplay existantes corrigent le slop après coup, ou pas du tout, et ne savent pas utiliser les skills d'unslop de la communauté. Cette première étape donne une app utilisable tous les jours : dicter, lire un chapitre déjà nettoyé, et parler hors de l'histoire dans le même champ.

## What Changes

- Écrire des histoires par chapitres, avec un texte qui arrive en continu et se sauvegarde au fur et à mesure.
- Vérifier chaque phrase avant de l'afficher, et relancer le modèle quand elle est refusée.
- Repérer les répétitions sur toute l'histoire, et refaire un seul passage à la fois.
- Apprendre les goûts de l'utilisateur à partir de ses extraits préférés et de ses réactions.
- Importer des skills `SKILL.md` depuis GitHub et les convertir en règles à valider.
- Connecter n'importe quel provider en ligne, avec un modèle pour écrire et un petit modèle pour le reste.
- Ajouter le mode HRP dans le champ de saisie.
- Protéger l'app par un login, chiffrer les clés et prévoir une version Docker.

Hors périmètre : graphe de mémoire, fiches de personnages structurées, agents, images. Une histoire a ici une seule fiche libre en Markdown.

## Capabilities

### New Capabilities

- `story-writing`: histoires, chapitres, texte en continu, sauvegarde, reprise, variantes et export.
- `live-unslop`: contrôle des phrases et des paragraphes avant affichage.
- `personal-taste`: extraits modèles et réactions de lecture.
- `skill-library`: import, mise à jour et usage des skills de la communauté.
- `model-connections`: providers, clés, rôles des modèles, coûts et plafonds.
- `out-of-story-mode`: questions, précisions et réglages hors de l'histoire.
- `app-access`: login, protection des données, sauvegarde et version de secours.

### Modified Capabilities

Aucune.

## Impact

- Nouveau projet Nuxt, base Turso, déploiement Vercel et image Docker.
- Décisions à accepter avant de coder : ADR-0001, ADR-0002 et ADR-0003.
- Coût : seulement les appels aux modèles. Chaque coupure renvoie le contexte du chapitre.
