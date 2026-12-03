import { test, expect, type Page } from '@playwright/test';

// Smoke test: every page loads, shows its own big title, and throws no script errors.
// Photography and Video read from Cloudflare Pages Functions (/api/*), which the Vite
// dev server doesn't run, so their "failed to fetch" console errors are ignored here.

const PAGES: [path: string, en: string, zh: string][] = [
  ['/', 'Yun Wu', '伍芸'],
  ['/about', 'About', '关于'],
  ['/project-flow', 'Progress', '进度'],
  ['/photography', 'Gallery', '画廊'],
  ['/design', 'Design', '设计'],
  ['/video', 'Video', '影片'],
  ['/time', 'Time', '时光'],
  ['/math', 'Math', '数学'],
  ['/writing-lab', 'Writing Lab', '写作练习'],
  ['/trouble-maker', 'Trouble Maker', '麻烦公司'],
  ['/eye-care', 'Eye Care', '护眼训练'],
  ['/game', "Let's Game", '游戏时间'],
];

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (
      m.type() === 'error' &&
      !/Failed to (load resource|fetch (photos|videos))/i.test(m.text())
    ) {
      errors.push(m.text());
    }
  });
  return errors;
}

const centerTitle = (page: Page) => page.locator('h1.font-serif');

for (const lang of ['en', 'zh'] as const) {
  test.describe(`pages (${lang})`, () => {
    test.beforeEach(async ({ page }) => {
      await page.addInitScript((l) => {
        localStorage.setItem('language', l);
      }, lang);
    });

    for (const [path, en, zh] of PAGES) {
      test(`${path} shows "${lang === 'en' ? en : zh}"`, async ({ page }) => {
        const errors = collectErrors(page);
        await page.goto(path);
        await expect(centerTitle(page)).toHaveText(lang === 'en' ? en : zh);
        await page.waitForTimeout(500);
        expect(errors).toEqual([]);
      });
    }
  });
}

test('unknown path falls back to Home', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('language', 'en');
  });
  await page.goto('/no-such-page');
  await expect(centerTitle(page)).toHaveText('Yun Wu');
});

test('Math and Writing Lab frames load and follow the language switch', async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('language', 'en');
    }
  });

  await page.goto('/math');
  await expect(page.frameLocator('iframe').locator('h1').first()).toHaveText(
    'Math Reaction Speed Test'
  );

  await page.goto('/writing-lab');
  const lab = page.frameLocator('iframe');
  await expect(lab.locator('.intro')).toContainText('Pick a level');
  await page
    .locator('button:visible', { hasText: /^中文$/ })
    .first()
    .click();
  await expect(lab.locator('.intro')).toContainText('挑一个强度');
});
