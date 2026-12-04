# 1. Capa

**Instituição de Ensino:** `[INSIRA O NOME DA SUA FACULDADE / UNIVERSIDADE]`

**Título:** Relatório Final – Projeto: Criação de um Site para Impulsionar Negócios

**Aluno Responsável:** `[INSIRA SEU NOME COMPLETO]`

**Professor Orientador:** Rodrigo Otávio do Canto Braga

**Local e Data:** `[INSIRA CIDADE - UF, MÊS E ANO — ex.: Rio de Janeiro - RJ, Dezembro de 2026]`

---

# 2. Introdução

O presente relatório apresenta as atividades, a metodologia e os resultados obtidos no projeto **"Criação de um Site para Impulsionar Negócios"**, aplicado na prática ao desenvolvimento e aprimoramento da presença digital do estúdio de tatuagem local **Slug Tattoo** (localizado na Rua Atiba, 100 — Cachambi, Rio de Janeiro, RJ).

## Objetivo do projeto
O objetivo principal do projeto foi capacitar e apoiar microempreendedores locais na construção de uma presença digital estruturada, culminando na criação de um site institucional e portfólio funcional capaz de apresentar serviços, transmitir profissionalismo, facilitar o contato com clientes e ampliar o alcance do negócio na internet.

## Importância da criação de um site para impulsionar negócios
Atualmente, a jornada de decisão do consumidor começa nos mecanismos de busca e nas redes sociais. Embora perfis em plataformas como o Instagram sejam fundamentais para o relacionamento diário, depender exclusivamente de redes sociais expõe o negócio às limitações de algoritmos e dificulta a organização de informações essenciais (serviços, localização, dúvidas frequentes e formas de orçamento). Um site próprio funciona como uma vitrine digital disponível 24 horas por dia, conferindo credibilidade à marca, centralizando o portfólio e direcionando o cliente de forma objetiva para o agendamento.

## Expectativa de aprendizado com os encontros
A expectativa inicial com os encontros foi unir a teoria vista em sala de aula à prática de extensão comunitária: compreender as dores reais de um pequeno empreendedor, traduzir a identidade visual do negócio para a web utilizando HTML5, CSS3 e JavaScript, e desenvolver habilidades de comunicação didática para explicar conceitos técnicos de maneira acessível aos participantes.

---

# 3. Público Participante

* **Perfil dos participantes:** `[Ajuste conforme sua realidade — ex.: Microempreendedores locais, jovens autônomos e o responsável pelo estúdio Slug Tattoo, interessados em fortalecer a divulgação de seus serviços na internet.]`
* **Quantidade aproximada de participantes:** `[INSIRA O NÚMERO — ex.: Aproximadamente X pessoas participaram dos encontros e atividades práticas.]`
* **Receptividade da empresa e/ou comunidade:** A receptividade foi extremamente positiva. O empreendedor responsável pelo estúdio **Slug Tattoo** demonstrou grande engajamento desde o primeiro encontro, disponibilizando o logotipo, fotografias reais dos trabalhos realizados (estilos Anime, Blackwork, Dark Art e Lettering) e informações sobre o atendimento, além de colaborar ativamente na validação das melhorias implementadas no site.

---

# 4. Metodologia

O projeto foi estruturado e conduzido em **cinco etapas sequenciais**, combinando exposição dialogada e atividades práticas voltadas à construção progressiva do site do **Slug Tattoo**:

### Etapa 1: Introdução à Presença Online
Nesta etapa inicial, foram abordados os fundamentos do marketing digital para pequenos negócios, a diferença entre presença em redes sociais e site próprio, e o papel da identidade visual na percepção de valor do cliente.
* **Atividade prática:** Levantamento dos diferenciais do estúdio Slug Tattoo (biossegurança, atendimento com hora marcada e artes autorais), análise da paleta de cores do logotipo (preto obsidian, vermelho carmesim e off-white) e definição do público-alvo.

### Etapa 2: Planejamento e Estrutura do Site
Com os objetivos definidos, trabalhou-se a arquitetura de informação e a experiência do usuário (UX), planejando como o visitante navegaria pela página até solicitar um orçamento.
* **Atividade prática:** Elaboração do mapa de seções do site (Cabeçalho com navegação fixa, Hero de apresentação, Sobre o Estúdio, Especialidades/Estilos, Portfólio, Dúvidas Frequentes e Cuidados, Formulário de Orçamento e Localização) e organização dos arquivos e imagens do projeto.

### Etapa 3: Desenvolvimento do Site
Nesta fase prática, o planejamento foi transformado em código funcional utilizando tecnologias padrão da web (**HTML5**, **CSS3** e **JavaScript**), priorizando semântica, acessibilidade e design responsivo (*mobile-first*) para funcionamento adequado tanto em celulares quanto em computadores.
* **Atividade prática:** Construção da página `index.html`, estilização profissional e responsiva em `style.css` (incluindo menu mobile hambúrguer e grade adaptável) e revisão de boas práticas de código e acessibilidade (`alt` descritivo, contraste e navegação por teclado).

### Etapa 4: Otimização e Funcionalidades
Após a base estrutural pronta, o foco voltou-se para desempenho, encontrabilidade (SEO) e interatividade voltada à conversão de clientes.
* **Atividade prática:** Implementação de:
  * **SEO on-page e Open Graph:** meta tags de descrição, palavras-chave, título otimizado e carregamento otimizado de imagens (`loading="lazy"`).
  * **Portfólio interativo:** filtros por estilo (*Todos*, *Anime & Cartoon*, *Blackwork & Dark*, *Lettering*) e visualizador em tela cheia (*Lightbox*) com navegação por botões e teclado.
  * **Seção de Dúvidas Frequentes e Cuidados:** componente *accordion* interativo para reduzir dúvidas recorrentes antes e após a tatuagem.
  * **Gerador de Orçamento:** formulário com validação que organiza os dados do cliente (nome, estilo, parte do corpo, tamanho e ideia), copia a mensagem automaticamente e direciona para o Instagram oficial `@slug_tattoo`.
  * **Mapa interativo:** integração com Google Maps apontando para o endereço do estúdio (*Rua Atiba, 100 — Cachambi, RJ*).
  * **Painel Administrativo sem código (`/admin.html` + `content.json`):** interface própria para o empreendedor adicionar novas fotos do celular (com compressão automática para web), editar textos, endereço, horários e FAQ e publicar diretamente no GitHub Pages em 1 clique, sem precisar editar código.

### Etapa 5: Lançamento e Divulgação
A etapa final tratou da publicação do site na internet e das estratégias para conectar o site aos canais de divulgação do negócio.
* **Atividade prática:** Versionamento completo do código no repositório GitHub (`https://github.com/yRevooh/Slugtattoo`), configuração para publicação gratuita via **GitHub Pages**, inclusão de botão de compartilhamento nativo do site e integração direta com o perfil oficial do estúdio no Instagram (`@slug_tattoo`) para uso do link na bio e divulgação local.

---

# 5. Resultados Alcançados

* **Capacitação de microempreendedores e pequenas empresas:** Sim. Além de compreender a estrutura do site, o empreendedor recebeu um **Painel Administrativo próprio (`/admin.html`)** conectado ao `content.json`, permitindo que ele mesmo troque textos, endereço, horários e adicione/remova fotos do portfólio pelo celular sem encostar em código.
* **Criação de protótipos e sites funcionais para negócios locais:** Atendido integralmente. O projeto evoluiu de um protótipo simples para um site institucional completo, responsivo, acessível e funcional para o estúdio **Slug Tattoo**, hospedável gratuitamente via GitHub Pages.
* **Maior visibilidade e alcance digital:** Com a implementação de boas práticas de SEO, tags Open Graph para compartilhamento em redes sociais, mapa de localização e fluxo simplificado de orçamento, o estúdio passou a contar com uma vitrine profissional pronta para receber e converter clientes vindos do Instagram e de buscas locais.
* **Impacto social positivo e fortalecimento da economia local:** A iniciativa demonstrou como a tecnologia web de baixo custo (HTML/CSS/JS + hospedagem gratuita) democratiza o acesso à transformação digital para pequenos empreendedores, fortalecendo a geração de renda e a competitividade de negócios locais.

---

# 6. Registro Fotográfico

> **Instrução para entrega:** Insira abaixo as fotografias autorizadas dos encontros/treinamento e capturas de tela do site antes e depois das melhorias.

1. **Foto 1 — Encontro / Apresentação inicial:** `[INSERIR FOTO DO TREINAMENTO OU REUNIÃO COM O EMPREENDEDOR]`
   *Legenda:* Apresentação da proposta de presença online e alinhamento das necessidades do estúdio Slug Tattoo.
2. **Foto 2 — Momento prático de desenvolvimento:** `[INSERIR FOTO DA PRÁTICA NO COMPUTADOR / CÓDIGO]`
   *Legenda:* Estruturação do HTML/CSS e seleção das imagens reais do portfólio.
3. **Foto 3 — Resultado final do site (Desktop e Mobile):** `[INSERIR PRINT DO SITE ATUALIZADO NO NAVEGADOR]`
   *Legenda:* Visualização da página final com filtros interativos, formulário de orçamento e mapa de localização.

---

# 7. Conclusão

## Aprendizados como aluno/instrutor
Conduzir este projeto proporcionou um aprendizado que vai além da programação. Na prática, foi possível exercitar a escuta ativa para entender o negócio do cliente, resolver problemas reais de usabilidade e responsividade, e perceber o quanto pequenas melhorias de design e organização de conteúdo (como filtros de portfólio e um formulário que facilita o pedido de orçamento) fazem diferença direta para quem empreende.

## Importância da ação para o empresário e para a comunidade
Para o empreendedor local, ter um site bem estruturado representa um salto de profissionalismo e autonomia digital sem depender de altos investimentos iniciais. Para a comunidade, ações de extensão universitária como esta aproximam o conhecimento acadêmico da realidade local, gerando valor concreto e incentivando a cultura digital entre pequenos negócios.

## Melhorias para futuros treinamentos
Para próximas edições do projeto, sugere-se:
1. Incluir uma oficina prática específica sobre cadastro e otimização no **Google Perfil da Empresa (Google Meu Negócio)** integrada ao site.
2. Disponibilizar uma cartilha impressa ou em PDF com um passo a passo ilustrado para que o próprio empreendedor adicione novas fotos ao portfólio com autonomia.
3. Realizar um encontro de acompanhamento 30 dias após o lançamento para analisar métricas de acesso e colher feedback dos clientes.

---

# 8. Referências

* **MDN Web Docs (Mozilla).** *HTML: Linguagem de Marcação de Hipertexto, CSS e JavaScript.* Disponível em: https://developer.mozilla.org/pt-BR/
* **W3C (World Wide Web Consortium).** *Web Content Accessibility Guidelines (WCAG) 2.1.* Disponível em: https://www.w3.org/WAI/standards-guidelines/wcag/
* **SEBRAE.** *Presença Digital: como posicionar sua pequena empresa na internet.* Disponível em: https://sebrae.com.br/
* **GitHub Docs.** *Início rápido do GitHub Pages.* Disponível em: https://docs.github.com/pt/pages
* **Repositório do Projeto Slug Tattoo.** Disponível em: https://github.com/yRevooh/Slugtattoo
* **Site Publicado (GitHub Pages).** Disponível em: https://yrevooh.github.io/Slugtattoo/
