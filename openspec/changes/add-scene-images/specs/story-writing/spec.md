# Spec Delta

## MODIFIED Requirements

### Requirement: Export de l'histoire
L'app MUST exporter une histoire en Markdown, avec seulement les versions choisies des chapitres, et les images que l'utilisateur choisit d'inclure.

#### Scenario: Export d'une histoire annotée
- **WHEN** l'utilisateur exporte une histoire qui contient des notes HRP
- **THEN** le fichier contient les chapitres, sans dictées ni notes HRP
