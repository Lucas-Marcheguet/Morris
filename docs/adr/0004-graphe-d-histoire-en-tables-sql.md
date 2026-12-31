---
id: ADR-0004
type: adr
name: Garder le graphe de l'histoire dans des tables SQL
status: proposed
---

# Garder le graphe de l'histoire dans des tables SQL

## Context

La mémoire doit relier les choix, leurs conséquences, les secrets, les indices et les lieux. Graphiti demande Python et une base Neo4j ou FalkorDB. Une histoire devrait compter quelques centaines de nœuds.

[Topo-Narrator](https://github.com/ckblack-cap/Topo-Narrator) (Apache 2.0) propose un modèle pour les récits : personnages, chaîne d'intrigue et lieux emboîtés, avec un lien entre un indice et sa résolution. C'est un programme Python d'environ 13 800 lignes qui génère un roman sans intervention, sans conditions ni échéances.

## Decision

Le graphe tient dans deux tables, nœuds et liens, dans la base PostgreSQL. La recherche par le sens utilise pgvector et un modèle d'embedding choisi par l'utilisateur. Les liens sont suivis sur deux pas au maximum.

Nous reprenons de Topo-Narrator les types de liens, leur sens et les règles d'extraction. Nous les portons en TypeScript et ajoutons les choix, les secrets, « su par » et les conditions. Son code n'est pas une dépendance.

## Consequences

- Une seule base à héberger et à sauvegarder.
- La licence Apache 2.0 et la liste de nos modifications accompagnent les parties reprises.
- L'extraction et la validation des liens sont à notre charge.
- Une requête qui suit de longues chaînes de causes serait lente à écrire et à exécuter.
