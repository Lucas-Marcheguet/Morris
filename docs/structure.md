# Structure du dépôt

## Dossiers

La racine garde la configuration commune : Docker Compose, les hooks Git, l'orthographe et `sara`.

| Dossier | Contenu |
| --- | --- |
| `web/` | App Next.js, avec sa configuration TypeScript et son `Dockerfile` |
| `services/` | Services Python, avec leur configuration |
| `web/src/app/` | Pages et routes Next.js |
| `web/src/server/auth/` | Login et session |
| `web/src/server/costs/` | Point unique des appels payants (ADR-0017) |
| `web/src/server/db/` | Schéma et migrations |
| `web/src/server/providers/` | Appels aux providers |
| `web/src/server/sandbox/` | Appels au répartiteur et aux sandbox |
| `web/src/server/writing/` | Boucle d'écriture |
| `web/src/lib/` | Code partagé entre le serveur et le navigateur |
| `services/dispatcher/` | Répartiteur des sandbox, en Python |
| `services/sandbox/` | Image des sandbox, en Python |
| `skills/` | Skills livrés avec l'app |
| `web/tests/e2e/` | Tests dans un navigateur |
| `deploy/` | Configuration de Caddy |
| `web/scripts/` | Outils du dépôt |
| `docs/` | Décisions et documentation |
| `openspec/` | Specs, designs et tâches |
| `.agents/skills/` | Skills des agents qui développent l'app |

Les dossiers de `web/src/server/`, `web/src/lib/`, `web/tests/e2e/` et `skills/unslop-fr/` sont encore vides.

## Services de Docker Compose

| Service | Rôle | Réseaux |
| --- | --- | --- |
| `caddy` | HTTPS | `front` |
| `app` | Interface et serveur | `front`, `data`, `control`, `verify` |
| `db` | PostgreSQL et pgvector | `data` |
| `dispatcher` | Crée les sandbox, avec gVisor | `control`, `docker` |
| `socket-proxy` | Filtre l'accès à Docker | `docker` |
| `sandbox` | Construit l'image, sans conteneur | `verify` |

Seuls les conteneurs du réseau `front` accèdent à Internet. Une sandbox, reliée au réseau `verify`, joint l'app et aucun autre service.

## Hooks Git

| Moment | Contrôles |
| --- | --- |
| Avant un commit | Format, lint, types, orthographe, specs |
| Message de commit | Format Conventional Commits, 72 caractères au plus |
| Avant un push | Tests et fichier Compose |

Vos hooks Git globaux s'ajoutent à ceux de `lefthook.yml`.
