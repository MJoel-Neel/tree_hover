(() => {
  'use strict';

  // ─── État ───
  const state = {
    query: '', category: '', trigger: '', tech: '', difficulty: '',
    status: '', sort: 'default', page: 1, perPage: 24
  };

  const FAV_KEY = 'treehover_favorites';
  const HIST_KEY = 'treehover_history';
  let favorites = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
  let history = JSON.parse(localStorage.getItem(HIST_KEY) || '[]');

  // Effets dont le clic déclenche une interaction (et non l'ouverture de la modale)
  const CLICK_DEMO_EFFECTS = [
    'click-expand', 'click-flip', 'click-pulse', 'click-to-zoom', 'cursor-ripple',
    'click-rotate', 'click-shake', 'click-fullscreen', 'click-reveal', 'click-swap',
    'double-click-zoom', 'long-press', 'touch-swipe', 'touch-drag',
    'shatter-effect', 'drag-to-move', 'before-after'
  ];

  // Observer global pour les effets scroll
  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('in-view');
      else entry.target.classList.remove('in-view');
    });
  }, { threshold: 0.3 });

  // ─── DOM ───
  const $ = (s) => document.querySelector(s);
  const gallery = $('#gallery');
  const pagination = $('#pagination');
  const resultsCount = $('#results-count');
  const modal = $('#modal');
  const modalDemo = $('#modal-demo');
  const modalTitle = $('#modal-title');
  const modalDesc = $('#modal-desc');
  const modalCategory = $('#modal-category');
  const modalTrigger = $('#modal-trigger');
  const modalTech = $('#modal-tech');
  const modalDifficulty = $('#modal-difficulty');
  const modalStatus = $('#modal-status');
  const codeTabs = $('#code-tabs');
  const codeContent = $('#code-content');
  const btnFav = $('#btn-fav');
  const btnShare = $('#btn-share');
  const btnRestart = $('#btn-restart');
  const btnCopy = $('#btn-copy');

  let currentEffect = null;
  let currentTab = 'html';

  // ─── Init catégories ───
  const filterCategory = $('#filter-category');
  Object.entries(CATEGORIES).forEach(([key, cat]) => {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = `${cat.icon} ${cat.label}`;
    filterCategory.appendChild(opt);
  });

  // ─── Image stable par effet ───
  const imageForEffect = (id) => {
    let h = 0;
    for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
    const idx = Math.abs(h) % NATURE_IMAGES.length;
    return `https://picsum.photos/id/${NATURE_IMAGES[idx]}/600/450`;
  };

  const swapImageForEffect = (id) => {
    let h = 0;
    const seed = id + 'swap';
    for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
    const idx = Math.abs(h) % NATURE_IMAGES.length;
    return `https://picsum.photos/id/${NATURE_IMAGES[idx]}/600/450`;
  };

  // ─── Filtrage + tri ───
  const getFiltered = () => {
    let list = EFFECTS.slice();

    if (state.status === 'favorites') list = list.filter(e => favorites.includes(e.id));
    else if (state.status === 'implemented') list = list.filter(e => e.implemented);
    else if (state.status === 'pending') list = list.filter(e => !e.implemented);

    if (state.category) list = list.filter(e => e.category === state.category);
    if (state.trigger) list = list.filter(e => e.trigger === state.trigger);
    if (state.tech) list = list.filter(e => e.tech === state.tech);
    if (state.difficulty) list = list.filter(e => e.difficulty === state.difficulty);

    if (state.query) {
      const q = state.query.toLowerCase();
      list = list.filter(e =>
        e.name.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        CATEGORIES[e.category].label.toLowerCase().includes(q) ||
        e.tech.toLowerCase().includes(q) ||
        e.trigger.toLowerCase().includes(q)
      );
    }

    const diffOrder = { facile: 0, intermediaire: 1, avance: 2, expert: 3 };
    if (state.sort === 'alpha') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (state.sort === 'alpha-desc') list.sort((a, b) => b.name.localeCompare(a.name));
    else if (state.sort === 'difficulty') list.sort((a, b) => diffOrder[a.difficulty] - diffOrder[b.difficulty]);
    else if (state.sort === 'category') list.sort((a, b) => a.category.localeCompare(b.category));

    return list;
  };

  // ─── Rendu ───
  const render = () => {
    scrollObserver.disconnect();

    const filtered = getFiltered();
    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / state.perPage));
    if (state.page > totalPages) state.page = totalPages;

    const start = (state.page - 1) * state.perPage;
    const slice = filtered.slice(start, start + state.perPage);

    // Nettoyer les instances WebGL des tiles qui vont être supprimées
    gallery.querySelectorAll('.demo-tile').forEach(tile => {
      if (WebGLEffects.WEBGL_EFFECT_IDS.includes(tile.dataset.effectId)) {
        WebGLEffects.cleanup(tile);
      }
    });

    gallery.innerHTML = '';

    if (slice.length === 0) {
      gallery.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-dim);padding:3rem;">Aucun effet ne correspond à votre recherche.</p>';
    } else {
      slice.forEach(effect => gallery.appendChild(createTile(effect)));
    }

    resultsCount.innerHTML = `<strong>${total}</strong> effet${total > 1 ? 's' : ''} trouvé${total > 1 ? 's' : ''} — page ${state.page} / ${totalPages}`;

    renderPagination(totalPages);
    attachJsEffects();
  };

  // ─── Création d'une carte ───
  const createTile = (effect, options = {}) => {
    const tile = document.createElement('div');
    tile.className = `demo-tile fx-${effect.id}`;
    tile.tabIndex = 0;
    tile.dataset.effectId = effect.id;
    tile.setAttribute('role', 'button');
    tile.setAttribute('aria-label', `Effet ${effect.name} — ${effect.description}`);

    if (!effect.implemented) tile.style.opacity = '0.65';

    const img = document.createElement('img');
    img.className = 'demo-image';
    img.src = imageForEffect(effect.id);
    img.alt = effect.name;
    img.loading = 'lazy';
    img.onerror = () => {
      img.style.background = 'linear-gradient(135deg, #2a3a2a, #1a2a1a)';
      img.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450"><rect width="600" height="450" fill="%23223322"/></svg>';
    };
    tile.appendChild(img);

    // Overlays internes
    if (['text-reveal', 'bottom-caption', 'icon-reveal'].includes(effect.id)) {
      const ov = document.createElement('div');
      ov.className = 'fx-overlay';
      ov.innerHTML = effect.id === 'icon-reveal' ? '<span>🌿</span>' : `<span>${effect.name}</span>`;
      tile.appendChild(ov);
    }

    // Groupe B — overlays avec contenu structuré
    if (['title-reveal', 'description-reveal', 'button-reveal', 'top-caption'].includes(effect.id)) {
      const ov = document.createElement('div');
      ov.className = 'fx-overlay';
      if (effect.id === 'title-reveal') ov.innerHTML = `<h3>${effect.name}</h3>`;
      else if (effect.id === 'description-reveal') ov.innerHTML = `<p>${effect.description}</p>`;
      else if (effect.id === 'button-reveal') ov.innerHTML = `<a href="#">Découvrir</a>`;
      else if (effect.id === 'top-caption') ov.innerHTML = `<span>${effect.name}</span>`;
      tile.appendChild(ov);
    }

    if (effect.id === 'social-icons') {
      const ov = document.createElement('div');
      ov.className = 'fx-overlay';
      ov.innerHTML = `<div class="socials"><span>✦</span><span>✿</span><span>★</span></div>`;
      tile.appendChild(ov);
    }

    if (effect.id === 'metadata-reveal') {
      const ov = document.createElement('div');
      ov.className = 'fx-overlay';
      ov.innerHTML = `<div class="meta"><strong>${effect.name}</strong><small>Nature · 2024</small></div>`;
      tile.appendChild(ov);
    }

    // Image de swap pour les transitions
    if (['crossfade', 'fade-swap', 'slide-swap', 'zoom-swap', 'flip-swap',
      'hover-image-change', 'before-after', 'click-reveal', 'click-swap'].includes(effect.id)) {
      const swap = document.createElement('img');
      swap.className = 'swap-image';
      swap.src = swapImageForEffect(effect.id);
      swap.alt = `${effect.name} — seconde image`;
      swap.loading = 'lazy';
      tile.appendChild(swap);
    }

    const label = document.createElement('div');
    label.className = 'demo-label';
    label.innerHTML = `
      <span>${effect.name}</span>
      ${effect.implemented
        ? `<span class="badge">${CATEGORIES[effect.category].icon}</span>`
        : `<span class="badge pending">À venir</span>`}
    `;
    tile.appendChild(label);

    // Comportement au clic
    if (!options.inModal) {
      if (CLICK_DEMO_EFFECTS.includes(effect.id)) {
        const infoBtn = document.createElement('button');
        infoBtn.className = 'details-btn';
        infoBtn.textContent = 'ⓘ';
        infoBtn.setAttribute('aria-label', 'Voir les détails');
        infoBtn.addEventListener('click', (e) => { e.stopPropagation(); openModal(effect); });
        tile.appendChild(infoBtn);
      } else {
        tile.addEventListener('click', () => openModal(effect));
        tile.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(effect); }
        });
      }
    }

    return tile;
  };

  // ─── Pagination ───
  const renderPagination = (totalPages) => {
    pagination.innerHTML = '';
    if (totalPages <= 1) return;

    const mkBtn = (label, page, opts = {}) => {
      const b = document.createElement('button');
      b.textContent = label;
      if (opts.active) b.classList.add('active');
      if (opts.disabled) b.disabled = true;
      b.addEventListener('click', () => {
        state.page = page; render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      return b;
    };

    pagination.appendChild(mkBtn('‹', state.page - 1, { disabled: state.page === 1 }));

    const pagesToShow = [];
    const max = 2;
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= state.page - max && i <= state.page + max)) {
        pagesToShow.push(i);
      }
    }
    let prev = 0;
    pagesToShow.forEach(p => {
      if (p - prev > 1) {
        const dots = document.createElement('span');
        dots.textContent = '…';
        dots.style.padding = '0 0.5rem';
        dots.style.color = 'var(--text-dim)';
        pagination.appendChild(dots);
      }
      pagination.appendChild(mkBtn(String(p), p, { active: p === state.page }));
      prev = p;
    });

    pagination.appendChild(mkBtn('›', state.page + 1, { disabled: state.page === totalPages }));
  };

  // ─── Modal ───
  const openModal = (effect) => {
    currentEffect = effect;
    history = [effect.id, ...history.filter(id => id !== effect.id)].slice(0, 20);
    localStorage.setItem(HIST_KEY, JSON.stringify(history));

    modal.hidden = false;
    modalTitle.textContent = effect.name;
    modalDesc.textContent = effect.description;
    modalCategory.textContent = `${CATEGORIES[effect.category].icon} ${CATEGORIES[effect.category].label}`;
    modalTrigger.textContent = effect.trigger;
    modalTech.textContent = effect.tech.toUpperCase();
    modalDifficulty.textContent = effect.difficulty;
    modalStatus.textContent = effect.implemented ? '✅ Disponible' : '⏳ À venir';
    modalStatus.style.color = effect.implemented ? 'var(--accent)' : '#dba94a';

    modalDemo.innerHTML = '';
    if (effect.implemented) {
      const tile = createTile(effect, { inModal: true });
      tile.style.width = '70%';
      tile.style.maxWidth = '400px';
      modalDemo.appendChild(tile);
      // Monter le WebGL UNIQUEMENT si la modale s'ouvre
      if (WebGLEffects.WEBGL_EFFECT_IDS.includes(effect.id)) {
        requestAnimationFrame(() => {
          WebGLEffects.mount(tile, effect.id, imageForEffect(effect.id), swapImageForEffect(effect.id));
        });
      }
      attachJsEffects();
    } else {
      const p = document.createElement('p');
      p.className = 'pending-msg';
      p.innerHTML = `<strong>Effet en cours de développement.</strong><br>Cet effet est référencé dans le catalogue mais n'est pas encore implémenté. Revenez bientôt !`;
      modalDemo.appendChild(p);
    }

    const isFav = favorites.includes(effect.id);
    btnFav.textContent = isFav ? '★ Retirer des favoris' : '☆ Ajouter aux favoris';

    if (effect.implemented) {
      codeTabs.hidden = false;
      currentTab = 'html';
      document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === 'html'));
      renderCode(effect, 'html');
    } else {
      codeTabs.hidden = true;
    }

    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    // Détruire le contexte WebGL s'il y en a un
    const tile = modalDemo.querySelector('.demo-tile');
    if (tile && WebGLEffects.WEBGL_EFFECT_IDS.includes(tile.dataset.effectId)) {
      WebGLEffects.cleanup(tile);
    }

    modal.hidden = true;
    document.body.style.overflow = '';
    currentEffect = null;
  };

  $('#modal-close').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  // ─── Code extrait ───
  const renderCode = (effect, tab) => {
    const id = effect.id;
    let html = '', css = '', js = '';

    // Pour les effets WebGL
    if (WebGLEffects.WEBGL_EFFECT_IDS.includes(id)) {
      html = `<div class="fx-${id}" id="webgl-container">\n  <img src="image.jpg" alt="${effect.name}" style="display:none;">\n</div>`;
      css = `/* Effet WebGL piloté par Three.js */\n.fx-${id} { position: relative; overflow: hidden; }\n.fx-${id} canvas { position: absolute; inset: 0; width: 100%; height: 100%; }`;
      js = `// Three.js est requis. Voir docs/ARCHITECTURE.md pour l'intégration du shader ${id}.\n// Le shader complet se trouve dans js/webgl-effects.js`;
    }
    // Pour les effets CSS / JS classiques
    else if (effect.tech === 'css') {
      html = `<div class="fx-${id}">\n  <img src="image.jpg" alt="${effect.name}">\n</div>`;
      css = `.fx-${id}:hover img,\n.fx-${id}:focus-within img {\n  /* Animation CSS spécifique */\n}`;
    } else if (effect.tech === 'js') {
      html = `<div class="fx-${id}" data-effect>\n  <img src="image.jpg" alt="${effect.name}">\n</div>`;
      css = `.fx-${id} { overflow: hidden; }\n.fx-${id} img { transition: transform .2s ease; }`;
      js = `document.querySelectorAll('.fx-${id}').forEach(el => {\n  el.addEventListener('mousemove', e => {\n    // Logique JavaScript spécifique\n  });\n});`;
    } else {
      html = `<div class="fx-${id}">\n  <img src="image.jpg" alt="${effect.name}">\n</div>`;
      css = `/* Effet ${effect.name} — ${effect.tech.toUpperCase()} */`;
    }

    if (tab === 'html') codeContent.querySelector('code').textContent = html;
    else if (tab === 'css') codeContent.querySelector('code').textContent = css;
    else codeContent.querySelector('code').textContent = js || '// Aucun JavaScript requis';
  };

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentTab = tab.dataset.tab;
      if (currentEffect) renderCode(currentEffect, currentTab);
    });
  });

  // ─── Actions modale ───
  btnFav.addEventListener('click', () => {
    if (!currentEffect) return;
    if (favorites.includes(currentEffect.id)) {
      favorites = favorites.filter(id => id !== currentEffect.id);
      btnFav.textContent = '☆ Ajouter aux favoris';
    } else {
      favorites.push(currentEffect.id);
      btnFav.textContent = '★ Retirer des favoris';
    }
    localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
    if (state.status === 'favorites') render();
  });

  btnShare.addEventListener('click', async () => {
    if (!currentEffect) return;
    const url = `${location.origin}${location.pathname}?effect=${currentEffect.id}`;
    try {
      await navigator.clipboard.writeText(url);
      btnShare.textContent = '✅ Lien copié';
      setTimeout(() => { btnShare.textContent = '🔗 Partager'; }, 2000);
    } catch {
      btnShare.textContent = '⚠ Erreur';
      setTimeout(() => { btnShare.textContent = '🔗 Partager'; }, 2000);
    }
  });

  btnRestart.addEventListener('click', () => {
    if (!currentEffect) return;
    const tile = modalDemo.querySelector('.demo-tile');
    if (!tile) return;

    // Si c'est un effet WebGL, on le détruit et on le relance
    if (WebGLEffects.WEBGL_EFFECT_IDS.includes(currentEffect.id)) {
      WebGLEffects.cleanup(tile);
      const imageUrl = imageForEffect(currentEffect.id);
      const swapUrl = swapImageForEffect(currentEffect.id);
      WebGLEffects.mount(tile, currentEffect.id, imageUrl, swapUrl);
    } else {
      // Pour les effets CSS, on force le reflow
      tile.classList.remove('is-replaying');
      void tile.offsetWidth;
      tile.classList.add('is-replaying');
    }
  });

  btnCopy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(codeContent.querySelector('code').textContent);
      btnCopy.textContent = '✅ Copié !';
      setTimeout(() => { btnCopy.textContent = 'Copier le code'; }, 1800);
    } catch { btnCopy.textContent = '⚠ Erreur'; }
  });

  // ─── Effets JS ───
  const attachJsEffects = () => {
    // Nettoyer les instances WebGL qui ne sont plus dans le DOM
    WebGLEffects?.WEBGL_EFFECT_IDS?.forEach(id => {
      // Optionnel : si vous voulez un cleanup global
    });

    // Tilt 3D
    document.querySelectorAll('.fx-tilt-3d').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      const img = el.querySelector('.demo-image');
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        img.style.transform = `rotateY(${x * 20}deg) rotateX(${-y * 20}deg) scale(1.05)`;
      });
      el.addEventListener('mouseleave', () => { img.style.transform = ''; });
    });

    // Parallax
    document.querySelectorAll('.fx-parallax').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      const img = el.querySelector('.demo-image');
      img.style.transform = 'scale(1.1)';
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        img.style.transform = `translate(${x * -20}px, ${y * -20}px) scale(1.1)`;
      });
      el.addEventListener('mouseleave', () => { img.style.transform = 'scale(1.1)'; });
    });

    // Mouse tracking
    document.querySelectorAll('.fx-mouse-tracking').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      const img = el.querySelector('.demo-image');
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        img.style.transform = `translate(${x * 30}px, ${y * 30}px) scale(1.1)`;
      });
      el.addEventListener('mouseleave', () => { img.style.transform = ''; });
    });

    // Magnetic hover
    document.querySelectorAll('.fx-magnetic-hover').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      const img = el.querySelector('.demo-image');
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.15;
        const y = (e.clientY - r.top - r.height / 2) * 0.15;
        img.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
      });
      el.addEventListener('mouseleave', () => { img.style.transform = ''; });
    });

    // Cursor spotlight
    document.querySelectorAll('.fx-cursor-spotlight').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    // Cursor glow
    document.querySelectorAll('.fx-cursor-glow').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    // Cursor ripple
    document.querySelectorAll('.fx-cursor-ripple').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      el.addEventListener('click', (e) => {
        const r = el.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.left = `${e.clientX - r.left}px`;
        ripple.style.top = `${e.clientY - r.top}px`;
        ripple.style.width = '40px';
        ripple.style.height = '40px';
        el.appendChild(ripple);
        setTimeout(() => ripple.remove(), 800);
      });
    });

    // Cursor trail
    document.querySelectorAll('.fx-cursor-trail').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      let lastTime = 0;
      el.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTime < 40) return;
        lastTime = now;
        const r = el.getBoundingClientRect();
        const dot = document.createElement('span');
        dot.className = 'trail-dot';
        dot.style.left = `${e.clientX - r.left}px`;
        dot.style.top = `${e.clientY - r.top}px`;
        el.appendChild(dot);
        setTimeout(() => dot.remove(), 800);
      });
    });

    // Click to zoom
    document.querySelectorAll('.fx-click-to-zoom').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        el.classList.toggle('is-zoomed');
      });
    });

    // Click to expand
    document.querySelectorAll('.fx-click-expand').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        el.classList.toggle('is-expanded');
      });
    });

    // Click to flip
    document.querySelectorAll('.fx-click-flip').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        el.classList.toggle('is-flipped');
      });
    });

    // Click pulse
    document.querySelectorAll('.fx-click-pulse').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        el.classList.remove('is-pulsing');
        void el.offsetWidth;
        el.classList.add('is-pulsing');
      });
    });

    // Scroll effects
    document.querySelectorAll('.fx-scroll-fade-in, .fx-scroll-zoom-in').forEach(el => {
      if (el.dataset.jsBound) return;
      el.dataset.jsBound = '1';
      scrollObserver.observe(el);
    });

    // ═══ LOT FINAL — JS ═══

    // Cursor following
    document.querySelectorAll('.fx-cursor-following').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      const img = el.querySelector('.demo-image');
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        img.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.15)`;
      });
      el.addEventListener('mouseleave', () => { img.style.transform = ''; });
    });

    // Magnetic image
    document.querySelectorAll('.fx-magnetic-image').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      const img = el.querySelector('.demo-image');
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.3;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        img.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
      });
      el.addEventListener('mouseleave', () => { img.style.transform = ''; });
    });

    // Depth movement / Multi-parallax
    ['fx-depth-movement', 'fx-multi-parallax'].forEach(cls => {
      document.querySelectorAll('.' + cls).forEach(el => {
        if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
        const img = el.querySelector('.demo-image');
        el.addEventListener('mousemove', (e) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          img.style.transform = `translate(${x * 40}px, ${y * 40}px) scale(1.2) rotateY(${x * 15}deg) rotateX(${-y * 15}deg)`;
        });
        el.addEventListener('mouseleave', () => { img.style.transform = ''; });
      });
    });

    // Perspective shift
    document.querySelectorAll('.fx-perspective-shift').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      el.style.perspective = '1000px';
      const img = el.querySelector('.demo-image');
      img.style.transition = 'transform 0.3s ease';
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        img.style.transform = `rotateY(${x * 30}deg) rotateX(${-y * 30}deg) scale(1.1)`;
      });
      el.addEventListener('mouseleave', () => { img.style.transform = ''; });
    });

    // Mouse move / position
    ['fx-mouse-move', 'fx-mouse-position'].forEach(cls => {
      document.querySelectorAll('.' + cls).forEach(el => {
        if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
        const img = el.querySelector('.demo-image');
        el.addEventListener('mousemove', (e) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          img.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
        });
        el.addEventListener('mouseleave', () => { img.style.transform = ''; });
      });
    });

    // Cursor magnifier
    document.querySelectorAll('.fx-cursor-magnifier').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      const img = el.querySelector('.demo-image');
      img.style.transition = 'transform 0.15s';
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        img.style.transformOrigin = `${x}% ${y}%`;
        img.style.transform = 'scale(2)';
      });
      el.addEventListener('mouseleave', () => {
        img.style.transformOrigin = 'center';
        img.style.transform = '';
      });
    });

    // Drag to move
    document.querySelectorAll('.fx-drag-to-move').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      const img = el.querySelector('.demo-image');
      let sx = 0, sy = 0, cx = 0, cy = 0, dragging = false;
      el.addEventListener('mousedown', (e) => {
        dragging = true; sx = e.clientX - cx; sy = e.clientY - cy;
        el.style.cursor = 'grabbing'; e.preventDefault();
      });
      el.addEventListener('mousemove', (e) => {
        if (!dragging) return;
        cx = e.clientX - sx; cy = e.clientY - sy;
        img.style.transform = `translate(${cx}px, ${cy}px) scale(1.2)`;
      });
      el.addEventListener('mouseup', () => { dragging = false; el.style.cursor = ''; });
      el.addEventListener('mouseleave', () => { dragging = false; el.style.cursor = ''; });
    });

    // Click fullscreen
    document.querySelectorAll('.fx-click-fullscreen').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const img = el.querySelector('.demo-image');
        if (img.requestFullscreen) img.requestFullscreen();
      });
    });

    // Click reveal / swap / rotate / shake / shatter
    document.querySelectorAll('.fx-click-reveal, .fx-click-swap').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      el.addEventListener('click', (e) => { e.stopPropagation(); el.classList.toggle('is-swapped'); });
    });
    document.querySelectorAll('.fx-click-rotate').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      el.addEventListener('click', (e) => { e.stopPropagation(); el.classList.toggle('is-rotated'); });
    });
    document.querySelectorAll('.fx-click-shake, .fx-shatter-effect').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      const cls = el.classList.contains('fx-shatter-effect') ? 'is-shattered' : 'is-shaking';
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
      });
    });

    // Double click zoom
    document.querySelectorAll('.fx-double-click-zoom').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      const img = el.querySelector('.demo-image');
      el.addEventListener('dblclick', (e) => {
        e.stopPropagation();
        img.style.transition = 'transform 0.4s ease';
        img.style.transform = img.style.transform === 'scale(2)' ? '' : 'scale(2)';
      });
    });

    // Long press
    document.querySelectorAll('.fx-long-press').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      const img = el.querySelector('.demo-image');
      let timer;
      const start = () => {
        timer = setTimeout(() => {
          img.style.transform = 'scale(1.2)'; img.style.filter = 'brightness(1.3)';
        }, 500);
      };
      const end = () => { clearTimeout(timer); img.style.transform = ''; img.style.filter = ''; };
      el.addEventListener('mousedown', start);
      el.addEventListener('mouseup', end);
      el.addEventListener('mouseleave', end);
      el.addEventListener('touchstart', start, { passive: true });
      el.addEventListener('touchend', end);
    });

    // Touch swipe / drag
    ['fx-touch-swipe', 'fx-touch-drag'].forEach(cls => {
      document.querySelectorAll('.' + cls).forEach(el => {
        if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
        const img = el.querySelector('.demo-image');
        let startX = 0;
        el.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
        el.addEventListener('touchmove', (e) => {
          const dx = e.touches[0].clientX - startX;
          img.style.transform = `translateX(${dx * 0.5}px)`;
        }, { passive: true });
        el.addEventListener('touchend', () => {
          img.style.transition = 'transform 0.3s';
          img.style.transform = '';
          setTimeout(() => { img.style.transition = ''; }, 300);
        });
      });
    });

    // Scroll effects via IntersectionObserver
    document.querySelectorAll(
      '.fx-scroll-fade-out, .fx-scroll-zoom-out, .fx-scroll-parallax, .fx-scroll-reveal, ' +
      '.fx-scroll-blur, .fx-scroll-rotate, .fx-scroll-scale, .fx-scroll-morph, .fx-scroll-sticky'
    ).forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      scrollObserver.observe(el);
    });

    // Before / After
    document.querySelectorAll('.fx-before-after').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      const swap = el.querySelector('.swap-image');
      let dragging = false;
      const update = (clientX) => {
        const r = el.getBoundingClientRect();
        const pct = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
        swap.style.clipPath = `inset(0 ${(1 - pct) * 100}% 0 0)`;
        el.style.setProperty('--pct', `${pct * 100}%`);
      };
      el.addEventListener('mousedown', (e) => { dragging = true; update(e.clientX); });
      el.addEventListener('mousemove', (e) => { if (dragging) update(e.clientX); });
      el.addEventListener('mouseup', () => { dragging = false; });
      el.addEventListener('mouseleave', () => { dragging = false; });
      el.addEventListener('touchstart', (e) => { dragging = true; update(e.touches[0].clientX); }, { passive: true });
      el.addEventListener('touchmove', (e) => { if (dragging) update(e.touches[0].clientX); }, { passive: true });
      el.addEventListener('touchend', () => { dragging = false; });
    });

    // Cursor particles (petites étoiles)
    document.querySelectorAll('.fx-cursor-particles').forEach(el => {
      if (el.dataset.jsBound) return; el.dataset.jsBound = '1';
      let lastTime = 0;
      el.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - lastTime < 60) return;
        lastTime = now;
        const r = el.getBoundingClientRect();
        const p = document.createElement('span');
        p.textContent = '✦';
        p.style.cssText = `position:absolute;left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;color:#4dab5e;font-size:14px;pointer-events:none;z-index:5;transform:translate(-50%,-50%);transition:all 1s ease;opacity:1;text-shadow:0 0 6px #4dab5e;`;
        el.appendChild(p);
        requestAnimationFrame(() => {
          p.style.transform = `translate(${(Math.random() - 0.5) * 60}px, ${(Math.random() - 0.5) * 60 - 30}px) scale(0)`;
          p.style.opacity = '0';
        });
        setTimeout(() => p.remove(), 1000);
      });
    });
  };

  // ─── Événements filtres ───
  $('#search').addEventListener('input', (e) => { state.query = e.target.value; state.page = 1; render(); });
  $('#sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
  $('#filter-category').addEventListener('change', (e) => { state.category = e.target.value; state.page = 1; render(); });
  $('#filter-trigger').addEventListener('change', (e) => { state.trigger = e.target.value; state.page = 1; render(); });
  $('#filter-tech').addEventListener('change', (e) => { state.tech = e.target.value; state.page = 1; render(); });
  $('#filter-difficulty').addEventListener('change', (e) => { state.difficulty = e.target.value; state.page = 1; render(); });
  $('#filter-status').addEventListener('change', (e) => { state.status = e.target.value; state.page = 1; render(); });
  $('#per-page').addEventListener('change', (e) => { state.perPage = parseInt(e.target.value, 10); state.page = 1; render(); });

  $('#reset-filters').addEventListener('click', () => {
    Object.assign(state, { query: '', category: '', trigger: '', tech: '', difficulty: '', status: '', sort: 'default', page: 1, perPage: 24 });
    $('#search').value = '';
    $('#sort').value = 'default';
    $('#filter-category').value = '';
    $('#filter-trigger').value = '';
    $('#filter-tech').value = '';
    $('#filter-difficulty').value = '';
    $('#filter-status').value = '';
    $('#per-page').value = '24';
    render();
  });

  // ─── Lien direct ?effect=xxx ───
  const params = new URLSearchParams(location.search);
  if (params.has('effect')) {
    const found = EFFECTS.find(e => e.id === params.get('effect'));
    if (found) setTimeout(() => openModal(found), 200);
  }

  // ─── Go ───
  render();
})();