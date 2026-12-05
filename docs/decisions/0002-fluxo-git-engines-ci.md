# ADR 0002 — Fluxo git, engines exatas e padrão de CI

**Data:** 2026-12-04
**Status:** aceito

## Contexto

O projeto adotou o toolkit de defesa de supply chain na mesma data. Três
decisões operacionais foram tomadas pelo mantenedor e ficariam soltas em
mensagens de commit se não fossem registradas.

## Decisões

1. **Fluxo git: commits diretos na `main` nesta fase inicial.** Quando a
   infraestrutura de AI do toolkit for instalada (Fase M.3), o projeto passa
   a seguir os mesmos padrões do `learn-supply-chain-attack-defence`
   (branches tipadas, PRs, Gitflow).
2. **Engines com pin exato** (`"node": "=24.23.0"`, `"npm": "=11.21.3"`):
   todos os ambientes rodam a mesma versão. Diverge do toolkit (que usa piso
   `>=` por ser um projeto educacional para a comunidade — ver ADR
   2026-12-04 lá); aqui todos os ambientes são do mantenedor, então o pin
   exato é a escolha coerente. Consequência aceita: um patch do Node exige
   bump imediato via `defence:update-engines:update` (o CI falha até lá — a
   forcing function é intencional).
3. **CI com jobs independentes por gate** (padrão do toolkit): Build compartilha
   `node_modules` via tarball; lint, testes, auditoria, licenças, integridade
   do lockfile e secret scan são jobs separados; o site só é construído e
   publicado depois de todos os gates verdes. Actions pinadas por SHA.

## Consequências

- O pipeline do GitHub Pages publica apenas builds verificados; `dist/` não
  é mais versionado.
- A cada patch de segurança do Node, este projeto precisa de um PR/commit de
  bump de engines — proposital, alinhado à postura de segurança.
