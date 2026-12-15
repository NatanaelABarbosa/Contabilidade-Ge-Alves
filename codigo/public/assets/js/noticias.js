(() => {
    // ---------- Ajustes ----------
    const QUANTIDADE = 5;
    const CONSULTA = 'contabilidade OR "reforma tributária" OR "Receita Federal" OR "imposto de renda" when:7d';
    const CACHE_MINUTOS = 30;
    // -----------------------------

    const CACHE_KEY = 'noticias_contabeis_v1';
    const FEED =
        'https://news.google.com/rss/search?q=' + encodeURIComponent(CONSULTA) +
        '&hl=pt-BR&gl=BR&ceid=BR:pt-419';
    const LINK_GOOGLE = 'https://news.google.com/search?q=' + encodeURIComponent('contabilidade') + '&hl=pt-BR&gl=BR&ceid=BR:pt-419';

    const lista = document.getElementById('noticias-lista');
    if (!lista) return;

    // ---------- utilidades ----------
    async function buscar(url, ms = 8000) {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), ms);
        try {
            const r = await fetch(url, { signal: ctrl.signal });
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r;
        } finally {
            clearTimeout(t);
        }
    }

    function lerData(s) {
        if (!s) return null;
        // rss2json devolve "2026-10-29 14:22:00" (UTC); RSS puro devolve formato RFC 822
        const d = /^\d{4}-\d{2}-\d{2} \d/.test(s) ? new Date(s.replace(' ', 'T') + 'Z') : new Date(s);
        return isNaN(d) ? null : d;
    }

    // Google Notícias manda "Título - Veículo": separa as duas partes
    function normalizar(it) {
        let titulo = (it.title || '').trim();
        let fonte = (it.source || '').trim();
        if (fonte && titulo.endsWith(' - ' + fonte)) {
            titulo = titulo.slice(0, -(fonte.length + 3));
        } else if (!fonte) {
            const i = titulo.lastIndexOf(' - ');
            if (i > 0) {
                fonte = titulo.slice(i + 3).trim();
                titulo = titulo.slice(0, i).trim();
            }
        }
        return { title: titulo, source: fonte, link: it.link, date: it.date ? it.date.toISOString() : null };
    }

    function tratar(brutos) {
        const vistos = new Set();
        return brutos
            .map(normalizar)
            .filter((n) => n.title && /^https?:\/\//i.test(n.link || ''))
            .filter((n) => {
                const k = n.title.toLowerCase().slice(0, 60);
                if (vistos.has(k)) return false;
                vistos.add(k);
                return true;
            })
            .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
            .slice(0, QUANTIDADE);
    }

    // ---------- fontes de dados ----------
    async function viaRss2Json() {
        const r = await buscar('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(FEED));
        const j = await r.json();
        if (j.status !== 'ok' || !Array.isArray(j.items)) throw new Error(j.message || 'rss2json');
        return j.items.map((i) => ({ title: i.title, link: i.link, source: i.author, date: lerData(i.pubDate) }));
    }

    async function viaProxy() {
        const r = await buscar('https://api.allorigins.win/raw?url=' + encodeURIComponent(FEED));
        const xml = new DOMParser().parseFromString(await r.text(), 'text/xml');
        const txt = (el, tag) => el.querySelector(tag)?.textContent || '';
        return Array.from(xml.querySelectorAll('item')).map((it) => ({
            title: txt(it, 'title'),
            link: txt(it, 'link'),
            source: txt(it, 'source'),
            date: lerData(txt(it, 'pubDate'))
        }));
    }

    // ---------- cache ----------
    function lerCache() {
        try {
            return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
        } catch (e) {
            return null;
        }
    }
    function gravarCache(itens) {
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), itens }));
        } catch (e) { }
    }

    // ---------- tela ----------
    const rtf = new Intl.RelativeTimeFormat('pt-BR', { numeric: 'auto' });
    function quando(iso) {
        if (!iso) return '';
        const d = new Date(iso);
        const s = (d - Date.now()) / 1000;
        const a = Math.abs(s);
        if (a < 3600) return rtf.format(Math.round(s / 60), 'minute');
        if (a < 86400) return rtf.format(Math.round(s / 3600), 'hour');
        if (a < 604800) return rtf.format(Math.round(s / 86400), 'day');
        return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    }

    function el(tag, classe, texto) {
        const e = document.createElement(tag);
        if (classe) e.className = classe;
        if (texto) e.textContent = texto; // textContent: nada vindo da API vira HTML
        return e;
    }

    function esqueleto() {
        lista.setAttribute('aria-busy', 'true');
        lista.replaceChildren(
            ...Array.from({ length: QUANTIDADE }, () => {
                const li = el('li', 'noticia noticia--carregando');
                li.append(el('span', 'noticia__linha noticia__linha--curta'), el('span', 'noticia__linha'));
                return li;
            })
        );
    }

    function desenhar(itens) {
        lista.setAttribute('aria-busy', 'false');
        lista.replaceChildren(
            ...itens.map((n, i) => {
                const li = el('li', 'noticia');
                li.style.setProperty('--i', i);
                const a = el('a', 'noticia__link');
                a.href = n.link;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';

                const meta = [n.source, quando(n.date)].filter(Boolean).join(' · ');
                const seta = el('i', 'bi bi-arrow-up-right noticia__seta');
                seta.setAttribute('aria-hidden', 'true');

                const corpo = el('div', 'noticia__corpo');
                corpo.append(el('span', 'noticia__meta', meta), el('h3', 'noticia__titulo', n.title));
                a.append(corpo, seta);
                li.append(a);
                return li;
            })
        );
        revelar();
    }

    function erro() {
        lista.setAttribute('aria-busy', 'false');
        const li = el('li', 'noticia noticia--erro');
        li.append(el('p', null, 'Não foi possível carregar as notícias agora. '));
        const a = el('a', 'inline-link', 'Ver no Google Notícias');
        a.href = LINK_GOOGLE;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        li.firstChild.append(a);
        lista.replaceChildren(li);
    }

    function credito() {
        if (document.querySelector('.noticias-credito')) return;
        const p = el('p', 'noticias-credito', 'Notícias agregadas pelo Google Notícias. Os links abrem no site de cada veículo.');
        lista.after(p);
    }

    function revelar() {
        const itens = lista.querySelectorAll('.noticia');
        if (!('IntersectionObserver' in window)) {
            itens.forEach((li) => li.classList.add('noticia--visivel'));
            return;
        }
        const obs = new IntersectionObserver((entradas) => {
            if (entradas.some((e) => e.isIntersecting)) {
                itens.forEach((li) => li.classList.add('noticia--visivel'));
                obs.disconnect();
            }
        }, { threshold: 0.15 });
        obs.observe(lista);
    }
    // ---------- fluxo ----------
    async function iniciar() {
        const cache = lerCache();
        const fresco = cache && Date.now() - cache.t < CACHE_MINUTOS * 60000 && cache.itens?.length;
        if (fresco) {
            desenhar(cache.itens);
            credito();
            return;
        }

        esqueleto();
        let itens = [];
        for (const fonte of [viaRss2Json, viaProxy]) {
            try {
                itens = tratar(await fonte());
                if (itens.length) break;
            } catch (e) {
                console.warn('noticias: falhou em', fonte.name, e);
            }
        }

        if (itens.length) {
            gravarCache(itens);
            desenhar(itens);
            credito();
        } else if (cache?.itens?.length) {
            desenhar(cache.itens); // melhor mostrar antigas do que nada
            credito();
        } else {
            erro();
        }
    }

    iniciar();
})();