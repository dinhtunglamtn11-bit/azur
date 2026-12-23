// Biểu tượng pixel 16×16, vẽ bằng ô vuông.
const PAL = { k: '#4a2812', w: '#fff6df', s: '#c9ced8', g: '#7f8796', y: '#ffd15c', o: '#d9822b', b: '#8a4a22', r: '#c23b2e', u: '#4aa3df', d: '#2f6d9e', p: '#f4a9a0' };
const ICONS = {
  'Làm bài': ['................', '...kkkkkkkkk....', '..kwwwwwwwwwk...', '..kwkkkkkkwwk...', '..kwwwwwwwwwk.k.', '..kwkkkkkwwwkkyk', '..kwwwwwwwwkyyk.', '..kwkkkkwwkyyk..', '..kwwwwwwkyyk...', '..kwkkkwkyyk....', '..kwwwwkppk.....', '..kwwwwkkk......', '..kwwwwwwwwwk...', '...kkkkkkkkk....', '................', '................'],
  'Luyện nghe': ['................', '.....kkkkkk.....', '...kkbbbbbbkk...', '..kbbkkkkkkbbk..', '..kbk......kbk..', '.kbk........kbk.', '.kbk........kbk.', '.kkkk......kkkk.', 'kyyyk......kyyyk', 'kyoyk......kyoyk', 'kyoyk......kyoyk', 'kyoyk......kyoyk', 'kyyyk......kyyyk', '.kkkk......kkkk.', '................', '................'],
  'Tập viết': ['..........kkk...', '.........kpppk..', '........kspppk..', '.......kysskk...', '......kyyysk....', '.....kyyyok.....', '....kyyyok......', '...kyyyok.......', '..kwyyok........', '..kwwok.........', '..kkwk..........', '..kkk...........', '................', '.kkkkkkkkkkkkk..', '................', '................'],
  'Từ vựng': ['................', '................', '.kkkkk....kkkkk.', 'kdwwwwk..kwwwwdk', 'kdwggwwkkwwggwdk', 'kdwwwwwkkwwwwwdk', 'kdwggwwkkwwggwdk', 'kdwwwwwkkwwwwwdk', 'kdwggwwkkwwggwdk', 'kdwwwwwkkwwwwwdk', 'kddwwwwkkwwwwddk', 'kuudddwkkwdddduk', '.kkkkkkrrkkkkkk.', '.......rr.......', '................', '................'],
};

const NAMES = { lam: 'Làm bài', nghe: 'Luyện nghe', viet: 'Tập viết', tu: 'Từ vựng' };
export function icon(id) {
  const rows = ICONS[NAMES[id] || id];
  return `<svg class="px" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${rows.flatMap((row, y) => [...row].map((c, x) => (PAL[c] ? `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${PAL[c]}"/>` : ''))).join('')}</svg>`;
}

// Máy bay nhìn ngang, mũi quay theo hướng bay.
const PLANE_ROWS = [
  '..kk................', '..kwk...............', '..kwwk..............', '..kwwwkkkkkkkkkkk...', '.kwwwwwwwwwuwuwuwk..',
  '..kkwwwwwwwwwwwwwwk.', '....kkkksssskkkkkk..', '.......ksssk........', '........kkk.........',
];
export const plane = () => `<svg viewBox="0 0 20 9" shape-rendering="crispEdges" aria-hidden="true">${PLANE_ROWS.flatMap((row, y) => [...row].map((c, x) => (PAL[c] ? `<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${PAL[c]}"/>` : ''))).join('')}</svg>`;

// Hình một màu cho các nút nhỏ. Chữ ◀ ⚙ 🔊… mỗi máy vẽ lệch một kiểu nên vẽ tay,
// khung nhìn cắt sát hình để luôn nằm đúng giữa nút.
const GLYPHS = {
  lui: ['....#', '...##', '..###', '.####', '#####', '.####', '..###', '...##', '....#'],
  phat: ['#....', '##...', '###..', '####.', '#####', '####.', '###..', '##...', '#....'],
  dong: ['##.....##', '###...###', '.###.###.', '..#####..', '...###...', '..#####..', '.###.###.', '###...###', '##.....##'],
  cai: ['....###....', '.##.###.##.', '.#########.', '..###.###..', '####...####', '###.....###', '####...####', '..###.###..', '.#########.', '.##.###.##.', '....###....'],
  sang: ['.....#.....', '.#...#...#.', '..#.....#..', '....###....', '...#####...', '##.#####.##', '...#####...', '....###....', '..#.....#..', '.#...#...#.', '.....#.....'],
  toi: ['...####..', '..###....', '.###.....', '###......', '###......', '###......', '.###...##', '..######.', '...####..'],
  loa: ['.....#......', '....##...#..', '...###....#.', '######..#..#', '######...#.#', '######...#.#', '######..#..#', '...###....#.', '....##...#..', '.....#......'],
  luu: ['.....#.....', '....#.#....', '....#.#....', '####...####', '#.........#', '.##.....##.', '..#.....#..', '..#..#..#..', '.#.##.##.#.', '.##.....##.'],
  daluu: ['.....#.....', '....###....', '....###....', '###########', '###########', '.#########.', '..#######..', '..#######..', '.####.####.', '.##.....##.'],
};

export function glyph(name) {
  const rows = GLYPHS[name];
  const w = rows[0].length;
  const size = Math.max(w, rows.length);
  const d = rows.flatMap((row, y) => [...row].map((c, x) => (c === '#' ? `M${x} ${y}h1v1h-1z` : ''))).join('');
  return `<svg class="g" viewBox="${(w - size) / 2} ${(rows.length - size) / 2} ${size} ${size}" shape-rendering="crispEdges" aria-hidden="true"><path d="${d}"/></svg>`;
}
