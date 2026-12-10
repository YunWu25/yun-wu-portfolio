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

// "Mine" tab: the visitor's own words, kept only in their browser (mywords.v1).
test('My words: add, AWL check, mark, edit, delete, survives reload', async ({ page }) => {
  await page.goto('/writing-lab-app/awl.html?list=mine&lang=en');
  await expect(page.locator('#h1')).toHaveText('My words');
  await expect(page.locator('#grid .empty')).toContainText('No words of your own yet');

  await page.fill('#fW', 'schedule');
  await expect(page.locator('#fLook a').first()).toHaveAttribute('href', 'https://dictionary.cambridge.org/dictionary/english/schedule');
  await page.fill('#fS', 'calendar, agenda, analyze');
  await page.fill('#fD', 'schedule = when; calendar = dates; agenda = meeting topics');
  await page.click('#fGo');

  const card = page.locator('#grid .card').first();
  await expect(card.locator('.w')).toHaveText('schedule');
  await expect(card.locator('.fam')).toHaveText('calendar, agenda, analyze');
  // "analyze" is found as the AWL word "analyse" (Sublist 1), American spelling and all
  await expect(card.locator('.awlhit')).toContainText('analyze (analyse) · Sublist 1');
  await expect(page.locator('#tabs .tab[data-n="0"] small')).toHaveText('0/1');
  // dictionary links: Cambridge for the meaning, Merriam-Webster to compare similar words
  await expect(card.locator('.look a')).toHaveCount(2);
  await expect(card.locator('.look a').nth(1)).toHaveAttribute('href', 'https://www.merriam-webster.com/dictionary/schedule');
  await expect(card.locator('.look a').first()).toHaveAttribute('target', '_blank');

  await card.locator('.sbtn[data-v="2"]').click();
  await expect(page.locator('#tabs .tab[data-n="0"] small')).toHaveText('1/1');

  await page.locator('#grid .card [data-a="edit"]').click();
  await page.fill('#fW', 'timetable');
  await page.click('#fGo');
  await expect(page.locator('#grid .card .w')).toHaveText(['timetable']);
  await expect(page.locator('#grid .card').first()).toHaveAttribute('data-s', '2'); // progress kept

  await page.reload();
  await expect(page.locator('#h1')).toHaveText('My words');
  await expect(page.locator('#grid .card .w')).toHaveText(['timetable']);

  // the AWL link opens that sublist
  await page.locator('.awlhit .lnk').click();
  await expect(page.locator('#h1')).toHaveText('AWL Sublist 1');
  await expect(page.locator('#addBox')).toBeHidden();

  await page.locator('#tabs .tab[data-n="0"]').click();
  page.once('dialog', (d) => void d.accept());
  await page.locator('#grid .card [data-a="del"]').click();
  await expect(page.locator('#grid .empty')).toContainText('No words of your own yet');
});
