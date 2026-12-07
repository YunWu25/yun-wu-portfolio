import { test, expect } from '@playwright/test';

/* Recomputes every Math page answer that can be worked out, so a typo in a question bank (a wrong
   answer would train the wrong fact) fails this test. For multiple-choice questions it also checks
   that every wrong choice really is wrong. Run it after adding or changing questions:
   npx playwright test tests/math-answers.spec.ts */

const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const SUPMINUS = '⁻';
const SUBS = '₀₁₂₃₄₅₆₇₈₉';
// '²³' → '23', '₁₀' → '10' (ˣ → x)
const plain = (digits: string, set: string) =>
  digits.replace(/./gu, (c) => (c === 'ˣ' ? 'x' : c === SUPMINUS ? '-' : String(set.indexOf(c))));

// A small calculator with school precedence: unary minus is weaker than powers, so −3² = −9.
function calc(src: string, x?: number): number {
  const s = src
    .replace(/[−–]/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/')
    .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹ˣ]+/gu, (m) => '^(' + plain(m, SUPS) + ')')
    .replace(/\s+/g, '');
  let i = 0;
  const peek = () => s.charAt(i);
  const num = (): number => {
    if (peek() === '(') { i++; const v = add(); if (peek() !== ')') throw new Error('paren'); i++; return v; }
    if (peek() === '√') { i++; return Math.sqrt(unary()); }
    if (peek() === 'π') { i++; return Math.PI; }
    if (peek() === '|') { i++; const v = add(); if (peek() !== '|') throw new Error('bar'); i++; return Math.abs(v); }
    if (peek() === 'x') { i++; if (x === undefined) throw new Error('x'); return x; }
    const start = i;
    while (/[\d.]/.test(peek())) i++;
    if (i === start) throw new Error('number expected at ' + String(i) + ' in ' + s);
    const n = Number(s.slice(start, i));
    if (peek() === '%') { i++; return n / 100; }
    return n;
  };
  // a number with its power (2x² is 2·x², not (2x)²), then implicit multiplication: 3x, 2(x+1), 2π
  const factor = (): number => { const b = num(); if (peek() === '^') { i++; return b ** unary(); } return b; };
  const pow = (): number => { let v = factor(); while (peek() === 'x' || peek() === '(' || peek() === 'π' || peek() === '√') v *= factor(); return v; };
  const unary = (): number => { if (peek() === '-') { i++; return -unary(); } if (peek() === '+') { i++; return unary(); } return pow(); };
  const mul = (): number => { let v = unary(); for (;;) { const c = peek(); if (c === '*') { i++; v *= unary(); } else if (c === '/') { i++; v /= unary(); } else return v; } };
  const add = (): number => { let v = mul(); for (;;) { const c = peek(); if (c === '+') { i++; v += mul(); } else if (c === '-') { i++; v -= mul(); } else return v; } };
  const v = add();
  if (i !== s.length) throw new Error('left over: ' + s.slice(i));
  return v;
}
const close = (a: number, b: number) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));

interface Q { m: string; t: string; ans: unknown }

function expected(q: Q): number | undefined {
  const t = q.t.trim();
  let m: RegExpExecArray | null;
  if (['mul', 'div', 'sq', 'sqrt', 'neg', 'nadd', 'trap', 'pow', 'dsq', 'frac'].includes(q.m)) return calc(t);
  if (q.m === 'pct' && (m = /^([\d.]+)% of ([\d.]+)$/.exec(t))) return (Number(m[1]) / 100) * Number(m[2]);
  if (q.m === 'mod' && (m = /^(\d+) mod (\d+)$/.exec(t))) return Number(m[1]) % Number(m[2]);
  if (q.m === 'bin' && (m = /^([01]+)₂ = \?$/.exec(t))) return parseInt(m[1], 2);
  if (q.m === 'hex' && (m = /^0x([0-9A-Fa-f]+) = \?$/.exec(t))) return parseInt(m[1], 16);
  if (q.m === 'bits' && (m = /^(\d+) (<<|>>|&|\||\^) (\d+)$/.exec(t))) {
    const a = Number(m[1]), b = Number(m[3]);
    return m[2] === '<<' ? a << b : m[2] === '>>' ? a >> b : m[2] === '&' ? a & b : m[2] === '|' ? a | b : a ^ b;
  }
  if (q.m === 'log' && (m = /^log([₀-₉]+) ([\d.]+)$/.exec(t))) {
    const base = Number(plain(m[1], SUBS));
    return Math.log(Number(m[2])) / Math.log(base);
  }
  if (q.m === 'comb' && (m = /^(\d+)!$/.exec(t))) { let f = 1; for (let k = 2; k <= Number(m[1]); k++) f *= k; return f; }
  return undefined;
}

test('Math page: every answer that can be recomputed is right', async ({ page }) => {
  await page.goto('/math-drill/index.html?lang=en');
  const qs: Q[] = await page.evaluate(() => {
    const T = (v: unknown) => (v !== null && typeof v === 'object' ? (v as Record<string, unknown>).en : v);
    return (window as unknown as { __mathDrill: { banks: () => { k: string; qs: { t: unknown; ans: unknown }[] }[] } }).__mathDrill
      .banks().flatMap((m) => m.qs.map((q) => ({ m: m.k, t: String(T(q.t)), ans: T(q.ans) })));
  });
  const wrong: string[] = [];
  let checked = 0;
  for (const q of qs) {
    let want: number | undefined;
    try { want = expected(q); } catch (e) { wrong.push(`${q.m}: can't read "${q.t}" (${String(e)})`); continue; }
    // linear equations: put the answer back in for x and both sides must match
    if (want === undefined && q.m === 'eq' && typeof q.ans === 'number') {
      const [l, r] = q.t.split('=');
      if (l !== undefined && r !== undefined) {
        checked++;
        if (!close(calc(l, q.ans), calc(r, q.ans))) wrong.push(`${q.m}: ${q.t} → ${String(q.ans)}`);
      }
      continue;
    }
    if (want === undefined) continue;
    checked++;
    if (typeof q.ans !== 'number' || !close(q.ans, want)) wrong.push(`${q.m}: ${q.t} → ${String(q.ans)} (should be ${String(want)})`);
  }
  console.log(`checked ${String(checked)} of ${String(qs.length)} answers`);
  expect(wrong).toEqual([]);
  expect(checked).toBeGreaterThan(300);
});

/* ---------- the topics added in Dec 2026: each question carries its own data ---------- */

type Raw = Record<string, unknown>;
const str = (v: unknown) => (typeof v === 'string' ? v : JSON.stringify(v));
const n = (v: unknown) => Number(v);
const deg = (d: number) => (d * Math.PI) / 180;

// "x > 4", "−2 < x < 8", "x < −1 or x > 5", "x = −2 or x = 8" → is x in it?
function inSet(option: string, x: number): boolean {
  const cmp = (a: number, op: string, b: number) =>
    op === '<' ? a < b : op === '>' ? a > b : op === '≤' ? a <= b : op === '≥' ? a >= b : op === '=' ? close(a, b) : NaN > 0;
  return option.split(' or ').some((part) => {
    const t = part.trim().split(/\s+/);
    if (t.length === 3 && t[0] === 'x') return cmp(x, t[1] ?? '', calc(t[2] ?? ''));
    if (t.length === 5 && t[2] === 'x') return cmp(calc(t[0] ?? ''), t[1] ?? '', x) && cmp(x, t[3] ?? '', calc(t[4] ?? ''));
    throw new Error('cannot read option ' + option);
  });
}
function holds(ineq: string, x: number): boolean {
  const m = /^(.+?) (<|>|≤|≥|=) (.+)$/.exec(ineq);
  if (!m) throw new Error('cannot read ' + ineq);
  const a = calc(m[1] ?? '', x), b = calc(m[3] ?? '', x), op = m[2];
  return op === '<' ? a < b : op === '>' ? a > b : op === '≤' ? a <= b - 1e-12 || close(a, b) : op === '≥' ? a >= b || close(a, b) : close(a, b);
}
const GRID = Array.from({ length: 161 }, (_, k) => -20 + k * 0.25);
const sameSet = (a: number[], b: number[]) =>
  a.length === b.length && [...a].sort((p, q) => p - q).every((v, k) => close(v, [...b].sort((p, q) => p - q)[k] ?? NaN));
const angles = (list: string) => list.split(',').map((a) => calc(a.trim()));
const norm = (a: number) => ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
function trigSolutions(fn: string, v: number): number[] {
  const raw = fn === 'sin' ? [Math.asin(v), Math.PI - Math.asin(v)] : fn === 'cos' ? [Math.acos(v), -Math.acos(v)] : [Math.atan(v), Math.atan(v) + Math.PI];
  const out: number[] = [];
  raw.map(norm).map((a) => (close(a, 2 * Math.PI) ? 0 : a)).forEach((a) => { if (!out.some((b) => close(a, b))) out.push(a); });
  return out;
}

// For a typed question: the right answer. For a choice question: whether an option is right.
function checkNew(q: Raw): { want?: number; right?: (o: string) => boolean } | undefined {
  const t = str(q.t);
  switch (q.m) {
    case 'eo': {
      const f = (x: number) => calc(str(q.fx), x);
      const xs = [0.5, 1, 2, 3.5];
      const even = xs.every((x) => close(f(-x), f(x))), odd = xs.every((x) => close(f(-x), -f(x)));
      const kind = even ? 'even' : odd ? 'odd' : 'neither';
      return { right: (o) => o === kind };
    }
    case 'end': {
      const f = (x: number) => calc(str(q.fx), x);
      const want = (f(-1000) > 0 ? 'left up' : 'left down') + ', ' + (f(1000) > 0 ? 'right up' : 'right down');
      return { right: (o) => o === want };
    }
    case 'rat': {
      const N = (x: number) => calc(str(q.num), x), D = (x: number) => calc(str(q.den), x);
      if (q.kind === 'ha') { const big = N(1e9) / D(1e9); return { want: Math.round(big * 1e4) / 1e4 }; }
      const root = -D(0) / (D(1) - D(0));           // denominators here are linear
      if (q.kind === 'va' && close(N(root), 0)) throw new Error(t + ': that is a hole, not an asymptote');
      if (q.kind === 'hole' && !close(N(root), 0)) throw new Error(t + ': no hole there');
      return { want: root };
    }
    case 'ineq': {
      const ineq = str(q.ineq);
      return { right: (o) => GRID.every((x) => inSet(o, x) === holds(ineq, x)) };
    }
    case 'growth':
      return { want: n(q.start) * n(q.factor) ** n(q.steps) };
    case 'phase': {
      const shift = (n(q.c) / n(q.b)) * Math.PI;  // y = sin(Bx − C): right by C/B
      return { right: (o) => { const m = /^(right|left) (.+)$/.exec(o); return !!m && close((m[1] === 'right' ? 1 : -1) * calc(m[2] ?? ''), shift); } };
    }
    case 'law': {
      const a = n(q.a), b = n(q.b);
      if (q.law === 'cos') return { want: Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(deg(n(q.C)))) };
      if (q.law === 'angle') { const c = n(q.c); return { want: (Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180) / Math.PI }; }
      if (q.law === 'sin') return { want: (a * Math.sin(deg(n(q.B)))) / Math.sin(deg(n(q.A))) };
      return { want: 0.5 * a * b * Math.sin(deg(n(q.C))) };
    }
    case 'trigeq': {
      const sol = trigSolutions(str(q.fn), n(q.val));
      // the equation text must say the same thing as fn = val
      const m = /^(\d*) ?(sin|cos|tan) x( [+−] \d+)? = (.+)$/.exec(t);
      if (!m) throw new Error('cannot read ' + t);
      const k = m[1] ? Number(m[1]) : 1, add = m[3] ? calc(m[3].trim()) : 0;
      if (m[2] !== q.fn || !close((calc(m[4] ?? '') - add) / k, n(q.val))) throw new Error(t + ': data does not match the text');
      return { right: (o) => sameSet(angles(o), sol) };
    }
    case 'vec': {
      const u = q.u as number[], v = (q.v ?? [0, 0]) as number[];
      const [u0 = 0, u1 = 0] = u, [v0 = 0, v1 = 0] = v;
      if (q.vec === 'len') return { want: Math.hypot(u0, u1) };
      if (q.vec === 'dot') return { want: u0 * v0 + u1 * v1 };
      return { want: n(q.k) * u0 - v0 };
    }
    case 'polar': {
      if (q.pr !== undefined) {
        const x = n(q.pr) * Math.cos(n(q.pth) * Math.PI), y = n(q.pr) * Math.sin(n(q.pth) * Math.PI);
        return { right: (o) => { const [a = '', b = ''] = o.replace(/[()]/g, '').split(','); return Math.abs(calc(a) - x) < 1e-9 && Math.abs(calc(b) - y) < 1e-9; } };
      }
      if (q.ask === 'r') return { want: Math.hypot(n(q.px), n(q.py)) };
      const th = norm(Math.atan2(n(q.py), n(q.px)));
      return { right: (o) => close(calc(o), th) };
    }
    case 'slope': {
      const [x1 = 0, y1 = 0] = q.p1 as number[], [x2 = 0, y2 = 0] = q.p2 as number[];
      return { want: (y2 - y1) / (x2 - x1) };
    }
    case 'negexp':
      return { want: calc(t) };
    case 'sci': {
      const value = calc(t);
      if (!q.opts) return { want: value };
      return { right: (o) => { const m = /^([\d.]+) ×/.exec(o); const a = Number(m?.[1]); return close(calc(o), value) && a >= 1 && a < 10; } };
    }
    default:
      return undefined;
  }
}

test('Math page: the Dec 2026 topics are all right, and every wrong choice is wrong', async ({ page }) => {
  await page.goto('/math-drill/index.html?lang=en');
  const qs: Raw[] = await page.evaluate(() => {
    const en = (v: unknown): unknown =>
      v !== null && typeof v === 'object' && !Array.isArray(v) && 'en' in v ? (v as Record<string, unknown>).en : Array.isArray(v) ? v.map(en) : v;
    const md = (window as unknown as { __mathDrill: { banks: () => { k: string; qs: Record<string, unknown>[] }[] } }).__mathDrill;
    return md.banks().flatMap((m) => m.qs.map((q) => { const o: Record<string, unknown> = { m: m.k }; Object.keys(q).forEach((k) => { o[k] = en(q[k]); }); return o; }));
  });
  const NEW = ['eo', 'end', 'rat', 'ineq', 'growth', 'phase', 'law', 'trigeq', 'vec', 'polar', 'slope', 'negexp', 'sci'];
  const wrong: string[] = [];
  const count: Record<string, number> = {};
  for (const q of qs.filter((x) => NEW.includes(str(x.m)))) {
    const label = str(q.m) + ': ' + str(q.t);
    count[str(q.m)] = (count[str(q.m)] ?? 0) + 1;
    try {
      const c = checkNew(q);
      if (!c) { wrong.push(label + ' (no check)'); continue; }
      if (c.want !== undefined) {
        if (typeof q.ans !== 'number' || !close(q.ans, c.want)) wrong.push(`${label} → ${str(q.ans)} (should be ${String(c.want)})`);
        continue;
      }
      const opts = (q.opts ?? []) as string[];
      if (!c.right || opts.length < 2) { wrong.push(label + ' (no choices)'); continue; }
      if (!c.right(str(q.ans))) wrong.push(`${label} → "${str(q.ans)}" is not right`);
      opts.filter((o) => o !== str(q.ans)).forEach((o) => { if (c.right?.(o)) wrong.push(`${label}: wrong choice "${o}" is also right`); });
      if (!opts.includes(str(q.ans))) wrong.push(label + ': the answer is not one of the choices');
      if (new Set(opts).size !== opts.length) wrong.push(label + ': repeated choices');
    } catch (e) {
      wrong.push(`${label}: ${String(e)}`);
    }
  }
  console.log(Object.entries(count).map(([k, v]) => `${k} ${String(v)}`).join(' · '));
  expect(wrong).toEqual([]);
  expect(Object.keys(count).sort()).toEqual([...NEW].sort());
});

test('Math page: no two questions share the same text (history is saved by question text)', async ({ page }) => {
  await page.goto('/math-drill/index.html?lang=en');
  const dups: string[] = await page.evaluate(() => {
    const K = (v: unknown) => (v !== null && typeof v === 'object' ? String((v as Record<string, unknown>).zh) : String(v));
    const seen: Record<string, string> = {}, out: string[] = [];
    const md = (window as unknown as { __mathDrill: { banks: () => { k: string; qs: { t: unknown }[] }[] } }).__mathDrill;
    md.banks().forEach((m) => { m.qs.forEach((q) => { const k = K(q.t); if (k in seen) out.push(`${k} (${String(seen[k])} and ${m.k})`); else seen[k] = m.k; }); });
    return out;
  });
  expect(dups).toEqual([]);
});
