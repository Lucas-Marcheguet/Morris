---
id: ADR-0019
type: adr
name: Isoler les sandbox avec gVisor
status: accepted
---

# Isoler les sandbox avec gVisor

## Context

Les sandbox exécutent du code importé ou écrit par un modèle. Un conteneur ordinaire partage le noyau du VPS.

## Decision

Sur le VPS, toutes les sandbox tournent avec gVisor (`runsc`), sous Docker. Le répartiteur refuse d'en créer quand gVisor manque, au lieu de revenir de lui-même au moteur ordinaire. Une machine de développement sans gVisor le déclare avec `SANDBOX_RUNTIME=runc`.

Écarté : les conteneurs ordinaires seuls, et les micro-VM Docker Sandboxes, qui demandent KVM.

## Consequences

- Un script qui attaque le noyau atteint d'abord celui de gVisor.
- gVisor s'installe sur le VPS, en dehors de Docker Compose. Il faut un noyau Linux 5.9 ou plus récent.
- Mesuré dans une machine virtuelle ARM64 sur un Mac : 0,6 ms contre 0,4 ms par phrase, et 274 ms contre 209 ms pour préparer une sandbox.
