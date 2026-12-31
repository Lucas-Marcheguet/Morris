# Spec Delta

## ADDED Requirements

### Requirement: Tâche créative en HRP
L'utilisateur MUST pouvoir confier une tâche créative à l'équipe depuis le mode HRP. Le résultat MUST rester une proposition, sans effet sur l'histoire avant sa validation.

#### Scenario: Recherche d'un secret
- **WHEN** l'utilisateur écrit « trouve un secret pour Siem » en HRP
- **THEN** l'équipe propose plusieurs secrets compatibles avec le graphe
- **AND** celui qu'il choisit s'ajoute au graphe, les autres restent hors de l'histoire

### Requirement: Pas de révélation involontaire
Quand la réponse à une question HRP dévoile un élément préparé mais pas encore écrit, l'app MUST demander l'accord de l'utilisateur avant de le montrer.

#### Scenario: Question sur la suite
- **WHEN** l'utilisateur demande pourquoi un personnage a menti et que la raison n'existe que dans un plan non lu
- **THEN** l'app indique que la réponse dévoile la suite et propose « Voir quand même »
