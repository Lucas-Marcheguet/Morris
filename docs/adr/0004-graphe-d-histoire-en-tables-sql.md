---
id: ADR-0004
type: adr
name: Garder le graphe de l'histoire dans des tables SQL
status: proposed
---

# Garder le graphe de l'histoire dans des tables SQL

## Context

La mémoire doit relier les choix, leurs conséquences, les secrets et les indices. Les outils de graphe existants, comme Graphiti, demandent Python et une base Neo4j ou FalkorDB. Une histoire devrait compter quelques centaines de nœuds.

[Topo-Narrator](https://github.com/ckblack-cap/Topo-Narrator) (Apache 2.0) propose un modèle adapté aux récits : personnages, chaîne d'intrigue et lieux emboîtés, avec un lien entre un indice et sa résolution. Mais c'est un programme Python d'environ 13 800 lignes, fait pour générer un roman sans intervention, et il ne gère ni conditions ni échéances.

## Decision

Le graphe tient dans deux tables, nœuds et liens, dans la base SQLite de l'app (Turso en ligne, fichier local en Docker). La recherche par le sens utilise les vecteurs de cette même base. Les liens sont suivis sur deux pas au maximum.

Le modèle de Topo-Narrator sert de base : mêmes types de liens, même sens et mêmes règles d'extraction. Nous le portons en TypeScript et ajoutons les choix, les secrets, « su par » et les conditions. Son code n'est pas une dépendance.

Supabase a été écarté, car ses projets gratuits se mettent en pause après une semaine sans activité.

## Consequences

- Une seule base à héberger et à sauvegarder.
- La licence Apache 2.0 et la liste de nos modifications accompagnent les parties reprises.
- L'extraction et la validation des liens sont à notre charge.
- Une requête qui suivrait de longues chaînes de causes serait lente à écrire et à exécuter.
