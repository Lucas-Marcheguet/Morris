---
id: SPEC-0017
type: spec
name: Direction artistique
justified_by: [ADR-0005]
---

# Spec Delta

## Purpose

Fixe la direction artistique d'une histoire dès son début, et confie à un agent le prompt et les paramètres de chaque image, pour obtenir le bon résultat en moins d'essais.

## ADDED Requirements

### Requirement: Direction artistique fixée au début
L'app MUST proposer de fixer la direction artistique à la création d'une histoire : description, palette, lumière, cadrages, éléments à éviter et images témoins. Toutes les images de l'histoire MUST la suivre.

#### Scenario: Choix de la direction
- **WHEN** l'utilisateur décrit l'ambiance voulue à la création d'une histoire
- **THEN** l'app génère quelques images témoins de styles différents
- **AND** l'image choisie devient la référence visuelle de l'histoire

#### Scenario: Étape passée
- **WHEN** l'utilisateur passe cette étape
- **THEN** l'app la propose à nouveau à la première demande d'image

### Requirement: Direction protégée
L'agent MUST NOT modifier la direction artistique. Quand l'utilisateur la change, l'app MUST proposer de refaire les anciennes images, sans le faire d'office.

#### Scenario: Demande hors direction
- **WHEN** le prompt de l'utilisateur demande un style différent de la direction artistique
- **THEN** l'image suit la demande et la direction de l'histoire ne change pas

### Requirement: Images préparées en équipe
Quand le mode Équipe est actif, plusieurs concepts d'image MUST être cherchés séparément avant l'écriture du prompt. Le directeur artistique MUST en choisir un seul et n'en générer qu'un.

#### Scenario: Scène dans l'escalier
- **WHEN** l'utilisateur envoie `/image` en mode Équipe
- **THEN** l'équipe compare plusieurs cadrages et moments en texte, puis une seule image est générée

#### Scenario: Direction artistique en équipe
- **WHEN** l'utilisateur fixe la direction artistique d'une histoire en mode Équipe
- **THEN** chaque image témoin vient d'une proposition indépendante

### Requirement: Préparation par l'agent
Avant une génération, l'agent MUST écrire le prompt dans la forme attendue par le générateur, et choisir le générateur, le format, les portraits et les autres paramètres.

#### Scenario: Deux générateurs
- **WHEN** un générateur attend des phrases et l'autre des mots-clés
- **THEN** l'agent écrit un prompt adapté à celui qu'il utilise

#### Scenario: Choix du format
- **WHEN** la scène montre deux personnages dans un escalier vus en pied
- **THEN** l'agent choisit un format vertical, sauf si l'utilisateur en a demandé un autre

### Requirement: Paramètres possibles seulement
L'agent MUST choisir des paramètres que le générateur accepte, dans les limites fixées par l'utilisateur. Un paramètre donné par l'utilisateur MUST l'emporter sur celui de l'agent.

#### Scenario: Paramètre refusé par le générateur
- **WHEN** le générateur choisi n'accepte pas de prompt négatif
- **THEN** l'agent exprime les éléments à éviter autrement ou les laisse de côté, sans envoyer ce paramètre

### Requirement: Relecture avant le lancement
L'app MUST vérifier le prompt et les paramètres avant tout appel au générateur : personnages, tenues, lieu, direction artistique et limites des images. L'agent MUST corriger au plus une fois.

#### Scenario: Personnage oublié
- **WHEN** la scène montre deux personnages et que le prompt n'en décrit qu'un
- **THEN** l'agent corrige le prompt avant le lancement

### Requirement: Contrôle du résultat
Quand un modèle capable de lire les images est disponible, l'app MUST comparer le résultat à la demande. Elle MUST NOT relancer plus d'une fois sans accord, ni dépasser le quota du jour.

#### Scenario: Erreur visible
- **WHEN** l'image montre trois personnes au lieu de deux
- **THEN** l'agent corrige la cause probable et relance une fois

#### Scenario: Deuxième essai imparfait
- **WHEN** la seconde image a encore un défaut
- **THEN** l'app affiche la meilleure des deux, indique le défaut et propose « Relancer »

### Requirement: Réglages qui ont marché
L'app MUST garder les réglages des images que l'utilisateur conserve, et l'agent MUST partir de ces réglages pour les images suivantes de la même histoire.

#### Scenario: Image conservée
- **WHEN** l'utilisateur garde une image et en supprime deux autres
- **THEN** la demande suivante part des réglages de l'image gardée

### Requirement: Choix visibles
L'app MUST montrer les paramètres choisis par l'agent à côté du prompt final. L'utilisateur MUST pouvoir les modifier, les verrouiller pour l'histoire et relancer.

#### Scenario: Format verrouillé
- **WHEN** l'utilisateur verrouille le format 16:9
- **THEN** l'agent l'utilise pour toutes les images suivantes de l'histoire

### Requirement: Agent facultatif
L'utilisateur MUST pouvoir désactiver l'agent par histoire et choisir son modèle. Sans agent, l'app MUST assembler le prompt avec la scène, les fiches et la direction artistique.

#### Scenario: Agent en panne
- **WHEN** le modèle de l'agent ne répond pas
- **THEN** l'app génère l'image sans lui et l'indique

#### Scenario: Prompt envoyé tel quel
- **WHEN** l'utilisateur envoie un prompt avec « Tel quel »
- **THEN** l'agent ne modifie pas le texte et l'app vérifie seulement les limites des images
