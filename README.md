# AE Dev Astro Blueprint

Uma fundação moderna para projetos Astro focada em:

- SEO by default
- Segurança da cadeia de suprimentos (Supply Chain Security)
- Infraestrutura preparada para IA
- Design System baseado em Atomic Design
- TypeScript Strict
- Content Collections
- GitHub Pages
- Performance e Acessibilidade

O projeto serve como base para o site **adrianoenache.dev.br**, experimentos, estudos e futuros produtos desenvolvidos com Astro.

---

# Objetivos

## Curto prazo

- Estruturar uma arquitetura Astro reutilizável
- Consolidar um Design System baseado em Atomic Design
- Implementar SEO técnico completo
- Implementar Open Graph e compartilhamento social
- Implementar RSS, Sitemap e Robots
- Estruturar Content Collections
- Padronizar TypeScript e Qualidade de Código

## Médio prazo

- Incorporar mecanismos de defesa contra Supply Chain Attacks
- Adicionar monitoramento de dependências
- Estruturar pipelines seguros de CI/CD
- Automatizar validações de segurança

## Longo prazo

- Tornar-se a fundação oficial do domínio adrianoenache.dev.br
- Servir como template para novos projetos Astro
- Hospedar agentes e integrações de IA
- Evoluir para uma plataforma de experimentação de arquitetura frontend

---

# Tecnologias

- Astro
- TypeScript
- Content Collections
- Atomic Design
- RSS
- Sitemap
- GitHub Pages

Planejadas:

- Biome
- Dependabot
- SBOM
- SLSA
- llms.txt
- AI Catalog
- Design Tokens

---

# Estrutura do Projeto

```text
src/
├── assets/
│   ├── head/
│   │   ├── favicon/
│   │   └── share/
│   └── images/
│
├── components/
│   ├── atomic-design/
│   │   ├── atoms/
│   │   ├── molecules/
│   │   └── organisms/
│   │
│   └── head/
│       ├── HeadDefault.astro
│       ├── HeadSEO.astro
│       ├── HeadDiscovery.astro
│       ├── HeadFavicon.astro
│       └── HeadStyleCriticalCSS.astro
│
├── content/
│   ├── blog/
│   ├── docs/
│   └── projects/
│
├── layouts/
│   ├── MainLayout.astro
│   └── MarkdownLayout.astro
│
├── pages/
│
├── scripts/
│
├── styles/
│   ├── tokens/
│   ├── themes/
│   └── global.css
│
├── types/
│
└── content.config.ts
```

---

# Arquitetura

## Atomic Design

```text
Atoms
↓
Molecules
↓
Organisms
↓
Templates
↓
Pages
```

Os componentes devem ser organizados seguindo os princípios do Atomic Design para favorecer reutilização e escalabilidade.

---

## SEO

Implementado por padrão.

### Meta Tags

- Title
- Description
- Keywords
- Author

### Open Graph

- Title
- Description
- URL
- Locale
- Type
- Share Image
- Site Name

### Discovery

- RSS
- Sitemap
- Robots
- Canonical URLs

---

# Content Collections

As Collections serão utilizadas para estruturar:

```text
Blog Posts
Projetos
Documentação
Notas de Estudo
```

Toda coleção deverá possuir:

- Schema validado
- Tipagem automática
- Metadados obrigatórios
- Conteúdo versionado

---

# Design System

O projeto utiliza um Design System próprio inspirado no trabalho já desenvolvido anteriormente com Laravel Blade.

## Componentes iniciais

- Text
- Button
- Link
- Card
- Container
- Grid
- Section
- Header
- Footer

## Evoluções futuras

- Navigation
- Tabs
- Modal
- Alert
- Table
- Pagination
- Search

---

# Segurança

Inspirado no projeto:

```text
learn-supply-chain-attack-defence
```

Objetivos:

- Dependabot
- Auditoria de dependências
- Lockfiles controlados
- SBOM
- SLSA
- Secret Scanning
- Pipeline Hardened

---

# Inteligência Artificial

O projeto servirá como ambiente de experimentação para:

- llms.txt
- AI Catalog
- AI Discovery
- Assistentes locais
- Agentes especializados

---

# Roadmap

## Fase 1 - Foundation

- [ ] Estrutura inicial do Blueprint
- [ ] Content Collections
- [ ] Design Tokens
- [ ] Componentes base
- [ ] Biome
- [ ] Documentação da arquitetura

## Fase 2 - Design System

- [ ] Button
- [ ] Link
- [ ] Card
- [ ] Grid
- [ ] Container
- [ ] Section
- [ ] Navigation

## Fase 3 - SEO

- [ ] Open Graph avançado
- [ ] JSON-LD
- [ ] Canonical URLs
- [ ] RSS
- [ ] Sitemap
- [ ] Robots

## Fase 4 - Security

- [ ] Dependabot
- [ ] SBOM
- [ ] SLSA
- [ ] Security Policies
- [ ] Dependency Auditing

## Fase 5 - AI Infrastructure

- [ ] llms.txt
- [ ] AI Catalog
- [ ] AI Experiments
- [ ] AI Content Pipelines

## Fase 6 - adrianoenache.dev.br

- [ ] Site pessoal
- [ ] Blog técnico
- [ ] Portfólio
- [ ] Laboratório de IA
- [ ] Laboratório de Segurança

---

# Licença

MIT License

## 🚀 Estrutura do projeto

A árvore abaixo apresenta os arquivos de código, conteúdo e configuração. O
conteúdo gerado em `dist/` foi resumido, pois pode mudar a cada build; os
diretórios locais `.git/`, `.astro/` e `node_modules/` não foram detalhados.

```text
.
├── .github/
│   └── workflows/
│       └── static.yml
├── .vscode/
│   ├── extensions.json
│   └── launch.json
├── dist/                         # saída do build (conteúdo omitido)
├── public/
│   ├── .well-known/
│   │   └── ai-catalog.json
│   └── llms.txt
├── src/
│   ├── assets/
│   │   ├── head/
│   │   │   ├── share/
│   │   │   │   ├── shareDefault.jpg
│   │   │   │   ├── sharePage.jpg
│   │   │   │   └── sharePost.jpg
│   │   │   ├── favicon.ico
│   │   │   └── favicon.svg
│   │   ├── astro.svg
│   │   └── background.svg
│   ├── components/
│   │   ├── atomic-design/
│   │   │   ├── atoms/
│   │   │   │   ├── text/
│   │   │   │   │   └── Text.astro
│   │   │   │   └── .gitkeep
│   │   │   ├── molecules/
│   │   │   │   ├── menu/
│   │   │   │   │   └── MenuBlog.astro
│   │   │   │   └── .gitkeep
│   │   │   └── organisms/
│   │   │       ├── main-footer/
│   │   │       │   └── MainFooter.astro
│   │   │       ├── main-header/
│   │   │       │   └── MainHeader.astro
│   │   │       └── .gitkeep
│   │   ├── head/
│   │   │   ├── HeadDefault.astro
│   │   │   ├── HeadDiscovery.astro
│   │   │   ├── HeadFavicon.astro
│   │   │   ├── HeadSEO.astro
│   │   │   └── HeadStyleCriticalCSS.astro
│   │   ├── Menu.astro
│   │   ├── ThemeIcon.astro
│   │   └── Welcome.astro
│   ├── content/
│   │   └── blog/
│   │       └── exemplo.md
│   ├── layouts/
│   │   ├── MainLayout.astro
│   │   └── PostsMarkDownLayout.astro
│   ├── pages/
│   │   ├── posts/
│   │   │   ├── post-1.md
│   │   │   ├── post-2.md
│   │   │   └── post-3.md
│   │   ├── tags/
│   │   │   ├── [tag].astro
│   │   │   └── index.astro
│   │   ├── 404.astro
│   │   ├── 500.astro
│   │   ├── about.astro
│   │   ├── blog.astro
│   │   ├── collections-test.astro
│   │   ├── index.astro
│   │   ├── robots.txt.ts
│   │   ├── rss.xml.js
│   │   └── welcome.astro
│   ├── scripts/
│   │   └── layout.mjs
│   ├── styles/
│   │   ├── lib/
│   │   │   └── normalize-v12-1-1.css
│   │   └── global.css
│   ├── types/
│   │   └── PostFrontmatter.ts
│   └── content.config.ts
├── .editorconfig
├── .gitignore
├── .npmrc
├── .nvmrc
├── AGENTS.md
├── LICENSE
├── README.md
├── astro.config.mjs
├── package-lock.json
├── package.json
└── tsconfig.json
```

### Código-fonte

- **`src/pages/`**: define as rotas a partir dos nomes dos arquivos. Por
  exemplo, `index.astro`, `about.astro` e `blog.astro` correspondem à página
  inicial, à página sobre e ao blog. A configuração `base: "/astro/"` prefixa
  essas rotas, como em `/astro/blog/`. Os arquivos `404.astro` e `500.astro`
  contêm páginas de erro, e `welcome.astro` é uma página de boas-vindas.
- **`src/pages/posts/`**: contém posts Markdown que também se tornam páginas.
  Seus metadados ficam no frontmatter e indicam o layout usado para renderizá-los.
  O menu do blog e as páginas de tags descobrem esses arquivos com
  `import.meta.glob()`.
- **`src/pages/tags/`**: `index.astro` lista as tags dos posts; `[tag].astro`
  gera uma página para cada tag usando `getStaticPaths()`. Já
  `robots.txt.ts` e `rss.xml.js`, na raiz de `pages/`, geram o arquivo
  `robots.txt` e o feed RSS.
- **`src/layouts/`**: `MainLayout.astro` reúne a estrutura HTML, os componentes
  do cabeçalho da página, o menu, o rodapé e os estilos globais.
  `PostsMarkDownLayout.astro` usa esse layout principal para apresentar
  posts Markdown e seus metadados.
- **`src/components/`**: agrupa componentes reutilizáveis. Em `atomic-design/`,
  `atoms/` contém `Text.astro`, `molecules/` contém o menu de posts
  `MenuBlog.astro`, e `organisms/` contém o cabeçalho e o rodapé. Os arquivos
  `.gitkeep` mantêm as pastas no Git mesmo quando estão vazias. Em `head/`
  ficam componentes de metadados, descoberta de RSS e sitemap, favicons, SEO
  e CSS crítico. Na raiz de `components/` estão o menu principal, o seletor de
  tema e o componente de boas-vindas.
- **`src/assets/`**: reúne imagens usadas pelo código, incluindo os SVGs da
  página de boas-vindas, os favicons e as imagens de compartilhamento. Quando
  importados pelos componentes, esses arquivos passam pelo processamento do
  Astro; eles são diferentes dos arquivos servidos diretamente de `public/`.
- **`src/styles/`**: `global.css` contém estilos globais e importa o
  `normalize-v12-1-1.css`, que padroniza estilos entre navegadores.
  **`src/scripts/`** contém um script de exemplo importado pelo layout;
  **`src/types/`** define o tipo `PostFrontmatter`, usado pelos layouts e
  pelas listagens de posts.

### Coleção de conteúdo

`src/content.config.ts` declara o schema da coleção `blog` com Zod: `title`,
`description` e `author` são textos, e `tags` é uma lista de textos. O arquivo
`src/content/blog/exemplo.md` é um exemplo de conteúdo para essa coleção.
`src/pages/collections-test.astro` consulta `getCollection("blog")`, registra o
resultado no console e o exibe como JSON na página de teste.

> **Estado atual:** a coleção tem um schema, mas ainda não possui um `loader`.
> Para carregar os arquivos de `src/content/blog/` com a API de coleções do
> Astro, é necessário configurar um loader, como [`glob()`](https://docs.astro.build/en/guides/content-collections/#the-glob-loader).
> Essa coleção é separada dos posts em `src/pages/posts/`, que são usados pelo
> blog, pelas tags e pelo RSS.

### Arquivos públicos e saída

- **`public/`**: arquivos copiados sem processamento para a saída do site.
  Inclui `llms.txt` e `.well-known/ai-catalog.json`, voltados à descoberta de
  informações sobre o projeto.
- **`dist/`**: saída estática gerada pelo build, com páginas, recursos
  processados, RSS, `robots.txt` e sitemap. Atualmente seus arquivos estão
  versionados. O workflow de publicação envia o conteúdo existente dessa pasta
  para o GitHub Pages; ele não executa o build.
- **`.astro/` e `node_modules/`**: armazenam, respectivamente, arquivos gerados
  pelo Astro, como tipos e cache, e as dependências instaladas. São ignorados
  pelo Git e podem ser recriados localmente.

### Configuração e automação

- **`astro.config.mjs`**: configura a URL do site, a base `/astro/`, a
  integração de sitemap, a pasta `_resources` para recursos do build e o
  prefetch das páginas.
- **`package.json` e `package-lock.json`**: registram scripts, dependências e
  suas versões resolvidas. **`.nvmrc`** indica a versão de Node.js do projeto,
  e **`.npmrc`** contém configurações do npm.
- **`tsconfig.json`**: estende a configuração estrita do Astro e configura o
  TypeScript para o projeto. **`.editorconfig`** padroniza opções de edição, e
  **`.gitignore`** lista arquivos e diretórios ignorados pelo Git.
- **`.github/workflows/static.yml`**: publica `dist/` no GitHub Pages em pushes
  para `main` ou por execução manual. **`.vscode/`** contém a recomendação da
  extensão do Astro e uma configuração de inicialização para desenvolvimento.
- **`AGENTS.md`**, **`README.md`** e **`LICENSE`**: reúnem orientações para
  assistentes, documentação do projeto e a licença MIT, respectivamente.

Para mais detalhes, consulte o [guia de estrutura de projetos do Astro](https://docs.astro.build/en/basics/project-structure/).

## Commands

All commands are run from the root of the project, from a terminal:

| Command                                                 | Action                                           |
| :------------------------------------------------------ | :----------------------------------------------- |
| `npm install`                                           | Installs dependencies                            |
| `npm run dev`                                           | Starts local dev server at `localhost:4321`      |
| `npm run build`                                         | Build your production site to `./dist/`          |
| `npm run preview`                                       | Preview your build locally, before deploying     |
| `npm run astro ...`                                     | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help`                               | Get help using the Astro CLI                     |
| `npm run astro preferences disable/enabled devToolbar`  | Hide/Show Astro inspector toolbar                |
