---
id: SPEC-0003
type: spec
name: Connexions aux modèles
justified_by: [ADR-0002, ADR-0012]
---

# Spec Delta

## Purpose

Permet d'écrire avec n'importe quel provider en ligne, de changer de modèle à tout moment et de garder la main sur les dépenses.

## ADDED Requirements

### Requirement: Ajout d'un provider
L'app MUST permettre d'ajouter un provider connu avec une clé, ou un provider compatible OpenAI avec son adresse et sa clé. L'utilisateur MUST pouvoir préciser librement, par leur nom, les modèles de chaque provider.

#### Scenario: Provider personnalisé
- **WHEN** l'utilisateur saisit une adresse compatible OpenAI, une clé et un modèle
- **THEN** l'app fait un appel de test et rend le modèle disponible si l'appel réussit

#### Scenario: Clé refusée
- **WHEN** le provider refuse la clé pendant le test
- **THEN** l'app affiche l'erreur du provider et n'enregistre pas la connexion

#### Scenario: Nouveau modèle
- **WHEN** l'utilisateur ajoute un nom de modèle à un provider déjà enregistré
- **THEN** l'app le teste et le rend disponible, sans redemander la clé

### Requirement: Capacités mesurées
L'app MUST tester si un modèle sait écrire en continu et continuer un texte commencé, puis choisir la méthode de correction selon le résultat.

#### Scenario: Continuation impossible
- **WHEN** le test de continuation échoue
- **THEN** le modèle reste utilisable comme rédacteur, avec la retouche par le petit modèle
- **AND** l'app l'indique à côté du modèle

### Requirement: Un modèle par rôle
L'app MUST confier chaque tâche à un rôle, et chaque histoire MUST pouvoir choisir le modèle de chaque rôle, chez des providers différents. Cette étape a deux rôles : le rédacteur pour l'histoire, et le petit modèle pour retoucher les phrases refusées et répondre en HRP.

#### Scenario: Changement de rédacteur
- **WHEN** l'utilisateur change de rédacteur au milieu d'une histoire
- **THEN** le chapitre suivant utilise le nouveau modèle avec le même contexte

### Requirement: Dépense visible et plafonnée
L'app MUST afficher les tokens de chaque chapitre, et leur coût estimé si le prix est connu. L'utilisateur MUST pouvoir fixer un plafond mensuel.

#### Scenario: Plafond mensuel atteint
- **WHEN** la dépense estimée du mois atteint le plafond
- **THEN** l'app refuse de lancer un nouveau chapitre et propose de relever le plafond
- **AND** le chapitre en cours se termine

#### Scenario: Prix inconnu
- **WHEN** le prix d'un modèle n'est pas renseigné
- **THEN** l'app affiche les tokens et la mention « coût inconnu », sans inventer de montant

### Requirement: Panne d'un provider
Quand un provider échoue, l'app MUST garder le texte accepté et permettre de continuer avec un autre modèle.

#### Scenario: Limite de requêtes atteinte
- **WHEN** le provider répond que la limite est atteinte au milieu d'un chapitre
- **THEN** l'app affiche la raison et propose « Réessayer » ou « Continuer avec un autre modèle »
