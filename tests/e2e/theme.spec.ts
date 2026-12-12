import { expect, test, type Page } from '@playwright/test';

const expectTheme = async (page: Page, theme: 'light' | 'dark') => {
  const dark = theme === 'dark';
  await expect(page.locator('html')).toHaveCSS('color-scheme', theme);
  await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
    'content',
    dark ? '#0d1117' : '#ffffff'
  );
  await expect(
    page.getByRole('button', {
      name: dark ? 'Switch to light mode' : 'Switch to dark mode',
    })
  ).toBeVisible();
};

for (const storage of ['invalid', 'blocked'] as const) {
  test(`reconciles system changes during and after hydration with ${storage} storage`, async ({
    page,
  }) => {
    await page.addInitScript((mode) => {
      if (mode === 'invalid') {
        localStorage.setItem('theme', 'unknown');
      } else {
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw new DOMException('Access is denied', 'SecurityError');
          },
        });
      }
    }, storage);
    await page.emulateMedia({ colorScheme: 'dark' });
    let releaseBundle!: () => void;
    const bundle = new Promise<void>((resolve) => {
      releaseBundle = resolve;
    });
    await page.route('**/*.js', async (route) => {
      await bundle;
      await route.continue();
    });
    await page.goto('/', { waitUntil: 'commit' });
    try {
      await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
      await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
        'content',
        '#0d1117'
      );
      await page.emulateMedia({ colorScheme: 'light' });
    } finally {
      releaseBundle();
    }
    await expectTheme(page, 'light');
    await page.emulateMedia({ colorScheme: 'dark' });
    await expectTheme(page, 'dark');
    await page.emulateMedia({ colorScheme: 'light' });
    await expectTheme(page, 'light');
  });
}

test('explicit theme overrides the OS until Match system theme is selected', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to dark mode' }).click();
  await expectTheme(page, 'dark');
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.keyboard.press('Control+k');
  const search = page.getByRole('combobox');
  await search.fill('match system');
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  await search.press('Enter');
  await expectTheme(page, 'light');
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull();
  await page.emulateMedia({ colorScheme: 'dark' });
  await expectTheme(page, 'dark');
});

test('two rapid activations keep the displayed and saved theme in sync during animation', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.emulateMedia({
    colorScheme: 'light',
    reducedMotion: 'no-preference',
  });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Switch to dark mode' });
  await expect(toggle).toBeVisible();
  // Both inputs arrive before the first view transition can capture the page.
  await toggle.evaluate((button) => {
    if (!(button instanceof HTMLButtonElement))
      throw new Error('Missing toggle');
    button.click();
    button.click();
  });
  await expect(page.locator('html')).not.toHaveClass(/theme-transitioning/);
  await expectTheme(page, 'light');
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe(
    'light'
  );
  expect(errors).toEqual([]);
});
