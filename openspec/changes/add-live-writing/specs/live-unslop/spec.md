---
id: SPEC-0002
type: spec
name: Unslop en direct
justified_by: [ADR-0002, ADR-0008, ADR-0010, ADR-0013, ADR-0015]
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

### Requirement: Règles de départ
L'app MUST fournir un skill d'unslop en français, au format des skills de Claude Code et d'OpenCode, avec ses règles et ses vérificateurs automatiques. À chaque génération, retouche d'un passage comprise, le rédacteur MUST recevoir ses consignes et ses vérificateurs MUST contrôler le texte.

#### Scenario: Première histoire
- **WHEN** l'utilisateur écrit son premier chapitre sans rien régler
- **THEN** les règles de départ sont actives

### Requirement: Vérificateur indisponible
Quand les vérificateurs ne répondent pas, l'app MUST continuer le chapitre et marquer « non vérifié » le texte concerné.

#### Scenario: Panne pendant un chapitre
- **WHEN** les vérificateurs cessent de répondre au milieu d'un chapitre
- **THEN** la suite s'affiche avec la marque « non vérifié »

### Requirement: Vérification sous charge
L'app MUST vérifier chaque chapitre quand plusieurs histoires s'écrivent en même temps. Quand toute la capacité de vérification est occupée, un chapitre MUST attendre au lieu de s'afficher sans contrôle.

#### Scenario: Capacité atteinte
- **WHEN** trois chapitres occupent la capacité maximale et que l'utilisateur en lance un quatrième
- **THEN** le quatrième attend, puis s'écrit avec les mêmes contrôles

### Requirement: Règles modifiables
L'utilisateur MUST pouvoir ajouter, modifier et désactiver des règles, pour une histoire ou pour toutes. Une mise à jour de l'app MUST NOT effacer ses changements.

#### Scenario: Règle ajoutée
- **WHEN** l'utilisateur bannit une expression
- **THEN** le chapitre suivant la refuse

#### Scenario: Règle de départ désactivée
- **WHEN** l'utilisateur désactive une règle de départ, puis met l'app à jour
- **THEN** la règle reste désactivée

### Requirement: Mots dictés acceptés
L'app MUST NOT refuser une phrase quand les mots qui déclenchent la règle viennent de la dictée. Une réplique dictée MUST NOT être refusée, quelle que soit la règle.

#### Scenario: Expression dictée
- **WHEN** la dictée contient « instant suspendu », qu'une règle bannit
- **THEN** la phrase qui reprend ces mots s'affiche et ne compte pas dans le plafond

#### Scenario: Expression inventée
- **WHEN** le modèle écrit « instant suspendu » sans que la dictée le contienne
- **THEN** la phrase est refusée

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

### Requirement: Journal des refus
L'app MUST montrer, pour chaque chapitre, les phrases refusées, la règle en cause et la phrase de remplacement.

#### Scenario: Fausse alerte
- **WHEN** l'utilisateur choisit « Remettre l'original » dans le journal
- **THEN** la phrase d'origine reprend sa place dans le chapitre
- **AND** l'app propose de désactiver la règle pour cette histoire

### Requirement: Répétitions entre chapitres
L'app MUST repérer une image, un geste ou une tournure déjà utilisés dans les chapitres choisis de l'histoire, et refuser la phrase au-delà d'un nombre réglable. Les noms, les dictées et les expressions protégées MUST NOT compter.

#### Scenario: Geste répété
- **WHEN** « elle remit une mèche derrière son oreille » est déjà apparu dans deux chapitres et que la limite est de deux
- **THEN** une troisième utilisation est refusée, avec les deux passages dans le journal

#### Scenario: Blague récurrente
- **WHEN** l'utilisateur protège une expression qui revient exprès dans l'histoire
- **THEN** l'app ne la compte plus
