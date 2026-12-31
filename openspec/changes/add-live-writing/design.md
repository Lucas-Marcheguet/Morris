# Design

## Context

Projet neuf. Les contraintes qui pèsent sur l'architecture :

- l'app tourne avec Docker sur un VPS, dans un processus permanent ;
- le téléphone peut couper la connexion à tout moment ;
- certains modèles continuent un texte commencé (Mistral, DeepSeek), d'autres non (Claude depuis la 4.6).

Un prototype avec un faux modèle a coupé et repris deux phrases fautives. La vérification de 2 340 mots a pris 3,5 ms. Rien n'a encore été testé avec un vrai modèle : c'est le rôle du groupe 1 des tâches.

## Goals / Non-Goals

**Goals:**

- Une seule boucle d'écriture, côté serveur, par laquelle passeront aussi les contrôles des étapes suivantes.
- Aucun paragraphe accepté perdu, quelle que soit la coupure.
- Une génération qui ne dépend d'aucun navigateur.

**Non-Goals:**

- Plusieurs utilisateurs ou des droits d'accès.
- Plusieurs instances de l'app.
- Des modèles de texte locaux.
- Une mémoire au-delà des chapitres récents.

## Decisions

### Boucle d'écriture sur le serveur

```text
dictée ─► contexte ─► rédacteur ─► tampon ─► règles ─► juge ─► base ─► écran
                          ▲                    │         │
                          └── reprise ou retouche ◄──────┘
```

1. Assembler le contexte.
2. Lire le flux et découper en phrases. Une phrase n'est complète que lorsque la suivante commence.
3. Appliquer les règles. En cas de refus, reprendre ou retoucher.
4. À la fin d'un paragraphe, l'envoyer au juge si le skill a des critères. Le rédacteur continue pendant ce temps.
5. Enregistrer, puis envoyer au navigateur.

Avec le juge actif, le texte s'affiche par paragraphes. Sans lui, il s'affiche par phrases.

Écarté : la boucle dans le navigateur, car elle s'arrête quand le téléphone se verrouille.

### Reprise et retouche

- **Reprise :** nouvel appel avec le texte accepté comme début de réponse, et une consigne courte qui donne la raison du refus. L'app retire du flux un éventuel doublon des derniers mots.
- **Retouche :** le petit modèle reçoit les deux phrases précédentes, la phrase refusée et la raison. Le flux principal reste dans le tampon.
- Une phrase de remplacement refusée compte dans le plafond.

### Génération en tâche de fond

La boucle tourne dans le processus du serveur, sans lien avec la requête qui l'a lancée. Le serveur garde en mémoire, pour chaque chapitre en cours, le texte accepté. Un navigateur qui s'abonne reçoit ce texte, puis la suite en direct. Plusieurs appareils peuvent suivre le même chapitre.

Cette mémoire est posée sur `globalThis`, car Next.js peut charger un même module plusieurs fois.

Chaque paragraphe accepté est aussi écrit en base. Quand le chapitre est terminé, le navigateur le lit en base et la mémoire est libérée.

Le bouton « Arrêter » et les consignes HRP envoyées pendant l'écriture vont directement à la boucle.

Au démarrage, la fonction `register` de `instrumentation.ts` marque « interrompu » tout chapitre resté en cours et propose de le continuer.

Écarté : une interrogation de la base toutes les deux secondes, et Redis, qui ajoute un service pour une seule instance.

### Contexte

Ordre d'envoi, du plus stable au plus changeant, pour profiter du cache des providers :

1. skills de style ;
2. extraits modèles ;
3. fiche de l'histoire ;
4. chapitres, du plus ancien au plus récent ;
5. consignes actives ;
6. dictée.

### Règles

| Type | Exemple | Vérification |
|---|---|---|
| `phrase` | « instant suspendu » | recherche sans accents ni casse |
| `pattern` | « ce n'est pas X, c'est Y » | expression régulière |
| `name` | noms bannis | mot entier |
| `quota` | 3 comparaisons par chapitre | compteur |
| `echo` | réplique répétée | mots communs entre deux répliques qui se suivent |
| `rhythm` | phrases courtes en série | longueur des dernières phrases de narration |
| `structure` | paragraphes qui commencent pareil | premiers mots des derniers paragraphes |

Les expressions régulières viennent d'un modèle qui a lu un texte externe. Elles tournent donc avec un moteur à temps linéaire (RE2), jamais avec celui de JavaScript.

### Répétitions entre chapitres

Un index garde les suites de quatre mots porteurs de sens, réduits à leur racine, pour les versions choisies des chapitres. Une phrase est comparée à cet index avant l'affichage. Les répliques comptent, mais les mots grammaticaux et les noms de la fiche sont ignorés. Une image reformulée avec d'autres mots échappe à l'index : c'est une limite acceptée.

### Données

| Table | Contenu |
|---|---|
| `stories` | titre, fiche, réglages |
| `story_models` | un modèle par rôle ; deux rôles à cette étape, d'autres avec l'équipe artistique |
| `messages` | type `story` ou `ooc` (`image` plus tard), texte, échange HRP parent |
| `chapters` | dictée, variante choisie, état |
| `variants` | texte, modèle, tokens, coût estimé |
| `rejections` | phrase refusée, règle, remplacement |
| `directives` | consigne, portée, état actif |
| `skills`, `skill_versions` | origine, version, fichiers texte |
| `rules` | type, contenu, extrait source, état de validation |
| `phrase_index` | suites de mots déjà utilisées, avec leur chapitre |
| `taste` | extraits modèles et réactions, avec leur passage |
| `connections` | provider, adresse, clé chiffrée, capacités mesurées |

### Sécurité

- Login propre à l'app : un mot de passe haché dans les variables d'environnement et une session dans un cookie `HttpOnly`, `Secure`, `SameSite=Strict`.
- Clés chiffrées en AES-256-GCM. La clé maîtresse reste dans les variables d'environnement.
- Adresses sortantes en HTTPS seulement. L'adresse IP est contrôlée après la résolution DNS et à chaque redirection.
- Un skill ou un chapitre ne donne aucun pouvoir à un modèle : les modèles de cette étape n'ont aucun outil. Un changement HRP est une proposition que l'app applique après validation.

### Dépendances

Next.js, React, AI SDK, PostgreSQL, Drizzle, RE2 en WebAssembly, Vitest, Playwright. `deps-check` tourne avant chaque envoi.

## Risks / Trade-offs

- [La reprise en streaming se comporte mal chez Mistral] → le groupe 1 la teste en premier. En cas d'échec, tous les modèles passent par la retouche.
- [Le reverse proxy retient le flux] → désactiver son tampon, et le vérifier à la tâche 9.3.
- [Le serveur redémarre pendant un chapitre] → les paragraphes sont en base, et un bouton « Continuer » reprend la suite.
- [Le VPS est perdu] → sauvegarde téléchargeable, à garder hors du serveur.
- [L'app est exposée sur Internet] → login, limite d'essais, base sans port public.
- [Les coupures coûtent cher sur un long contexte] → plafond de 4, ordre stable du contexte, coût affiché par chapitre.
- [Trop de règles appauvrissent le texte] → validation règle par règle, journal des refus, bouton pour remettre l'original.
- [Un skill anglais donne des règles inutiles en français] → la conversion écarte les expressions anglaises et le signale.

## Migration Plan

Aucune donnée à migrer. Pour revenir en arrière, redéployer la version précédente : les migrations de base de cette étape ne font qu'ajouter des tables ou des colonnes.

## Open Questions

- Quel reverse proxy pour le HTTPS ? Caddy est proposé.
- Quel fournisseur de VPS ?
- Le seuil de 3 s pour le juge est-il agréable à l'usage ? C'est un réglage, sans effet sur l'architecture.
