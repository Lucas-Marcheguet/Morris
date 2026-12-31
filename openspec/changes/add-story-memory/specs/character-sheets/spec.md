---
id: SPEC-0008
type: spec
name: Fiches de personnages
justified_by: [ADR-0006]
---

# Spec Delta

## Purpose

Garde chaque personnage reconnaissable d'un chapitre à l'autre, par sa voix, ce qu'il veut et l'état où l'histoire l'a laissé.

## ADDED Requirements

### Requirement: Contenu d'une fiche
Une fiche MUST contenir le nom, les autres noms utilisés, l'apparence, ce que le personnage veut, ce qu'il craint, sa façon de parler et des répliques d'exemple.

#### Scenario: Voix d'un personnage
- **WHEN** un personnage présent dans la scène a trois répliques d'exemple
- **THEN** le rédacteur les reçoit avec sa fiche

### Requirement: État au fil des chapitres
L'app MUST distinguer ce qui définit un personnage de son état du moment : lieu, tenue, blessure, humeur. L'état MUST suivre la version choisie de chaque chapitre.

#### Scenario: Retour à une ancienne variante
- **WHEN** l'utilisateur choisit une variante où le personnage n'est pas blessé
- **THEN** son état redevient celui de cette variante

### Requirement: Fiches utiles à la scène
L'app MUST envoyer en entier les fiches des personnages présents ou cités dans la dictée, et seulement le nom et la relation des autres.

#### Scenario: Personnage absent
- **WHEN** Siem n'est ni présente ni citée
- **THEN** le rédacteur reçoit son nom et son lien avec Daphné, sans sa fiche complète

### Requirement: Champs protégés
L'utilisateur MUST pouvoir verrouiller un champ. Une mise à jour automatique MUST NOT modifier un champ verrouillé.

#### Scenario: Âge verrouillé
- **WHEN** l'âge d'un personnage est verrouillé et qu'un chapitre en donne un autre
- **THEN** la fiche ne change pas et l'app signale la contradiction

### Requirement: Création depuis la fiche libre
L'app MUST proposer des fiches à partir de la fiche libre et des chapitres existants, sans les enregistrer avant la validation de l'utilisateur.

#### Scenario: Histoire commencée à l'étape précédente
- **WHEN** l'utilisateur lance la création des fiches sur une histoire de dix chapitres
- **THEN** l'app propose une fiche par personnage récurrent, avec les passages utilisés

### Requirement: Attributs visibles
Une fiche MUST afficher en tête ses attributs au format `attribut: valeur`. L'utilisateur MUST pouvoir en créer, les modifier et les fixer dès la création du personnage. Les types MUST être texte, nombre, date, liste et palier.

#### Scenario: Départ de l'histoire
- **WHEN** l'utilisateur crée Daphné avec `âge: 28` et `caractère: indépendante`
- **THEN** ces valeurs s'appliquent dès le premier chapitre

### Requirement: Accès rapide aux attributs
L'utilisateur MUST pouvoir voir et modifier les attributs d'un personnage sans quitter le chapitre, depuis son nom dans le texte ou avec `@` dans le champ.

#### Scenario: Nom touché dans le texte
- **WHEN** l'utilisateur touche « Daphné » dans un chapitre
- **THEN** ses attributs du moment s'affichent par-dessus le texte, et il peut les modifier

### Requirement: Paliers de relation
Une relation MUST pouvoir être un attribut de type palier, par exemple `relation avec Daphné: complices`. L'utilisateur MUST pouvoir choisir le palier de départ et la liste ordonnée des paliers. Chaque personnage MUST avoir son propre palier envers l'autre.

#### Scenario: Sentiments décalés
- **WHEN** Daphné est à `attirée` et que le personnage principal est à `complices`
- **THEN** le rédacteur reçoit les deux valeurs et le décalage reste possible

### Requirement: Progression d'une relation
Un palier MUST NOT avancer de plus d'un cran par chapitre, sauf si l'utilisateur le dicte ou change la valeur. Une progression MUST s'appuyer sur un événement du chapitre et attendre la validation de l'utilisateur.

#### Scenario: Romance trop rapide
- **WHEN** la relation est à `complices` et que le rédacteur veut écrire une déclaration d'amour non dictée
- **THEN** le contexte lui indique que ce palier n'est pas encore atteint

#### Scenario: Palier proposé
- **WHEN** un chapitre justifie une progression
- **THEN** l'app propose `complices → attirés`, avec le passage qui la justifie

#### Scenario: Recul
- **WHEN** une dispute éloigne deux personnages
- **THEN** l'app peut proposer un palier plus bas
