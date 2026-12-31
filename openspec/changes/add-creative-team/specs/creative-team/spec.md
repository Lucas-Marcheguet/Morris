---
id: SPEC-0013
type: spec
name: Équipe créative
justified_by: [ADR-0005, ADR-0013]
---

# Spec Delta

## Purpose

Fait travailler plusieurs modèles spécialisés sur les tâches créatives, pour obtenir des idées moins attendues et un meilleur texte avec des modèles moins chers.

## ADDED Requirements

### Requirement: Mode Créativité
L'app MUST proposer les réglages Solo et Équipe par histoire. L'utilisateur MUST pouvoir changer de réglage pour une seule demande, depuis le champ de saisie.

#### Scenario: Scène importante
- **WHEN** une histoire est en Solo et que l'utilisateur choisit Équipe pour la prochaine dictée
- **THEN** l'équipe écrit ce chapitre et l'histoire revient en Solo

### Requirement: Tâches couvertes
L'équipe MUST pouvoir travailler sur une scène, un personnage, un élément d'intrigue ou un élément d'univers.

#### Scenario: Nouveau personnage
- **WHEN** l'utilisateur demande un personnage secondaire en mode Équipe
- **THEN** l'app propose plusieurs personnages vraiment différents, sous forme de fiches à valider

### Requirement: Un rôle par membre
Chaque membre MUST avoir une seule mission et ne recevoir que les informations utiles à cette mission.

#### Scenario: Contexte réduit
- **WHEN** un membre cherche des idées pour une scène
- **THEN** il reçoit la dictée, le résumé récent, les personnages présents et les pistes ouvertes, sans les chapitres entiers

### Requirement: Idées indépendantes
Au moins trois idées MUST être cherchées en parallèle, chacune avec une contrainte différente. Un membre MUST NOT voir les idées des autres.

#### Scenario: Trois directions
- **WHEN** l'équipe prépare une scène de retrouvailles
- **THEN** une idée part de l'humour, une autre d'une piste ouverte et une autre du lieu

#### Scenario: Idées trop proches
- **WHEN** deux idées racontent la même chose
- **THEN** l'app en garde une et demande une seule fois un remplacement

### Requirement: Critique indépendante
Les relecteurs MUST donner leur avis sans voir celui des autres, sur un seul tour. Chaque remarque MUST citer un passage et proposer un changement précis.

#### Scenario: Deux avis opposés
- **WHEN** deux relecteurs se contredisent
- **THEN** le showrunner tranche et l'équipe n'ouvre pas de discussion

### Requirement: Choix de l'idée
Par défaut, le showrunner MUST choisir l'idée et écarter la plus attendue à qualité comparable. L'utilisateur MUST pouvoir demander à choisir lui-même.

#### Scenario: Choix par l'utilisateur
- **WHEN** l'option « Je choisis » est active
- **THEN** l'app montre chaque idée en une phrase et attend le choix avant d'écrire

#### Scenario: Goûts de l'utilisateur
- **WHEN** l'utilisateur a déjà choisi plusieurs idées dans une histoire
- **THEN** le showrunner reçoit ses derniers choix et les idées qu'il a écartées

### Requirement: Une seule plume
Un seul membre MUST écrire le texte final d'une demande.

#### Scenario: Chapitre en équipe
- **WHEN** cinq membres ont participé à un chapitre
- **THEN** tout le texte affiché vient de la plume, sauf les phrases retouchées par l'unslop ou la continuité

### Requirement: Demande de l'utilisateur prioritaire
L'équipe MUST respecter la dictée, les consignes actives et la direction artistique. Elle MUST NOT remplacer une action ou une réplique dictée.

#### Scenario: Réplique dictée
- **WHEN** la dictée contient une réplique entre guillemets
- **THEN** la réplique apparaît mot pour mot dans le chapitre

### Requirement: Modèle par rôle
L'utilisateur MUST pouvoir choisir le modèle de chaque rôle, avec des providers différents.

#### Scenario: Meilleur modèle pour la plume
- **WHEN** l'utilisateur donne un modèle bon marché à l'équipe et un modèle plus fort à la plume
- **THEN** seul le texte final utilise le modèle le plus fort

### Requirement: Membres personnalisés
L'utilisateur MUST pouvoir modifier, ajouter ou retirer des membres, et en créer un à partir d'un skill importé. Une équipe MUST NOT dépasser huit membres.

#### Scenario: Membre créé depuis un skill
- **WHEN** l'utilisateur crée un relecteur à partir d'un skill de comédie
- **THEN** ce relecteur donne son avis selon ce skill, sans exécuter de script

### Requirement: Coût annoncé et limité
L'app MUST estimer le coût d'un chapitre en Solo et en Équipe avant l'activation. L'utilisateur MUST pouvoir fixer un maximum par demande.

#### Scenario: Équipe plus chère que le modèle seul
- **WHEN** les modèles choisis rendent l'équipe plus chère que le rédacteur seul
- **THEN** l'app l'indique avant l'activation, avec l'écart estimé

#### Scenario: Maximum presque atteint
- **WHEN** le travail préparatoire a consommé presque tout le maximum
- **THEN** l'app saute les étapes facultatives et garde de quoi écrire le chapitre

### Requirement: Comparaison à l'aveugle
L'utilisateur MUST pouvoir faire écrire la même dictée en Solo et en Équipe, sans savoir qui a écrit quoi. L'app MUST révéler les auteurs et les coûts après son choix.

#### Scenario: Test sur une dictée
- **WHEN** l'utilisateur lance une comparaison
- **THEN** les deux versions s'affichent dans un ordre aléatoire, et celle qu'il choisit devient la version du chapitre

#### Scenario: Bilan
- **WHEN** une histoire compte plusieurs comparaisons
- **THEN** l'app affiche le nombre de choix pour chaque réglage et le coût moyen, sans conclure avant dix comparaisons

### Requirement: Travail de l'équipe consultable
Les idées, le plan et les remarques MUST rester cachés pendant l'écriture. L'utilisateur MUST pouvoir les ouvrir après la lecture et reprendre une idée écartée.

#### Scenario: Idée reprise
- **WHEN** l'utilisateur ouvre les idées écartées et en choisit une
- **THEN** l'app écrit une nouvelle variante du chapitre avec cette idée

### Requirement: Membre en panne
Quand un membre échoue, l'équipe MUST continuer sans lui et l'indiquer. Si la plume échoue, l'app MUST proposer un autre modèle et garder la préparation.

#### Scenario: Provider indisponible
- **WHEN** le modèle d'un relecteur ne répond pas
- **THEN** le chapitre s'écrit avec les avis des autres
