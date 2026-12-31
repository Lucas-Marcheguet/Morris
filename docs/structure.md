# Structure du dépôt

## Dossiers

| Dossier | Contenu |
| --- | --- |
| `src/app/` | Pages et routes Next.js |
| `src/server/auth/` | Login et session |
| `src/server/costs/` | Point unique des appels payants (ADR-0017) |
| `src/server/db/` | Schéma et migrations |
| `src/server/providers/` | Appels aux providers |
| `src/server/sandbox/` | Appels au répartiteur et aux sandbox |
| `src/server/writing/` | Boucle d'écriture |
| `src/lib/` | Code partagé entre le serveur et le navigateur |
| `services/dispatcher/` | Répartiteur des sandbox, en Python |
| `services/sandbox/` | Image des sandbox, en Python |
| `skills/` | Skills livrés avec l'app |
| `tests/e2e/` | Tests dans un navigateur |
| `deploy/` | Configuration de Caddy |
| `scripts/` | Outils du dépôt |
| `docs/` | Décisions et documentation |
| `openspec/` | Specs, designs et tâches |
| `.agents/skills/` | Skills des agents qui développent l'app |

Les dossiers de `src/server/`, `src/lib/`, `tests/e2e/` et `skills/unslop-fr/` sont encore vides.

## Services de Docker Compose

| Service | Rôle | Réseaux |
| --- | --- | --- |
| `caddy` | HTTPS | `front` |
| `app` | Interface et serveur | `front`, `data`, `control`, `verify` |
| `db` | PostgreSQL et pgvector | `data` |
| `dispatcher` | Crée les sandbox | `control`, `docker` |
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
