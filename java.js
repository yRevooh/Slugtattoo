/**
 * Slug Tattoo — Script principal
 * Funcionalidades: menu responsivo, filtros do portfólio, lightbox com navegação,
 * accordion de dúvidas, gerador de orçamento, compartilhamento e animações de scroll.
 */

(() => {
    'use strict';

    const INSTAGRAM_URL = 'https://www.instagram.com/slug_tattoo';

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
    const portfolioItems = Array.from(document.querySelectorAll('.portfolio-item'));

    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const modalCaption = document.getElementById('modal-caption');
    const modalCounter = document.getElementById('modal-counter');
    const modalClose = document.getElementById('modal-close');
    const modalPrev = document.getElementById('modal-prev');
    const modalNext = document.getElementById('modal-next');

    let visibleItems = [...portfolioItems];
    let currentIndex = 0;

    function updateVisibleItems(category) {
        visibleItems = [];
        portfolioItems.forEach((item) => {
            const match = category === 'todos' || item.dataset.category === category;
            item.classList.toggle('is-hidden', !match);
            if (match) visibleItems.push(item);
        });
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

    portfolioItems.forEach((item) => {
        item.addEventListener('click', () => openModal(item));
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(item);
            }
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

    // ----------------------------------------------------------
    // 5. Formulário de Orçamento (Validação + Cópia + Instagram)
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
                formFeedback.textContent = 'Mensagem copiada! Abrindo o Instagram @slug_tattoo — basta colar no Direct.';
            } catch {
                formFeedback.className = 'form-feedback success';
                formFeedback.textContent = 'Abrindo o Instagram @slug_tattoo para você enviar sua ideia!';
            }

            window.open(INSTAGRAM_URL, '_blank', 'noopener,noreferrer');
        });
    }

    // ----------------------------------------------------------
    // 6. Botão de Compartilhamento (Etapa 5: Divulgação)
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
    // 7. Botão Voltar ao Topo & Animações de Scroll (Reveal)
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
