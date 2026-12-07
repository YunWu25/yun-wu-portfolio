import { test, expect } from '@playwright/test';

/* Recomputes every Math page answer that can be worked out from the question text, so a typo in a
   question bank (a wrong answer would train the wrong fact) fails the build check. */

const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const SUBS = '₀₁₂₃₄₅₆₇₈₉';
// '²³' → '23', '₁₀' → '10' (ˣ → x)
const plain = (digits: string, set: string) => digits.replace(/./gu, (c) => (c === 'ˣ' ? 'x' : String(set.indexOf(c))));

// A small calculator with school precedence: unary minus is weaker than powers, so −3² = −9.
function calc(src: string, x?: number): number {
  const s = src
    .replace(/[−–]/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹ˣ]+/gu, (m) => '^' + plain(m, SUPS))
    .replace(/\s+/g, '');
  let i = 0;
  const peek = () => s.charAt(i);
  const num = (): number => {
    if (peek() === '(') { i++; const v = add(); if (peek() !== ')') throw new Error('paren'); i++; return v; }
    if (peek() === '√') { i++; return Math.sqrt(unary()); }
    if (peek() === 'x') { i++; if (x === undefined) throw new Error('x'); return x; }
    const start = i;
    while (/[\d.]/.test(peek())) i++;
    if (i === start) throw new Error('number expected at ' + String(i) + ' in ' + s);
    const n = Number(s.slice(start, i));
    if (peek() === '%') { i++; return n / 100; }
    return n;
  };
  // implicit multiplication: 3x, 2(x+1)
  const atom = (): number => { let v = num(); while (peek() === 'x' || peek() === '(') v *= num(); return v; };
  const pow = (): number => { const b = atom(); if (peek() === '^') { i++; return b ** unary(); } return b; };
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
