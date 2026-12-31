---
id: SPEC-0006
type: spec
name: Bibliothèque de skills
justified_by: [ADR-0008, ADR-0009, ADR-0015, ADR-0019]
---

# Spec Delta

## Purpose

Permet de réutiliser les skills partagés par la communauté, surtout ceux d'écriture et d'unslop, et d'exécuter leurs vérificateurs sans risque pour les données.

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

### Requirement: Script validé avant exécution
L'app MUST NOT exécuter un script d'un skill importé avant que l'utilisateur ait pu le lire et l'ait validé. Seul un script Python qui suit le format d'appel des vérificateurs MUST pouvoir tourner.

#### Scenario: Skill avec un vérificateur
- **WHEN** l'utilisateur importe un skill qui contient un vérificateur au bon format
- **THEN** l'app montre son code et ne l'exécute pas avant la validation

#### Scenario: Script inutilisable
- **WHEN** le script n'est pas en Python, ne suit pas le format ou demande une bibliothèque absente
- **THEN** l'app importe le skill, ignore le script et dit pourquoi

#### Scenario: Script mis à jour
- **WHEN** une nouvelle version du skill change un script validé
- **THEN** l'app demande une nouvelle validation avant de l'exécuter

### Requirement: Script isolé
Un script validé MUST s'exécuter sans accès à Internet, aux clés ni à la base, avec une durée et une mémoire limitées.

#### Scenario: Tentative de sortie
- **WHEN** un script essaie de joindre une adresse sur Internet
- **THEN** la tentative échoue et le chapitre continue

#### Scenario: Script trop long
- **WHEN** un script dépasse sa durée maximale
- **THEN** l'app l'arrête, marque le texte « non vérifié » et propose de désactiver le script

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

### Requirement: Fichiers ouverts à l'écart
L'app MUST ouvrir un fichier importé sans donner accès aux clés ni aux histoires. Elle MUST refuser une archive qui écrit hors de son dossier ou qui dépasse la taille permise une fois ouverte.

#### Scenario: Archive piégée
- **WHEN** l'utilisateur importe un `.zip` dont un chemin sort du dossier
- **THEN** l'app refuse l'import et dit pourquoi
