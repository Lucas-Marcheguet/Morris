---
id: SPEC-0022
type: spec
name: Mécaniques de jeu
justified_by: [ADR-0006, ADR-0008, ADR-0009, ADR-0013, ADR-0016]
---

# Spec Delta

## Purpose

Donne à une histoire interactive des règles de jeu que le code applique, et que le rédacteur raconte sans pouvoir les tricher.

## ADDED Requirements

### Requirement: Mécanique écrite par un agent
L'utilisateur MUST pouvoir décrire une mécanique, et un agent MUST en écrire le code et des cas d'essai, les exécuter à l'écart et corriger avant de la proposer. L'utilisateur MUST pouvoir choisir le modèle de l'agent.

#### Scenario: Inventaire
- **WHEN** l'utilisateur demande un inventaire limité à cinq objets
- **THEN** l'agent propose la mécanique, ses cas d'essai et leurs résultats

#### Scenario: Agent bloqué
- **WHEN** les cas d'essai échouent encore après plusieurs corrections
- **THEN** l'app montre ce qui échoue et ne propose pas d'activer la mécanique

### Requirement: Validation avant l'histoire
Une mécanique MUST NOT s'appliquer à une histoire avant que l'utilisateur l'ait lue et validée. Toute modification MUST demander une nouvelle validation.

#### Scenario: Mécanique corrigée
- **WHEN** l'agent modifie une mécanique active
- **THEN** l'ancienne version reste active jusqu'à la validation de la nouvelle

### Requirement: Source d'une valeur
Chaque valeur d'une mécanique MUST pouvoir venir d'un dé, de l'utilisateur ou de l'IA. Le dé est facultatif. L'utilisateur MUST pouvoir fixer une source par défaut et la changer au moment de décider. Une valeur de l'IA MUST respecter les limites de la mécanique.

#### Scenario: Valeur choisie par l'utilisateur
- **WHEN** l'utilisateur fixe lui-même les dégâts au lieu de lancer le dé
- **THEN** la mécanique applique cette valeur et met l'état à jour

#### Scenario: Valeur choisie par l'IA
- **WHEN** la source d'une valeur est l'IA
- **THEN** l'app montre la valeur et sa raison, et l'utilisateur peut la remplacer

#### Scenario: Hors limites
- **WHEN** l'IA propose une valeur hors des limites
- **THEN** l'app la refuse et en demande une autre

### Requirement: Lancer du dé par le joueur
Quand une valeur vient du dé, le joueur MUST lancer le jet en cliquant sur le dé. L'app MUST animer le lancer et finir sur la face tirée. Elle MUST NOT commencer le chapitre avant le résultat.

#### Scenario: Avant le clic
- **WHEN** une tentative demande un jet
- **THEN** l'app montre le dé et attend le clic du joueur

#### Scenario: Clic sur le dé
- **WHEN** le joueur clique sur le dé
- **THEN** l'animation joue et s'arrête sur le résultat, puis le chapitre commence

### Requirement: Nombre de faces
L'IA MUST choisir le nombre de faces du dé. Le joueur MUST pouvoir le changer avant de lancer. L'app MUST alors déplacer le seuil de réussite pour garder la probabilité la plus proche.

#### Scenario: Dé changé par le joueur
- **WHEN** l'IA propose un dé à 20 faces et le joueur en choisit 6
- **THEN** le jet donne un nombre de 1 à 6

#### Scenario: Seuil qui suit le dé
- **WHEN** le jet réussit à 11 ou plus sur 20 faces et le joueur choisit 6 faces
- **THEN** le jet réussit à 4 ou plus

### Requirement: Résultat calculé avant l'écriture
L'app MUST calculer le résultat avant le chapitre et le donner au rédacteur. Quand la dictée fixe elle-même le résultat, la dictée MUST l'emporter.

#### Scenario: Jet raté
- **WHEN** l'utilisateur dicte une tentative et que le jet échoue
- **THEN** le chapitre raconte l'échec

#### Scenario: Mécanique en panne
- **WHEN** une mécanique active ne répond pas
- **THEN** l'app le dit avant d'écrire et propose de continuer sans elle

### Requirement: Valeurs conservées
Régénérer un chapitre MUST garder les mêmes valeurs, quelle que soit leur source. L'utilisateur MUST pouvoir demander explicitement de les changer.

#### Scenario: Nouvelle variante
- **WHEN** l'utilisateur régénère un chapitre où le jet a échoué
- **THEN** le jet échoue encore dans la nouvelle variante

### Requirement: État visible et suivi
L'app MUST montrer chaque résultat avec son calcul, et l'état qui en découle. L'état MUST suivre la version choisie de chaque chapitre.

#### Scenario: Retour à une variante
- **WHEN** l'utilisateur choisit une variante où la clé n'a pas été perdue
- **THEN** la clé revient dans l'inventaire

### Requirement: Mécanique partagée
Une mécanique MUST pouvoir être exportée et importée comme un skill, avec la même validation que tout script importé.

#### Scenario: Système de jeu importé
- **WHEN** l'utilisateur importe une mécanique
- **THEN** elle ne tourne pas avant sa validation