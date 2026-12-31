---
id: SPEC-0025
type: spec
name: Suivi et limites des coûts
justified_by: [ADR-0012, ADR-0017]
---

# Spec Delta

## Purpose

Montre tout ce que l'app dépense et bloque les appels avant que la facture ne dépasse ce que l'utilisateur a fixé.

## ADDED Requirements

### Requirement: Toute dépense comptée
L'app MUST compter chaque appel payant, qu'il produise du texte, une image ou de la voix, y compris les tâches de fond et les appels qui échouent. Elle MUST garder pour chacun la date, l'histoire, la fonction, le modèle, la quantité et le coût estimé.

#### Scenario: Génération relancée
- **WHEN** une phrase refusée coupe la génération et la relance
- **THEN** les deux appels comptent dans le coût du chapitre

### Requirement: Dépense visible par chapitre
L'app MUST afficher les tokens de chaque chapitre, et leur coût estimé si le prix est connu.

#### Scenario: Prix inconnu
- **WHEN** le prix d'un modèle n'est pas renseigné
- **THEN** l'app affiche les tokens et la mention « coût inconnu », sans inventer de montant

### Requirement: Suivi global
L'app MUST montrer la dépense du jour et du mois, au total et par histoire, par fonction, par provider et par modèle, avec son évolution. Elle MUST présenter les montants comme des estimations.

#### Scenario: Jour coûteux
- **WHEN** l'utilisateur ouvre un jour où la dépense a monté
- **THEN** l'app montre les appels qui la composent

### Requirement: Limites réglables
L'utilisateur MUST pouvoir fixer des limites par jour et par mois, pour toute l'app, pour une histoire et pour un provider. Un appel MUST respecter toutes les limites qui le concernent.

#### Scenario: Limite d'une seule histoire
- **WHEN** une histoire atteint sa limite et que la limite globale n'est pas atteinte
- **THEN** seule cette histoire est bloquée

### Requirement: Alerte avant le blocage
L'app MUST prévenir quand la dépense atteint une part réglable d'une limite, 80 % par défaut.

#### Scenario: Limite proche
- **WHEN** la dépense du mois atteint 80 % de la limite
- **THEN** l'app affiche le reste disponible, sans interrompre l'écriture

### Requirement: Blocage à la limite
Quand une limite est atteinte, l'app MUST refuser tout nouvel appel payant qu'elle concerne. Un chapitre en cours MUST se terminer. La lecture, la modification à la main, l'export et la sauvegarde MUST rester possibles.

#### Scenario: Plafond mensuel atteint
- **WHEN** la dépense estimée du mois atteint le plafond
- **THEN** l'app refuse de lancer un nouveau chapitre et propose de relever le plafond
- **AND** le chapitre en cours se termine
- **AND** la dictée reste dans le champ

#### Scenario: Tâche de fond
- **WHEN** la limite est atteinte avant une tâche qui suit un chapitre, comme un résumé
- **THEN** l'app garde la tâche en attente et l'indique

### Requirement: Refus avant le dépassement
Avant une opération, l'app MUST estimer son coût et la refuser si l'estimation dépasse le reste. Deux opérations lancées en même temps MUST NOT utiliser deux fois le même reste.

#### Scenario: Deux chapitres en même temps
- **WHEN** le reste ne couvre qu'un chapitre et que l'utilisateur en lance deux dans deux histoires
- **THEN** un seul s'écrit et l'app explique le refus de l'autre

### Requirement: Déblocage par l'utilisateur
L'app MUST NOT relever une limite d'elle-même. Un blocage MUST cesser seulement quand l'utilisateur relève ou retire la limite, ou quand une nouvelle période commence.

#### Scenario: Limite relevée
- **WHEN** l'utilisateur relève la limite
- **THEN** les tâches en attente reprennent et un nouveau chapitre peut démarrer

### Requirement: Modèles au prix inconnu
L'app MUST prévenir qu'une limite en argent ne compte pas les appels au prix inconnu. L'utilisateur MUST pouvoir bloquer ces modèles.

#### Scenario: Blocage demandé
- **WHEN** l'utilisateur bloque les modèles au prix inconnu et en choisit un comme rédacteur
- **THEN** l'app refuse le chapitre et propose de saisir le prix
