---
id: SPEC-0002
type: spec
name: Unslop en direct
justified_by: [ADR-0002]
---

# Spec Delta

## Purpose

Empêche les tournures artificielles d'arriver à l'écran, en contrôlant le texte pendant que le modèle l'écrit.

## ADDED Requirements

### Requirement: Phrase vérifiée avant affichage
L'app MUST vérifier chaque phrase avec les règles actives avant de l'afficher. Une phrase refusée MUST NOT apparaître dans le chapitre, sauf si le plafond de corrections est atteint.

#### Scenario: Cliché refusé
- **WHEN** le modèle écrit « Il y eut un instant suspendu » et qu'une règle bannit « instant suspendu »
- **THEN** la phrase n'est pas affichée et une autre phrase la remplace

### Requirement: Types de règles automatiques
L'app MUST gérer sept types de règles : expression bannie, motif, nom banni, quota par chapitre, réplique en écho, rythme et structure. Le même texte MUST toujours donner le même résultat.

#### Scenario: Réplique en écho
- **WHEN** « — Tu fixes le sol. » est suivi de « — Je fixe le sol. »
- **THEN** la seconde réplique est refusée

#### Scenario: Réponse légitime
- **WHEN** « — Tu as faim ? » est suivi de « — Oui, je n'ai rien mangé depuis ce matin. »
- **THEN** la seconde réplique est acceptée

#### Scenario: Quota dépassé
- **WHEN** un chapitre contient déjà trois comparaisons et que le quota est de trois
- **THEN** la phrase qui en contient une quatrième est refusée

#### Scenario: Phrases courtes en série
- **WHEN** une règle de rythme limite à trois les phrases courtes qui se suivent dans la narration
- **THEN** la quatrième est refusée, sans compter les répliques

#### Scenario: Débuts répétés
- **WHEN** trois paragraphes de suite commencent par « Elle »
- **THEN** le début du troisième est refusé

#### Scenario: Tiret de dialogue
- **WHEN** une règle limite les tirets cadratins
- **THEN** les tirets qui ouvrent une réplique ne comptent pas

### Requirement: Reprise après un refus
Quand le rédacteur sait continuer un texte commencé, l'app MUST le relancer à partir du dernier texte accepté, en lui donnant la raison du refus.

#### Scenario: Modèle qui sait continuer
- **WHEN** la quatrième phrase d'un chapitre est refusée
- **THEN** le modèle reprend après la troisième phrase, sans répéter les trois premières

### Requirement: Retouche pour les autres modèles
Quand le rédacteur ne sait pas continuer un texte commencé, l'app MUST faire réécrire la phrase refusée par le petit modèle, sans arrêter le rédacteur.

#### Scenario: Modèle qui refuse la continuation
- **WHEN** le rédacteur est un modèle Claude récent et qu'une phrase est refusée
- **THEN** le petit modèle propose une phrase de remplacement
- **AND** elle est vérifiée avant d'être affichée

### Requirement: Plafond de corrections
L'app MUST limiter le nombre de corrections par chapitre, à 4 par défaut. Au-delà, elle MUST afficher les phrases refusées avec une marque discrète.

#### Scenario: Plafond atteint
- **WHEN** une cinquième phrase est refusée dans un chapitre limité à 4 corrections
- **THEN** elle s'affiche avec une marque qui indique la règle en cause
- **AND** la génération ne s'arrête pas

### Requirement: Jugement par paragraphe
Quand un skill contient des critères impossibles à vérifier automatiquement, l'app MUST les faire juger par le petit modèle avant d'afficher le paragraphe. L'utilisateur MUST pouvoir désactiver ce contrôle par histoire.

#### Scenario: Paragraphe refusé
- **WHEN** le petit modèle juge qu'un paragraphe explique une émotion déjà montrée
- **THEN** le paragraphe est corrigé avant d'apparaître, et compte dans le plafond

#### Scenario: Juge trop lent
- **WHEN** le petit modèle ne répond pas en 3 secondes
- **THEN** le paragraphe s'affiche avec la marque « non vérifié »

### Requirement: Journal des refus
L'app MUST montrer, pour chaque chapitre, les phrases refusées, la règle en cause et la phrase de remplacement.

#### Scenario: Fausse alerte
- **WHEN** l'utilisateur choisit « Remettre l'original » dans le journal
- **THEN** la phrase d'origine reprend sa place dans le chapitre
- **AND** l'app propose de désactiver la règle pour cette histoire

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

### Requirement: Répétitions entre chapitres
L'app MUST repérer une image, un geste ou une tournure déjà utilisés dans les chapitres choisis de l'histoire, et refuser la phrase au-delà d'un nombre réglable. Les noms, les dictées et les expressions protégées MUST NOT compter.

#### Scenario: Geste répété
- **WHEN** « elle remit une mèche derrière son oreille » est déjà apparu dans deux chapitres et que la limite est de deux
- **THEN** une troisième utilisation est refusée, avec les deux passages dans le journal

#### Scenario: Blague récurrente
- **WHEN** l'utilisateur protège une expression qui revient exprès dans l'histoire
- **THEN** l'app ne la compte plus
