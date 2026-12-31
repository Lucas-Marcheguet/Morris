# Spec Delta

## ADDED Requirements

### Requirement: Modèle pour la recherche par le sens
L'utilisateur MUST pouvoir choisir le modèle qui sert à retrouver les éléments par le sens. Un changement de ce modèle MUST annoncer son coût et attendre l'accord avant de reprendre toute l'histoire.

#### Scenario: Changement de modèle
- **WHEN** l'utilisateur choisit un autre modèle de recherche sur une longue histoire
- **THEN** l'app annonce le coût et garde l'ancien tant que l'utilisateur n'a pas accepté
