# ADR 0001 — Licenças de ferramentas de build (MPL-2.0 e LGPL-3.0)

**Data:** 2026-12-04
**Status:** aceito

## Contexto

Ao adotar o toolkit de defesa de supply chain
(`learn-supply-chain-attack-defence`), o gate de licenças
(`defence:license-check:fail`) bloqueou a instalação por causa de
`lightningcss@1.33.0` (**MPL-2.0**, dependência transitiva do pipeline de CSS
do Astro 7.4), e sinalizou como aviso `@img/sharp-libvips-*`
(**LGPL-3.0-or-later**, dependência opcional do Astro para otimização de
imagens).

A política padrão do toolkit proíbe MPL-2.0 e LGPL — corretamente estrita
como padrão. Este projeto precisava decidir conscientemente.

## Decisão

1. **MPL-2.0 passa a constar em `licensesCheck.allowed`** no
   `.sca-defence.config.json` deste projeto. O padrão do toolkit não muda —
   a exceção é local e documentada aqui.
2. **LGPL-3.0-or-later permanece como decisão consciente**, revisitada se o
   gatilho de revisão abaixo ocorrer. *Atualização 2026-12-05:* o toolkit
   passou a normalizar variantes SPDX (`-or-later`/`-only`), então os binários
   do sharp/libvips casam com a família `LGPL-3.0` da política — a exceção foi
   tornada explícita (`LGPL-3.0` removida de `prohibited` e adicionada a
   `allowed` no `.sca-defence.config.json` local), pela mesma justificativa de
   risco baixo documentada abaixo.

## Justificativa e análise de risco

### MPL-2.0 (lightningcss) — risco baixo

- Copyleft **fraco, em nível de arquivo**: obrigações só nascem ao
  **modificar e distribuir** os arquivos-fonte MPL — modificações teriam que
  permanecer MPL-2.0 com fonte disponível.
- Aqui o lightningcss é **ferramenta de build** (transforma/minifica CSS em
  dev/CI). O CSS produzido **não é obra derivada** da ferramenta, e nenhum
  código do lightningcss é distribuído aos visitantes do site.
- Ponto positivo: MPL-2.0 inclui concessão explícita de patentes.
- Risco residual: redistribuir o lightningcss modificado (ex.: fork vendored
  num produto). Não faz parte deste projeto.

### LGPL-3.0-or-later (sharp/libvips) — aviso, risco baixo hoje

- Obrigações LGPL (aviso de licença, oferta de fonte do libvips,
  substituibilidade da biblioteca) só disparam **na distribuição** da
  biblioteca.
- Hoje sharp roda apenas em **build-time** (otimização de imagens); nada é
  distribuído.
- **Gatilho de revisão:** se este blueprint virar produto distribuído que
  empacota sharp (imagem Docker para terceiros, app desktop), as obrigações
  passam a valer e esta decisão deve ser reaberta.

## Consequências

- `defence:add` e o pre-commit passam a aceitar o pipeline de CSS do Astro.
- Qualquer novo pacote MPL-2.0 entra sem bloqueio — aceitável pela mesma
  análise (build-time), mas mudanças de **papel** (de ferramenta para código
  distribuído) exigem reavaliação.
- Os avisos CC0/BlueOak continuam visíveis nos relatórios de licença; LGPL
  (sharp/libvips) agora consta como permitida por decisão explícita.
