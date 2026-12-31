# Design

## Context

La boucle d'écriture, les règles et le skill de départ existent depuis `add-live-writing`. Ce changement y ajoute les skills importés, le juge et le goût personnel.

## Goals / Non-Goals

**Goals:**

- Ajouter des contrôles sans créer une deuxième boucle d'écriture.
- Garder le même format pour le skill de départ et les skills importés.

**Non-Goals:**

- Exécuter un script sans validation.
- Installer des bibliothèques à la demande d'un skill.
- Changer une règle sans validation.

## Decisions

### Juge dans la boucle

```text
dictée ─► contexte ─► rédacteur ─► tampon ─► règles ─► juge ─► base ─► écran
                          ▲                    │         │
                          └── reprise ou retouche ◄──────┘
```

À la fin d'un paragraphe, la boucle l'envoie au petit modèle si un skill a des critères. Le rédacteur continue pendant ce temps. Avec le juge actif, le texte s'affiche par paragraphes.

### Contexte

Les skills de style, puis les extraits modèles, passent avant la fiche de l'histoire. Ce sont les parties les plus stables, ce qui profite au cache des providers.

### Données

| Table | Contenu |
|---|---|
| `skills`, `skill_versions` | origine, version, fichiers, scripts validés |
| `rules` | ajoute l'extrait source et l'état de validation |
| `taste` | extraits modèles et réactions, avec leur passage |

### Fichiers importés

L'app télécharge ou reçoit le fichier, puis l'envoie à une sandbox qui l'ouvre et rend les textes. La taille ouverte et le nombre de fichiers sont limités.

### Essai à blanc

L'app envoie la règle et les chapitres choisis à une sandbox, qui rend les phrases refusées. Aucun modèle n'est appelé.

### Sécurité

Les modèles de cette étape n'ont aucun outil. Un skill ne leur donne donc aucun pouvoir.

Un script importé tourne dans une sandbox de vérification :

- conteneur sans sortie réseau, sans secret et sans accès à la base ;
- système de fichiers en lecture seule, utilisateur sans privilège ;
- un processus à part par skill, avec une durée et une mémoire limitées.

Format d'appel : le script reçoit en JSON la phrase et son contexte, et rend en JSON la liste des refus.

## Risks / Trade-offs

- [Un script importé est malveillant] → lecture et validation, puis isolement testé avec un script d'essai.
- [Un skill anglais donne des règles inutiles en français] → la conversion écarte les expressions anglaises et le signale.
- [Le juge ralentit l'affichage] → limite de 3 s, puis la marque « non vérifié ».

## Open Questions

- L'isolement du conteneur suffit-il, ou faut-il gVisor ou nsjail pour les scripts importés ?
- Le seuil de 3 s pour le juge est-il agréable à l'usage ? C'est un réglage, sans effet sur l'architecture.
