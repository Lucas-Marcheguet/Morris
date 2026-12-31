---
id: SPEC-0006
type: spec
name: Bibliothèque de skills
---

# Spec Delta

## Purpose

Permet de réutiliser les skills partagés par la communauté, surtout ceux d'écriture et d'unslop, sans exécuter leur code.

## ADDED Requirements

### Requirement: Import d'un skill
L'app MUST importer un skill depuis un dépôt GitHub public, un dossier de ce dépôt, un lien vers un `SKILL.md`, ou un fichier `.md` ou `.zip`.

#### Scenario: Dépôt avec plusieurs skills
- **WHEN** l'utilisateur colle le lien d'un dépôt qui contient plusieurs `SKILL.md`
- **THEN** l'app les liste avec leur nom et leur description, et importe ceux qu'il choisit

#### Scenario: Skill invalide
- **WHEN** le `SKILL.md` n'a ni nom ni description
- **THEN** l'app refuse l'import et indique ce qui manque

### Requirement: Version figée
L'app MUST garder la version exacte d'un skill au moment de l'import. Une mise à jour MUST montrer les différences et attendre l'accord de l'utilisateur.

#### Scenario: Skill modifié par son auteur
- **WHEN** le dépôt d'origine change après l'import
- **THEN** le skill installé ne change pas tant que l'utilisateur n'a pas accepté les différences

### Requirement: Aucun script exécuté
L'app MUST traiter les skills comme du texte. Elle MUST NOT exécuter les scripts qu'ils contiennent.

#### Scenario: Skill avec un script
- **WHEN** l'utilisateur importe un skill qui contient `scripts/score.py`
- **THEN** l'app l'importe, signale que le script sera ignoré et ne l'exécute jamais

### Requirement: Rôle d'un skill
L'utilisateur MUST pouvoir donner à chaque skill un rôle par histoire : style, envoyé au rédacteur, ou contrôle, converti en règles.

#### Scenario: Skill de style
- **WHEN** un skill a le rôle style dans une histoire
- **THEN** le rédacteur le reçoit à chaque chapitre, sans que l'utilisateur ait à le rappeler

### Requirement: Priorité entre skills
L'app MUST permettre d'ordonner les skills actifs d'une histoire. En cas de conflit entre deux règles, celle du skill le plus haut MUST gagner.

#### Scenario: Deux consignes opposées
- **WHEN** le skill personnel autorise les tirets de dialogue et qu'un skill importé plus bas les interdit
- **THEN** les tirets de dialogue sont acceptés

### Requirement: Conversion en règles
L'app MUST convertir un skill de contrôle en règles automatiques et en critères de jugement. Une règle MUST NOT s'appliquer avant la validation de l'utilisateur.

#### Scenario: Validation des règles
- **WHEN** l'app a converti un skill
- **THEN** chaque règle s'affiche avec son type, l'extrait du skill dont elle vient et un exemple refusé
- **AND** l'utilisateur peut l'accepter, la modifier ou la rejeter

#### Scenario: Règle trop lente
- **WHEN** un motif met trop de temps à vérifier le texte de test
- **THEN** l'app le rejette et explique pourquoi

### Requirement: Skill lancé sur un chapitre
L'utilisateur MUST pouvoir lancer un skill sur un chapitre terminé. Le résultat MUST être une nouvelle variante, comparée à l'original.

#### Scenario: Passe d'unslop à la demande
- **WHEN** l'utilisateur lance `humaniseur-fr` sur un chapitre
- **THEN** l'app affiche l'original et la nouvelle version côte à côte, ou l'un sous l'autre sur téléphone
- **AND** l'original reste la version choisie tant que l'utilisateur n'a pas accepté l'autre
