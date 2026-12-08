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
  ['/math', 'Math Reaction', '数学反应'],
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
  await expect(
    page.frameLocator('#content-container iframe').locator('.intro').first()
  ).toContainText('fast');

  await page.goto('/writing-lab');
  const lab = page.frameLocator('#content-container iframe');
  await expect(lab.locator('.intro .en')).toBeVisible();
  await expect(lab.locator('.intro .en')).toContainText('Pick the level');
  await page
    .locator('button:visible', { hasText: /^中文$/ })
    .first()
    .click();
  await expect(lab.locator('.intro .zh')).toBeVisible();
  await expect(lab.locator('.intro .zh')).toContainText('最累的那天');
  await expect(lab.locator('.intro .en')).toBeHidden();
});

// Every page in the menu must be reachable. The desktop Home sub-menu has a height limit
// for its open/close animation (a new page once pushed Let's Game past it), and the phone
// menu once listed only Home / About / Project Flow.
const MENU_ORDER = [
  'Time',
  'Design',
  'Video',
  'Gallery',
  'Math',
  'Eye Care',
  'Writing Lab',
  "Let's Game",
  'Trouble Maker',
];

for (const width of [1280, 390]) {
  test(`menu lists every page in order and each opens (${String(width)}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(() => {
      localStorage.setItem('language', 'en');
    });
    const phone = width < 768;
    const openMenu = async () => {
      await page.goto('/trouble-maker');
      if (phone) await page.getByRole('button', { name: 'Menu' }).click();
    };
    const menu = () =>
      phone
        ? page.locator('div.z-50:has(> button[aria-label="Close menu"])')
        : page.locator('#main-card-nav');

    await openMenu();
    const labels = await menu().getByRole('button').allInnerTexts();
    const subs = labels.map((l) => l.trim()).filter((l) => MENU_ORDER.includes(l));
    expect(subs).toEqual(MENU_ORDER);

    // The menu says "Math"; the page's big title says "Math Reaction".
    const navLabel = (title: string) => (title === 'Math Reaction' ? 'Math' : title);
    for (const [path, en] of PAGES.slice(3)) {
      await openMenu();
      const item = menu().getByRole('button', { name: navLabel(en), exact: true });
      await expect(item).toBeInViewport({ ratio: 0.5 });
      await item.click();
      await expect(page).toHaveURL((url) => url.pathname === path);
      await expect(page.locator('h1.font-serif')).toHaveText(en);
    }
  });
}

test('every Trouble Maker card opens the game, and its back link returns', async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('language', 'en');
    }
  });
  for (const name of ['Small Trouble', 'Medium Trouble', 'Big Trouble', 'Story Trouble']) {
    await page.goto('/trouble-maker');
    await page.getByRole('link').filter({ hasText: name }).click();
    await expect(page).toHaveURL(/\/trouble-maker-app\//);
    await expect(page.locator('h1')).toHaveText('Trouble Maker', { useInnerText: true });
  }
  await page.getByRole('link', { name: '← Back to Trouble Maker' }).click();
  await expect(page).toHaveURL((url) => url.pathname === '/trouble-maker');
});

// A 1x1 PNG, used as "photo proof" in the game test.
const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64'
);

test('Trouble Maker game: 3 spins, then 2 more 6 hours later; no repeats; both languages', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  // Start at 9 am so "6 hours later" stays on the same day (a new day gives 3 fresh spins).
  await page.clock.install({ time: new Date('2026-12-03T09:00:00') });
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('language', 'en');
    }
  });
  const errors = collectErrors(page);
  await page.goto('/trouble-maker-app/index.html');
  const spins = page.locator('#spins');
  const draw = page.locator('#draw');
  await expect(spins).toHaveText('Spins left: 3');

  const drawn: string[] = [];
  const spinOnce = async () => {
    await draw.click();
    await expect(page.locator('#lv')).toBeVisible();
    drawn.push(await page.locator('#task').innerText());
    // Finish it (no skipping: skips build black holes, which force a super trouble).
    // Small troubles run on honor; the others take a photo (kept on the device).
    await page.locator('#done').click();
    if (await page.locator('#proof').isVisible()) {
      await page
        .locator('#photo')
        .setInputFiles({ name: 'proof.png', mimeType: 'image/png', buffer: PNG });
      await page.locator('#check').click();
    }
    await expect(page.locator('#lv')).toBeHidden();
  };
  for (const left of [2, 1]) {
    await spinOnce();
    await expect(spins).toHaveText(`Spins left: ${String(left)}`);
  }
  await spinOnce();
  expect(new Set(drawn).size).toBe(3);
  await expect(spins).toHaveText(/^Next 2 spins in (6h 0m|5h 59m)$/);
  await expect(draw).toHaveText('Recharging');
  await expect(draw).toBeDisabled();

  // 6 hours later the ball recharges with 2 more.
  await page.clock.fastForward('06:00:30');
  await expect(spins).toHaveText('Spins left: 2');
  await expect(draw).toBeEnabled();
  await spinOnce();
  await spinOnce();
  await expect(draw).toBeDisabled();

  await page.locator('#langsw').click();
  await expect(page.locator('h1')).toHaveText('麻烦公司', { useInnerText: true });
  await expect(draw).toHaveText('水晶球充能中');
  expect(await page.evaluate(() => localStorage.getItem('language'))).toBe('zh');
  expect(errors).toEqual([]);
});

test("Trouble Maker game changes its theme by date, like Let's Game", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.addInitScript(() => {
    localStorage.setItem('language', 'en');
  });
  const errors = collectErrors(page);
  const cases: [date: string, theme: string | undefined, banner: string][] = [
    ['2026-12-25T12:00', 'xmas', 'Merry Christmas'],
    ['2027-02-06T12:00', 'cny', 'Happy Lunar New Year'],
    ['2027-09-15T12:00', 'midautumn', 'Mid-Autumn'],
    ['2026-10-31T12:00', 'halloween', 'Happy Halloween'],
    ['2026-11-26T12:00', 'thanksgiving', 'Happy Thanksgiving'],
    ['2027-06-08T12:00', 'birthday', 'Happy Birthday Yun'],
    ['2026-12-03T12:00', undefined, ''],
  ];
  for (const [date, theme, banner] of cases) {
    await page.clock.setFixedTime(new Date(date));
    await page.goto('/trouble-maker-app/index.html');
    await expect
      .poll(() => page.evaluate(() => document.documentElement.dataset.theme))
      .toBe(theme);
    if (banner) await expect(page.locator('#themebar')).toContainText(banner);
    else await expect(page.locator('#themebar')).toBeHidden();
  }
  expect(errors).toEqual([]);
});

test('Trouble Maker game music: on by default, 🔊/🔇 switch is remembered', async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('seeded')) {
      sessionStorage.setItem('seeded', '1');
      localStorage.setItem('language', 'en');
      localStorage.removeItem('trouble-music');
    }
  });
  const errors = collectErrors(page);
  await page.goto('/trouble-maker-app/index.html');
  const sw = page.locator('#musicsw');
  await expect(sw).toHaveText('🔊');
  await expect(sw).toHaveAttribute('aria-label', 'Turn music off');
  await page.mouse.click(5, 600); // first tap starts the music
  await sw.click();
  await expect(sw).toHaveText('🔇');
  await page.reload();
  await expect(sw).toHaveText('🔇');
  await page.locator('#langsw').click();
  await expect(sw).toHaveAttribute('aria-label', '打开背景音乐');
  expect(errors).toEqual([]);
});

test('Trouble Maker constellation: a star lights up and names its trouble on hover', async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem('language', 'en');
    localStorage.setItem(
      'trouble-v1',
      JSON.stringify({
        debt: 0,
        done: [
          { lv: 's', id: 'local-s1', text: 'x', date: '12/1', v: false },
          { lv: 'm', id: 'local-m0', text: 'x', date: '12/2', v: true },
        ],
        cur: null,
      })
    );
  });
  await page.goto('/trouble-maker-app/index.html');
  const star = page.locator('#sky .st').nth(1);
  await star.hover();
  await expect(star).toHaveCSS('transform', 'matrix(1.7, 0, 0, 1.7, 0, 0)');
  await expect(page.locator('#skyinfo')).toContainText('Medium trouble · verified · 12/2');
  await page.mouse.move(5, 5);
  await expect(page.locator('#skyinfo')).toContainText('Hover over a star');
});

test('Trouble Maker constellation: finished troubles fill in pictures, star shapes by level', async ({
  page,
}) => {
  const seed = (n: number) =>
    page.addInitScript((n) => {
      localStorage.setItem('language', 'en');
      localStorage.setItem('trouble-music', '0');
      const lv = ['s', 'm', 'b', 'x'];
      localStorage.setItem(
        'trouble-v1',
        JSON.stringify({
          debt: 0,
          done: Array.from({ length: n }, (_, i) => ({
            lv: lv[i % 4],
            id: 'local-s1',
            text: 'x',
            date: '12/1',
          })),
          cur: null,
        })
      );
    }, n);
  const errors = collectErrors(page);
  await seed(5);
  await page.goto('/trouble-maker-app/index.html');
  await expect(page.locator('#skyprog')).toHaveText('Now forming: ❤️ The Heart · 5 / 8 stars');
  await expect(page.locator('#sky .st')).toHaveCount(5);
  // dot, four-point sparkle, five-point star, burst
  await expect(page.locator('#sky .st').nth(0).locator('circle:not(.halo)')).toHaveCount(1);
  await expect(page.locator('#sky .st').nth(1).locator('path')).toHaveCount(1);
  await expect(page.locator('#sky .st').nth(3).locator('path')).toHaveCount(1);

  await page.context().clearCookies();
  const page2 = await page.context().newPage();
  await page2.addInitScript(() => {
    localStorage.setItem(
      'trouble-v1',
      JSON.stringify({
        debt: 0,
        done: Array.from({ length: 8 }, () => ({
          lv: 's',
          id: 'local-s1',
          text: 'x',
          date: '12/1',
        })),
        cur: null,
      })
    );
  });
  await page2.goto('/trouble-maker-app/index.html');
  await expect(page2.locator('#skyprog')).toContainText('Constellation complete');
  await expect(page2.locator('#skydone')).toContainText('Heart');
  expect(errors).toEqual([]);
});

test('Trouble Maker constellation: symbols with separate strokes lift the pen', async ({
  browser,
}) => {
  // Heart 8, Crystal Ball 10, Cat 11, Moon 9, Math 7, Dinosaur 12, Big Dipper 7, Computer 10,
  // Prompt 7 → the Prompt ">_" is complete after 81 stars, and Code "</>" after 116.
  for (const [n, name, strokes] of [
    [81, 'Prompt', 2],
    [116, 'Code', 3],
  ] as const) {
    const ctx = await browser.newContext();
    const p = await ctx.newPage();
    await p.addInitScript((n) => {
      localStorage.setItem('language', 'en');
      localStorage.setItem(
        'trouble-v1',
        JSON.stringify({
          debt: 0,
          done: Array.from({ length: n }, () => ({
            lv: 's',
            id: 'local-s1',
            text: 'x',
            date: '12/1',
          })),
          cur: null,
        })
      );
    }, n);
    await p.goto('/trouble-maker-app/index.html');
    await expect(p.locator('#skyprog')).toContainText(`Constellation complete`);
    await expect(p.locator('#skyprog')).toContainText(name);
    const d = await p.locator('#sky path[stroke-width="1.2"]').getAttribute('d');
    expect((d ?? '').split('M').length - 1).toBe(strokes);
    await ctx.close();
  }
});

test('Trouble Maker constellation keeps counting past 500, new titles, detailed pictures', async ({
  browser,
}) => {
  const open = async (state: object) => {
    const ctx = await browser.newContext();
    const p = await ctx.newPage();
    await p.addInitScript((s) => {
      localStorage.setItem('language', 'en');
      localStorage.setItem('trouble-music', '0');
      localStorage.setItem('trouble-v1', JSON.stringify(s));
    }, state);
    await p.goto('/trouble-maker-app/index.html');
    return { p, ctx };
  };
  const done = (n: number) =>
    Array.from({ length: n }, () => ({ lv: 's', id: 'local-s1', text: 'x', date: '12/1' }));

  // 600 finished, only 500 stored: still counts, and the top title shows.
  let { p, ctx } = await open({ debt: 0, cur: null, done: done(500), total: 600 });
  await expect(p.locator('#stats')).toContainText('600');
  await expect(p.locator('#stats')).toContainText('Legend of the Trouble Universe');
  await ctx.close();

  // the second Heart (after all 13 pictures, 126 stars) is the detailed one: 13 stars
  ({ p, ctx } = await open({ debt: 0, cur: null, done: done(139), total: 139 }));
  await expect(p.locator('#skyprog')).toHaveText(
    'Constellation complete: ❤️ The Heart (detailed)! Your next star starts a new picture.'
  );
  await expect(p.locator('#sky .st')).toHaveCount(13);
  await expect(p.locator('#stats')).toContainText('Comet Rider');
  await ctx.close();
});

test('Trouble Maker constellation: holiday guests and heroes summoned by super troubles', async ({
  browser,
}) => {
  // Finish one trouble (with a photo if it needs one); the game picks its level at random.
  const finishOne = async (p: Page) => {
    await p.locator('#draw').click();
    await expect(p.locator('#lv')).toBeVisible();
    await p.locator('#done').click();
    if (await p.locator('#proof').isVisible()) {
      await p
        .locator('#photo')
        .setInputFiles({ name: 'proof.png', mimeType: 'image/png', buffer: PNG });
      await p.locator('#check').click();
    }
    await expect(p.locator('#lv')).toBeHidden();
  };
  const heart = Array.from({ length: 8 }, () => ({
    lv: 's',
    id: 'local-s1',
    text: 'x',
    date: '12/1',
  }));
  const open = async (date: string, extra: object) => {
    const ctx = await browser.newContext({ reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    await p.clock.setFixedTime(new Date(date));
    await p.addInitScript((extra) => {
      localStorage.setItem('language', 'en');
      localStorage.setItem('trouble-music', '0');
      localStorage.setItem(
        'trouble-v1',
        JSON.stringify({
          debt: 0,
          cur: null,
          done: Array.from({ length: 8 }, () => ({
            lv: 's',
            id: 'local-s1',
            text: 'x',
            date: '12/1',
          })),
          total: 8,
          ...extra,
        })
      );
    }, extra);
    await p.goto('/trouble-maker-app/index.html');
    return { ctx, p };
  };
  expect(heart).toHaveLength(8);

  // Christmas Day: the next picture is a Christmas tree.
  let { ctx, p } = await open('2026-12-25T12:00', { seq: [{ id: 'heart', f: 'body' }] });
  await expect(p.locator('#skyprog')).toContainText('Constellation complete');
  await finishOne(p);
  await expect(p.locator('#skyprog')).toContainText('Holiday guest: 🎄 The Christmas Tree · 1 /');
  await ctx.close();

  // A super trouble earlier on: the next picture is a hero.
  ({ ctx, p } = await open('2026-12-03T12:00', {
    seq: [{ id: 'heart', f: 'body' }],
    summon: true,
  }));
  await finishOne(p);
  await expect(p.locator('#skyprog')).toContainText(
    'Summoned by a super trouble: 🦸 The Hero · 1 /'
  );
  await ctx.close();

  // An ordinary day: the families take turns (Crystal Ball after the Heart).
  ({ ctx, p } = await open('2026-12-03T12:00', { seq: [{ id: 'heart', f: 'body' }] }));
  await finishOne(p);
  await expect(p.locator('#skyprog')).toContainText('Now forming: 🔮 The Crystal Ball · 1 /');
  await ctx.close();
});
