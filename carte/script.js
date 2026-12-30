(function () {
    'use strict';

    const $ = (id) => document.getElementById(id);
    const nav = $('nav');
    const tabsEl = $('tabs');
    const sectionsEl = $('sections');
    const note = $('menuNote');
    const empty = $('empty');
    const toTop = $('toTop');
    const sheet = $('indexSheet');
    const searchBar = $('searchBar');
    const searchInput = $('searchInput');
    const toggleSearch = $('toggleSearch');
    const defaultNote = note.textContent;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = reducedMotion ? 'auto' : 'smooth';

    let categories = [];
    let activeId = null;
    let scrollLock = null;
    let ticking = false;

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function normalize(text) {
        return (text || '').toLowerCase()
            .replace(/œ/g, 'oe')
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
            .replace(/[-'’]/g, ' ');
    }

    function ornament() {
        const o = el('div', 'ornament');
        o.setAttribute('aria-hidden', 'true');
        o.appendChild(el('span'));
        return o;
    }

    function price(value) {
        const p = el('span', 'price', value.split('-').join(' – ') + ' ');
        p.appendChild(el('small', '', 'DT'));
        return p;
    }

    function row(name, value) {
        const r = el('div', 'item-row');
        r.append(el('h3', 'item-name', name), el('span', 'leader'), price(value));
        return r;
    }

    function createItem(item, cat) {
        const desc = item.description || '';
        let li;

        if (cat.layout === 'formulas') {
            li = el('li', 'formula');
            li.appendChild(row(item.name, item.price));
            if (item.note) li.appendChild(el('p', 'formula-note', item.note));
            const list = el('ul', 'formula-list');
            desc.split('•').map((s) => s.trim()).filter(Boolean)
                .forEach((s) => list.appendChild(el('li', '', s)));
            li.appendChild(list);
        } else {
            li = el('li', 'item');
            const prices = item.price.split('/');
            let info = li;

            if (prices.length > 1) {
                info = el('div', 'item-info');
                info.appendChild(el('h3', 'item-name', item.name));
                li.appendChild(info);
            } else {
                li.appendChild(row(item.name, item.price));
            }

            if (item.arabicName) {
                const ar = el('p', 'item-ar', item.arabicName);
                ar.lang = 'ar';
                ar.dir = 'rtl';
                info.appendChild(ar);
            } else if (desc && normalize(desc) !== normalize(item.name)) {
                info.appendChild(el('p', 'item-desc', desc));
            }

            if (prices.length > 1) {
                const sizes = el('div', 'sizes');
                sizes.style.setProperty('--n', prices.length);
                prices.forEach((value, i) => {
                    const s = el('div', 'size');
                    if (cat.sizes && cat.sizes[i]) s.appendChild(el('span', '', cat.sizes[i]));
                    s.appendChild(price(value));
                    sizes.appendChild(s);
                });
                li.appendChild(sizes);
            }
        }

        return {
            node: li,
            text: normalize([item.name, desc, item.arabicName, item.note, cat.name].join(' '))
        };
    }

    function createTab(className, cat) {
        const b = el('button', className, cat.name);
        b.type = 'button';
        b.addEventListener('click', () => goTo(cat.id));
        return b;
    }

    function build() {
        const indexBody = $('indexBody');
        MENU.forEach((group) => {
            const grid = el('div', 'sheet-grid');
            indexBody.append(el('h3', '', group.group), grid);

            group.categories.forEach((cat) => {
                const section = el('section', 'section');
                section.id = cat.id;
                section.setAttribute('aria-labelledby', 't-' + cat.id);

                const head = el('div', 'section-head reveal');
                const title = el('h2', 'section-title', cat.name);
                title.id = 't-' + cat.id;
                if (group.group !== cat.name) head.appendChild(el('p', 'section-group', group.group));
                head.append(title, ornament());

                const list = el('ul', 'items reveal');
                if (cat.layout === 'formulas') list.classList.add('formulas');
                if (cat.sizes) list.classList.add('sized');
                const items = cat.items.map((item) => createItem(item, cat));
                items.forEach((i) => list.appendChild(i.node));
                section.append(head, list);
                sectionsEl.appendChild(section);

                const tab = createTab('tab', cat);
                const link = createTab('sheet-link', cat);
                tabsEl.appendChild(tab);
                grid.appendChild(link);

                categories.push({ id: cat.id, section, tab, link, items });
            });
        });
    }

    /* Navigation */
    function setActive(id) {
        if (id === activeId) return;
        activeId = id;
        categories.forEach((c) => {
            const on = c.id === id;
            c.tab.classList.toggle('active', on);
            c.link.classList.toggle('active', on);
            if (on) {
                c.tab.setAttribute('aria-current', 'true');
                const left = c.tab.offsetLeft - tabsEl.offsetLeft - (tabsEl.clientWidth - c.tab.offsetWidth) / 2;
                tabsEl.scrollTo({ left, behavior });
            } else {
                c.tab.removeAttribute('aria-current');
            }
        });
    }

    function releaseLock() {
        clearTimeout(scrollLock);
        scrollLock = null;
    }

    function goTo(id) {
        const cat = categories.find((c) => c.id === id);
        if (!cat) return;
        if (sheet.open) closeIndex();
        if (!searchBar.hidden) closeSearch(false);

        cat.section.querySelectorAll('.reveal').forEach((n) => n.classList.add('in'));
        setActive(id);

        const target = Math.max(0, cat.section.getBoundingClientRect().top + window.scrollY - nav.offsetHeight);
        releaseLock();
        scrollLock = setTimeout(releaseLock, 1200);

        // Pour les longs trajets, on se rapproche d'abord afin de garder une animation courte.
        const distance = target - window.scrollY;
        const max = window.innerHeight * 1.5;
        if (!reducedMotion && Math.abs(distance) > max) {
            window.scrollTo(0, target - Math.sign(distance) * window.innerHeight * 0.6);
        }
        window.scrollTo({ top: target, behavior });
    }

    function onScroll() {
        ticking = false;
        const y = window.scrollY;
        nav.classList.toggle('stuck', $('navAnchor').getBoundingClientRect().top < 0);
        toTop.classList.toggle('show', y > 700);
        if (scrollLock) return;

        const visible = categories.filter((c) => !c.section.hidden);
        if (!visible.length) return;
        const limit = nav.offsetHeight + 120;
        let current = visible[0];
        for (const c of visible) {
            if (c.section.getBoundingClientRect().top <= limit) current = c;
            else break;
        }
        if (y > 0 && window.innerHeight + y >= document.documentElement.scrollHeight - 4) {
            current = visible[visible.length - 1];
        }
        setActive(current.id);
    }

    /* Recherche */
    function filter(query) {
        const words = normalize(query).split(/\s+/).filter(Boolean);
        let total = 0;
        categories.forEach((c) => {
            let count = 0;
            c.items.forEach((i) => {
                const match = words.every((w) => i.text.includes(w));
                i.node.hidden = !match;
                if (match) count++;
            });
            c.section.hidden = count === 0;
            c.tab.hidden = count === 0;
            if (words.length && count) c.section.querySelectorAll('.reveal').forEach((n) => n.classList.add('in'));
            total += count;
        });
        empty.hidden = total > 0;
        note.hidden = total === 0;
        note.textContent = words.length ? total + (total > 1 ? ' résultats' : ' résultat') : defaultNote;
        releaseLock();
        activeId = null;
        onScroll();
    }

    function scrollToMenuStart() {
        window.scrollTo(0, $('navAnchor').getBoundingClientRect().top + window.scrollY);
    }

    function openSearch() {
        searchBar.hidden = false;
        toggleSearch.setAttribute('aria-expanded', 'true');
        scrollToMenuStart();
        searchInput.focus({ preventScroll: true });
    }

    function closeSearch(scroll = true) {
        const hadQuery = searchInput.value.trim() !== '';
        searchInput.value = '';
        searchBar.hidden = true;
        toggleSearch.setAttribute('aria-expanded', 'false');
        if (hadQuery) {
            filter('');
            if (scroll) scrollToMenuStart();
        }
    }

    /* Sommaire */
    function openIndex() {
        sheet.showModal();
        document.body.classList.add('locked');
    }
    function closeIndex() {
        sheet.close();
        document.body.classList.remove('locked');
    }

    function setupReveal() {
        const nodes = document.querySelectorAll('.reveal');
        if (reducedMotion || !('IntersectionObserver' in window)) {
            nodes.forEach((n) => n.classList.add('in'));
            return;
        }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('in');
                    io.unobserve(e.target);
                }
            });
        }, { rootMargin: '0px 0px -30px 0px' });
        nodes.forEach((n) => io.observe(n));
    }

    function init() {
        $('year').textContent = new Date().getFullYear();
        try {
            build();
        } catch (err) {
            console.error(err);
            note.textContent = 'Impossible de charger la carte. Veuillez recharger la page.';
            return;
        }
        setupReveal();

        window.addEventListener('scroll', () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(onScroll);
            }
        }, { passive: true });
        ['wheel', 'touchstart'].forEach((evt) =>
            window.addEventListener(evt, () => { if (scrollLock) releaseLock(); }, { passive: true }));

        toTop.addEventListener('click', () => {
            if (!reducedMotion && window.scrollY > window.innerHeight * 2) window.scrollTo(0, window.innerHeight);
            window.scrollTo({ top: 0, behavior });
        });

        $('openIndex').addEventListener('click', openIndex);
        $('closeIndex').addEventListener('click', closeIndex);
        sheet.addEventListener('close', () => document.body.classList.remove('locked'));
        sheet.addEventListener('click', (e) => { if (e.target === sheet) closeIndex(); });

        toggleSearch.addEventListener('click', () => (searchBar.hidden ? openSearch() : closeSearch()));
        $('closeSearch').addEventListener('click', () => closeSearch());
        $('resetSearch').addEventListener('click', () => closeSearch());
        searchInput.addEventListener('input', () => {
            scrollToMenuStart();
            filter(searchInput.value);
        });
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeSearch();
            if (e.key === 'Enter') searchInput.blur();
        });

        onScroll();
    }

    init();
})();
