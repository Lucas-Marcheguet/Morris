# Spec Delta

## ADDED Requirements

### Requirement: Skills qui consultent l'histoire
Un skill MUST pouvoir demander à lire les fiches, le graphe ou le calendrier, et à proposer des éléments. Il MUST obtenir ces accès seulement si l'utilisateur les accorde, et MUST NOT modifier l'histoire lui-même.

#### Scenario: Skill fourni avec l'app
- **WHEN** l'utilisateur lance `$vie-hors-champ`
- **THEN** le skill lit le graphe et les fiches, et ses résultats restent des propositions à valider

#### Scenario: Skill de la communauté
- **WHEN** un skill importé demande à lire le graphe
- **THEN** l'app refuse par défaut et montre l'accès demandé, que l'utilisateur peut accorder pour cette histoire

### Requirement: Appel d'un skill depuis le champ
L'utilisateur MUST pouvoir appeler un skill en tapant `$` suivi de son nom, avec des suggestions pendant la saisie.

#### Scenario: Suggestions
- **WHEN** l'utilisateur tape `$vie`
- **THEN** l'app propose `$vie-hors-champ`, puis les personnages de l'histoire
