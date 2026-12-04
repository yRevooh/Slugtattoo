/**
 * Slug Tattoo — Script principal
 * Carrega conteúdo dinâmico de content.json (editável pelo painel /admin.html)
 * com fallback para o HTML estático, além de gerenciar menu, filtros, lightbox,
 * FAQ, formulário de orçamento, compartilhamento e animações.
 */

(() => {
    'use strict';

    let instagramUrl = 'https://www.instagram.com/slug_tattoo';
    let instagramHandle = '@slug_tattoo';

    // ----------------------------------------------------------
    // 1. Ano automático no rodapé
    // ----------------------------------------------------------
    const anoEl = document.getElementById('ano-atual');
    if (anoEl) {
        anoEl.textContent = String(new Date().getFullYear());
    }

    // ----------------------------------------------------------
    // 2. Menu Mobile Responsivo
    // ----------------------------------------------------------
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    function closeMobileMenu() {
        if (!menuToggle || !navMenu) return;
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
    }

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
        });

        navMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', closeMobileMenu);
        });
    }

    // ----------------------------------------------------------
    // 3. Portfólio: Filtros por Estilo + Lightbox com Navegação
    // ----------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const modalCounter = document.getElementById('modal-counter');
    const modalClose = document.getElementById('modal-close');
    const modalPrev = document.getElementById('modal-prev');
    const modalNext = document.getElementById('modal-next');

    let portfolioItems = [];
    let visibleItems = [];
    let currentIndex = 0;
    let activeCategory = 'todos';

    function updateVisibleItems(category) {
        activeCategory = category || 'todos';
        visibleItems = [];
        portfolioItems.forEach((item) => {
            const match = activeCategory === 'todos' || item.dataset.category === activeCategory;
            item.classList.toggle('is-hidden', !match);
            if (match) visibleItems.push(item);
        });
    }

    function renderModalImage(index) {
        if (!visibleItems.length || !modalImg) return;
        currentIndex = (index + visibleItems.length) % visibleItems.length;
        const item = visibleItems[currentIndex];
        const img = item.querySelector('img');
        const title = item.querySelector('.portfolio-caption strong');

        if (img) {
            modalImg.src = img.src;
            modalImg.alt = img.alt;
        }
        if (modalCaption) {
            modalCaption.textContent = title ? title.textContent : '';
        }
        if (modalCounter) {
            modalCounter.textContent = `${currentIndex + 1} / ${visibleItems.length}`;
        }
    }

    function openModal(item) {
        if (!modal) return;
        const index = visibleItems.indexOf(item);
        renderModalImage(index >= 0 ? index : 0);
        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (modalClose) modalClose.focus();
    }

    function closeModal() {
        if (!modal || !modal.classList.contains('open')) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function bindPortfolioItems() {
        portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));
        portfolioItems.forEach((item) => {
            item.addEventListener('click', () => openModal(item));
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openModal(item);
                }
            });
        });

        const allBtn = document.querySelector('.filter-btn[data-filter="todos"]');
        if (allBtn) {
            allBtn.textContent = `Todos (${portfolioItems.length})`;
        }

        updateVisibleItems(activeCategory);
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            updateVisibleItems(btn.dataset.filter || 'todos');
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalPrev) modalPrev.addEventListener('click', () => renderModalImage(currentIndex - 1));
    if (modalNext) modalNext.addEventListener('click', () => renderModalImage(currentIndex + 1));

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            closeMobileMenu();
        }
        if (modal && modal.classList.contains('open')) {
            if (e.key === 'ArrowLeft') renderModalImage(currentIndex - 1);
            if (e.key === 'ArrowRight') renderModalImage(currentIndex + 1);
        }
    });

    // ----------------------------------------------------------
    // 4. FAQ / Cuidados (Accordion)
    // ----------------------------------------------------------
    function bindFaqItems() {
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach((item) => {
            const btn = item.querySelector('.faq-question');
            const answer = item.querySelector('.faq-answer');
            if (!btn || !answer) return;

            btn.addEventListener('click', () => {
                const isOpen = item.classList.toggle('open');
                btn.setAttribute('aria-expanded', String(isOpen));
                answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : '0px';
            });
        });
    }

    // ----------------------------------------------------------
    // 5. Hidratação segura a partir de content.json (CMS)
    // ----------------------------------------------------------
    function setCmsText(key, value) {
        if (typeof value !== 'string') return;
        document.querySelectorAll(`[data-cms="${key}"]`).forEach((el) => {
            el.textContent = value;
        });
    }

    function isSafeUrl(url) {
        return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
    }

    function applyCmsContent(data) {
        if (!data || typeof data !== 'object') return;

        // Studio & Hero
        if (data.studio) {
            setCmsText('badge', data.studio.badge);
            setCmsText('heroTitle', data.studio.heroTitle);
            setCmsText('heroTitleHighlight', data.studio.heroTitleHighlight);
            setCmsText('heroSubtitle', data.studio.heroSubtitle);
            setCmsText('footerText', data.studio.footerText);

            if (data.studio.instagramHandle) {
                instagramHandle = data.studio.instagramHandle;
                setCmsText('instagramHandle', instagramHandle);
            }
            if (isSafeUrl(data.studio.instagramUrl)) {
                instagramUrl = data.studio.instagramUrl.trim();
                document.querySelectorAll('[data-cms-instagram-link]').forEach((a) => {
                    a.setAttribute('href', instagramUrl);
                });
            }
        }

        // Hero Stats
        const statsEl = document.getElementById('hero-stats');
        if (statsEl && Array.isArray(data.stats) && data.stats.length) {
            statsEl.innerHTML = '';
            data.stats.forEach((st) => {
                const div = document.createElement('div');
                div.className = 'stat-item';
                const strong = document.createElement('strong');
                strong.textContent = st.value || '';
                const span = document.createElement('span');
                span.textContent = st.label || '';
                div.append(strong, span);
                statsEl.appendChild(div);
            });
        }

        // Sobre
        if (data.about) {
            setCmsText('aboutTitle', data.about.title);
            setCmsText('aboutDescription', data.about.description);

            const featuresEl = document.getElementById('features-grid');
            if (featuresEl && Array.isArray(data.about.features) && data.about.features.length) {
                featuresEl.innerHTML = '';
                data.about.features.forEach((feat) => {
                    const art = document.createElement('article');
                    art.className = 'feature-card reveal in-view';

                    const icon = document.createElement('div');
                    icon.className = 'feature-icon';
                    icon.setAttribute('aria-hidden', 'true');
                    icon.textContent = feat.icon || '✦';

                    const h3 = document.createElement('h3');
                    h3.textContent = feat.title || '';

                    const p = document.createElement('p');
                    p.textContent = feat.description || '';

                    art.append(icon, h3, p);
                    featuresEl.appendChild(art);
                });
            }
        }

        // Estilos
        if (data.styles) {
            setCmsText('stylesTitle', data.styles.title);
            setCmsText('stylesSubtitle', data.styles.subtitle);

            const stylesEl = document.getElementById('styles-grid');
            if (stylesEl && Array.isArray(data.styles.items) && data.styles.items.length) {
                stylesEl.innerHTML = '';
                data.styles.items.forEach((st, idx) => {
                    const art = document.createElement('article');
                    art.className = 'style-card reveal in-view';

                    const tag = document.createElement('span');
                    tag.className = 'style-tag';
                    tag.textContent = st.tag || String(idx + 1).padStart(2, '0');

                    const h3 = document.createElement('h3');
                    h3.textContent = st.title || '';

                    const p = document.createElement('p');
                    p.textContent = st.description || '';

                    art.append(tag, h3, p);
                    stylesEl.appendChild(art);
                });
            }
        }

        // Portfólio
        const portfolioGrid = document.getElementById('portfolio-grid');
        if (portfolioGrid && Array.isArray(data.portfolio) && data.portfolio.length) {
            portfolioGrid.innerHTML = '';
            data.portfolio.forEach((item) => {
                if (!item || !item.src) return;
                const fig = document.createElement('figure');
                fig.className = 'portfolio-item reveal in-view';
                fig.dataset.category = item.category || 'blackwork';
                fig.tabIndex = 0;
                fig.setAttribute('role', 'button');
                fig.setAttribute('aria-label', `Ampliar: ${item.title || 'Tatuagem'}`);

                const img = document.createElement('img');
                img.src = item.src;
                img.alt = item.alt || item.title || 'Trabalho Slug Tattoo';
                img.loading = 'lazy';

                const cap = document.createElement('figcaption');
                cap.className = 'portfolio-caption';

                const tag = document.createElement('span');
                tag.className = 'caption-tag';
                tag.textContent = item.categoryLabel || item.category || 'Tatuagem';

                const title = document.createElement('strong');
                title.textContent = item.title || '';

                cap.append(tag, title);
                fig.append(img, cap);
                portfolioGrid.appendChild(fig);
            });
        }

        // FAQ
        const faqList = document.getElementById('faq-list');
        if (faqList && Array.isArray(data.faq) && data.faq.length) {
            faqList.innerHTML = '';
            data.faq.forEach((f) => {
                const wrapper = document.createElement('div');
                wrapper.className = 'faq-item reveal in-view';

                const btn = document.createElement('button');
                btn.className = 'faq-question';
                btn.setAttribute('aria-expanded', 'false');

                const qSpan = document.createElement('span');
                qSpan.textContent = f.question || '';

                const iconSpan = document.createElement('span');
                iconSpan.className = 'faq-icon';
                iconSpan.setAttribute('aria-hidden', 'true');
                iconSpan.textContent = '+';

                btn.append(qSpan, iconSpan);

                const ansDiv = document.createElement('div');
                ansDiv.className = 'faq-answer';
                const p = document.createElement('p');
                p.textContent = f.answer || '';
                ansDiv.appendChild(p);

                wrapper.append(btn, ansDiv);
                faqList.appendChild(wrapper);
            });
        }

        // Localização
        if (data.location) {
            setCmsText('addressFull', data.location.addressFull);
            setCmsText('addressShort', data.location.addressShort);
            setCmsText('locationDescription', data.location.description);

            const hoursList = document.getElementById('hours-list');
            if (hoursList && Array.isArray(data.location.hours) && data.location.hours.length) {
                hoursList.innerHTML = '';
                data.location.hours.forEach((h) => {
                    const li = document.createElement('li');
                    const span = document.createElement('span');
                    span.textContent = h.days || '';
                    const strong = document.createElement('strong');
                    strong.textContent = h.time || '';
                    li.append(span, strong);
                    hoursList.appendChild(li);
                });
            }

            if (data.location.mapQuery) {
                const encoded = encodeURIComponent(data.location.mapQuery);
                const mapsLink = document.getElementById('maps-link');
                const mapsIframe = document.getElementById('maps-iframe');
                if (mapsLink) {
                    mapsLink.href = `https://www.google.com/maps/search/?api=1&query=${encoded}`;
                }
                if (mapsIframe) {
                    mapsIframe.src = `https://maps.google.com/maps?q=${encoded}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
                }
            }
        }
    }

    async function initContent() {
        try {
            const resp = await fetch(`content.json?v=${Date.now()}`, { cache: 'no-store' });
            if (resp.ok) {
                const data = await resp.json();
                applyCmsContent(data);
            }
        } catch {
            // Fallback silencioso para o HTML estático (ex: abertura via file://)
        } finally {
            bindPortfolioItems();
            bindFaqItems();
        }
    }

    initContent();

    // ----------------------------------------------------------
    // 6. Formulário de Orçamento (Validação + Cópia + Instagram)
    // ----------------------------------------------------------
    const quoteForm = document.getElementById('quote-form');
    const formFeedback = document.getElementById('form-feedback');

    async function copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return true;
        }
        const temp = document.createElement('textarea');
        temp.value = text;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(temp);
        return copied;
    }

    if (quoteForm && formFeedback) {
        quoteForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nome = quoteForm.nome.value.trim();
            const estilo = quoteForm.estilo.value.trim();
            const local = quoteForm.local.value.trim();
            const tamanho = quoteForm.tamanho.value.trim();
            const ideia = quoteForm.ideia.value.trim();

            if (!nome || !estilo || !local || !tamanho || !ideia) {
                formFeedback.className = 'form-feedback error';
                formFeedback.textContent = 'Por favor, preencha todos os campos obrigatórios para gerar seu orçamento.';
                return;
            }

            const mensagem = [
                'Olá, Slug Tattoo! Gostaria de solicitar um orçamento:',
                `• Nome: ${nome}`,
                `• Estilo: ${estilo}`,
                `• Local do corpo: ${local}`,
                `• Tamanho aproximado: ${tamanho}`,
                `• Ideia: ${ideia}`
            ].join('\n');

            try {
                await copyToClipboard(mensagem);
                formFeedback.className = 'form-feedback success';
                formFeedback.textContent = `Mensagem copiada! Abrindo o Instagram ${instagramHandle} — basta colar no Direct.`;
            } catch {
                formFeedback.className = 'form-feedback success';
                formFeedback.textContent = `Abrindo o Instagram ${instagramHandle} para você enviar sua ideia!`;
            }

            window.open(instagramUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // ----------------------------------------------------------
    // 7. Botão de Compartilhamento (Etapa 5: Divulgação)
    // ----------------------------------------------------------
    const shareBtn = document.getElementById('btn-compartilhar');
    if (shareBtn) {
        shareBtn.addEventListener('click', async () => {
            const shareData = {
                title: 'Slug Tattoo — Estúdio de Tatuagem no RJ',
                text: 'Confira o portfólio da Slug Tattoo (Blackwork, Anime, Lettering e Dark Art) e peça seu orçamento!',
                url: window.location.href
            };

            if (navigator.share) {
                try {
                    await navigator.share(shareData);
                    return;
                } catch {
                    // Usuário cancelou o compartilhamento
                }
            }

            try {
                await copyToClipboard(window.location.href);
                const original = shareBtn.textContent;
                shareBtn.textContent = 'Link copiado para compartilhar!';
                setTimeout(() => {
                    shareBtn.textContent = original;
                }, 2500);
            } catch {
                // Fallback silencioso
            }
        });
    }

    // ----------------------------------------------------------
    // 8. Botão Voltar ao Topo & Animações de Scroll (Reveal)
    // ----------------------------------------------------------
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            backToTop.classList.toggle('visible', window.scrollY > 420);
        }, { passive: true });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealElements.forEach((el) => observer.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add('in-view'));
    }
})();
