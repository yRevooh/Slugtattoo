# Slug Tattoo

Site e portfólio do estúdio de tatuagem **Slug Tattoo** (Rua Atiba, 100 — Cachambi, RJ), desenvolvido para o projeto da faculdade **"Criação de um Site para Impulsionar Negócios"**.

* **Site no ar:** https://yrevooh.github.io/Slugtattoo/
* **Painel de edição (sem código):** https://yrevooh.github.io/Slugtattoo/admin.html

## O que o site tem

* Visual responsivo para celular e computador seguindo as cores do logotipo da Slug Tattoo.
* Portfólio com filtro por estilo (Anime & Cartoon, Blackwork & Dark, Lettering) e visualização em tela cheia.
* Seção sobre o estúdio, estilos trabalhados e dúvidas frequentes / cuidados pós-tattoo.
* Formulário de orçamento que monta a mensagem pronta, copia automaticamente e abre o Instagram `@slug_tattoo`.
* Endereço com mapa do Google Maps e horários de atendimento.
* **Painel do Estúdio (`/admin.html`):** permite ao dono do estúdio trocar textos, endereço, horários, dúvidas e adicionar/remover fotos direto do celular ou computador sem mexer em código.

## Arquivos do projeto

* `index.html`, `style.css`, `java.js` — site público.
* `content.json` — textos, endereço, horários, dúvidas e lista de fotos do portfólio.
* `admin.html`, `admin.css`, `admin.js` — painel de edição conectado ao GitHub.
* `RELATORIO_PROJETO.md` — relatório final do projeto da faculdade.

## Como funciona o painel de edição

1. Crie um token no GitHub (*Settings → Developer settings → Personal access tokens → Fine-grained tokens*) marcando apenas o repositório `Slugtattoo` com permissão **Contents: Read and write**.
2. Acesse `https://yrevooh.github.io/Slugtattoo/admin.html` e cole o token.
3. Edite os textos ou suba novas fotos e clique em **Salvar e Publicar no Site**. O site atualiza em cerca de 1 minuto pelo GitHub Pages.
