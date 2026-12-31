---
id: SPEC-0011
type: spec
name: Vérifications de l'histoire
justified_by: [ADR-0006]
---

# Spec Delta

## Purpose

Vérifie après chaque chapitre que l'histoire respecte ce qui a été établi, et signale ce qu'un changement a cassé, comme des tests de non-régression sur du code.

## ADDED Requirements

### Requirement: Vérifications tirées des fiches
Chaque attribut verrouillé et chaque fait épinglé MUST devenir une vérification, sans travail supplémentaire. L'utilisateur MUST pouvoir en ajouter au format `personnage.attribut: valeur`.

#### Scenario: Attribut verrouillé
- **WHEN** l'utilisateur verrouille `âge: 28` sur la fiche de Daphné
- **THEN** l'app vérifie `Daphné.âge: 28` à chaque chapitre

### Requirement: Résultat décidé sans modèle
Un modèle MUST seulement relever ce que le chapitre affirme, avec le passage exact. La comparaison avec la valeur attendue MUST toujours donner le même résultat pour les mêmes relevés.

#### Scenario: Contradiction
- **WHEN** le chapitre dit « ses vingt-six ans » à propos de Daphné et que la fiche indique 28
- **THEN** la vérification échoue et montre le passage, la valeur attendue et sa source

#### Scenario: Passage introuvable
- **WHEN** le passage relevé n'existe pas dans le chapitre
- **THEN** l'app ignore ce relevé et ne signale pas d'échec

### Requirement: Quatre résultats possibles
Une vérification MUST être respectée, contredite, non mentionnée ou non vérifiée. L'app MUST NOT présenter un fait non mentionné ou non vérifié comme respecté.

#### Scenario: Relevé en échec
- **WHEN** le modèle qui relève les faits ne répond pas
- **THEN** les vérifications du chapitre sont « non vérifiées » et l'app propose de les relancer

### Requirement: Valeur selon le chapitre
Une vérification MUST utiliser la valeur valable au moment du chapitre.

#### Scenario: Anniversaire
- **WHEN** Daphné passe à 29 ans au chapitre 20
- **THEN** le chapitre 12 est vérifié avec 28 et le chapitre 21 avec 29

### Requirement: Paroles des personnages
Ce qu'un personnage dit MUST être distingué de ce que la narration établit.

#### Scenario: Mensonge
- **WHEN** un personnage annonce avoir 35 ans alors que sa fiche en indique 28
- **THEN** la vérification n'échoue pas et l'app note « dit par ce personnage »

### Requirement: Suite d'un échec
Pour chaque échec, l'app MUST proposer de corriger le passage, de changer le fait à partir de ce chapitre ou d'accepter l'exception. Elle MUST NOT choisir à la place de l'utilisateur.

#### Scenario: Exception acceptée
- **WHEN** l'utilisateur accepte une exception
- **THEN** ce passage ne provoque plus d'échec, mais la vérification reste active ailleurs

### Requirement: Relance après un changement
Quand un ancien chapitre, un fait ou une branche change, l'app MUST relancer les vérifications concernées sur les chapitres suivants. Elle MUST montrer d'abord les échecs nouveaux.

#### Scenario: Ancien chapitre modifié
- **WHEN** l'utilisateur modifie le chapitre 6 et que le chapitre 11 le contredit maintenant
- **THEN** l'app signale le chapitre 11, sans répéter les échecs déjà connus

### Requirement: Calendrier de l'histoire
Chaque scène MUST avoir une date ou un ordre dans le temps, précis ou approximatif. L'app MUST signaler deux scènes incompatibles.

#### Scenario: Deux lieux à la fois
- **WHEN** un personnage est dans deux villes à la même heure
- **THEN** l'app signale l'incompatibilité avec les deux passages

#### Scenario: Date floue
- **WHEN** un chapitre dit seulement « quelques jours plus tard »
- **THEN** l'app garde l'ordre des scènes, sans inventer de date ni signaler d'erreur

### Requirement: Banc d'essai de l'écriture
L'utilisateur MUST pouvoir choisir des dictées de référence et les rejouer après un changement de modèle, de skill ou de règle. L'app MUST comparer les faits contredits, les phrases refusées et le coût, sans donner de note de qualité.

#### Scenario: Changement de modèle
- **WHEN** l'utilisateur change de rédacteur et rejoue cinq dictées de référence
- **THEN** l'app affiche les anciens et les nouveaux textes côte à côte, avec ces trois mesures
- **AND** l'histoire d'origine ne change pas
