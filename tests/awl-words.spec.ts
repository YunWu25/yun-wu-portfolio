import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

// The Academic Word List never changes: 570 headwords, Sublists 1–9 with 60 each and
// Sublist 10 with 30. Sublist 1 is written in awl.html; 2–10 are in awl-words.json.
type Row = [string, string, string];

test('AWL word list: 570 words, right sizes, no repeats, every word has collocations', () => {
  const page = readFileSync('public/writing-lab-app/awl.html', 'utf8');
  const first = [...page.matchAll(/^\["([^"]+)","[^"]*","([^"]+)"\]/gm)].map((m) => [m[1] ?? '', m[2] ?? '']);
  const rest = JSON.parse(readFileSync('public/writing-lab-app/awl-words.json', 'utf8')) as Record<string, Row[]>;

  expect(first).toHaveLength(60);
  for (let n = 2; n <= 10; n++) expect(rest[String(n)] ?? [], `Sublist ${String(n)}`).toHaveLength(n === 10 ? 30 : 60);

  const all = [...first.map((r) => r[0] ?? ''), ...Object.values(rest).flat().map((r) => r[0])];
  expect(all).toHaveLength(570);
  expect(new Set(all).size).toBe(570);

  for (const [word, , col] of Object.values(rest).flat()) {
    expect(col.split(' · ').length, `${word} needs 2+ collocations`).toBeGreaterThanOrEqual(2);
  }
});
