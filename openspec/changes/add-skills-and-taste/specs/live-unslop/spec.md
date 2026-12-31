# Spec Delta

## ADDED Requirements

### Requirement: Jugement par paragraphe
Quand un skill contient des critères impossibles à vérifier automatiquement, l'app MUST les faire juger par le petit modèle avant d'afficher le paragraphe. L'utilisateur MUST pouvoir désactiver ce contrôle par histoire. Tant que le contrôle est actif, le texte s'affiche par paragraphes, et une phrase dictée MUST NOT être corrigée.

#### Scenario: Paragraphe refusé
- **WHEN** le petit modèle juge qu'un paragraphe explique une émotion déjà montrée
- **THEN** le paragraphe est corrigé avant d'apparaître, et compte dans le plafond

#### Scenario: Juge trop lent
- **WHEN** le petit modèle ne répond pas en 3 secondes
- **THEN** le paragraphe s'affiche avec la marque « non vérifié »

#### Scenario: Phrase dictée
- **WHEN** le juge critique une phrase qui reprend la dictée
- **THEN** la phrase reste telle quelle

### Requirement: Calibrage sur les textes de l'utilisateur
L'utilisateur MUST pouvoir donner des chapitres qu'il aime et d'autres qu'il trouve artificiels. L'app MUST montrer combien de fois chaque règle se déclenche dans chaque groupe, à longueur égale, avant sa validation.

#### Scenario: Règle utile
- **WHEN** une règle se déclenche surtout dans les chapitres artificiels
- **THEN** l'app recommande de la garder et montre les phrases en cause

#### Scenario: Règle trop large
- **WHEN** une règle se déclenche autant dans les chapitres aimés
- **THEN** l'app recommande de l'assouplir ou de la rejeter

#### Scenario: Trop peu de textes
- **WHEN** l'utilisateur a donné moins de deux chapitres par groupe
- **THEN** l'app affiche les résultats sans faire de recommandation

### Requirement: Essai à blanc d'une règle
Avant d'activer une règle, l'utilisateur MUST pouvoir voir ce qu'elle aurait refusé dans les chapitres déjà écrits. L'essai MUST NOT modifier un chapitre.

#### Scenario: Fausse alerte visible
- **WHEN** l'utilisateur essaie une règle avant de l'activer
- **THEN** l'app montre les phrases qu'elle aurait refusées, avec leur chapitre
