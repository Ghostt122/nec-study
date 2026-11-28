/* Calculation trainer: random problems built from 2026 NEC tables (each table checked against the book page image). */
(() => {
const R = (a, b, step = 1) => a + step * Math.floor(Math.random() * (Math.floor((b - a) / step) + 1));
const pick = a => a[Math.random() * a.length | 0];
const fmt = (n, d = 2) => (Math.round(n * 10 ** d) / 10 ** d).toLocaleString('en-US');
const SQ3 = 1.732;

/* Table 240.6(A) standard ampere ratings */
const STD = [10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175, 200, 225, 250, 300, 350, 400, 450, 500, 600, 700, 800, 1000, 1200, 1600, 2000, 2500, 3000, 4000, 5000, 6000];
const up = a => STD.find(s => s >= a - 1e-9);           // next standard size at or above
const down = a => STD.filter(s => s <= a + 1e-9).pop(); // largest standard size not over
/* Table 310.16 copper [60°C, 75°C, 90°C] */
const SIZES = ['14', '12', '10', '8', '6', '4', '3', '2', '1', '1/0', '2/0', '3/0', '4/0', '250', '300', '350', '400', '500'];
const AMP = { 14: [15, 20, 25], 12: [20, 25, 30], 10: [30, 35, 40], 8: [40, 50, 55], 6: [55, 65, 75], 4: [70, 85, 95], 3: [85, 100, 115], 2: [95, 115, 130],
  1: [110, 130, 145], '1/0': [125, 150, 170], '2/0': [145, 175, 195], '3/0': [165, 200, 225], '4/0': [195, 230, 260],
  250: [215, 255, 290], 300: [240, 285, 320], 350: [260, 310, 350], 400: [280, 335, 380], 500: [320, 380, 430] };
/* Table 310.15(B)(1)(1) ambient correction, based on 30°C: [max °C of range, 60°C, 75°C, 90°C] */
const CORR = [[35, 0.91, 0.94, 0.96], [40, 0.82, 0.88, 0.91], [45, 0.71, 0.82, 0.87], [50, 0.58, 0.75, 0.82], [55, 0.41, 0.67, 0.76]];
const corr = t => CORR.find(r => t <= r[0]);
/* Table 310.15(C)(1) adjustment for more than 3 current-carrying conductors */
const adj = n => n <= 3 ? 1 : n <= 6 ? 0.8 : n <= 9 ? 0.7 : n <= 20 ? 0.5 : n <= 30 ? 0.45 : n <= 40 ? 0.4 : 0.35;
/* Ch 9 Table 5 THHN/THWN-2 area, in² */
const THHN = { 14: 0.0097, 12: 0.0133, 10: 0.0211, 8: 0.0366, 6: 0.0507, 4: 0.0824, 3: 0.0973, 2: 0.1158, 1: 0.1562, '1/0': 0.1855, '2/0': 0.2223, '3/0': 0.2679, '4/0': 0.3237 };
/* Ch 9 Table 4 EMT, 40% fill area in² */
const EMT40 = [['½', 0.122], ['¾', 0.213], ['1', 0.346], ['1¼', 0.598], ['1½', 0.814], ['2', 1.342], ['2½', 2.343], ['3', 3.538], ['3½', 4.618], ['4', 5.901]];
/* Ch 9 Table 8 dc resistance, uncoated copper, stranded, ohm/kFT at 75°C */
const RES = { 14: 3.14, 12: 1.98, 10: 1.24, 8: 0.778, 6: 0.491, 4: 0.308, 3: 0.245, 2: 0.194, 1: 0.154, '1/0': 0.122, '2/0': 0.0967, '3/0': 0.0766, '4/0': 0.0608 };
/* Table 430.250 three-phase FLC (induction) and Table 430.248 single-phase FLC */
const HP3 = ['1', '1½', '2', '3', '5', '7½', '10', '15', '20', '25', '30', '40', '50', '60', '75', '100'];
const FLC3 = { 208: [4.6, 6.6, 7.5, 10.6, 16.7, 24.2, 30.8, 46.2, 59.4, 74.8, 88, 114, 143, 169, 211, 273],
  230: [4.2, 6.0, 6.8, 9.6, 15.2, 22, 28, 42, 54, 68, 80, 104, 130, 154, 192, 248],
  460: [2.1, 3.0, 3.4, 4.8, 7.6, 11, 14, 21, 27, 34, 40, 52, 65, 77, 96, 124] };
const HP1 = ['½', '¾', '1', '1½', '2', '3', '5', '7½', '10'];
const FLC1 = { 115: [9.8, 13.8, 16, 20, 24, 34, 56, 80, 100], 230: [4.9, 6.9, 8.0, 10, 12, 17, 28, 40, 50] };
/* Table 250.122 copper EGC by OCPD rating; Table 250.66 copper GEC by largest copper service conductor */
const EGC = [[15, '14'], [20, '12'], [60, '10'], [100, '8'], [200, '6'], [300, '4'], [400, '3'], [500, '2'], [600, '1'], [800, '1/0'], [1000, '2/0'], [1200, '3/0']];
const GEC = s => { const i = SIZES.indexOf(s); return i <= SIZES.indexOf('2') ? '8' : i <= SIZES.indexOf('1/0') ? '6' : i <= SIZES.indexOf('3/0') ? '4' : i <= SIZES.indexOf('350') ? '2' : '1/0'; };
/* Table 314.16(B)(4) volume per conductor, in³ */
const VOLC = { 14: 2, 12: 2.25, 10: 2.5 };
/* Table 120.45 dwelling lighting demand */
const dwellDemand = va => Math.min(va, 3000) + Math.max(0, Math.min(va, 120000) - 3000) * 0.35 + Math.max(0, va - 120000) * 0.25;
/* Table 120.130(A) RV sites, Table 120.120 shore power receptacles, Table 120.141 mobile homes: [max count, %] */
const RVDF = [[1, 100], [2, 90], [3, 80], [4, 75], [5, 65], [6, 60], [9, 55], [12, 50], [15, 48], [18, 47], [21, 45], [24, 43], [35, 42], [1e9, 41]];
const MARDF = [[4, 100], [8, 90], [14, 80], [30, 70], [40, 60], [50, 50], [70, 40], [1e9, 30]];
const MHDF = [[1, 100], [2, 55], [3, 44], [4, 39], [5, 33], [6, 29], [9, 28], [12, 27], [15, 26], [21, 25], [40, 24], [60, 23], [1e9, 22]];
const df = (t, n) => t.find(r => n <= r[0])[1];
/* offset table used on hand benders (trade practice) */
const BENDT = [[10, 6, 1 / 16], [22.5, 2.6, 3 / 16], [30, 2, 1 / 4], [45, 1.4, 3 / 8]];
const inch = x => { let w = Math.floor(x + 1e-9), n = Math.round((x - w) * 16); if (n === 16) { w++; n = 0; } let d = 16; while (n && n % 2 === 0) { n /= 2; d /= 2; } return `${w}${n ? ` ${n}/${d}` : ''}"`; };

/* build 4 unique choices: correct first */
function choices(right, wrongs, alt) {
  const out = [right];
  const ok = w => w != null && !/undefined|NaN/.test(w) && !out.includes(w);
  for (const w of wrongs) if (ok(w)) out.push(w);
  for (let k = 1; out.length < 4 && k < 50; k++) { const w = alt(k); if (ok(w)) out.push(w); }
  return out.slice(0, 4);
}
const nearSizes = (s, list = SIZES) => { const i = list.indexOf(s); return [list[i + 1], list[i - 1], list[i + 2], list[i - 2]].filter(Boolean); };
const awg = s => /\//.test(s) || +s < 100 ? `${s} AWG` : `${s} kcmil`;
const P = (q, right, wrongs, alt, steps, r) => ({ q, c: choices(right, wrongs, alt), steps, w: steps.join(' '), r, gen: true });

const G = {};
const gen = (id, cat, title, fn) => { G[id] = { id, cat, title, fn }; };

/* ---- theory ---- */
gen('ohm1', 'theory', 'Single-phase current (I = P ÷ E)', () => {
  const E = pick([120, 240]), W = R(6, 48) * 100, I = W / E;
  return P(`A ${W.toLocaleString()} W resistive heater is connected to ${E} V, single-phase. How much current does it draw?`,
    `${fmt(I)} A`, [`${fmt(W / (E * SQ3))} A`, `${fmt(I * 1.25)} A`, `${fmt(W / (E / 2))} A`], k => `${fmt(I + k * 2.5)} A`,
    [`Power formula: I = P ÷ E.`, `I = ${W.toLocaleString()} ÷ ${E} = <b>${fmt(I)} A</b>.`, `Single-phase, so no √3 (1.732).`]);
});
gen('ohm3', 'theory', 'Three-phase current (I = VA ÷ (E × 1.732))', () => {
  const E = pick([208, 240, 480]), kva = pick([15, 22.5, 30, 45, 50, 60, 75]), I = kva * 1000 / (E * SQ3);
  return P(`A ${kva} kVA balanced three-phase load is supplied at ${E} V. What is the line current?`,
    `${fmt(I, 1)} A`, [`${fmt(kva * 1000 / E, 1)} A`, `${fmt(kva * 1000 * SQ3 / E, 1)} A`, `${fmt(kva * 1000 / (E * 3), 1)} A`], k => `${fmt(I + k * 3, 1)} A`,
    [`Three-phase: I = VA ÷ (E × 1.732).`, `${kva} kVA = ${fmt(kva * 1000, 0)} VA.`, `I = ${fmt(kva * 1000, 0)} ÷ (${E} × 1.732) = ${fmt(kva * 1000, 0)} ÷ ${fmt(E * SQ3, 1)} = <b>${fmt(I, 1)} A</b>.`]);
});
gen('ohmR', 'theory', 'Ohm\'s law and power (E = I × R, P = I²R)', () => {
  if (Math.random() < 0.5) {
    const I = R(2, 20), Rr = R(2, 30), E = I * Rr;
    return P(`A ${Rr} Ω resistor carries ${I} A. What is the voltage across it?`, `${E} V`, [`${fmt(Rr / I)} V`, `${fmt(I / Rr)} V`, `${I * I * Rr} V`], k => `${E + k * 5} V`,
      [`Ohm's law: E = I × R.`, `E = ${I} × ${Rr} = <b>${E} V</b>.`]);
  }
  const I = R(2, 15), Rr = R(2, 20), W = I * I * Rr;
  return P(`${I} A flows through a ${Rr} Ω heating element. How many watts does it use?`, `${W} W`, [`${I * Rr} W`, `${fmt(I / Rr * 100)} W`, `${2 * I * Rr} W`], k => `${W + k * 10} W`,
    [`Power: P = I² × R.`, `P = ${I}² × ${Rr} = ${I * I} × ${Rr} = <b>${W} W</b>.`]);
});

/* ---- services, transformers, grounding ---- */
gen('xfmr', 'services', 'Transformer secondary current', () => {
  const kva = pick([30, 45, 75, 112.5, 150, 225, 300]), E = pick([208, 480]), I = kva * 1000 / (E * SQ3);
  return P(`A ${kva} kVA three-phase transformer has a ${E}Y/${E === 208 ? 120 : 277} V secondary. What is its full-load secondary current?`,
    `${fmt(I, 0)} A`, [`${fmt(kva * 1000 / E, 0)} A`, `${fmt(I * 1.25, 0)} A`, `${fmt(kva * 1000 / (E * 3), 0)} A`], k => `${fmt(I + k * 10, 0)} A`,
    [`I = VA ÷ (E × 1.732).`, `${kva} kVA = ${fmt(kva * 1000, 0)} VA.`, `${fmt(kva * 1000, 0)} ÷ (${E} × 1.732) = <b>${fmt(I, 0)} A</b>.`]);
});
gen('gec', 'services', 'Grounding electrode conductor (Table 250.66)', () => {
  const s = pick(['4', '2', '1', '1/0', '2/0', '3/0', '4/0', '250', '350', '500']), g = GEC(s);
  return P(`The largest ungrounded service-entrance conductor is ${awg(s)} copper. What is the minimum copper grounding electrode conductor?`,
    awg(g), nearSizes(g, ['8', '6', '4', '2', '1/0', '2/0', '3/0']).map(awg), k => awg(['8', '6', '4', '2', '1/0', '2/0', '3/0'][k % 7]),
    [`Go to [[Table 250.66]], copper column.`, `${awg(s)} falls in the row that gives <b>${awg(g)}</b> copper.`, `(Not the EGC table: 250.66 is sized by the service conductors, 250.122 by the breaker.)`], 'Table 250.66');
});
gen('dwell', 'services', 'Dwelling general lighting demand (Table 120.45)', () => {
  const ft = R(12, 40) * 100, light = ft * 2, sa = 3000, lau = 1500, tot = light + sa + lau, d = dwellDemand(tot);
  return P(`A ${ft.toLocaleString()} ft² house has 2 small-appliance circuits and 1 laundry circuit. Using the standard method, what is the demand load for general lighting, small-appliance, and laundry?`,
    `${fmt(d, 0)} VA`, [`${fmt(tot, 0)} VA`, `${fmt(dwellDemand(ft * 3 + sa + lau), 0)} VA`, `${fmt(tot * 0.35, 0)} VA`], k => `${fmt(d + k * 175, 0)} VA`,
    [`General lighting: ${ft.toLocaleString()} ft² × 2 VA ([[120.41]]) = ${fmt(light, 0)} VA.`, `Small appliance 2 × 1500 + laundry 1500 ([[120.52]]) = 4500 VA.`, `Total ${fmt(tot, 0)} VA.`,
      `[[Table 120.45]]: first 3000 at 100% = 3000; the remaining ${fmt(tot - 3000, 0)} at 35% = ${fmt((tot - 3000) * 0.35, 0)}.`, `Demand = <b>${fmt(d, 0)} VA</b>.`], 'Table 120.45');
});

/* ---- feeders ---- */
gen('feedocpd', 'feeders', 'Feeder OCPD with continuous load', () => {
  const c = R(20, 160, 5), n = R(10, 120, 5), need = n + 1.25 * c, s = up(need);
  return P(`A feeder supplies ${c} A of continuous load and ${n} A of noncontinuous load. What is the minimum standard-size OCPD?`,
    `${s} A`, [`${up(c + n)} A`, `${up(1.25 * (c + n))} A`, `${STD[STD.indexOf(s) - 1]} A`], k => `${STD[(STD.indexOf(s) + k) % STD.length]} A`,
    [`[[215.5]]: noncontinuous + 125% of continuous.`, `${n} + (1.25 × ${c}) = ${n} + ${fmt(1.25 * c)} = ${fmt(need)} A.`, `Next standard size from [[Table 240.6(A)]]: <b>${s} A</b>.`], '215.5');
});
gen('motorfeed', 'feeders', 'Feeder for several motors (430.24)', () => {
  const E = 460, idx = [R(4, 9), R(6, 11), R(8, 13)].sort((a, b) => a - b), f = idx.map(i => FLC3[E][i]), big = f[2], rest = f[0] + f[1], amp = 1.25 * big + rest;
  return P(`A feeder supplies three 460 V, three-phase induction motors: ${idx.map(i => HP3[i] + ' hp').join(', ')}. What is the minimum feeder conductor ampacity?`,
    `${fmt(amp)} A`, [`${fmt(1.25 * (big + rest))} A`, `${fmt(big + rest)} A`, `${fmt(1.25 * f[0] + f[1] + big)} A`], k => `${fmt(amp + k * 2)} A`,
    [`FLC from [[Table 430.250]] at 460 V: ${idx.map((i, k) => `${HP3[i]} hp = ${f[k]} A`).join(', ')}.`, `[[430.24]]: 125% of the largest + 100% of the rest.`,
      `(1.25 × ${big}) + ${f[0]} + ${f[1]} = ${fmt(1.25 * big)} + ${fmt(rest)} = <b>${fmt(amp)} A</b>.`], '430.24');
});
gen('feedcond', 'feeders', 'Conductor size for a continuous load (75°C terminals)', () => {
  const c = R(30, 240, 5), need = 1.25 * c, i = SIZES.findIndex(s => AMP[s][1] >= need), s = SIZES[i];
  const s60 = SIZES.find(x => AMP[x][0] >= need), s90 = SIZES.find(x => AMP[x][2] >= need), sNo = SIZES.find(x => AMP[x][1] >= c);
  return P(`A feeder supplies a ${c} A continuous load. Terminals are rated 75°C. What is the minimum size THHN copper conductor?`,
    awg(s), [awg(s90), awg(sNo), awg(s60)], k => awg(SIZES[(i + k) % SIZES.length]),
    [`Continuous load: 125% ([[215.4(A)]]). ${c} × 1.25 = ${fmt(need)} A.`, `Terminals are 75°C, so use the 75°C column of [[Table 310.16]] even though THHN is a 90°C wire ([[110.14(C)]]).`,
      `Smallest 75°C copper ampacity ≥ ${fmt(need)} A: <b>${awg(s)}</b> (${AMP[s][1]} A).`], 'Table 310.16');
});

gen('motorfeedocpd', 'feeders', 'Motor feeder breaker (430.62)', () => {
  const E = 460, idx = [R(4, 9), R(6, 11), R(8, 13)].sort((a, b) => a - b), f = idx.map(i => FLC3[E][i]), big = up(2.5 * f[2]), tot = big + f[0] + f[1], s = down(tot);
  return P(`A feeder supplies three 460 V, three-phase squirrel-cage motors protected by inverse time breakers: ${idx.map(i => HP3[i] + ' hp').join(', ')}. What is the maximum standard-size feeder breaker?`,
    `${s} A`, [`${up(tot)} A`, `${down(1.25 * f[2] + f[0] + f[1])} A`, `${down(2.5 * (f[0] + f[1] + f[2]))} A`], k => `${STD[(STD.indexOf(s) + k) % STD.length]} A`,
    [`FLC ([[Table 430.250]]): ${idx.map((i, k) => `${HP3[i]} hp = ${f[k]} A`).join(', ')}.`, `Largest branch breaker: ${f[2]} × 250% = ${fmt(2.5 * f[2])} A → next standard ${big} A ([[430.52(C)(1)]]).`,
      `[[430.62(A)]]: ${big} + ${f[0]} + ${f[1]} = ${fmt(tot)} A.`, `Standard size that does <b>not exceed</b> it: <b>${s} A</b> (same method as Annex D Example D8).`], '430.62(A)');
});
/* ---- branch circuits and conductors ---- */
gen('derate', 'branch', 'Ampacity with correction and adjustment', () => {
  const s = pick(['12', '10', '8', '6', '4', '3', '2', '1', '1/0']), n = pick([4, 5, 6, 7, 8, 9, 12]), t = R(31, 50), cr = corr(t), base = AMP[s][2], a = adj(n), res = base * cr[3] * a;
  return P(`${n} current-carrying ${awg(s)} THHN copper conductors are in one raceway in a ${t}°C ambient. What is each conductor's allowable ampacity (90°C column)?`,
    `${fmt(res)} A`, [`${fmt(base * a)} A`, `${fmt(base * cr[3])} A`, `${fmt(AMP[s][1] * cr[2] * a)} A`], k => `${fmt(res + k * 1.5)} A`,
    [`[[Table 310.16]] 90°C column: ${awg(s)} = ${base} A.`, `Ambient ${t}°C → [[Table 310.15(B)(1)(1)]] 90°C factor = ${cr[3]}.`, `${n} conductors → [[Table 310.15(C)(1)]] = ${a * 100}%.`,
      `${base} × ${cr[3]} × ${a} = <b>${fmt(res)} A</b>.`], 'Table 310.15(C)(1)');
});
gen('contbc', 'branch', 'Branch-circuit OCPD with continuous load', () => {
  const c = R(8, 36), need = 1.25 * c, s = up(need);
  return P(`A branch circuit supplies a ${c} A continuous load (no other load). What is the minimum standard-size OCPD?`,
    `${s} A`, [`${up(c)} A`, `${STD[STD.indexOf(s) + 1]} A`, `${STD[Math.max(0, STD.indexOf(s) - 1)]} A`], k => `${STD[(STD.indexOf(s) + 1 + k) % STD.length]} A`,
    [`[[210.20(A)]]: OCPD at least noncontinuous + 125% of continuous.`, `${c} × 1.25 = ${fmt(need)} A.`, `Next standard size ([[Table 240.6(A)]]): <b>${s} A</b>.`], '210.20(A)');
});
gen('egc', 'branch', 'Equipment grounding conductor (Table 250.122)', () => {
  const o = pick([20, 30, 40, 60, 70, 90, 100, 125, 150, 200, 225, 300, 400, 600, 800]), g = EGC.find(r => o <= r[0])[1], list = EGC.map(r => r[1]);
  return P(`A circuit is protected by a ${o} A breaker. What is the minimum copper equipment grounding conductor?`,
    awg(g), nearSizes(g, list).map(awg), k => awg(list[k % list.length]),
    [`[[Table 250.122]] is sized by the OCPD rating ("not exceeding").`, `${o} A falls in the ${EGC.find(r => o <= r[0])[0]} A row → <b>${awg(g)}</b> copper.`], 'Table 250.122');
});
gen('vd', 'branch', 'Voltage drop (Ch 9 Table 8)', () => {
  const s = pick(['12', '10', '8', '6', '4']), I = R(10, 40), L = R(5, 30) * 10, E = 240, vd = 2 * I * RES[s] * L / 1000;
  return P(`A 240 V single-phase load draws ${I} A. It is ${L} ft (one way) from the panel on ${awg(s)} copper. Using Ch 9 Table 8 resistance, about how many volts drop?`,
    `${fmt(vd)} V`, [`${fmt(vd / 2)} V`, `${fmt(SQ3 * I * RES[s] * L / 1000)} V`, `${fmt(2 * I * RES[SIZES[SIZES.indexOf(s) - 1]] * L / 1000)} V`], k => `${fmt(vd + k * 0.4)} V`,
    [`[[Ch9 Table 8]]: ${awg(s)} stranded uncoated copper = ${RES[s]} Ω per 1000 ft.`, `Single-phase: VD = 2 × I × R × L ÷ 1000 (the 2 counts both wires).`,
      `2 × ${I} × ${RES[s]} × ${L} ÷ 1000 = <b>${fmt(vd)} V</b> (${fmt(vd / E * 100, 1)}% of 240 V).`], 'Ch9 Table 8');
});

/* ---- wiring methods ---- */
gen('fill', 'wiring', 'Conduit fill (EMT, Ch 9 Tables 1, 4, 5)', () => {
  const s = pick(['12', '10', '8', '6', '4', '2', '1/0']), n = R(3, 12), area = n * THHN[s], i = EMT40.findIndex(e => e[1] >= area - 1e-9);
  if (i < 0) return G.fill.fn();
  const sz = EMT40[i][0];
  return P(`What is the smallest EMT that can hold ${n} ${awg(s)} THHN conductors?`,
    `${sz} in.`, [EMT40[i + 1]?.[0], EMT40[i - 1]?.[0], EMT40[i + 2]?.[0]].filter(Boolean).map(x => `${x} in.`), k => `${EMT40[(i + 3 + k) % EMT40.length][0]} in.`,
    [`[[Ch9 Table 5]]: ${awg(s)} THHN = ${THHN[s]} in² each.`, `${n} × ${THHN[s]} = ${fmt(area, 4)} in².`, `Over 2 wires = 40% fill ([[Ch9 Table 1]]).`,
      `[[Ch9 Table 4]] EMT 40% column: smallest with at least ${fmt(area, 4)} in² is <b>${sz} in.</b> (${EMT40[i][1]} in²).`], 'Ch9 Table 4');
});
gen('box', 'wiring', 'Box fill volume (314.16)', () => {
  const s = pick(['14', '12']), wires = R(3, 8), dev = R(0, 2), clamps = R(0, 1), egc = R(0, 3), v = VOLC[s];
  const count = wires + dev * 2 + clamps + (egc ? 1 : 0), vol = count * v;
  const parts = [`${wires} insulated conductors = ${wires}`]; if (dev) parts.push(`${dev} device(s) × 2 = ${dev * 2}`); if (clamps) parts.push(`internal clamps = 1`); if (egc) parts.push(`${egc} EGC(s) = 1 total`);
  return P(`A box will have ${wires} ${awg(s)} insulated conductors${dev ? `, ${dev} device(s)` : ''}${clamps ? ', internal cable clamps' : ''}${egc ? `, and ${egc} equipment grounding conductor(s)` : ''}. What minimum box volume is required?`,
    `${fmt(vol)} in³`, [`${fmt((wires + dev + clamps + egc) * v)} in³`, `${fmt((count - dev) * v)} in³`, `${fmt(count * VOLC[s === '14' ? '12' : '14'])} in³`], k => `${fmt(vol + k * v)} in³`,
    [`Count per [[314.16(B)]]: ${parts.join('; ')}.`, `Total = ${count} conductors.`, `[[Table 314.16(B)(4)]]: ${awg(s)} = ${v} in³ each.`, `${count} × ${v} = <b>${fmt(vol)} in³</b>.`], '314.16(B)');
});

/* ---- equipment: A/C and appliances ---- */
gen('accond', 'equipment', 'A/C branch-circuit conductors (440.32)', () => {
  const rla = R(10, 60) + pick([0, 0.5]), need = 1.25 * rla;
  return P(`A single motor-compressor has a rated-load current of ${rla} A (branch-circuit selection current not marked). What is the minimum branch-circuit conductor ampacity?`,
    `${fmt(need)} A`, [`${fmt(rla)} A`, `${fmt(1.75 * rla)} A`, `${fmt(1.15 * rla)} A`], k => `${fmt(need + k * 2)} A`,
    [`[[440.32]]: at least 125% of the rated-load current.`, `${rla} × 1.25 = <b>${fmt(need)} A</b>.`], '440.32');
});
gen('acocpd', 'equipment', 'A/C max OCPD (440.22(A))', () => {
  const rla = R(10, 60), mx = 1.75 * rla, s = down(mx);
  return P(`A motor-compressor has a rated-load current of ${rla} A. What is the largest standard-size breaker permitted at the 175% limit?`,
    `${s} A`, [`${up(mx)} A`, `${down(2.25 * rla)} A`, `${down(1.25 * rla)} A`], k => `${STD[(STD.indexOf(s) + k) % STD.length]} A`,
    [`[[440.22(A)]]: not exceeding 175% of the rated-load current.`, `${rla} × 1.75 = ${fmt(mx)} A.`, `Largest standard size that doesn't go over it: <b>${s} A</b>. (There's no "next size up" in this rule; only if it won't start can you go to 225%.)`], '440.22(A)');
});
gen('appl', 'equipment', 'Appliance OCPD, not marked (422.11(E))', () => {
  const a = R(14, 40) + pick([0, 0.5]), mx = 1.5 * a, s = up(mx);
  return P(`A non-motor-operated appliance is rated ${a} A and has no OCPD rating marked. What is the maximum standard-size OCPD permitted?`,
    `${s} A`, [`${down(mx)} A`, `${up(1.25 * a)} A`, `${up(a)} A`], k => `${STD[(STD.indexOf(s) + k) % STD.length]} A`,
    [`[[422.11(E)]]: over 13.3 A and not marked → not over 150% of the rating.`, `${a} × 1.5 = ${fmt(mx)} A.`, `If that's not a standard size, the next higher standard rating is permitted: <b>${s} A</b>.`], '422.11(E)');
});

/* ---- motors ---- */
const motor = () => { const E = pick([208, 230, 460]), i = R(4, 13); return { E, hp: HP3[i], flc: FLC3[E][i] }; };
gen('mcond', 'motors', 'Motor branch-circuit conductors (430.22)', () => {
  const m = motor(), need = 1.25 * m.flc, fla = fmt(m.flc * pick([0.92, 0.95, 1.05]), 1);
  return P(`A ${m.hp} hp, ${m.E} V, three-phase induction motor has a nameplate current of ${fla} A. What is the minimum branch-circuit conductor ampacity?`,
    `${fmt(need)} A`, [`${fmt(1.25 * fla)} A`, `${fmt(m.flc)} A`, `${fmt(2.5 * m.flc)} A`], k => `${fmt(need + k * 1.5)} A`,
    [`Use the table FLC, not the nameplate ([[430.6(A)]]).`, `[[Table 430.250]]: ${m.hp} hp at ${m.E} V = ${m.flc} A.`, `[[430.22]]: 125% → ${m.flc} × 1.25 = <b>${fmt(need)} A</b>.`], '430.22');
});
gen('mocpd', 'motors', 'Motor breaker (Table 430.52(C)(1))', () => {
  const m = motor(), mx = 2.5 * m.flc, s = up(mx);
  return P(`What is the maximum standard-size inverse time breaker for a ${m.hp} hp, ${m.E} V, three-phase squirrel-cage motor (not Design B energy-efficient)?`,
    `${s} A`, [`${down(mx)} A`, `${up(1.25 * m.flc)} A`, `${up(1.75 * m.flc)} A`], k => `${STD[(STD.indexOf(s) + k) % STD.length]} A`,
    [`[[Table 430.250]]: ${m.flc} A.`, `[[Table 430.52(C)(1)]] inverse time breaker = 250%: ${m.flc} × 2.5 = ${fmt(mx)} A.`, `If that isn't a standard size, the next higher standard size is permitted ([[430.52(C)(1)]](a)): <b>${s} A</b>.`], '430.52(C)(1)');
});
gen('mol', 'motors', 'Motor overload (430.32(A)(1))', () => {
  const fla = R(6, 90) + pick([0, 0.4, 0.8]), sf = Math.random() < 0.5, pct = sf ? 1.25 : 1.15, v = fla * pct;
  return P(`A continuous-duty motor has a nameplate full-load current of ${fla} A and ${sf ? 'a service factor of 1.15' : 'a service factor of 1.0 and a 50°C temperature rise'}. What is the maximum rating of a separate overload device?`,
    `${fmt(v)} A`, [`${fmt(fla * (sf ? 1.15 : 1.25))} A`, `${fmt(fla * 1.4)} A`, `${fmt(fla)} A`], k => `${fmt(v + k * 1.3)} A`,
    [`Overloads use the <b>nameplate</b> current, not the table.`, `[[430.32(A)]](1): ${sf ? 'service factor 1.15 or more → 125%' : 'not SF ≥ 1.15 and not 40°C rise → 115%'}.`, `${fla} × ${pct} = <b>${fmt(v)} A</b>.`], '430.32(A)');
});
gen('mdisc', 'control', 'Motor disconnect rating (430.110(A))', () => {
  const m = motor(), v = 1.15 * m.flc;
  return P(`A ${m.hp} hp, ${m.E} V, three-phase motor needs a disconnecting means rated in amperes. What is the minimum current rating?`,
    `${fmt(v)} A`, [`${fmt(1.25 * m.flc)} A`, `${fmt(m.flc)} A`, `${fmt(2.5 * m.flc)} A`], k => `${fmt(v + k * 2)} A`,
    [`[[Table 430.250]]: ${m.flc} A.`, `[[430.110(A)]]: at least 115% of FLC → ${m.flc} × 1.15 = <b>${fmt(v)} A</b>.`], '430.110(A)');
});

/* ---- special occupancies ---- */
gen('rv', 'special', 'RV park service load (120.130)', () => {
  const n = R(3, 40), big = Math.random() < 0.4, va = big ? 12000 : 3600, d = df(RVDF, n), tot = n * va * d / 100;
  return P(`An RV park has ${n} sites, each with ${big ? '50 A, 120/240 V' : 'both 20 A and 30 A'} supply facilities. What is the minimum calculated load for the service?`,
    `${fmt(tot, 0)} VA`, [`${fmt(n * va, 0)} VA`, `${fmt(n * (big ? 3600 : 2400) * d / 100, 0)} VA`, `${fmt(n * va * df(RVDF, Math.max(1, n - 6)) / 100, 0)} VA`], k => `${fmt(tot + k * 1200, 0)} VA`,
    [`[[120.130(A)]]: ${big ? '12,000 VA per 50 A site' : '3600 VA per site with 20 A and 30 A'}.`, `${n} × ${va.toLocaleString()} = ${fmt(n * va, 0)} VA.`, `[[Table 120.130(A)]]: ${n} sites = ${d}%.`, `${fmt(n * va, 0)} × ${d}% = <b>${fmt(tot, 0)} VA</b>.`], 'Table 120.130(A)');
});
gen('marina', 'special', 'Marina shore power (Table 120.120)', () => {
  const n = R(4, 80), a = pick([30, 50]), d = df(MARDF, n), tot = n * a * d / 100;
  return P(`A marina feeder supplies ${n} shore power receptacles, each rated ${a} A, one per slip. What is the demand load in amperes?`,
    `${fmt(tot, 1)} A`, [`${fmt(n * a, 1)} A`, `${fmt(n * a * df(MARDF, n + 20) / 100, 1)} A`, `${fmt(tot * 0.9, 1)} A`], k => `${fmt(tot + k * 15, 1)} A`,
    [`Sum of ratings: ${n} × ${a} A = ${n * a} A.`, `[[Table 120.120]]: ${n} receptacles = ${d}%.`, `${n * a} × ${d}% = <b>${fmt(tot, 1)} A</b>.`], 'Table 120.120');
});
gen('mh', 'special', 'Mobile home park (120.141)', () => {
  const n = R(2, 70), d = df(MHDF, n), tot = n * 16000 * d / 100;
  return P(`A mobile home park has ${n} lots. Using the 16,000 VA minimum per lot, what is the calculated service load?`,
    `${fmt(tot, 0)} VA`, [`${fmt(n * 16000, 0)} VA`, `${fmt(n * 12000 * d / 100, 0)} VA`, `${fmt(n * 16000 * df(MHDF, n + 3) / 100, 0)} VA`], k => `${fmt(tot + k * 1600, 0)} VA`,
    [`[[120.141]]: at least 16,000 VA per lot.`, `${n} × 16,000 = ${fmt(n * 16000, 0)} VA.`, `[[Table 120.141]]: ${n} homes = ${d}%.`, `<b>${fmt(tot, 0)} VA</b>.`], '120.141');
});

/* ---- renewable ---- */
gen('ev', 'renew', 'EV charger branch circuit (625.41)', () => {
  const a = pick([16, 24, 32, 40, 48, 64, 80]), s = up(1.25 * a);
  return P(`An EVSE is rated ${a} A. What is the minimum standard-size branch-circuit OCPD?`,
    `${s} A`, [`${up(a)} A`, `${STD[STD.indexOf(s) + 1]} A`, `${up(1.5 * a)} A`].filter(x => x !== `${s} A`), k => `${STD[(STD.indexOf(s) + 1 + k) % STD.length]} A`,
    [`[[625.41]]: EVSE is a continuous load.`, `[[210.20(A)]]: 125% → ${a} × 1.25 = ${fmt(1.25 * a)} A.`, `Standard size: <b>${s} A</b>.`], '625.41');
});
gen('pv', 'renew', 'PV source circuit current (690.8)', () => {
  const isc = R(80, 140) / 10, n = R(1, 3), max = n * isc * 1.25, amp = max * 1.25;
  return P(`${n} PV string${n > 1 ? 's' : ''} in parallel, each with modules rated Isc = ${isc} A. What is the minimum conductor ampacity before correction and adjustment?`,
    `${fmt(amp)} A`, [`${fmt(max)} A`, `${fmt(n * isc)} A`, `${fmt(n * isc * 1.5)} A`], k => `${fmt(amp + k)} A`,
    [`[[690.8(A)]]: maximum current = Isc × 125% = ${n} × ${isc} × 1.25 = ${fmt(max)} A.`, `[[690.8(B)]](1): conductor ampacity ≥ 125% of that = ${fmt(max)} × 1.25 = <b>${fmt(amp)} A</b> (156% of Isc).`], '690.8(B)');
});

/* ---- bending (trade practice, not on the NEC exam) ---- */
gen('boff', 'bend', 'Offset marks and shrink', () => {
  const [ang, mult, sh] = pick(BENDT), d = R(2, 16);
  return P(`You need a ${d}" offset using ${ang}° bends. How far apart are the marks?`,
    inch(d * mult), [inch(d * sh), inch(d * 2), inch(d * mult + 1)].filter(x => x !== inch(d * mult)), k => inch(d * mult + k / 2),
    [`Offset table: ${ang}° multiplier = ${mult}.`, `${d} × ${mult} = <b>${inch(d * mult)}</b> between marks.`, `Shrink = ${d} × ${inch(sh).replace('0 ', '')} = ${inch(d * sh)}.`]);
});
gen('bsad3', 'bend', '3-point saddle marks', () => {
  const h = R(1, 6), x = R(20, 60), c = x + h * 3 / 16;
  return P(`A 3-point saddle (45° center) crosses a ${h}" pipe whose center is ${x}" from the conduit end. Where is the center mark?`,
    inch(c), [inch(x), inch(x - h * 3 / 16), inch(x + h * 2.5)], k => inch(c + k / 4),
    [`Shrink for a 45° center / 22½° saddle = 3/16" per inch of height.`, `${h} × 3/16 = ${inch(h * 3 / 16)}.`, `Center mark = ${x} + ${inch(h * 3 / 16)} = <b>${inch(c)}</b>.`, `Outer marks: 2½ × ${h} = ${inch(2.5 * h)} on each side.`]);
});
gen('bsad4', 'bend', '4-point saddle marks', () => {
  const h = R(3, 10), D = R(24, 60), W = R(6, 24), [ang, mult, sh] = pick(BENDT.slice(1, 4)), s = h * sh, m2 = D + s, m1 = m2 - h * mult;
  return P(`4-point saddle at ${ang}°: obstacle ${h}" high, near edge ${D}" from the end. Where is Mark 1?`,
    inch(m1), [inch(D - h * mult), inch(m2), inch(m1 - s)], k => inch(m1 + k / 2),
    [`Shrink = ${h} × ${inch(sh).replace('0 ', '')} = ${inch(s)}.`, `Mark 2 = ${D} + ${inch(s)} = ${inch(m2)}.`, `Mark 1 = Mark 2 − (${h} × ${mult}) = <b>${inch(m1)}</b>.`]);
});

const CATS = { theory: 'Theory', services: 'Services, transformers, grounding', feeders: 'Feeders', branch: 'Branch circuits and conductors', wiring: 'Raceways and boxes',
  equipment: 'A/C and appliances', motors: 'Motors', control: 'Disconnecting means', special: 'Special occupancies', renew: 'EV and PV', bend: 'Bending (trade, not on the exam)' };
/* PSI calculations outline (bulletin 9/15/2026): 24 scored items by subject */
const CALC_OUTLINE = [['theory', 2], ['services', 4], ['feeders', 3], ['branch', 4], ['wiring', 2], ['equipment', 2], ['motors', 2], ['control', 1], ['special', 3], ['renew', 1]];
function calcExam() {
  const out = [];
  for (const [cat, n] of CALC_OUTLINE) { const g = Object.values(G).filter(x => x.cat === cat); for (let k = 0; k < n; k++) out.push(g[k % g.length].fn()); }
  const all = Object.values(G).filter(x => x.cat !== 'bend');
  out.push(pick(all).fn(), pick(all).fn()); // the real test has 2 unscored extras: 26 total
  return out;
}
window.CALC = { G, CATS, calcExam, fmt, _t: { up, down, GEC, adj, corr, dwellDemand, df, RVDF, MARDF, MHDF } };
})();
