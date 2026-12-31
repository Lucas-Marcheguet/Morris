---
id: ADR-0014
type: adr
name: Écrire les chapitres en tâche de fond sur le serveur
status: proposed
---

# Écrire les chapitres en tâche de fond sur le serveur

## Context

Le téléphone coupe la connexion à tout moment, et l'utilisateur change d'appareil.

## Decision

La boucle d'écriture tourne dans le serveur, sans lien avec la requête qui l'a lancée. Le serveur garde en mémoire le chapitre en cours. Chaque appareil qui s'abonne reçoit le texte manqué, puis la suite. Chaque paragraphe accepté est aussi enregistré en base.

Écarté : une boucle dans le navigateur, une interrogation de la base toutes les deux secondes, et Redis.

## Consequences

- L'utilisateur ferme le site ou change d'appareil sans arrêter la génération.
- L'app tourne en une seule instance.
- Un redémarrage interrompt le chapitre. Les paragraphes enregistrés restent, et l'utilisateur peut continuer.
