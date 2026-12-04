/**
 * Slug Tattoo — Painel Administrativo (/admin.html)
 * Permite editar textos, endereço, horários, FAQ e fotos do portfólio
 * publicando diretamente no repositório GitHub (Git Data API em 1 commit atômico).
 */

(() => {
    'use strict';

    const STORAGE_KEY = 'slugtattoo_admin_auth_v1';
    const CATEGORY_LABELS = {
        anime: 'Anime & Cartoon',
        blackwork: 'Blackwork',
        lettering: 'Lettering'
    };

    const state = {
        token: '',
        owner: 'yRevooh',
        repo: 'Slugtattoo',
        branch: 'main',
        content: null,
        pendingUploads: {}, // { 'uploads/tattoo-123.jpg': { base64, previewUrl } }
        dirty: false,
        newPhotoData: null
    };

    // Elementos principais
    const loginScreen = document.getElementById('login-screen');
    const adminApp = document.getElementById('admin-app');
    const loginForm = document.getElementById('login-form');
    const loginStatus = document.getElementById('login-status');
    const tokenInput = document.getElementById('token-input');
    const rememberToken = document.getElementById('remember-token');
    const ownerInput = document.getElementById('repo-owner');
    const repoInput = document.getElementById('repo-name');
    const branchInput = document.getElementById('repo-branch');
    const repoIndicator = document.getElementById('repo-indicator');

    const dirtyDot = document.getElementById('dirty-dot');
    const publishText = document.getElementById('publish-text');
    const btnPublish = document.getElementById('btn-publish');
    const btnLogout = document.getElementById('btn-logout');

    // ----------------------------------------------------------
    // Utilitários
    // ----------------------------------------------------------
    function setStatus(el, msg, type = '') {
        if (!el) return;
        el.textContent = msg;
        el.className = `status-msg ${type}`.trim();
    }

    function markDirty(msg = 'Há alterações não publicadas.') {
        state.dirty = true;
        dirtyDot.className = 'dot dirty';
        publishText.textContent = msg;
    }

    function markClean(msg = 'Tudo sincronizado com o site.') {
        state.dirty = false;
        dirtyDot.className = 'dot';
        publishText.textContent = msg;
    }

    function utf8ToBase64(str) {
        const bytes = new TextEncoder().encode(str);
        let binary = '';
        for (let i = 0; i < bytes.length; i++) {
            binary += String.fromCharCode(bytes[i]);
        }
        return btoa(binary);
    }

    function base64ToUtf8(b64) {
        const clean = b64.replace(/\s+/g, '');
        const binary = atob(clean);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
        }
        return new TextDecoder().decode(bytes);
    }

    async function ghApi(path, options = {}) {
        const url = `https://api.github.com${path}`;
        const headers = {
            'Accept': 'application/vnd.github+json',
            'Authorization': `Bearer ${state.token}`,
            'X-GitHub-Api-Version': '2022-11-28',
            ...(options.body ? { 'Content-Type': 'application/json' } : {})
        };
        const resp = await fetch(url, {
            method: options.method || 'GET',
            headers,
            body: options.body ? JSON.stringify(options.body) : undefined,
            cache: 'no-store'
        });

        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
            const msg = data.message || `Erro HTTP ${resp.status}`;
            throw new Error(msg);
        }
        return data;
    }

    // ----------------------------------------------------------
    // Compressão de Imagem via Canvas (celular -> web leve)
    // ----------------------------------------------------------
    function compressImage(file, maxSide = 1400, quality = 0.84) {
        return new Promise((resolve, reject) => {
            if (!file || !file.type.startsWith('image/')) {
                reject(new Error('Selecione um arquivo de imagem válido (JPG, PNG ou WebP).'));
                return;
            }
            const reader = new FileReader();
            reader.onerror = () => reject(new Error('Não foi possível ler a imagem.'));
            reader.onload = () => {
                const img = new Image();
                img.onerror = () => reject(new Error('Formato de imagem não suportado.'));
                img.onload = () => {
                    let { width, height } = img;
                    if (width > maxSide || height > maxSide) {
                        if (width >= height) {
                            height = Math.round((height * maxSide) / width);
                            width = maxSide;
                        } else {
                            width = Math.round((width * maxSide) / height);
                            height = maxSide;
                        }
                    }
                    const canvas = document.createElement('canvas');
                    canvas.width = width;
                    canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);
                    const dataUrl = canvas.toDataURL('image/jpeg', quality);
                    const base64 = dataUrl.split(',')[1];
                    resolve({ dataUrl, base64, width, height });
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    // ----------------------------------------------------------
    // Login & Carregamento Inicial
    // ----------------------------------------------------------
    async function connectAndLoad() {
        const repoPath = `/repos/${state.owner}/${state.repo}`;
        const repoInfo = await ghApi(repoPath);
        if (!repoInfo.permissions || !repoInfo.permissions.push) {
            throw new Error('Essa chave não tem permissão de escrita neste repositório (Contents: Read and write).');
        }

        // Carrega content.json direto do GitHub (sempre atualizado)
        const fileResp = await ghApi(`${repoPath}/contents/content.json?ref=${encodeURIComponent(state.branch)}`);
        const jsonText = base64ToUtf8(fileResp.content);
        state.content = JSON.parse(jsonText);
        state.pendingUploads = {};

        repoIndicator.textContent = `${state.owner}/${state.repo} (${state.branch})`;
        loginScreen.classList.add('hidden');
        adminApp.classList.remove('hidden');

        renderAll();
        markClean('Conectado! Edite o que quiser e clique em "Salvar e Publicar".');
    }

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = document.getElementById('btn-login');
        state.token = tokenInput.value.trim();
        state.owner = ownerInput.value.trim() || 'yRevooh';
        state.repo = repoInput.value.trim() || 'Slugtattoo';
        state.branch = branchInput.value.trim() || 'main';

        if (!state.token) {
            setStatus(loginStatus, 'Cole sua Chave de Acesso do GitHub.', 'err');
            return;
        }

        btn.disabled = true;
        setStatus(loginStatus, 'Verificando acesso e carregando dados...', 'warn');

        try {
            await connectAndLoad();
            const saved = JSON.stringify({
                token: state.token,
                owner: state.owner,
                repo: state.repo,
                branch: state.branch
            });
            if (rememberToken.checked) {
                localStorage.setItem(STORAGE_KEY, saved);
            } else {
                sessionStorage.setItem(STORAGE_KEY, saved);
                localStorage.removeItem(STORAGE_KEY);
            }
            setStatus(loginStatus, '');
        } catch (err) {
            setStatus(loginStatus, `Erro ao entrar: ${err.message}`, 'err');
        } finally {
            btn.disabled = false;
        }
    });

    btnLogout.addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEY);
        sessionStorage.removeItem(STORAGE_KEY);
        state.token = '';
        state.content = null;
        state.pendingUploads = {};
        tokenInput.value = '';
        adminApp.classList.add('hidden');
        loginScreen.classList.remove('hidden');
    });

    // Tenta reconectar automaticamente se o token já estiver salvo
    async function tryAutoLogin() {
        const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        try {
            const saved = JSON.parse(raw);
            if (!saved.token) return;
            state.token = saved.token;
            state.owner = saved.owner || 'yRevooh';
            state.repo = saved.repo || 'Slugtattoo';
            state.branch = saved.branch || 'main';
            tokenInput.value = state.token;
            ownerInput.value = state.owner;
            repoInput.value = state.repo;
            branchInput.value = state.branch;
            setStatus(loginStatus, 'Reconectando automaticamente...', 'warn');
            await connectAndLoad();
            setStatus(loginStatus, '');
        } catch {
            setStatus(loginStatus, 'Sua chave salva expirou ou foi revogada. Cole uma nova chave.', 'warn');
        }
    }

    // ----------------------------------------------------------
    // Abas
    // ----------------------------------------------------------
    document.querySelectorAll('.tab-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            const panel = document.getElementById(`tab-${btn.dataset.tab}`);
            if (panel) panel.classList.add('active');
        });
    });

    // ----------------------------------------------------------
    // Renderização dos Formulários
    // ----------------------------------------------------------
    function bindInput(id, getter, setter) {
        const el = document.getElementById(id);
        if (!el) return;
        el.value = getter() || '';
        el.oninput = () => {
            setter(el.value);
            markDirty();
        };
    }

    function renderAll() {
        const c = state.content;
        if (!c) return;

        // Início & Contato
        bindInput('f-badge', () => c.studio.badge, (v) => { c.studio.badge = v; });
        bindInput('f-hero-title', () => c.studio.heroTitle, (v) => { c.studio.heroTitle = v; });
        bindInput('f-hero-highlight', () => c.studio.heroTitleHighlight, (v) => { c.studio.heroTitleHighlight = v; });
        bindInput('f-hero-subtitle', () => c.studio.heroSubtitle, (v) => { c.studio.heroSubtitle = v; });
        bindInput('f-insta-handle', () => c.studio.instagramHandle, (v) => { c.studio.instagramHandle = v; });
        bindInput('f-insta-url', () => c.studio.instagramUrl, (v) => { c.studio.instagramUrl = v; });
        bindInput('f-footer-text', () => c.studio.footerText, (v) => { c.studio.footerText = v; });

        // Localização
        bindInput('f-address-full', () => c.location.addressFull, (v) => { c.location.addressFull = v; });
        bindInput('f-address-short', () => c.location.addressShort, (v) => { c.location.addressShort = v; });
        bindInput('f-map-query', () => c.location.mapQuery, (v) => { c.location.mapQuery = v; });
        bindInput('f-location-desc', () => c.location.description, (v) => { c.location.description = v; });

        // Sobre & Estilos
        bindInput('f-about-title', () => c.about.title, (v) => { c.about.title = v; });
        bindInput('f-about-desc', () => c.about.description, (v) => { c.about.description = v; });
        bindInput('f-styles-title', () => c.styles.title, (v) => { c.styles.title = v; });
        bindInput('f-styles-subtitle', () => c.styles.subtitle, (v) => { c.styles.subtitle = v; });

        renderPortfolioList();
        renderStatsList();
        renderHoursList();
        renderFeaturesList();
        renderStylesList();
        renderFaqList();
    }

    // --- Portfólio ---
    function renderPortfolioList() {
        const list = document.getElementById('portfolio-admin-list');
        const countEl = document.getElementById('portfolio-count');
        const items = state.content.portfolio || [];
        countEl.textContent = String(items.length);
        list.innerHTML = '';

        if (!items.length) {
            const p = document.createElement('p');
            p.className = 'hint';
            p.textContent = 'Nenhuma foto no portfólio. Adicione uma foto acima!';
            list.appendChild(p);
            return;
        }

        items.forEach((item, idx) => {
            const row = document.createElement('div');
            row.className = 'photo-row';

            const img = document.createElement('img');
            img.className = 'photo-thumb';
            const pending = state.pendingUploads[item.src];
            img.src = pending ? pending.previewUrl : item.src;
            img.alt = item.title || 'Tatuagem';

            const fields = document.createElement('div');
            fields.className = 'photo-fields';

            // Campo Título
            const fTitle = document.createElement('div');
            fTitle.className = 'field';
            const lTitle = document.createElement('label');
            lTitle.textContent = pending ? 'Título (Nova foto)' : 'Título / Legenda';
            const iTitle = document.createElement('input');
            iTitle.type = 'text';
            iTitle.value = item.title || '';
            iTitle.oninput = () => {
                item.title = iTitle.value;
                item.alt = iTitle.value;
                markDirty();
            };
            fTitle.append(lTitle, iTitle);

            // Campo Categoria
            const fCat = document.createElement('div');
            fCat.className = 'field';
            const lCat = document.createElement('label');
            lCat.textContent = 'Filtro';
            const sCat = document.createElement('select');
            [
                ['anime', 'Anime & Cartoon'],
                ['blackwork', 'Blackwork & Dark'],
                ['lettering', 'Lettering']
            ].forEach(([val, txt]) => {
                const opt = document.createElement('option');
                opt.value = val;
                opt.textContent = txt;
                if (item.category === val) opt.selected = true;
                sCat.appendChild(opt);
            });
            sCat.onchange = () => {
                item.category = sCat.value;
                markDirty();
            };
            fCat.append(lCat, sCat);

            // Campo Etiqueta
            const fLbl = document.createElement('div');
            fLbl.className = 'field';
            const lLbl = document.createElement('label');
            lLbl.textContent = 'Etiqueta';
            const iLbl = document.createElement('input');
            iLbl.type = 'text';
            iLbl.value = item.categoryLabel || '';
            iLbl.oninput = () => {
                item.categoryLabel = iLbl.value;
                markDirty();
            };
            fLbl.append(lLbl, iLbl);

            fields.append(fTitle, fCat, fLbl);

            // Ações (Subir, Descer, Excluir)
            const actions = document.createElement('div');
            actions.className = 'photo-actions';

            const btnUp = document.createElement('button');
            btnUp.type = 'button';
            btnUp.className = 'btn btn-ghost btn-sm';
            btnUp.textContent = '↑';
            btnUp.title = 'Mover para cima';
            btnUp.disabled = idx === 0;
            btnUp.onclick = () => {
                [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
                renderPortfolioList();
                markDirty();
            };

            const btnDown = document.createElement('button');
            btnDown.type = 'button';
            btnDown.className = 'btn btn-ghost btn-sm';
            btnDown.textContent = '↓';
            btnDown.title = 'Mover para baixo';
            btnDown.disabled = idx === items.length - 1;
            btnDown.onclick = () => {
                [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]];
                renderPortfolioList();
                markDirty();
            };

            const btnDel = document.createElement('button');
            btnDel.type = 'button';
            btnDel.className = 'btn btn-danger btn-sm';
            btnDel.textContent = 'Excluir';
            btnDel.onclick = () => {
                if (!confirm(`Remover "${item.title || 'esta foto'}" do portfólio?`)) return;
                delete state.pendingUploads[item.src];
                items.splice(idx, 1);
                renderPortfolioList();
                markDirty();
            };

            actions.append(btnUp, btnDown, btnDel);
            row.append(img, fields, actions);
            list.appendChild(row);
        });
    }

    // Upload de nova foto
    const fileInput = document.getElementById('new-photo-file');
    const previewImg = document.getElementById('new-photo-preview');
    const placeholder = document.getElementById('upload-placeholder');
    const uploadStatus = document.getElementById('upload-status');
    const newTitle = document.getElementById('new-photo-title');
    const newCategory = document.getElementById('new-photo-category');
    const newLabel = document.getElementById('new-photo-label');
    const btnAddPhoto = document.getElementById('btn-add-photo');

    fileInput.addEventListener('change', async () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        setStatus(uploadStatus, 'Otimizando imagem...', 'warn');
        try {
            const compressed = await compressImage(file);
            state.newPhotoData = compressed;
            previewImg.src = compressed.dataUrl;
            previewImg.classList.remove('hidden');
            placeholder.classList.add('hidden');
            setStatus(uploadStatus, `Foto pronta (${compressed.width}×${compressed.height}px). Preencha o título e clique em Adicionar.`, 'ok');
        } catch (err) {
            state.newPhotoData = null;
            setStatus(uploadStatus, err.message, 'err');
        }
    });

    btnAddPhoto.addEventListener('click', () => {
        if (!state.newPhotoData) {
            setStatus(uploadStatus, 'Primeiro escolha uma foto clicando no quadro à esquerda.', 'err');
            return;
        }
        const title = newTitle.value.trim();
        if (!title) {
            setStatus(uploadStatus, 'Digite um título/legenda para a tatuagem.', 'err');
            newTitle.focus();
            return;
        }

        const cat = newCategory.value || 'blackwork';
        const label = newLabel.value.trim() || CATEGORY_LABELS[cat] || 'Tatuagem';
        const fileName = `uploads/tattoo-${Date.now()}.jpg`;

        state.pendingUploads[fileName] = {
            base64: state.newPhotoData.base64,
            previewUrl: state.newPhotoData.dataUrl
        };

        state.content.portfolio.unshift({
            src: fileName,
            title,
            category: cat,
            categoryLabel: label,
            alt: title
        });

        // Limpa campos de upload
        state.newPhotoData = null;
        fileInput.value = '';
        newTitle.value = '';
        newLabel.value = '';
        previewImg.classList.add('hidden');
        placeholder.classList.remove('hidden');

        renderPortfolioList();
        markDirty('Nova foto adicionada! Clique em "Salvar e Publicar no Site" para colocar no ar.');
        setStatus(uploadStatus, 'Foto adicionada no topo do portfólio! Agora clique em "Salvar e Publicar no Site".', 'ok');
    });

    // --- Destaques (Stats) ---
    function renderStatsList() {
        const list = document.getElementById('stats-admin-list');
        list.innerHTML = '';
        (state.content.stats || []).forEach((st, idx) => {
            const box = document.createElement('div');
            box.className = 'item-box';
            const row = document.createElement('div');
            row.className = 'field-row';

            const f1 = createField(`Destaque ${idx + 1} (texto grande)`, st.value, (v) => { st.value = v; markDirty(); });
            const f2 = createField('Subtexto', st.label, (v) => { st.label = v; markDirty(); });

            row.append(f1, f2);
            box.appendChild(row);
            list.appendChild(box);
        });
    }

    // --- Horários ---
    function renderHoursList() {
        const list = document.getElementById('hours-admin-list');
        list.innerHTML = '';
        const hours = state.content.location.hours || [];
        hours.forEach((h, idx) => {
            const box = document.createElement('div');
            box.className = 'item-box';

            const head = document.createElement('div');
            head.className = 'item-box-head';
            head.textContent = `Horário ${idx + 1}`;
            const del = document.createElement('button');
            del.type = 'button';
            del.className = 'btn btn-danger btn-sm';
            del.textContent = 'Remover';
            del.onclick = () => {
                hours.splice(idx, 1);
                renderHoursList();
                markDirty();
            };
            head.appendChild(del);

            const row = document.createElement('div');
            row.className = 'field-row';
            row.append(
                createField('Dias', h.days, (v) => { h.days = v; markDirty(); }),
                createField('Horário', h.time, (v) => { h.time = v; markDirty(); })
            );

            box.append(head, row);
            list.appendChild(box);
        });
    }

    document.getElementById('btn-add-hour').addEventListener('click', () => {
        state.content.location.hours.push({ days: 'Novo dia', time: '10h às 19h' });
        renderHoursList();
        markDirty();
    });

    // --- Diferenciais (Features) ---
    function renderFeaturesList() {
        const list = document.getElementById('features-admin-list');
        list.innerHTML = '';
        (state.content.about.features || []).forEach((feat, idx) => {
            const box = document.createElement('div');
            box.className = 'item-box';
            const row = document.createElement('div');
            row.className = 'field-row';
            row.append(
                createField(`Card ${idx + 1} — Título`, feat.title, (v) => { feat.title = v; markDirty(); }),
                createField('Ícone (símbolo ou emoji)', feat.icon, (v) => { feat.icon = v; markDirty(); })
            );
            const desc = createTextarea('Descrição', feat.description, (v) => { feat.description = v; markDirty(); });
            box.append(row, desc);
            list.appendChild(box);
        });
    }

    // --- Estilos ---
    function renderStylesList() {
        const list = document.getElementById('styles-admin-list');
        list.innerHTML = '';
        (state.content.styles.items || []).forEach((st, idx) => {
            const box = document.createElement('div');
            box.className = 'item-box';
            box.append(
                createField(`Estilo ${idx + 1} — Nome`, st.title, (v) => { st.title = v; markDirty(); }),
                createTextarea('Descrição', st.description, (v) => { st.description = v; markDirty(); })
            );
            list.appendChild(box);
        });
    }

    // --- FAQ ---
    function renderFaqList() {
        const list = document.getElementById('faq-admin-list');
        list.innerHTML = '';
        const faqs = state.content.faq || [];
        faqs.forEach((f, idx) => {
            const box = document.createElement('div');
            box.className = 'item-box';

            const head = document.createElement('div');
            head.className = 'item-box-head';
            head.textContent = `Pergunta ${idx + 1}`;
            const del = document.createElement('button');
            del.type = 'button';
            del.className = 'btn btn-danger btn-sm';
            del.textContent = 'Remover';
            del.onclick = () => {
                faqs.splice(idx, 1);
                renderFaqList();
                markDirty();
            };
            head.appendChild(del);

            box.append(
                head,
                createField('Pergunta', f.question, (v) => { f.question = v; markDirty(); }),
                createTextarea('Resposta', f.answer, (v) => { f.answer = v; markDirty(); })
            );
            list.appendChild(box);
        });
    }

    document.getElementById('btn-add-faq').addEventListener('click', () => {
        state.content.faq.push({ question: 'Nova pergunta?', answer: 'Escreva a resposta aqui.' });
        renderFaqList();
        markDirty();
    });

    // Helpers de criação de campos seguros
    function createField(labelText, value, onChange) {
        const wrap = document.createElement('div');
        wrap.className = 'field';
        const lbl = document.createElement('label');
        lbl.textContent = labelText;
        const inp = document.createElement('input');
        inp.type = 'text';
        inp.value = value || '';
        inp.oninput = () => onChange(inp.value);
        wrap.append(lbl, inp);
        return wrap;
    }

    function createTextarea(labelText, value, onChange) {
        const wrap = document.createElement('div');
        wrap.className = 'field';
        const lbl = document.createElement('label');
        lbl.textContent = labelText;
        const ta = document.createElement('textarea');
        ta.rows = 2;
        ta.value = value || '';
        ta.oninput = () => onChange(ta.value);
        wrap.append(lbl, ta);
        return wrap;
    }

    // ----------------------------------------------------------
    // Publicação Atômica no GitHub (Git Data API)
    // ----------------------------------------------------------
    btnPublish.addEventListener('click', async () => {
        if (!state.content) return;
        btnPublish.disabled = true;
        dirtyDot.className = 'dot dirty';

        try {
            const repoPath = `/repos/${state.owner}/${state.repo}`;
            publishText.textContent = 'Preparando publicação...';

            // 1. Pega último commit e tree base
            const ref = await ghApi(`${repoPath}/git/ref/heads/${encodeURIComponent(state.branch)}`);
            const parentSha = ref.object.sha;
            const parentCommit = await ghApi(`${repoPath}/git/commits/${parentSha}`);
            const baseTreeSha = parentCommit.tree.sha;

            const treeItems = [];

            // 2. Envia todas as fotos novas
            const uploadEntries = Object.entries(state.pendingUploads);
            for (let i = 0; i < uploadEntries.length; i++) {
                const [filePath, data] = uploadEntries[i];
                publishText.textContent = `Enviando foto ${i + 1} de ${uploadEntries.length}...`;
                const blob = await ghApi(`${repoPath}/git/blobs`, {
                    method: 'POST',
                    body: { content: data.base64, encoding: 'base64' }
                });
                treeItems.push({
                    path: filePath,
                    mode: '100644',
                    type: 'blob',
                    sha: blob.sha
                });
            }

            // 3. Envia content.json atualizado
            publishText.textContent = 'Salvando textos e configurações...';
            const jsonStr = JSON.stringify(state.content, null, 2) + '\n';
            const jsonBlob = await ghApi(`${repoPath}/git/blobs`, {
                method: 'POST',
                body: { content: utf8ToBase64(jsonStr), encoding: 'base64' }
            });
            treeItems.push({
                path: 'content.json',
                mode: '100644',
                type: 'blob',
                sha: jsonBlob.sha
            });

            // 4. Cria nova tree e commit
            publishText.textContent = 'Publicando no GitHub Pages...';
            const newTree = await ghApi(`${repoPath}/git/trees`, {
                method: 'POST',
                body: { base_tree: baseTreeSha, tree: treeItems }
            });

            const commitMsg = uploadEntries.length
                ? `Atualizacao pelo Painel do Estudio (+${uploadEntries.length} foto(s))`
                : 'Atualizacao de conteudo pelo Painel do Estudio';

            const newCommit = await ghApi(`${repoPath}/git/commits`, {
                method: 'POST',
                body: {
                    message: commitMsg,
                    tree: newTree.sha,
                    parents: [parentSha]
                }
            });

            // 5. Atualiza a branch
            await ghApi(`${repoPath}/git/refs/heads/${encodeURIComponent(state.branch)}`, {
                method: 'PATCH',
                body: { sha: newCommit.sha }
            });

            state.pendingUploads = {};
            renderPortfolioList();
            markClean('Publicado com sucesso! O site ao vivo atualiza em ~1 minuto.');
        } catch (err) {
            dirtyDot.className = 'dot error';
            publishText.textContent = `Erro ao publicar: ${err.message}`;
        } finally {
            btnPublish.disabled = false;
        }
    });

    // Avisa antes de fechar a aba se houver mudanças não salvas
    window.addEventListener('beforeunload', (e) => {
        if (state.dirty) {
            e.preventDefault();
            e.returnValue = '';
        }
    });

    tryAutoLogin();
})();
