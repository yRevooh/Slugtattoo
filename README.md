# Slug Tattoo — Site Institucional e Portfólio

Site desenvolvido como parte do projeto de extensão acadêmica **"Criação de um Site para Impulsionar Negócios"**, voltado à presença digital do estúdio local **Slug Tattoo** (Rio de Janeiro — RJ).

## Objetivo do Projeto

Fortalecer a presença online de um microempreendimento local de tatuagem por meio de um site responsivo, acessível e otimizado para conversão de clientes, alinhado às cinco etapas da metodologia do projeto:

1. **Introdução à Presença Online** — Identidade visual consistente (dark obsidian, vermelho carmesim e off-white baseados no logotipo oficial) e apresentação clara dos diferenciais do estúdio.
2. **Planejamento e Estrutura do Site** — Arquitetura semântica em HTML5 com navegação fixa e seções estratégicas: Início (Hero), O Estúdio, Estilos, Portfólio, Dúvidas & Cuidados, Orçamento e Localização.
3. **Desenvolvimento do Site** — Código limpo em HTML5, CSS3 (Grid/Flexbox responsivo, mobile-first) e JavaScript puro (Vanilla JS), sem dependências pesadas.
4. **Otimização e Funcionalidades** — SEO on-page (`meta description`, Open Graph, hierarquia de títulos, `alt` descritivos, `loading="lazy"`), filtros interativos de portfólio, lightbox com navegação por botões e teclado, FAQ em accordion, formulário inteligente de orçamento integrado ao Instagram (`@slug_tattoo`) e mapa interativo do Google Maps.
5. **Lançamento e Divulgação** — Botão de compartilhamento nativo (Web Share API com fallback), links diretos para redes sociais e suporte pronto para publicação gratuita via **GitHub Pages**.

## Painel do Estúdio (Gestão Sem Código)

Para que o dono do estúdio consiga atualizar **fotos do portfólio, textos, endereço, horários e dúvidas frequentes** pelo celular ou computador sem mexer em código, o projeto inclui um painel próprio em:

* **Site público:** https://yrevooh.github.io/Slugtattoo/
* **Painel do Estúdio:** https://yrevooh.github.io/Slugtattoo/admin.html

### Como gerar a Chave de Acesso (Token do GitHub) uma única vez
1. No GitHub, acesse **Settings → Developer settings → Personal access tokens → Fine-grained tokens**.
2. Clique em **Generate new token** e selecione apenas o repositório **`Slugtattoo`**.
3. Em **Repository permissions**, altere **Contents** para **Read and write**.
4. Gere o token, cole no campo **Chave de Acesso** em `admin.html` e marque *"Manter conectado neste aparelho"*.

## Estrutura de Arquivos

```text
Slugtattoo/
├── index.html             # Estrutura semântica e SEO da página
├── style.css              # Design responsivo e identidade visual
├── java.js                # Carregamento dinâmico (content.json) e interatividade
├── content.json           # Conteúdo editável do site (textos, endereço, FAQ e portfólio)
├── admin.html             # Painel administrativo sem código (/admin.html)
├── admin.css              # Estilos do painel administrativo
├── admin.js               # Upload/compressão de fotos e publicação via API do GitHub
├── RELATORIO_PROJETO.md   # Relatório Final estruturado conforme guia acadêmico
├── logotipo.png           # Identidade visual do estúdio
├── fundo.png              # Textura de fundo
├── insta.png              # Ícone do Instagram
└── tatuagem01..06.jpg     # Fotos reais do portfólio
```

## Como Publicar no GitHub Pages (Etapa 5 — Lançamento)

1. Suba os arquivos atualizados para a branch `main` do repositório `https://github.com/yRevooh/Slugtattoo`.
2. No GitHub, acesse **Settings** → **Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**, escolha a branch `main` e a pasta `/ (root)`.
4. Clique em **Save**. Em poucos minutos o site estará no ar em:
   `https://yrevooh.github.io/Slugtattoo/`
