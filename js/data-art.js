/* ภาพวาดเอง (SVG, สร้างขึ้นสำหรับแอพนี้ ไม่มีลิขสิทธิ์ภายนอก) — ใช้กับคำที่ไม่มีไอคอนสำเร็จรูปที่ตรง */
(function () {
  const S = b => '<svg class="ei art" viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">' + b + '</svg>';
  const R = (x, y, w, h, f, rx) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"/>';
  const C = (x, y, r, f) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"/>';
  const P = (d, f, extra) => '<path d="' + d + '" fill="' + f + '" ' + (extra || '') + '/>';
  const shirt = (f, long, f2) => P(long ? 'M22 10 L30 8 Q32 14 34 8 L42 10 L58 40 L50 44 L44 32 L44 56 L20 56 L20 32 L14 44 L6 40 Z' : 'M20 12 L28 9 Q32 15 36 9 L44 12 L56 26 L48 32 L44 28 L44 54 L20 54 L20 28 L16 32 L8 26 Z', f) + (f2 || '');
  const bottle = (body, cap, label, tall) => R(18, 22, 28, 34, body, 7) + R(26, 14, 12, 8, cap, 2) + R(22, 32, 20, 16, label, 3);
  const A = {
    'bathroom/shampoo': S(R(20, 22, 24, 34, '#3b82f6', 6) + R(28, 16, 8, 6, '#1e40af') + R(26, 10, 14, 6, '#1e40af', 2) + R(38, 11, 11, 3, '#1e40af', 1.5) + R(24, 32, 16, 14, '#dbeafe', 3) + C(32, 39, 3.5, '#60a5fa')),
    'bathroom/conditioner': S(R(18, 22, 28, 34, '#ec4899', 8) + R(24, 10, 16, 12, '#9d174d', 3) + R(23, 31, 18, 16, '#fce7f3', 3) + C(32, 39, 3.5, '#f472b6')),
    'bathroom/toothpaste': S('<g transform="rotate(-30 32 32)">' + R(6, 25, 6, 14, '#94a3b8', 1) + R(10, 23, 34, 18, '#f8fafc', 3) + R(10, 28, 34, 8, '#38bdf8') + R(44, 27, 10, 10, '#ef4444', 2) + P('M54 32 q5 -5 8 0 q-3 5 -8 0z', '#7dd3fc') + '</g>'),
    'bathroom/towel': S(R(8, 40, 48, 12, '#3b82f6', 3) + R(10, 28, 44, 12, '#60a5fa', 3) + R(12, 16, 40, 12, '#93c5fd', 3) + R(40, 40, 5, 12, '#1d4ed8') + R(42, 28, 5, 12, '#2563eb') + R(40, 16, 5, 12, '#3b82f6')),
    'hotel/towel': S(R(8, 40, 48, 12, '#3b82f6', 3) + R(10, 28, 44, 12, '#60a5fa', 3) + R(12, 16, 40, 12, '#93c5fd', 3) + R(40, 40, 5, 12, '#1d4ed8') + R(42, 28, 5, 12, '#2563eb') + R(40, 16, 5, 12, '#3b82f6')),
    'bathroom/bath mat': S(R(4, 24, 4, 16, '#a7f3d0') + R(56, 24, 4, 16, '#a7f3d0') + R(8, 22, 48, 20, '#34d399', 5) + R(14, 27, 36, 10, '#a7f3d0', 3)),
    'bathroom/tissue': S(R(10, 34, 44, 22, '#60a5fa', 3) + P('M24 34 Q26 12 33 17 Q38 6 42 34 Z', '#ffffff', 'stroke="#cbd5e1" stroke-width="1.5"') + R(20, 32, 24, 4, '#1e3a8a', 2)),
    'bathroom/water heater': S(R(18, 6, 28, 48, '#e5e7eb', 8) + R(18, 34, 28, 3, '#94a3b8') + C(32, 20, 6, '#38bdf8') + R(24, 54, 5, 7, '#f97316') + R(35, 54, 5, 7, '#3b82f6')),
    'bathroom/drain': S(C(32, 32, 24, '#94a3b8') + C(32, 32, 18, '#cbd5e1') + [[32, 32], [32, 22], [32, 42], [22, 32], [42, 32], [25, 25], [39, 25], [25, 39], [39, 39]].map(p => C(p[0], p[1], 2.8, '#475569')).join('')),
    'bedroom/mattress': S((() => {
      const ly = x => 28 + (x - 3) * 14 / 27, ry = x => 42 - (x - 30) * 18 / 31; let s = '';
      s += P('M3 28 L34 12 L61 24 L30 42Z', '#e0f2fe') + P('M3 28 L30 42 L30 56 L3 42Z', '#ffffff') + P('M30 42 L61 24 L61 38 L30 56Z', '#e2e8f0');
      for (let x = 3; x < 30; x += 6.75) { const x2 = Math.min(x + 3.4, 30); s += P('M' + x + ' ' + ly(x) + ' L' + x2 + ' ' + ly(x2) + ' L' + x2 + ' ' + (ly(x2) + 14) + ' L' + x + ' ' + (ly(x) + 14) + 'Z', '#2563eb'); }
      for (let x = 30; x < 61; x += 7.75) { const x2 = Math.min(x + 3.9, 61); s += P('M' + x + ' ' + ry(x) + ' L' + x2 + ' ' + ry(x2) + ' L' + x2 + ' ' + (ry(x2) + 14) + ' L' + x + ' ' + (ry(x) + 14) + 'Z', '#1d4ed8'); }
      s += P('M3 28 L30 42 L61 24', 'none', 'stroke="#93c5fd" stroke-width="2" stroke-linejoin="round"');
      s += P('M12 26 Q18 14 32 17 Q40 22 30 30 Q20 33 12 26Z', '#fde68a', 'stroke="#b45309" stroke-width="1.4"') + P('M17 25 Q24 20 30 22', 'none', 'stroke="#cbd5e1" stroke-width="1.2"');
      return s;
    })()),
    'bedroom/bed sheet': S(R(6, 30, 52, 20, '#a5b4fc', 4) + R(6, 30, 52, 7, '#e0e7ff', 3) + R(6, 50, 5, 6, '#78716c') + R(53, 50, 5, 6, '#78716c')),
    'bedroom/comforter': S(R(6, 20, 52, 30, '#fbbf24', 9) + [22, 32, 42].map(x => R(x, 22, 1.5, 26, '#fef3c7')).join('') + [30, 40].map(y => R(8, y, 48, 1.5, '#fef3c7')).join('')),
    'bedroom/nightstand': S(R(12, 14, 40, 6, '#854d0e', 2) + R(14, 20, 36, 34, '#a16207') + R(18, 24, 28, 12, '#ca8a04') + R(18, 39, 28, 12, '#ca8a04') + C(32, 30, 2, '#fef3c7') + C(32, 45, 2, '#fef3c7')),
    'bedroom/drawer': S(R(10, 10, 44, 46, '#a16207', 3) + [14, 26, 38].map(y => R(14, y, 36, 10, '#ca8a04', 2) + C(32, y + 5, 2, '#fef3c7')).join('')),
    'bedroom/pajamas': S(shirt('#818cf8', true, [26, 36, 46].map(y => R(20, y, 24, 3, '#e0e7ff')).join('') + C(32, 20, 1.8, '#312e81') + C(32, 30, 1.8, '#312e81'))),
    'living/vase': S(P('M26 20 h12 q-2 8 4 16 q6 12 -4 20 h-12 q-10 -8 -4 -20 q6 -8 4 -16z', '#38bdf8') + R(31, 6, 2, 14, '#16a34a') + C(32, 8, 5, '#f43f5e') + P('M33 14 q8 -2 10 -8 q-8 0 -10 8z', '#22c55e')),
    'living/cushion': S(R(8, 12, 48, 40, '#f472b6', 12) + C(32, 32, 3, '#9d174d') + P('M32 32 L12 16 M32 32 L52 16 M32 32 L12 48 M32 32 L52 48', 'none', 'stroke="#db2777" stroke-width="1.5"')),
    'living/shelf': S(R(6, 14, 52, 4, '#a16207') + R(6, 34, 52, 4, '#a16207') + R(6, 54, 52, 4, '#a16207') + R(10, 4, 6, 10, '#ef4444') + R(17, 6, 5, 8, '#3b82f6') + R(24, 3, 6, 11, '#22c55e') + R(14, 24, 10, 10, '#f59e0b') + R(38, 20, 14, 14, '#8b5cf6')),
    'kitchen/oven': S(R(6, 10, 52, 46, '#9ca3af', 5) + [17, 27, 37, 47].map(x => C(x, 18, 3, '#374151')).join('') + R(12, 26, 40, 24, '#1f2937', 3) + R(16, 29, 32, 3, '#9ca3af', 1.5)),
    'kitchen/freezer': S(R(14, 6, 36, 52, '#bfdbfe', 5) + R(14, 22, 36, 2, '#60a5fa') + R(43, 11, 3, 8, '#64748b') + R(43, 28, 3, 16, '#64748b')),
    'kitchen/cutting board': S(R(6, 18, 40, 28, '#d6a15b', 5) + R(44, 27, 14, 10, '#d6a15b', 5) + C(52, 32, 2.5, '#ffffff') + R(12, 26, 28, 2, '#b98340') + R(12, 34, 20, 2, '#b98340')),
    'kitchen/apron': S(P('M24 6 h16 l-2 14 l10 4 v32 h-32 v-32 l10 -4z', '#f87171') + R(23, 36, 18, 11, '#fca5a5', 2) + P('M24 6 Q32 16 40 6', 'none', 'stroke="#b91c1c" stroke-width="2"')),
    'kitchen/dish soap': S(R(20, 24, 24, 32, '#fbbf24', 6) + R(28, 16, 8, 8, '#16a34a') + R(30, 10, 14, 5, '#16a34a', 2) + C(32, 40, 6, '#fef3c7') + C(48, 22, 3, '#bae6fd') + C(52, 30, 2, '#bae6fd')),
    'cleaning/dustpan': S(P('M6 44 L50 34 L58 40 L58 50 L6 50Z', '#60a5fa') + R(46, 8, 5, 28, '#a16207', 2)),
    'cleaning/mop': S(R(30, 4, 4, 36, '#a16207', 2) + R(16, 38, 32, 8, '#94a3b8', 3) + [18, 24, 30, 36, 42].map(x => R(x, 46, 4, 14, '#e2e8f0', 2)).join('')),
    'cleaning/detergent': S(R(14, 22, 32, 34, '#38bdf8', 7) + R(20, 12, 16, 10, '#f97316', 2) + P('M46 26 q10 0 10 10 q0 10 -10 10', 'none', 'stroke="#0284c7" stroke-width="4"') + R(20, 32, 20, 14, '#ffffff', 3) + C(30, 39, 4, '#7dd3fc')),
    'cleaning/trash bag': S(P('M18 22 Q32 12 46 22 L52 54 Q32 62 12 54 Z', '#64748b') + R(27, 10, 10, 8, '#475569', 2) + P('M24 28 Q30 44 26 52', 'none', 'stroke="#94a3b8" stroke-width="2"')),
    'cleaning/duster': S(R(30, 30, 4, 30, '#a16207', 2) + [[32, 12, 8, 18, 0], [22, 16, 7, 16, -30], [42, 16, 7, 16, 30], [14, 24, 6, 13, -55], [50, 24, 6, 13, 55]].map(e => '<ellipse cx="' + e[0] + '" cy="' + e[1] + '" rx="' + e[2] + '" ry="' + e[3] + '" fill="#f59e0b" transform="rotate(' + e[4] + ' ' + e[0] + ' ' + e[1] + ')"/>').join('')),
    'clothes/sweater': S(shirt('#fb923c', true, R(20, 50, 24, 6, '#c2410c', 1) + R(8, 38, 8, 6, '#c2410c') + R(48, 38, 8, 6, '#c2410c') + P('M26 9 Q32 18 38 9', 'none', 'stroke="#c2410c" stroke-width="3"'))),
    'clothes/suit': S(shirt('#334155', true, P('M28 9 L32 26 L36 9Z', '#f8fafc') + P('M32 14 l3 6 -3 22 -3 -22z', '#ef4444') + C(32, 44, 1.8, '#e2e8f0'))),
    'clothes/raincoat': S(shirt('#facc15', true, P('M22 10 Q32 -2 42 10 L36 20 L28 20Z', '#eab308') + R(31, 20, 2, 34, '#a16207') + C(32, 30, 1.8, '#a16207') + C(32, 40, 1.8, '#a16207')))
  };
  const bedBase = R(4, 14, 7, 42, '#78350f', 2) + R(4, 44, 56, 6, '#92400e', 2) + R(54, 44, 6, 12, '#78350f', 2);
  const B = {
    /* ที่นอน: แท่งหนาสามมิติ มีกระดุมเย็บบนผิว */
    'bedroom/mattress': S((() => {
      const ly = x => 28 + (x - 3) * 14 / 27, ry = x => 42 - (x - 30) * 18 / 31; let s = '';
      s += P('M3 28 L34 12 L61 24 L30 42Z', '#e0f2fe') + P('M3 28 L30 42 L30 56 L3 42Z', '#ffffff') + P('M30 42 L61 24 L61 38 L30 56Z', '#e2e8f0');
      for (let x = 3; x < 30; x += 6.75) { const x2 = Math.min(x + 3.4, 30); s += P('M' + x + ' ' + ly(x) + ' L' + x2 + ' ' + ly(x2) + ' L' + x2 + ' ' + (ly(x2) + 14) + ' L' + x + ' ' + (ly(x) + 14) + 'Z', '#2563eb'); }
      for (let x = 30; x < 61; x += 7.75) { const x2 = Math.min(x + 3.9, 61); s += P('M' + x + ' ' + ry(x) + ' L' + x2 + ' ' + ry(x2) + ' L' + x2 + ' ' + (ry(x2) + 14) + ' L' + x + ' ' + (ry(x) + 14) + 'Z', '#1d4ed8'); }
      s += P('M3 28 L30 42 L61 24', 'none', 'stroke="#93c5fd" stroke-width="2" stroke-linejoin="round"');
      s += P('M12 26 Q18 14 32 17 Q40 22 30 30 Q20 33 12 26Z', '#fde68a', 'stroke="#b45309" stroke-width="1.4"') + P('M17 25 Q24 20 30 22', 'none', 'stroke="#cbd5e1" stroke-width="1.2"');
      return s;
    })()),
    /* ผ้าปูที่นอน: เตียงคลุมผ้าสีพับขอบ + หมอน */
    'bedroom/bed sheet': S(bedBase + R(10, 32, 46, 12, '#a5b4fc', 3) + R(10, 32, 46, 5, '#e0e7ff', 2) + R(12, 24, 16, 9, '#ffffff', 4) + P('M10 44 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0', '#a5b4fc')),
    /* ผ้านวม: เตียงคลุมผ้านวมหนาลายตาราง */
    'bedroom/comforter': S(bedBase + R(10, 26, 48, 20, '#fbbf24', 8) + [24, 36, 48].map(x => R(x, 28, 1.5, 16, '#fef3c7')).join('') + R(12, 35, 44, 1.5, '#fef3c7') + R(12, 18, 16, 9, '#ffffff', 4)),
    /* พรมเช็ดเท้า: พรมมีรอยเท้า */
    'bathroom/bath mat': S(P('M14 20 L60 20 L52 48 L6 48Z', '#34d399') + P('M18 24 L56 24 L49 44 L11 44Z', '#6ee7b7') + '<ellipse cx="28" cy="34" rx="4" ry="7" fill="#ecfdf5"/><ellipse cx="40" cy="34" rx="4" ry="7" fill="#ecfdf5"/>' + [10, 18, 26, 34, 42, 50].map(x => R(x, 48, 2, 5, '#34d399', 1)).join('')),
    'bathroom/tissue': S(R(8, 34, 48, 22, '#60a5fa', 4) + R(14, 40, 36, 10, '#93c5fd', 3) + P('M22 34 Q18 12 30 16 Q36 4 44 14 Q50 22 42 34Z', '#ffffff', 'stroke="#94a3b8" stroke-width="1.5"') + R(20, 32, 24, 4, '#1e3a8a', 2)),
    /* ยาสีฟัน: หลอด + แปรงมียาสีฟันบีบอยู่ */
    'bathroom/toothpaste': S(R(3, 7, 7, 14, '#94a3b8', 1.5) + R(8, 5, 36, 18, '#f1f5f9', 4) + R(8, 10, 36, 8, '#0ea5e9') + R(44, 9, 11, 10, '#ef4444', 2) + R(6, 46, 36, 6, '#ec4899', 3) + R(42, 43, 16, 12, '#f9a8d4', 4) + R(44, 37, 12, 7, '#0284c7', 2) + P('M44 38 q4 -6 8 -2 q4 -5 4 2 q-8 4 -12 0z', '#ffffff', 'stroke="#38bdf8" stroke-width="1.5"') + P('M49 29 q0 5 2 8', 'none', 'stroke="#38bdf8" stroke-width="2"')),
    'cleaning/mop': S(R(30, 2, 4, 32, '#a16207', 2) + P('M10 34 h44 l-5 24 h-34z', '#3b82f6') + R(10, 32, 44, 4, '#1d4ed8', 2) + R(18, 26, 28, 8, '#94a3b8', 3) + [20, 26, 32, 38].map(x => R(x, 34, 3, 12, '#e2e8f0', 1.5)).join('')),
    'cleaning/dustpan': S(P('M4 46 L46 32 L60 40 L60 52 L4 52Z', '#3b82f6') + P('M4 46 L46 32 L50 35 L8 49Z', '#93c5fd') + R(44, 6, 5, 28, '#a16207', 2) + [[14, 42], [20, 39], [26, 43], [32, 40]].map(p => C(p[0], p[1], 2.2, '#a8a29e')).join('')),
    'kitchen/cutting board': S(R(4, 16, 42, 32, '#d6a15b', 5) + R(44, 26, 16, 12, '#d6a15b', 6) + C(53, 32, 2.5, '#ffffff') + [[16, 32], [24, 32], [32, 32]].map(p => C(p[0], p[1], 5, '#fb923c') + C(p[0], p[1], 2, '#fdba74')).join('') + R(10, 42, 30, 2, '#b98340')),
    'bedroom/pajamas': S('<g transform="translate(5 0) scale(.78)">' + shirt('#818cf8', true, [26, 36, 46].map(y => R(20, y, 24, 3, '#e0e7ff')).join('') + C(32, 20, 1.8, '#312e81') + C(32, 30, 1.8, '#312e81')) + '</g>' + P('M18 40 h28 l3 20 h-11 l-6 -13 l-6 13 h-11z', '#6366f1') + R(18, 40, 28, 3, '#e0e7ff')),
    'cleaning/trash bag': S(P('M22 14 L42 14 L38 22 Q58 30 54 52 Q32 62 10 52 Q6 30 26 22Z', '#475569') + R(26, 8, 12, 7, '#334155', 3) + P('M20 36 Q22 48 30 54', 'none', 'stroke="#94a3b8" stroke-width="2.5"') + C(14, 22, 0, '#000')),
    'living/cushion': S(R(6, 10, 52, 44, '#f472b6', 14) + P('M32 32 L10 14 M32 32 L54 14 M32 32 L10 50 M32 32 L54 50', 'none', 'stroke="#db2777" stroke-width="2"') + C(32, 32, 4, '#9d174d') + [[8, 8], [56, 8], [8, 56], [56, 56]].map(p => C(p[0], p[1], 3, '#be185d')).join(''))
  };
  B['bedroom/pillow'] = S(P('M6 22 Q6 12 16 14 Q32 18 48 14 Q58 12 58 22 L58 44 Q58 54 48 52 Q32 48 16 52 Q6 54 6 44Z', '#f1f5f9', 'stroke="#94a3b8" stroke-width="2"') + P('M14 24 Q32 30 50 24', 'none', 'stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"') + P('M16 40 Q32 34 48 40', 'none', 'stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"'));
  B['bedroom/blanket'] = S(R(6, 38, 52, 14, '#ef4444', 5) + R(8, 24, 48, 14, '#f87171', 5) + R(10, 10, 44, 14, '#fca5a5', 5) + [18, 30, 42].map(x => R(x, 10, 2, 42, '#fee2e2')).join('') + [17, 31, 45].map(y => R(6, y, 52, 2, '#fee2e2')).join(''));
  Object.keys(B).forEach(k => { A[k] = B[k]; });
  const I = window.EG_ICONS = window.EG_ICONS || {};
  Object.keys(A).forEach(k => { I[k] = A[k]; });
})();
