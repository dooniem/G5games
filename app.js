(() => {
  const BOX = 'https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/Named_Boxarts/';

  const T = {
    no: {
      sub: 'Alle spillene i G5 Game Player 500 in 1, sortert etter sjanger. Søk på navn eller nummer, og trykk på et spill for å se hva det går ut på.',
      searchLabel: 'Søk', searchPh: 'Søk på navn eller nummer',
      ageLabel: 'Passer for', ageAll: 'Alle', age5: 'Fra 5 år', age7: 'Fra 7 år', nogo: 'Ingen game over', forg: 'Dør sjelden', notext: 'Uten lesing', two: '2 spillere samtidig', nohacks: 'Skjul hacks og varianter',
      sortLabel: 'Sorter', sortNum: 'Nummer', sortName: 'Navn', sortGenre: 'Sjanger',
      all: 'Alle', count: (n) => `${n} spill`, empty: 'Ingen spill passer søket. Prøv et annet navn, eller velg «Alle».',
      nr: 'Nr.', also: 'også', menuName: 'Navn i menyen', players1: '1 spiller', players2: '2 spillere',
      kidTag: 'Barnevennlig', tag5: 'Fra 5 år', tag7: 'Fra 7 år', hackTag: 'Hack / variant',
      about: 'Om spillet', goal: 'Mål og slik vinner du',
      noGoal: 'Vi har ikke funnet noen beskrivelse av målet. Dette er et lite minispill: som regel gjelder det å få flest mulig poeng på ett skjermbilde.',
      guides: 'Gjennomganger', yt: 'Se hele spillet på YouTube', sw: 'Søk på StrategyWiki', gf: 'Søk på GameFAQs',
      close: 'Lukk', prev: 'Forrige spill', next: 'Neste spill', shotTitle: 'Tittelskjerm', shotPlay: 'Fra spillet', noShots: 'Vi har ingen skjermbilder av dette spillet. Coveret er laget av oss.', swipe: 'Sveip for neste spill',
      foot1: 'Nummer 301–500 i menyen er kopier av 101–300. Mange av de 300 er også hacks eller små minispill.',
      foot2: 'Coverbilder lastes fra <a href="https://github.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System">libretro-thumbnails</a>. Opplysninger om hacks og minispill fra <a href="https://bootleggames.fandom.com/wiki/Nice_Code_Software/Index_of_8-bit_games">BootlegGames Wiki</a> og <a href="https://museum.12bit.club/viewer/ods.php?f=Subor_Q6_game_list.ods">12bit Notepad</a>.',
    },
    en: {
      sub: 'Every game on the G5 Game Player 500 in 1, sorted by genre. Search by name or number, and tap a game to see what it is about.',
      searchLabel: 'Search', searchPh: 'Search by name or number',
      ageLabel: 'Suits', ageAll: 'Everyone', age5: 'Age 5+', age7: 'Age 7+', nogo: 'No game over', forg: 'Rarely die', notext: 'No reading', two: '2 players at once', nohacks: 'Hide hacks and variants',
      sortLabel: 'Sort', sortNum: 'Number', sortName: 'Name', sortGenre: 'Genre',
      all: 'All', count: (n) => `${n} games`, empty: 'No games match. Try another name, or choose "All".',
      nr: 'No.', also: 'also', menuName: 'Name in the menu', players1: '1 player', players2: '2 players',
      kidTag: 'Kid-friendly', tag5: 'Age 5+', tag7: 'Age 7+', hackTag: 'Hack / variant',
      about: 'About the game', goal: 'Goal and how to win',
      noGoal: 'We found no description of the goal. This is a small minigame: usually the aim is to score as many points as you can on a single screen.',
      guides: 'Walkthroughs', yt: 'Watch a full playthrough on YouTube', sw: 'Search StrategyWiki', gf: 'Search GameFAQs',
      close: 'Close', prev: 'Previous game', next: 'Next game', shotTitle: 'Title screen', shotPlay: 'In game', noShots: 'We have no screenshots of this game. The cover is one we made.', swipe: 'Swipe for the next game',
      foot1: 'Menu numbers 301–500 are copies of 101–300. Many of the 300 are also hacks or small minigames.',
      foot2: 'Box art is loaded from <a href="https://github.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System">libretro-thumbnails</a>. Details on hacks and minigames from <a href="https://bootleggames.fandom.com/wiki/Nice_Code_Software/Index_of_8-bit_games">BootlegGames Wiki</a> and <a href="https://museum.12bit.club/viewer/ods.php?f=Subor_Q6_game_list.ods">12bit Notepad</a>.',
    },
  };

  const GENRES = [
    ['platform', 'Plattform', 'Platform'],
    ['action', 'Action', 'Action'],
    ['shmup', 'Skytespill', 'Shooter'],
    ['fighting', 'Slåssing', 'Fighting'],
    ['arcade', 'Arkade', 'Arcade'],
    ['puzzle', 'Puslespill', 'Puzzle'],
    ['sports', 'Sport', 'Sports'],
    ['racing', 'Racing', 'Racing'],
    ['board', 'Brett og kort', 'Board & cards'],
    ['educational', 'Læring', 'Learning'],
    ['minigame', 'Minispill', 'Minigames'],
  ];
  const gName = (k) => { const g = GENRES.find((x) => x[0] === k); return g ? (lang === 'no' ? g[1] : g[2]) : k; };

  let lang = 'no';
  try { const s = localStorage.getItem('g5lang'); if (s === 'en' || s === 'no') lang = s; } catch (e) {}
  const state = { genre: null, age: null, q: '', sort: 'num' };
  let games = [];

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const boxUrl = (g) => g.box ? BOX + encodeURIComponent(g.box) + '.png' : null;
  const numStr = (g) => `${T[lang].nr} ${g.id}` + (g.alt ? ` <span class="alt">(${T[lang].also} ${g.alt})</span>` : '');

  const THUMB = 'https://raw.githubusercontent.com/libretro-thumbnails/Nintendo_-_Nintendo_Entertainment_System/master/';
  const shotUrl = (kind, name) => name ? THUMB + kind + '/' + encodeURIComponent(name) + '.png' : null;
  const coverSvg = (g) => `<div class="gen">${window.G5Cover.svg(g)}</div>`;
  // Card art: real box art, else our own generated cover
  function artHtml(g) {
    const u = boxUrl(g);
    return u ? `<img loading="lazy" alt="" src="${u}" data-fallback="1">` : coverSvg(g);
  }
  // Replace a failed image with the generated cover
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img.tagName === 'IMG' && img.dataset.fallback) {
      const g = games.find((x) => x.id === Number(img.closest('[data-id]')?.dataset.id));
      if (g) img.outerHTML = coverSvg(g); else img.remove();
    }
  }, true);

  function applyLang() {
    document.documentElement.lang = lang === 'no' ? 'nb' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = T[lang][el.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = T[lang][el.dataset.i18nHtml]; });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', T[lang][el.dataset.i18nAria]); });
    $('q').placeholder = T[lang].searchPh;
    document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    const s = $('sort'); const v = state.sort;
    s.innerHTML = `<option value="num">${T[lang].sortNum}</option><option value="name">${T[lang].sortName}</option><option value="genre">${T[lang].sortGenre}</option>`;
    s.value = v;
    renderGenres(); render();
  }

  function base() {
    return games.filter((g) => {
      if (state.age === 5 && g.level !== 5) return false;
      if (state.age === 7 && !g.level) return false;
      if ($('nogo').checked && !g.noGameOver) return false;
      if ($('forg').checked && !g.forgiving) return false;
      if ($('notext').checked && !g.noText) return false;
      if ($('two').checked && g.players < 2) return false;
      if ($('nohacks').checked && g.hack) return false;
      if (state.q) {
        const q = state.q.toLowerCase();
        const hay = `${g.id} ${g.alt ?? ''} ${g.menu} ${g.title}`.toLowerCase();
        if (/^\d+$/.test(q)) { if (String(g.id) !== q && String(g.alt) !== q) return false; }
        else if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderAges() {
    const t = T[lang];
    const b = (age, label) => `<button type="button" data-age="${age ?? ''}" aria-pressed="${state.age === age}">${esc(label)}</button>`;
    $('ages').innerHTML = `<span class="lbl">${esc(t.ageLabel)}</span>` + b(null, t.ageAll) + b(5, '★ ' + t.age5) + b(7, '★ ' + t.age7);
  }
  function renderGenres() {
    renderAges();
    const list = base();
    const n = (k) => list.filter((g) => g.genre === k).length;
    const btn = (key, label, count, pressed, extra = '') =>
      `<button type="button" data-g="${key}" aria-pressed="${pressed}" ${extra}>${esc(label)} <span class="n">${count}</span></button>`;
    $('genres').innerHTML =
      btn('', T[lang].all, list.length, state.genre === null) +
      GENRES.map(([k]) => btn(k, gName(k), n(k), state.genre === k)).join('');
  }

  function sorted(list) {
    const l = [...list];
    if (state.sort === 'name') l.sort((a, b) => a.title.localeCompare(b.title, lang));
    else if (state.sort === 'genre') l.sort((a, b) => gName(a.genre).localeCompare(gName(b.genre), lang) || a.id - b.id);
    else l.sort((a, b) => a.id - b.id);
    return l;
  }

  function render() {
    const list = sorted(base().filter((g) => !state.genre || g.genre === state.genre));
    $('count').textContent = T[lang].count(list.length);
    $('empty').hidden = list.length > 0;
    $('empty').textContent = T[lang].empty;
    current = list;
    $('grid').innerHTML = list.map((g) => {
      const flags = [g.players > 1 ? T[lang].players2 : null, g.level ? '★ ' + (g.level === 5 ? T[lang].tag5 : T[lang].tag7) : null].filter(Boolean).join(' · ');
      return `<li><button type="button" class="card" data-id="${g.id}">
        <div class="art">${artHtml(g)}</div>
        <div class="meta">
          <span class="num">${numStr(g)}</span>
          <span class="title">${esc(g.title)}</span>
          <span class="genre">${esc(gName(g.genre))}</span>
          ${flags ? `<span class="flags">${esc(flags)}</span>` : ''}
        </div></button></li>`;
    }).join('');
  }

  let current = [];   // the filtered list shown in the grid
  let pos = -1;       // index in current of the open game
  let pushed = false; // whether we added a history entry for the open dialog

  function fill(g) {
    const t = T[lang];
    const shots = [[artHtml(g), 'cover']];
    if (g.titleImg) shots.push([`<img loading="lazy" alt="${esc(t.shotTitle)}" src="${shotUrl('Named_Titles', g.titleImg)}" data-fallback="1">`, 'shot']);
    if (g.snap) shots.push([`<img loading="lazy" alt="${esc(t.shotPlay)}" src="${shotUrl('Named_Snaps', g.snap)}" data-fallback="1">`, 'shot']);
    $('d-art').innerHTML = shots.map(([h, c]) => `<figure class="${c}" data-id="${g.id}">${h}</figure>`).join('');
    $('d-art').scrollLeft = 0;
    $('d-num').innerHTML = numStr(g);
    $('d-title').textContent = g.title;
    $('d-menu').textContent = `${t.menuName}: ${g.menu}`;
    $('d-tags').textContent = [gName(g.genre), g.players > 1 ? t.players2 : t.players1, g.level === 5 ? t.tag5 : g.level === 7 ? t.tag7 : null, g.noGameOver ? t.nogo : g.forgiving ? t.forg : null, g.hack ? t.hackTag : null].filter(Boolean).join(' · ');
    const goal = lang === 'no' ? g.goalNo : g.goalEn;
    let links = '';
    if (g.search) {
      const q = encodeURIComponent(g.search);
      links = `<h3>${t.guides}</h3><ul class="links">
        <li><a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${q}+NES+longplay">${t.yt}</a></li>
        <li><a target="_blank" rel="noopener" href="https://strategywiki.org/w/index.php?search=${q}">${t.sw}</a></li>
        <li><a target="_blank" rel="noopener" href="https://gamefaqs.gamespot.com/search?game=${q}&platform=41">${t.gf}</a></li></ul>`;
    }
    const noShots = !g.titleImg && !g.snap ? `<p class="note">${esc(t.noShots)}</p>` : '';
    $('d-desc').innerHTML =
      `<h3>${t.about}</h3><p>${esc(lang === 'no' ? g.no : g.en)}</p>` +
      `<h3>${t.goal}</h3><p>${esc(goal || t.noGoal)}</p>` + links + noShots;
    $('d-pos').textContent = `${pos + 1} / ${current.length}`;
    $('prev').disabled = pos <= 0;
    $('next').disabled = pos >= current.length - 1;
    $('d-scroll').scrollTop = 0;
  }

  function open(id) {
    pos = current.findIndex((x) => x.id === id);
    if (pos < 0) return;
    fill(current[pos]);
    if (!$('detail').open) {
      $('detail').showModal();
      try { history.pushState({ g5: 1 }, ''); pushed = true; } catch (e) { pushed = false; }
    }
    $('close').focus({ preventScroll: true });
  }
  function step(d) {
    const n = pos + d;
    if (n < 0 || n >= current.length) return;
    pos = n;
    const body = $('d-scroll');
    body.classList.remove('slide-l', 'slide-r'); void body.offsetWidth;
    body.classList.add(d > 0 ? 'slide-l' : 'slide-r');
    fill(current[pos]);
  }
  function closeDetail() {
    if (!$('detail').open) return;
    if (pushed) { pushed = false; history.back(); } // popstate closes the dialog
    else $('detail').close();
  }
  window.addEventListener('popstate', () => { pushed = false; if ($('detail').open) $('detail').close(); });

  // Swipe: left/right for next/previous, down (from the top) to close
  (() => {
    let x0 = 0, y0 = 0, t0 = 0, tracking = false, fromGallery = false;
    const el = $('detail');
    el.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      tracking = true; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = Date.now();
      fromGallery = !!e.target.closest('.d-art') && $('d-art').scrollWidth > $('d-art').clientWidth + 4;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (!tracking) return; tracking = false;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Date.now() - t0 > 700) return;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5 && !fromGallery) step(dx < 0 ? 1 : -1);
      else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5 && $('d-scroll').scrollTop <= 0) closeDetail();
    }, { passive: true });
  })();

  // Events
  $('q').addEventListener('input', (e) => { state.q = e.target.value.trim(); renderGenres(); render(); });
  $('genres').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    state.genre = b.dataset.g || null;
    renderGenres(); render();
  });
  $('ages').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    state.age = b.dataset.age ? Number(b.dataset.age) : null;
    renderGenres(); render();
  });
  ['two', 'nohacks', 'nogo', 'forg', 'notext'].forEach((id) => $(id).addEventListener('change', () => { renderGenres(); render(); }));
  $('sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
  $('grid').addEventListener('click', (e) => { const c = e.target.closest('.card'); if (c) open(Number(c.dataset.id)); });
  $('close').addEventListener('click', closeDetail);
  $('prev').addEventListener('click', () => step(-1));
  $('next').addEventListener('click', () => step(1));
  $('detail').addEventListener('click', (e) => { if (e.target === $('detail')) closeDetail(); });
  $('detail').addEventListener('cancel', (e) => { e.preventDefault(); closeDetail(); });
  $('detail').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
  });
  document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => {
    lang = b.dataset.lang; try { localStorage.setItem('g5lang', lang); } catch (e) {} applyLang();
  }));

  fetch('games.json').then((r) => r.json()).then((d) => { games = d; applyLang(); });
})();
