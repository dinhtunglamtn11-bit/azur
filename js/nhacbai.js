// Các bản nhạc nền từ bản số 2 trở đi (trừ Quán trà). Mỗi bản viết bốn đoạn 8 ô nhịp (A, B, lắng, cao trào); khung ghép bài nằm ở ghep().

const TEN = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'G#', 'A', 'Bb', 'B'];
const PC = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, Ab: 8, A: 9, Bb: 10, B: 11 };

// biến tấu: nốt ngân dài được luyến qua nốt kề trên trong âm giai
function bienTau(o, gam) {
  const co = new Set(gam.split(' ').map((n) => PC[n]));
  const tren = (ten) => {
    const [, n, q] = /^([A-G][#b]?)(\d)$/.exec(ten);
    let m = PC[n] + (+q + 1) * 12 + 1;
    while (!co.has(m % 12)) m += 1;
    return TEN[m % 12] + (Math.floor(m / 12) - 1);
  };
  return o.map((bar, i) => (i === o.length - 1 ? bar : bar.split(' ').map((x, j) => {
    const [n, d] = x.split('/');
    if (n === '-') return x;
    if (+d >= 1.5) return `${n}/${d - 1} ${tren(n)}/0.5 ${n}/0.5`;
    if (+d === 1 && (i + j) % 2 === 0) return `${n}/0.5 ${tren(n)}/0.5`;
    return x;
  }).join(' ')));
}

// khung chung: mở, các đoạn giữa theo một trong bốn thứ tự, kết
// A, biến tấu (V), B, A đổi tiếng (T), lắng (D), cao trào (C), B nữa cho bài nhanh (N), A về (R)
const THU_TU = ['A V B T D C N R', 'A B V D T C N R', 'A V D B T C N R', 'A B T V D C N R'];
function ghep(b, kieuGhep) {
  const doan = (p, o, kieu) => ({ hopAm: b[p][0].split(' '), o, nen: 1, ...kieu });
  const dau = b.A[0].split(' ').slice(0, 4);
  const A = b.A[1];
  // ba cách vào bài: tiếng gảy lướt, chỉ tay trái đệm, hoặc thưa hẳn
  const mo = [{ tay: 'thua', quat: b.quat }, { tay: 'du' }, { quat: b.quat }, { tay: 'rong' }][kieuGhep];
  const phan = {
    A: doan('A', A, { dan: b.dan, tay: b.tay, tram: 'dai', dap: b.dan2 }),
    V: doan('A', bienTau(A, b.gam), { dan: b.dan, tay: b.tay, tram: b.tram, go: b.go }),
    B: doan('B', b.B[1], { dan: b.dan2, tay: b.tayB, tram: b.tram, go: b.go, be: 1 }),
    T: doan('A', A, { dan: b.dan2, tay: b.tay, rai: b.rai, tram: 'dai', be: 1, go: b.go }),
    D: doan('D', b.D[1], { dan: b.dan3, tay: 'thua', dap: b.dan }),
    C: doan('C', b.C[1], { dan: b.dan, tay: b.tayB, rai: 'song', tram: b.tram, go: b.go, be: 1, quat: b.quat, len: b.len }),
    N: b.them && doan('B', bienTau(b.B[1], b.gam), { dan: b.dan, tay: b.tayB, rai: b.rai, tram: b.tram, go: b.go, be: 1 }),
    R: doan('A', bienTau(A, b.gam), { dan: b.dan2, tay: b.tay, tram: 'dai', go: b.go, vong: b.dan3 }),
  };
  return [
    { hopAm: dau, o: b.mo, nen: 1, dan: b.dan2, ...mo },
    ...THU_TU[kieuGhep].split(' ').map((k) => phan[k]).filter(Boolean),
    { hopAm: [...b.D[0].split(' ').slice(0, 3), dau[0]], o: [...b.D[1].slice(0, 3), b.ket], nen: 1, dan: b.dan, tay: 'thua', tram: 'dai', be: 1, quat: b.quat },
  ];
}

let thu = 0;
const bai = (id, ten, nhip, kieu, them = {}) => ({ id, ten, nhip, ...them, doan: ghep(kieu, thu++ % 4) });

export const SONG_NHO = bai('songnho', 'Sóng nhỏ', 72, {
  gam: 'C D E F G A B', dan: 'phim', dan2: 'sao', dan3: 'chuong', tay: 'du', tayB: 'roi', tram: 'nhip', quat: 'phim', len: 2,
  mo: ['-/4', '-/2 G5/2', '-/4', '-/1 E5/1 D5/2'],
  ket: 'C5/4',
  A: ['C Am7 Fmaj7 G C Em Fmaj7 G', ['E5/1.5 G5/.5 G5/2', 'A5/1.5 G5/.5 E5/2', 'F5/1 A5/1 C6/2', 'B5/1.5 A5/.5 G5/2', 'E5/1.5 G5/.5 C6/2', 'B5/1 G5/1 E5/2', 'F5/1.5 E5/.5 D5/1 C5/1', 'D5/3 -/1']],
  B: ['Am7 Em Fmaj7 C Am7 Em Fmaj7 G7', ['C5/1 E5/1 A5/1.5 G5/.5', 'G5/2 B4/2', 'A4/1 C5/1 F5/1.5 E5/.5', 'E5/3 G4/1', 'C5/1 E5/1 C6/1.5 B5/.5', 'B5/2 G5/2', 'A5/1 G5/1 F5/1 E5/1', 'D5/2 F5/2']],
  D: ['Fmaj7 Em Dm7 C Fmaj7 Em Dm7 G', ['A5/3 E5/1', 'G5/4', 'F5/3 C5/1', 'E5/4', '-/2 C6/2', 'B5/2 G5/2', 'A5/2 F5/2', 'D5/4']],
  C: ['F G Em Am7 F G C C7', ['A5/1 C6/1 A5/1 F5/1', 'B5/1 D6/1 B5/1 G5/1', 'G5/1.5 B5/.5 E6/2', 'C6/2 E5/2', 'F5/1 A5/1 C6/1.5 D6/.5', 'D6/2 B5/1 G5/1', 'E6/2 C6/2', 'Bb5/2 G5/2']],
}, { song: 1 });

export const DAM_MAY = bai('dammay', 'Đám mây trôi', 66, {
  gam: 'G A B C# D E F#', dan: 'sao', dan2: 'chuong', dan3: 'phim', tay: 'rong', tayB: 'roi', tram: 'dai', quat: 'chuong', len: 0,
  mo: ['-/2 F#5/2', '-/4', '-/2 D5/2', '-/4'],
  ket: 'G5/4',
  A: ['Gmaj7 A Gmaj7 A Em7 F#m7 Cadd9 D', ['B4/2 F#5/2', 'E5/3 C#5/1', 'D5/2 B5/2', 'A5/4', 'G5/2 B4/1 D5/1', 'A5/2 E5/2', 'D5/1.5 E5/.5 G5/2', 'F#5/3 -/1']],
  B: ['Em7 A Gmaj7 F#m7 Em7 A D D', ['G5/1 B5/1 D6/2', 'C#6/2 A5/2', 'B5/1.5 A5/.5 F#5/2', 'A5/2 E5/2', 'D5/1 G5/1 B5/2', 'E6/2 C#6/2', 'D6/3 A5/1', 'F#5/4']],
  D: ['Cadd9 Gmaj7 Cadd9 Gmaj7 Am7 Em7 Am7 D', ['E5/4', '-/1 D5/3', 'G5/4', '-/1 F#5/3', 'C5/2 E5/2', 'B4/2 G5/2', 'A5/4', 'F#5/4']],
  C: ['Gmaj7 A F#m7 Bm7 Em7 A Gmaj7 A', ['D6/3 B5/1', 'C#6/2 E6/2', 'C#6/1 A5/1 F#5/2', 'D6/2 B5/2', 'B5/1 D6/1 G5/2', 'A5/2 C#6/1 E6/1', 'F#6/2 D6/2', 'E6/4']],
});

export const VUON_TRUC = bai('vuontruc', 'Vườn trúc', 70, {
  gam: 'D F G A C', dan: 'gay', dan2: 'sao', dan3: 'chuong', tay: 'thua', tayB: 'roi', tram: 'dai', rai: 'thua', quat: 'gay', go: 'go', len: 0,
  mo: ['D5/.5 F5/.5 G5/1 A5/2', '-/4', '-/2 C6/1 A5/1', '-/4'],
  ket: 'D5/4',
  A: ['Dm F Gm7 Am7 Dm F C Dm', ['D5/1 F5/1 A5/2', 'C6/1.5 A5/.5 F5/2', 'G5/1 A5/.5 G5/.5 F5/1 D5/1', 'A4/3 -/1', 'D5/.5 F5/.5 G5/1 A5/1 C6/1', 'D6/2 A5/2', 'G5/1 F5/1 G5/1 C5/1', 'D5/3 -/1']],
  B: ['F C Dm Am7 F C Gm7 Am7', ['A5/.5 C6/.5 D6/1 C6/1 A5/1', 'G5/2 C5/1 D5/1', 'F5/.5 G5/.5 A5/1 D5/2', 'C5/1 A4/1 C5/2', 'F5/1 A5/1 C6/1 F6/1', 'D6/1 C6/1 G5/2', 'A5/1 G5/1 F5/1 D5/1', 'A5/4']],
  D: ['Dm C Dm C Gm7 F Gm7 Am7', ['A4/4', '-/2 G4/1 C5/1', 'D5/4', '-/2 G5/2', 'D5/2 F5/2', 'C5/4', 'D5/2 G5/2', 'A5/4']],
  C: ['Dm F C Gm7 Dm F C Dm', ['D6/1 A5/1 D6/1 F6/1', 'C6/2 A5/1 F5/1', 'G5/.5 A5/.5 C6/1 D6/2', 'D6/1 C6/1 A5/1 G5/1', 'F6/1.5 D6/.5 A5/2', 'A5/1 C6/1 F6/2', 'G6/1 F6/1 D6/1 C6/1', 'D6/4']],
});

export const MUA_DEM = bai('muadem', 'Mưa đêm', 74, {
  gam: 'A B C D E F G', dan: 'phim', dan2: 'chuong', dan3: 'sao', tay: 'lech', tayB: 'du', tram: 'nhip', quat: 'phim', go: 'lofi', len: 0,
  mo: ['-/4', '-/1 E5/1 C5/2', '-/4', '-/1 D5/1 B4/2'],
  ket: 'A4/4',
  A: ['Am7 Dm7 G7 Cmaj7 Fmaj7 Dm7 E7 Am7', ['E5/1.5 C5/.5 A4/2', '-/.5 F5/.5 E5/.5 D5/.5 A4/2', 'B4/1 D5/1 F5/1.5 E5/.5', 'E5/3 -/1', '-/.5 A4/.5 C5/.5 E5/.5 A5/2', 'F5/1.5 E5/.5 D5/2', 'G#4/1 B4/1 D5/1 E5/1', 'C5/3 -/1']],
  B: ['Fmaj7 Em7 Dm7 Cmaj7 Fmaj7 Em7 Dm7 E7', ['A5/1 G5/.5 E5/.5 C5/2', 'B4/1 D5/1 G5/2', 'F5/1 E5/.5 C5/.5 D5/2', 'B4/1 C5/1 E5/2', 'C6/1.5 A5/.5 E5/2', 'D6/1.5 B5/.5 G5/2', 'A5/1 F5/1 D5/1 C5/1', 'B4/2 G#4/2']],
  D: ['Am7 Cmaj7 Dm7 E7 Am7 Cmaj7 Fmaj7 E7', ['-/2 C5/2', 'B4/4', '-/2 A4/2', 'G#4/4', '-/2 E5/2', 'G5/4', 'E5/2 C5/2', 'D5/2 B4/2']],
  C: ['Am7 Dm7 G7 Cmaj7 Fmaj7 Dm7 E7 E7', ['A5/.5 C6/.5 E6/1 C6/2', 'D6/1 C6/.5 A5/.5 F5/2', 'G5/.5 B5/.5 D6/1 F6/1.5 E6/.5', 'E6/2 B5/2', 'A5/1 C6/1 E6/1.5 D6/.5', 'C6/1 A5/1 F5/2', 'G#5/1 B5/1 E6/2', 'D6/2 B5/2']],
}, { mua: 1 });

export const SANG_SOM = bai('sangsom', 'Sáng sớm', 92, {
  gam: 'D E F# G A B C#', dan: 'gay', dan2: 'sao', dan3: 'chuong', tay: 'roi', tayB: 'nhip', tram: 'nhip', rai: 'thua', quat: 'gay', go: 'go', len: 2, them: 1,
  mo: ['F#5/1 A5/1 D6/2', '-/4', '-/2 B5/1 D6/1', '-/4'],
  ket: 'D5/4',
  A: ['D A Bm7 G D A G A', ['F#5/.5 G5/.5 A5/1 D6/1 A5/1', 'C#6/1.5 B5/.5 A5/2', 'B5/.5 C#6/.5 D6/1 F#5/2', 'G5/1 B5/1 A5/2', 'F#5/.5 G5/.5 A5/1 F#6/1 E6/1', 'E6/1.5 C#6/.5 A5/2', 'D6/1 B5/1 G5/1 B5/1', 'A5/3 -/1']],
  B: ['G A F#m7 Bm7 G A D D', ['B4/1 D5/1 G5/1 B5/1', 'A5/2 E5/1 A5/1', 'C#5/1 F#5/1 A5/1 C#6/1', 'B5/3 F#5/1', 'G5/1 B5/1 D6/1 E6/1', 'C#6/2 A5/2', 'D6/.5 C#6/.5 B5/.5 A5/.5 F#5/2', 'D5/4']],
  D: ['Bm7 G D A Bm7 G Em7 A', ['D5/3 F#5/1', 'G5/4', 'F#5/3 A5/1', 'E5/4', 'F#5/2 B5/2', 'D6/2 B5/2', 'G5/2 E5/2', 'C#5/2 E5/2']],
  C: ['D F#m7 G A D F#m7 G A', ['A5/1 D6/1 F#6/2', 'E6/1 C#6/1 A5/2', 'B5/.5 D6/.5 G6/1 F#6/1 D6/1', 'E6/3 A5/1', 'F#6/1.5 E6/.5 D6/1 A5/1', 'C#6/1 E6/1 F#6/2', 'G6/1 E6/1 D6/1 B5/1', 'C#6/2 E6/2']],
});

export const PHO_DEN = bai('phoden', 'Phố đèn', 84, {
  gam: 'F G A Bb C D E', dan: 'chuong', dan2: 'phim', dan3: 'sao', tay: 'lech', tayB: 'lech', tram: 'di', quat: 'phim', go: 'jazz', len: 0,
  mo: ['-/1 A4/1 C5/1 E5/1', 'D5/3 -/1', '-/1 Bb4/1 D5/1 F5/1', 'E5/3 -/1'],
  ket: 'F5/4',
  A: ['Fmaj7 Dm7 Gm7 C7 Am7 D7 Gm7 C7', ['A5/1.5 C6/.5 E5/2', 'F5/.5 A5/.5 C6/1 A5/2', '-/.5 Bb4/.5 D5/.5 F5/.5 A5/1.5 G5/.5', 'E5/2 G5/1 Bb4/1', 'C5/.5 E5/.5 G5/1 E5/2', 'F#5/1.5 A5/.5 C6/2', 'Bb5/.5 A5/.5 G5/.5 F5/.5 D5/2', 'E5/3 -/1']],
  B: ['Bbmaj7 Bbm7 Am7 D7 Gm7 C7 Fmaj7 C7', ['D5/1 F5/1 A5/1.5 F5/.5', 'Db5/1 F5/1 Ab5/2', 'G5/1 E5/1 C5/1.5 E5/.5', 'F#5/2 A5/2', '-/.5 D5/.5 G5/.5 Bb5/.5 D6/2', 'C6/1 Bb5/1 E5/2', 'A5/3 G5/.5 E5/.5', 'C5/2 -/2']],
  D: ['Dm7 G7 Cmaj7 Fmaj7 Bbmaj7 Am7 Gm7 C7', ['-/1 A4/1 D5/2', 'B4/4', '-/1 G4/1 E5/2', 'C5/4', '-/1 D5/1 A5/2', 'G5/4', 'F5/2 D5/2', 'E5/2 Bb4/2']],
  C: ['Fmaj7 F7 Bbmaj7 Bbm7 Am7 D7 Gm7 C7', ['C6/.5 A5/.5 F5/.5 A5/.5 E6/2', 'Eb6/1.5 C6/.5 A5/2', 'D6/.5 Bb5/.5 F5/.5 A5/.5 D6/2', 'Db6/1.5 Bb5/.5 F5/2', 'E6/1 C6/1 G5/1 E5/1', 'D6/1.5 C6/.5 A5/1 F#5/1', 'Bb5/.5 D6/.5 F6/1 D6/1 Bb5/1', 'G5/2 E6/2']],
}, { lac: 1 });

export const DUONG_BAY = bai('duongbay', 'Đường bay', 96, {
  gam: 'E F# G# A B C# D#', dan: 'sao', dan2: 'gay', dan3: 'phim', tay: 'roi', tayB: 'nhip', tram: 'nhip', rai: 'song', quat: 'gay', go: 'lofi', len: 2, them: 1,
  mo: ['-/2 B4/2', 'F#5/4', '-/2 G#5/2', 'E5/4'],
  ket: 'E5/4',
  A: ['E B C#m7 A E B A B', ['B4/1 E5/1 G#5/2', 'F#5/3 D#5/1', 'E5/1 G#5/1 C#6/2', 'B5/2 A5/1 E5/1', 'B4/1 E5/1 B5/2', 'B5/1.5 A5/.5 F#5/2', 'C#6/1.5 B5/.5 A5/1 E5/1', 'F#5/3 -/1']],
  B: ['C#m7 A E B C#m7 A F#m7 B', ['G#5/.5 G#5/.5 E5/1 C#5/2', 'A5/.5 A5/.5 E5/1 C#5/2', 'B5/1 G#5/1 E5/1 G#5/1', 'F#5/4', 'E6/1 C#6/1 G#5/2', 'C#6/1 A5/1 E5/2', 'F#5/1 A5/1 C#6/1 E6/1', 'D#6/4']],
  D: ['Amaj7 G#m7 F#m7 E Amaj7 G#m7 F#m7 B', ['E5/4', 'D#5/4', 'C#5/2 E5/2', 'B4/4', 'C#6/4', 'B5/4', 'A5/2 F#5/2', 'D#5/2 F#5/2']],
  C: ['E G#m7 A B E G#m7 A B', ['E6/2 B5/1 G#5/1', 'D#6/2 B5/2', 'C#6/1 E6/1 A6/2', 'F#6/3 D#6/1', 'G#6/1.5 F#6/.5 E6/2', 'D#6/1 F#6/1 B5/2', 'E6/1 C#6/1 A5/1 C#6/1', 'B5/4']],
});

export const SAO_KHUYA = bai('saokhuya', 'Sao khuya', 65, {
  gam: 'Eb F G Ab Bb C D', dan: 'hop', dan2: 'phim', dan3: 'sao', tay: 'rong', tayB: 'du', tram: 'dai', quat: 'hop', len: 0,
  mo: ['-/2 Bb5/2', '-/4', '-/2 G5/2', '-/4'],
  ket: 'Eb5/4',
  A: ['Eb Cm7 Abmaj7 Bb Gm7 Cm7 Fm7 Bb', ['G5/2 Bb5/2', 'Eb6/3 C6/1', 'C6/1 Bb5/1 G5/2', 'F5/4', 'Bb5/2 D6/2', 'Eb6/2 G5/2', 'Ab5/1 G5/1 F5/1 Eb5/1', 'F5/3 -/1']],
  B: ['Abmaj7 Gm7 Fm7 Eb Abmaj7 Gm7 Fm7 Bb', ['C5/1 Eb5/1 G5/2', 'Bb4/1 D5/1 F5/2', 'Ab4/1 C5/1 Eb5/2', 'G5/4', 'Eb6/2 C6/2', 'D6/2 Bb5/2', 'C6/1.5 Bb5/.5 Ab5/2', 'F5/4']],
  D: ['Cm7 Gm7 Abmaj7 Eb Cm7 Gm7 Fm7 Bb', ['G4/4', '-/2 D5/2', 'C5/4', '-/2 Bb4/2', 'Eb5/4', 'F5/4', '-/2 Ab5/2', 'D5/4']],
  C: ['Eb Bb Cm7 Abmaj7 Eb Bb Fm7 Bb', ['Bb5/2 G6/2', 'F6/3 D6/1', 'Eb6/2 G5/1 Bb5/1', 'C6/4', 'G6/2 Eb6/2', 'D6/2 F6/2', 'Eb6/1 C6/1 Ab5/2', 'Bb5/4']],
});

export const LA_ROI = bai('laroi', 'Lá rơi', 70, {
  gam: 'B C# D E F# G A', dan: 'gay', dan2: 'phim', dan3: 'sao', tay: 'du', tayB: 'roi', tram: 'dai', quat: 'gay', len: 0,
  mo: ['-/4', '-/2 F#5/2', '-/4', '-/1 E5/1 D5/2'],
  ket: 'B4/4',
  A: ['Bm7 Gmaj7 D A Bm7 Em7 F#m7 Bm', ['F#5/1.5 D5/.5 B4/2', 'B4/1 D5/1 F#5/2', 'A5/1.5 F#5/.5 D5/2', 'C#5/3 -/1', 'D5/1 F#5/1 B5/2', 'G5/1.5 E5/.5 B4/2', 'A4/1 C#5/1 E5/1 C#5/1', 'B4/3 -/1']],
  B: ['Gmaj7 A F#m7 Bm7 Em7 A D F#7', ['B5/2 F#5/1 G5/1', 'A5/2 E5/2', 'C#5/1 E5/1 A5/2', 'F#5/3 D5/1', 'G5/1 B5/1 D6/2', 'C#6/2 A5/2', 'F#5/1.5 E5/.5 D5/2', 'A#4/2 C#5/2']],
  D: ['Em7 Bm7 Gmaj7 D Em7 Bm7 Gmaj7 F#7', ['G5/4', '-/2 F#5/2', 'D5/4', '-/2 A4/2', 'B4/2 G5/2', 'F#5/4', 'D5/2 B4/2', 'C#5/4']],
  C: ['D A Bm7 Gmaj7 D A Gmaj7 A', ['A5/1 D6/1 F#5/2', 'E5/1 A5/1 C#6/2', 'D6/2 B5/1 F#5/1', 'G5/2 B5/2', 'F#5/1 A5/1 D6/2', 'C#6/1.5 B5/.5 A5/2', 'B5/1 A5/1 G5/1 D5/1', 'E5/4']],
});

export const BEN_THUYEN = bai('benthuyen', 'Bến thuyền', 68, {
  gam: 'Bb C D Eb F G A', dan: 'sao', dan2: 'phim', dan3: 'chuong', tay: 'du', tayB: 'rong', tram: 'dai', quat: 'phim', len: 0,
  mo: ['-/2 F5/2', '-/4', '-/2 D5/2', '-/4'],
  ket: 'Bb4/4',
  A: ['Bbmaj7 Gm7 Ebmaj7 F Bbmaj7 Dm7 Cm7 F7', ['D5/2 F5/2', 'Bb5/3 A5/1', 'G5/2 Eb5/1 D5/1', 'C5/4', 'D5/1 F5/1 A5/2', 'F5/2 D5/2', 'Eb5/1 G5/1 Bb5/1 G5/1', 'F5/3 -/1']],
  B: ['Gm7 Dm7 Ebmaj7 Bbmaj7 Cm7 Dm7 Ebmaj7 F', ['Bb4/1 D5/1 G5/2', 'A5/2 F5/2', 'G5/1.5 F5/.5 Eb5/2', 'D5/3 F4/1', 'Eb5/2 G5/2', 'F5/2 A5/2', 'Bb5/1.5 A5/.5 G5/2', 'C5/4']],
  D: ['Ebmaj7 Dm7 Cm7 Bbmaj7 Ebmaj7 Dm7 Cm7 F', ['G5/4', 'F5/4', '-/2 Eb5/2', 'D5/4', '-/2 Bb4/2', 'A4/2 C5/2', 'Eb5/4', 'C5/4']],
  C: ['Ebmaj7 F Dm7 Gm7 Cm7 F Bbmaj7 F7', ['Bb5/2 D6/2', 'C6/3 A5/1', 'A5/2 F5/1 C6/1', 'Bb5/2 G5/2', 'G5/1 Bb5/1 D6/1 C6/1', 'A5/2 C6/2', 'D6/2 A5/2', 'C6/2 Eb5/2']],
}, { song: 1 });

export const DOM_DOM = bai('domdom', 'Đom đóm', 76, {
  gam: 'A B C# D E F# G#', dan: 'hop', dan2: 'sao', dan3: 'phim', tay: 'rong', tayB: 'thua', tram: 'dai', rai: 'thua', quat: 'hop', len: 0,
  mo: ['E5/1 A5/1 C#6/2', '-/4', '-/2 B5/2', '-/4'],
  ket: 'A4/4',
  A: ['A F#m7 D E A C#m7 Bm7 E', ['C#5/.5 E5/.5 A5/1 E5/2', 'A5/.5 C#6/.5 A5/1 F#5/2', 'F#5/1 A5/1 D6/1.5 C#6/.5', 'B5/3 -/1', 'C#5/.5 E5/.5 A5/1 C#6/2', 'B5/1 G#5/1 E5/2', 'D5/1 F#5/1 B5/1 A5/1', 'G#5/3 -/1']],
  B: ['D E C#m7 F#m7 D E A A', ['A5/2 F#5/1 D5/1', 'G#5/2 B5/2', 'E5/1 G#5/1 B5/2', 'C#6/2 A5/2', 'D5/1 F#5/1 A5/2', 'B5/2 G#5/2', 'A5/3 E5/1', 'C#5/4']],
  D: ['F#m7 C#m7 Dmaj7 A F#m7 C#m7 Bm7 E', ['A4/4', '-/2 E5/2', 'F#5/4', '-/2 C#5/2', 'C#5/2 A5/2', 'G#5/4', 'F#5/2 D5/2', 'E5/4']],
  C: ['A E F#m7 D A E D E', ['E5/1 A5/1 C#6/2', 'B5/2 G#5/1 B5/1', 'C#6/2 A5/2', 'D6/3 A5/1', 'C#6/1.5 B5/.5 A5/2', 'G#5/1 B5/1 D6/2', 'D6/2 A5/2', 'B5/4']],
});

export const TUYET_DAU_MUA = bai('tuyetdau', 'Tuyết đầu mùa', 66, {
  gam: 'E F# G A B C D', dan: 'chuong', dan2: 'sao', dan3: 'hop', tay: 'thua', tayB: 'rong', tram: 'dai', quat: 'chuong', len: 0,
  mo: ['-/2 B5/2', '-/4', '-/2 G5/2', '-/4'],
  ket: 'E5/4',
  A: ['Em Cmaj7 G D Em Am7 Cmaj7 Bm7', ['B4/2 E5/1 G5/1', 'B5/3 G5/1', 'D5/2 G5/1 B5/1', 'A5/4', 'G5/2 B5/2', 'E5/1.5 G5/.5 C6/2', 'B5/1 G5/1 E5/1 C5/1', 'D5/3 -/1']],
  B: ['Cmaj7 D Bm7 Em Am7 D G B7', ['E5/1 G5/1 C6/2', 'A5/2 F#5/2', 'D5/1 F#5/1 A5/2', 'G5/3 E5/1', 'C6/2 A5/2', 'F#5/2 A5/2', 'B5/1.5 A5/.5 G5/2', 'D#5/2 F#5/2']],
  D: ['Am7 Em7 Cmaj7 G Am7 Em7 Cmaj7 D', ['C5/4', '-/2 B4/2', 'G5/4', '-/2 D5/2', 'E5/2 A5/2', 'G5/4', 'E5/2 G5/2', 'F#5/4']],
  C: ['G D Em Cmaj7 G D Am7 D', ['B5/2 D6/2', 'A5/3 F#5/1', 'G5/1 B5/1 D6/2', 'C6/2 E5/1 G5/1', 'D6/1.5 B5/.5 G5/2', 'F#5/1 A5/1 D6/2', 'C6/1 A5/1 E5/1 A5/1', 'F#5/4']],
});

export const DOI_GIO = bai('doigio', 'Đồi gió', 82, {
  gam: 'G A B C D E F#', dan: 'sao', dan2: 'gay', dan3: 'phim', tay: 'roi', tayB: 'nhip', tram: 'nhip', rai: 'thua', quat: 'gay', go: 'go', len: 0,
  mo: ['-/2 D5/2', 'G5/4', '-/2 B5/2', 'A5/4'],
  ket: 'G4/4',
  A: ['G D Em C G Bm7 C D', ['D5/1 G5/1 B5/1.5 A5/.5', 'A5/3 F#5/1', 'G5/1 B5/.5 A5/.5 E5/2', 'G5/3 -/1', 'B4/1 D5/1 G5/1 B5/1', 'A5/1.5 F#5/.5 D5/2', 'E5/1 G5/1 C6/1 G5/1', 'A5/3 -/1']],
  B: ['C D Bm7 Em C D G D', ['E5/.5 G5/.5 C6/1 G5/2', 'F#5/.5 A5/.5 D6/1 A5/2', 'D5/1 F#5/1 B5/2', 'G5/2 E5/1 B4/1', 'C5/1 E5/1 G5/1 C6/1', 'A5/2 F#5/2', 'B5/3 D5/1', 'F#5/4']],
  D: ['Em C G D Em C Am7 D', ['B4/4', 'C5/2 G5/2', 'D5/4', '-/2 A4/2', 'G5/4', 'E5/2 C5/2', 'E5/2 A5/2', 'F#5/4']],
  C: ['G Bm7 C D G Bm7 Am7 D', ['B5/1 D6/1 G5/2', 'F#5/1 B5/1 D6/2', 'C6/1.5 B5/.5 G5/2', 'A5/3 D5/1', 'D6/1 B5/1 G5/1 B5/1', 'D6/2 B5/2', 'C6/1 A5/1 E5/1 G5/1', 'F#5/2 A5/2']],
});

export const HIEN_NHA = bai('hiennha', 'Hiên nhà', 72, {
  gam: 'F G A Bb C D E', dan: 'gay', dan2: 'phim', dan3: 'chuong', tay: 'du', tayB: 'thua', tram: 'dai', quat: 'gay', len: 0,
  mo: ['-/2 C5/2', 'F5/4', '-/2 A5/2', 'G5/4'],
  ket: 'F4/4',
  A: ['F Dm7 Bbmaj7 C F Am7 Gm7 C', ['A4/1 C5/1 F5/2', 'F5/1.5 E5/.5 D5/2', 'D5/1 F5/1 A5/1.5 F5/.5', 'G5/3 -/1', 'A4/1 C5/1 A5/2', 'G5/1.5 E5/.5 C5/2', 'Bb4/1 D5/1 G5/1 F5/1', 'E5/3 -/1']],
  B: ['Dm7 Am7 Bbmaj7 F Dm7 Am7 Gm7 C7', ['F5/.5 A5/.5 D6/1 A5/2', 'E5/1 G5/1 C6/2', 'D5/1 F5/1 Bb5/1 A5/1', 'A5/3 F5/1', 'A5/1 F5/1 D5/2', 'C5/1 E5/1 A5/2', 'Bb5/1.5 A5/.5 G5/2', 'E5/2 Bb4/2']],
  D: ['Bbmaj7 Am7 Gm7 F Bbmaj7 Am7 Dm7 C', ['F5/4', 'E5/4', '-/2 D5/2', 'C5/4', '-/2 A5/2', 'G5/4', 'F5/2 A4/2', 'G4/4']],
  C: ['F C Dm7 Bbmaj7 F C Bbmaj7 C', ['C6/2 A5/1 F5/1', 'G5/1 C6/1 E5/2', 'F5/1 A5/1 D6/2', 'D6/2 Bb5/2', 'A5/1.5 G5/.5 F5/2', 'E5/1 G5/1 C6/2', 'D6/1 C6/1 A5/1 F5/1', 'G5/4']],
});

export const TRANG_RAM = bai('trangram', 'Trăng rằm', 68, {
  gam: 'C D E G A', dan: 'sao', dan2: 'gay', dan3: 'chuong', tay: 'rong', tayB: 'roi', tram: 'dai', rai: 'thua', quat: 'gay', len: 0,
  mo: ['C5/.5 D5/.5 E5/1 G5/2', '-/4', '-/2 A5/1 G5/1', '-/4'],
  ket: 'C5/4',
  A: ['C Am7 Fadd9 G C Em Am7 G', ['E5/1.5 G5/.5 A5/2', 'C6/2 A5/1 E5/1', 'G5/1 A5/.5 G5/.5 E5/1 D5/1', 'D5/3 -/1', 'G5/1 A5/1 C6/1.5 D6/.5', 'B4/1 E5/1 G5/2', 'A5/1 G5/1 E5/1 D5/1', 'G5/3 -/1']],
  B: ['Am7 Em C G Am7 Em Dm7 G', ['A4/1 C5/1 E5/1 A5/1', 'G5/2 E5/2', 'C5/.5 D5/.5 E5/1 G5/2', 'D5/3 G4/1', 'C5/1 E5/1 A5/2', 'E5/1 G5/1 D6/2', 'D6/1 C6/1 A5/2', 'G5/4']],
  D: ['Fadd9 C Dm7 Am7 Fadd9 C Dm7 G', ['A5/4', 'G5/4', '-/2 D5/2', 'E5/4', '-/2 C5/2', 'E5/4', 'D5/2 A4/2', 'D5/4']],
  C: ['C G Am7 Fadd9 C G Dm7 G', ['G5/1 C6/1 E5/2', 'D6/2 G5/2', 'C6/1.5 A5/.5 E5/2', 'A5/1 C6/1 G5/2', 'E5/1 G5/1 C6/2', 'D6/3 B4/1', 'C6/1 A5/1 D5/1 E5/1', 'G5/4']],
});

export const CA_PHE = bai('caphe', 'Cà phê sáng', 80, {
  gam: 'G A B C D E F#', dan: 'phim', dan2: 'chuong', dan3: 'sao', tay: 'lech', tayB: 'nhip', tram: 'di', quat: 'phim', go: 'jazz', len: 0,
  mo: ['-/1 B4/1 D5/1 F#5/1', 'E5/3 -/1', '-/1 C5/1 E5/1 G5/1', 'F#5/3 -/1'],
  ket: 'G5/4',
  A: ['Gmaj7 Em7 Am7 D7 Bm7 E7 Am7 D7', ['B4/.5 D5/.5 F#5/1 G5/2', '-/.5 B4/.5 D5/.5 E5/.5 G5/2', 'C5/1 E5/1 G5/1.5 A5/.5', 'F#5/3 -/1', 'D5/.5 F#5/.5 A5/1 F#5/2', 'G#5/1.5 E5/.5 D5/2', 'C6/.5 A5/.5 G5/.5 E5/.5 C5/2', 'F#5/3 -/1']],
  B: ['Cmaj7 Cm7 Bm7 E7 Am7 D7 Gmaj7 D7', ['E5/1 G5/1 B5/2', 'Eb5/1 G5/1 Bb5/2', 'A5/1 F#5/1 D5/2', 'B4/1 D5/1 G#5/2', 'C5/1 E5/1 A5/1 C6/1', 'C6/1.5 A5/.5 F#5/2', 'B5/3 D5/1', 'C5/2 -/2']],
  D: ['Em7 A7 Dmaj7 Gmaj7 Cmaj7 Bm7 Am7 D7', ['-/1 B4/1 E5/2', 'C#5/4', '-/1 A4/1 F#5/2', 'D5/4', '-/1 E5/1 B5/2', 'A5/4', 'G5/2 E5/2', 'F#5/2 C5/2']],
  C: ['Gmaj7 G7 Cmaj7 Cm7 Bm7 E7 Am7 D7', ['D6/.5 B5/.5 G5/.5 B5/.5 D5/2', 'F5/1.5 D5/.5 B5/2', 'E5/.5 G5/.5 B5/1 C6/2', 'Eb6/1.5 C6/.5 G5/2', 'D6/1 B5/1 F#5/2', 'E5/1.5 G#5/.5 B5/2', 'C6/.5 E5/.5 G5/1 A5/1 C6/1', 'D6/2 F#5/2']],
}, { lac: 1 });

export const RUNG_SAU_MUA = bai('rungmua', 'Rừng sau mưa', 66, {
  gam: 'D E F# G A B C#', dan: 'sao', dan2: 'hop', dan3: 'phim', tay: 'rong', tayB: 'du', tram: 'dai', quat: 'hop', len: 0,
  mo: ['-/4', '-/2 A5/2', '-/4', '-/1 F#5/1 D5/2'],
  ket: 'D5/4',
  A: ['Dmaj7 Gmaj7 Dmaj7 A Bm7 F#m7 Gmaj7 A', ['F#5/3 A5/1', 'B5/2 G5/2', 'A5/1 F#5/1 D5/2', 'E5/4', 'D5/2 F#5/2', 'C#5/1.5 E5/.5 A5/2', 'B4/1 D5/1 G5/1 F#5/1', 'E5/3 -/1']],
  B: ['Gmaj7 A F#m7 Bm7 Gmaj7 A Dmaj7 A', ['G5/1 B5/1 D6/2', 'C#6/2 E5/2', 'A5/1 C#6/1 E5/2', 'D6/2 B5/2', 'B5/1.5 A5/.5 G5/2', 'A5/2 C#6/2', 'D6/3 F#5/1', 'E5/4']],
  D: ['Em7 Bm7 Gmaj7 Dmaj7 Em7 Bm7 Gmaj7 A', ['G4/4', '-/2 B4/2', 'D5/4', '-/2 C#5/2', 'E5/2 B5/2', 'A5/4', '-/2 F#5/2', 'E5/4']],
  C: ['Dmaj7 A Bm7 Gmaj7 Dmaj7 A Gmaj7 A', ['A5/2 D6/2', 'C#6/3 A5/1', 'B5/1 D6/1 F#5/2', 'G5/2 B5/2', 'F#5/1 A5/1 D6/2', 'E5/1 A5/1 C#6/2', 'D6/2 B5/2', 'C#6/4']],
}, { mua: 1 });

export const CHUYEN_TAU = bai('chuyentau', 'Chuyến tàu', 84, {
  gam: 'C D Eb F G Ab Bb', dan: 'phim', dan2: 'sao', dan3: 'chuong', tay: 'roi', tayB: 'lech', tram: 'nhip', rai: 'thua', quat: 'phim', go: 'lofi', len: 0,
  mo: ['-/2 G4/2', 'C5/4', '-/2 Eb5/2', 'D5/4'],
  ket: 'C5/4',
  A: ['Cm7 Abmaj7 Eb Bb Cm7 Gm7 Abmaj7 Bb', ['G4/1 C5/1 Eb5/1.5 D5/.5', 'C5/3 G4/1', 'Bb4/1 Eb5/1 G5/2', 'F5/3 -/1', 'G4/1 C5/1 G5/2', 'F5/1.5 D5/.5 Bb4/2', 'C5/1 Eb5/1 Ab5/1 G5/1', 'F5/3 -/1']],
  B: ['Fm7 Bb Gm7 Cm7 Fm7 Bb Eb G7', ['Ab5/.5 Ab5/.5 F5/1 C5/2', 'Bb5/.5 Bb5/.5 F5/1 D5/2', 'G5/1 Bb5/1 D5/2', 'Eb5/3 G5/1', 'C6/1 Ab5/1 F5/2', 'D5/1 F5/1 Bb5/2', 'G5/1.5 F5/.5 Eb5/2', 'D5/2 B4/2']],
  D: ['Abmaj7 Gm7 Fm7 Eb Abmaj7 Gm7 Fm7 G7', ['C5/4', 'Bb4/4', '-/2 Ab4/2', 'G4/4', '-/2 G5/2', 'F5/4', 'Eb5/2 C5/2', 'D5/4']],
  C: ['Eb Bb Cm7 Abmaj7 Eb Bb Fm7 G7', ['Bb5/2 G5/1 Eb5/1', 'F5/1 Bb5/1 D6/2', 'C6/1.5 Bb5/.5 G5/2', 'Ab5/1 C6/1 Eb5/2', 'G5/1 Bb5/1 Eb5/2', 'D6/3 F5/1', 'C6/1 Ab5/1 F5/1 Ab5/1', 'G5/2 D5/2']],
});
