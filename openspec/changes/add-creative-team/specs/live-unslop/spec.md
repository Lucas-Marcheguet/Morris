# Spec Delta

## ADDED Requirements

### Requirement: Règles tirées des corrections
Quand l'utilisateur corrige plusieurs fois le même défaut à la main, l'app MUST proposer une règle. La règle MUST NOT s'appliquer avant sa validation.

#### Scenario: Correction répétée
- **WHEN** l'utilisateur supprime pour la troisième fois « un sourire en coin »
- **THEN** l'app propose de bannir l'expression, avec les trois phrases d'origine

#### Scenario: Proposition refusée
- **WHEN** l'utilisateur refuse la règle proposée
- **THEN** l'app ne la propose plus pour cette histoire
