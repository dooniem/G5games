// Generated pixel-art covers for games that have no box art.
// Each cover: genre colour, a small pixel icon picked from the game's name, number and title.
window.G5Cover = (() => {
  const ICONS = {
    fish: [
      '..........',
      '......##..',
      '.#...####.',
      '.##.######',
      '.#########',
      '.##.######',
      '.#...####.',
      '......##..',
      '..........',
    ],
    bird: [
      '...##.....',
      '..####....',
      '.##o###...',
      '#########.',
      '..########',
      '...######.',
      '....####..',
      '.....#.#..',
    ],
    mouse: [
      '.##....##.',
      '####..####',
      '.########.',
      '.#o####o#.',
      '.########.',
      '..######..',
      '...####...',
      '....##....',
    ],
    penguin: [
      '...####...',
      '..######..',
      '..#o##o#..',
      '..##oo##..',
      '.##oooo##.',
      '.##oooo##.',
      '..#oooo#..',
      '..##..##..',
    ],
    star: [
      '....##....',
      '....##....',
      '...####...',
      '##########',
      '.########.',
      '..######..',
      '..##..##..',
      '.##....##.',
    ],
    rocket: [
      '....##....',
      '...####...',
      '...#oo#...',
      '...####...',
      '..######..',
      '.##.##.##.',
      '#...##...#',
      '...#..#...',
    ],
    tank: [
      '..........',
      '....##....',
      '....##....',
      '..######..',
      '.########.',
      '##########',
      '#o#o#o#o##',
      '.########.',
    ],
    car: [
      '..........',
      '...####...',
      '..#o##o#..',
      '.########.',
      '##########',
      '##########',
      '.##....##.',
      '.##....##.',
    ],
    plane: [
      '....##....',
      '....##....',
      '.########.',
      '##########',
      '....##....',
      '....##....',
      '...####...',
      '..........',
    ],
    bomb: [
      '......#...',
      '.....#.#..',
      '....#.....',
      '..####....',
      '.######...',
      '########..',
      '########..',
      '.######...',
      '..####....',
    ],
    cards: [
      '.######...',
      '.#oooo#...',
      '.#o##o###.',
      '.#oooo#o#.',
      '.#o##o#o#.',
      '.######o#.',
      '...#ooo##.',
      '...######.',
    ],
    chess: [
      '....##....',
      '...####...',
      '....##....',
      '...####...',
      '...####...',
      '..######..',
      '.########.',
      '.########.',
    ],
    ball: [
      '...####...',
      '..#o##o#..',
      '.##oooo##.',
      '#o######o#',
      '#o######o#',
      '.##oooo##.',
      '..#o##o#..',
      '...####...',
    ],
    fruit: [
      '.....#....',
      '....#.....',
      '..##.##...',
      '.#######..',
      '#######o#.',
      '########..',
      '.######...',
      '..####....',
    ],
    ghost: [
      '...####...',
      '..######..',
      '.##o##o##.',
      '.##o##o##.',
      '.########.',
      '.########.',
      '.########.',
      '.#.##.##.#',
    ],
    gem: [
      '..######..',
      '.#o####o#.',
      '##########',
      '.########.',
      '..######..',
      '...####...',
      '....##....',
    ],
    box: [
      '##########',
      '#o######o#',
      '##o####o##',
      '###o##o###',
      '###o##o###',
      '##o####o##',
      '#o######o#',
      '##########',
    ],
    snow: [
      '...####...',
      '..#o##o#..',
      '..######..',
      '...####...',
      '.########.',
      '.###oo###.',
      '.########.',
      '..######..',
    ],
    bug: [
      '.#......#.',
      '..#....#..',
      '...####...',
      '#.######.#',
      '.########.',
      '#.######.#',
      '.########.',
      '#..####..#',
    ],
    dragon: [
      '......###.',
      '.....##o#.',
      '....#####.',
      '.#..###...',
      '.######...',
      '..######..',
      '...##.##..',
      '..##...##.',
    ],
    numbers: [
      '..........',
      '.##...###.',
      '#.#..#...#',
      '..#.....#.',
      '..#....#..',
      '..#...#...',
      '#####.####',
      '..........',
    ],
    maze: [
      '##########',
      '#o.......#',
      '#.######.#',
      '#.#....#.#',
      '#.#.##.#.#',
      '#...#..#.#',
      '#####.##.#',
      '#.......o#',
      '##########',
    ],
    boat: [
      '....#.....',
      '....##....',
      '....###...',
      '....####..',
      '....#.....',
      '##########',
      '.########.',
      '..######..',
    ],
    person: [
      '...####...',
      '...#o##...',
      '...####...',
      '.########.',
      '#..####..#',
      '...####...',
      '...#..#...',
      '..##..##..',
    ],
    flower: [
      '...#..#...',
      '..##oo##..',
      '.#oo##oo#.',
      '..##oo##..',
      '...#..#...',
      '....##....',
      '..#.##.#..',
      '...####...',
    ],
    joystick: [
      '....##....',
      '...####...',
      '....##....',
      '....##....',
      '..######..',
      '.##o####o.',
      '.########.',
      '..........',
    ],
  };

  const RULES = [
    [/fish|angler|shark|inkfish|antiquarium|scuba|undersea/, 'fish'],
    [/bird|angry/, 'bird'],
    [/mouse|hit mouse|shrew|rat/, 'mouse'],
    [/penguin|polar/, 'penguin'],
    [/star|space|ufo|mars|lunar|lunation|galax|aether|aimless|gallagant|hexapod|alien|invader|defender|close quarters/, 'rocket'],
    [/tank|panzer|cannon|firebase|artillery|defensive|crisis|dune/, 'tank'],
    [/race|racing|speed|rider|crypt car|road/, 'car'],
    [/air|sky|copter|strafe|airway|corridor|cloud|motoboat|pobble|dream way/, 'plane'],
    [/bomb|tnt|depth|sweeper/, 'bomb'],
    [/card|poker|baccarat|maid|freecell|link|domino|dice|paigow|lucky/, 'cards'],
    [/chess|gomoku|mahjong/, 'chess'],
    [/ball|golf|goal|keeper|archery|javelin|jump|discus|put|shoot|slalom|wrestle|spar/, 'ball'],
    [/fruit|radish|garden|farmer|season|eggs|assart/, 'fruit'],
    [/ghost|devil|doom|goblin|grot|night/, 'ghost'],
    [/diamond|crystal|jewel|gem|magic|bubble|burbles/, 'gem'],
    [/box|move box|snowball|pillar|transmission|tower|goblet/, 'box'],
    [/xmas|santa|snow|care bear|angel/, 'snow'],
    [/bug|bugbear|millipede|insect/, 'bug'],
    [/dragon|dinosaur|enchanter/, 'dragon'],
    [/addition|number|memory|word|puzzle|iq/, 'numbers'],
    [/maze|way out|pathway|miner|burrow|door/, 'maze'],
    [/ship|boat|coast|sea|rudder|salver/, 'boat'],
    [/man|kid|guy|warrior|conqueror|archer|robot|hero|jungly|risker|resistant/, 'person'],
    [/flower|plush|dog|bear|cub|bean|boar|monkey|mokey|tactful/, 'flower'],
  ];

  const PALETTE = {
    platform: ['#ffcf4a', '#7a3d00'], action: ['#ff7a59', '#4a0f00'], shmup: ['#1b1f6b', '#9fe3ff'],
    fighting: ['#c8102e', '#ffe08a'], arcade: ['#ff4fa3', '#2a0030'], puzzle: ['#6fd3c9', '#003a35'],
    sports: ['#5cc35a', '#0c3a0b'], racing: ['#f2f2f2', '#c8102e'], board: ['#2e6b4f', '#f6e7b8'],
    educational: ['#ffe76a', '#283593'], minigame: ['#b39ddb', '#251048'],
  };

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function pickIcon(g) {
    const hay = `${g.menu} ${g.title}`.toLowerCase();
    for (const [re, name] of RULES) if (re.test(hay)) return name;
    return { platform: 'person', action: 'person', shmup: 'rocket', fighting: 'person', sports: 'ball', racing: 'car', board: 'cards', educational: 'numbers', puzzle: 'box' }[g.genre] || 'joystick';
  }

  // Split title into at most 3 lines of ~11 characters
  function lines(text) {
    const words = text.toUpperCase().split(/\s+/);
    const out = []; let cur = '';
    for (const w of words) {
      if ((cur + ' ' + w).trim().length > 11 && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
    }
    if (cur) out.push(cur);
    return out.slice(0, 3);
  }

  function svg(g) {
    const [bg, fg] = PALETTE[g.genre] || PALETTE.minigame;
    const icon = ICONS[pickIcon(g)];
    const px = 14, w = 240, h = 320;
    const iw = icon[0].length * px, ih = icon.length * px;
    const ox = (w - iw) / 2, oy = 70 + (126 - ih) / 2;
    let rects = '';
    icon.forEach((row, y) => [...row].forEach((c, x) => {
      if (c === '#') rects += `<rect x="${ox + x * px}" y="${oy + y * px}" width="${px}" height="${px}" fill="${fg}"/>`;
      else if (c === 'o') rects += `<rect x="${ox + x * px}" y="${oy + y * px}" width="${px}" height="${px}" fill="${bg}" opacity=".55"/>`;
    }));
    const ls = lines(g.menu);
    const ty = 236 - (ls.length - 1) * 13;
    const text = ls.map((l, i) => `<text x="120" y="${ty + i * 26}" text-anchor="middle">${esc(l)}</text>`).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(g.menu)}">
      <rect width="${w}" height="${h}" fill="${bg}"/>
      <rect x="10" y="10" width="${w - 20}" height="${h - 20}" fill="none" stroke="${fg}" stroke-width="4"/>
      <rect x="10" y="10" width="${w - 20}" height="44" fill="${fg}"/>
      <text x="22" y="40" fill="${bg}" font-family="Silkscreen, monospace" font-size="20">G5</text>
      <text x="${w - 22}" y="40" fill="${bg}" font-family="Silkscreen, monospace" font-size="20" text-anchor="end">${g.id}</text>
      ${rects}
      <g fill="${fg}" font-family="Silkscreen, monospace" font-size="21">${text}</g>
    </svg>`;
  }

  return { svg };
})();
