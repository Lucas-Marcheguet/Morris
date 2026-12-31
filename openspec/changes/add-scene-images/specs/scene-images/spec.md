---
id: SPEC-0016
type: spec
name: Images de décor
---

# Spec Delta

## Purpose

Donne un décor visuel à l'histoire, cohérent d'un chapitre à l'autre, sans ralentir l'écriture ni multiplier les images.

## ADDED Requirements

### Requirement: Image au changement de lieu
L'app MUST demander une image de fond quand la scène change de lieu. Elle MUST NOT en demander une quand le lieu reste le même.

#### Scenario: Nouveau lieu
- **WHEN** la scène passe du restaurant au bord de Loire, jamais vu
- **THEN** l'app génère un fond pour le bord de Loire

#### Scenario: Déplacement dans le même lieu
- **WHEN** un personnage change de table dans le restaurant
- **THEN** le fond ne change pas

### Requirement: Réutilisation d'un décor
L'app MUST réutiliser l'image d'un lieu déjà vu. Une variante MUST être créée seulement si le moment de la journée change nettement ou si l'histoire a transformé le lieu.

#### Scenario: Retour au restaurant
- **WHEN** l'histoire revient au restaurant le soir et qu'une image du soir existe
- **THEN** l'app l'affiche sans appeler de générateur

### Requirement: Écriture jamais bloquée
La génération d'une image MUST NOT retarder ni interrompre le texte.

#### Scenario: Générateur en panne
- **WHEN** le générateur échoue
- **THEN** le chapitre continue avec le fond précédent et l'app propose de réessayer

### Requirement: Fond sans personnage
Un fond généré automatiquement MUST montrer le lieu seul, pour rester réutilisable.

#### Scenario: Scène à deux
- **WHEN** Daphné et le personnage principal arrivent dans un lieu jamais vu
- **THEN** le fond montre le lieu sans eux

### Requirement: Portrait de référence
L'app MUST créer le portrait de référence d'un personnage à partir de sa fiche et de la direction artistique. L'utilisateur MUST le valider avant son usage. L'app MUST NOT proposer d'importer une photo.

#### Scenario: Création du portrait
- **WHEN** l'utilisateur demande le portrait d'un personnage
- **THEN** l'app propose plusieurs portraits et garde celui qu'il choisit

#### Scenario: Apparence modifiée
- **WHEN** l'utilisateur change la coupe de cheveux dans la fiche
- **THEN** l'app signale que le portrait n'est plus à jour et propose de le refaire

### Requirement: Personnages reconnaissables
Quand une image montre un personnage, l'app MUST envoyer son portrait de référence et sa tenue du moment, si le générateur les accepte.

#### Scenario: Générateur sans référence
- **WHEN** le générateur n'accepte pas d'image de référence
- **THEN** l'app envoie la description de la fiche et indique que la ressemblance n'est pas garantie

### Requirement: Contrôle de l'utilisateur
L'utilisateur MUST pouvoir refaire, remplacer, supprimer ou désactiver les images, et choisir entre génération automatique et sur demande.

#### Scenario: Images sur demande
- **WHEN** la génération automatique est désactivée
- **THEN** aucune image n'est créée tant que l'utilisateur ne la demande pas

### Requirement: Lisibilité du texte
Le texte MUST rester lisible sur toute image de fond, avec un contraste d'au moins 4,5 pour 1.

#### Scenario: Fond clair
- **WHEN** le fond généré est très clair
- **THEN** le texte garde un contraste d'au moins 4,5 pour 1
