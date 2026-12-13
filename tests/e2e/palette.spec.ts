import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { SITE } from '../../src/lib/site';

const openPalette = async (page: Page) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true');
  await page.getByRole('button', { name: /Open command menu/ }).click();
  const input = page.getByRole('combobox');
  await expect(input).toBeFocused();
  return input;
};

test('cycles focus inside the modal and resets the search on every dismissal', async ({
  page,
}) => {
  const input = await openPalette(page);
  const close = page
    .getByRole('dialog')
    .getByRole('button', { name: /close|esc/i });
  await page.keyboard.press('Shift+Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(input).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(close).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(input).toBeFocused();

  for (const key of ['Control+k', 'Escape']) {
    await input.fill('steadlog');
    await page.keyboard.press(key);
    await expect(
      page.getByRole('button', { name: /Open command menu/ })
    ).toBeFocused();
    await page.keyboard.press('Control+k');
    await expect(input).toBeFocused();
    await expect(input).toHaveValue('');
  }
  await page.mouse.click(8, 8);
  await expect(page.getByRole('dialog')).toBeHidden();
});

test('keeps the active option in view when jumping and wrapping', async ({
  page,
}) => {
  const input = await openPalette(page);
  const options = page.getByRole('option');
  const first = options.first();
  const last = options.last();
  for (const [key, target] of [
    ['End', last],
    ['ArrowDown', first],
    ['ArrowUp', last],
    ['Home', first],
  ] as const) {
    await page.keyboard.press(key);
    await expect(input).toBeFocused();
    await expect(target).toHaveAttribute('aria-selected', 'true');
    await expect(input).toHaveAttribute(
      'aria-activedescendant',
      await target.evaluate((el) => el.id)
    );
    await expect(target).toBeInViewport({ ratio: 0.99 });
  }
});

for (const colorScheme of ['dark', 'light'] as const) {
  test(`announces no matches and recovers a valid selection in ${colorScheme} mode`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme });
    const input = await openPalette(page);
    await input.fill('zzz');
    await expect(page.getByRole('dialog').getByRole('status')).toContainText(
      'No matching commands'
    );
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await expect(input).not.toHaveAttribute('aria-activedescendant');
    await expect(page.getByRole('listbox')).toHaveCount(0);
    const scan = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      scan.violations.map(({ id, nodes }) => ({
        id,
        targets: nodes.map((node) => node.target),
      }))
    ).toEqual([]);
    await page.keyboard.press('Enter');
    await input.fill('use dark');
    await expect(input).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('option', { selected: true })).toHaveText(
      /Use dark theme/
    );
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog')).toBeHidden();
    await expect
      .poll(() => page.evaluate(() => localStorage.getItem('theme')))
      .toBe('dark');
  });
}

test('finishing a clipboard request cannot close a new search', async ({
  page,
}) => {
  const input = await openPalette(page);
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: (text: string) =>
          new Promise<void>((resolve) => {
            document.addEventListener('finish-copy', () => resolve(), {
              once: true,
            });
            document.body.dataset.copying = text;
          }),
      },
    });
  });
  await input.fill('copy email');
  await page.keyboard.down('Enter');
  await page.keyboard.down('Enter');
  await page.keyboard.down('Enter');
  await page.keyboard.up('Enter');
  await expect(page).toHaveURL('/');
  await expect(page.locator('body')).toHaveAttribute(
    'data-copying',
    SITE.email
  );
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.keyboard.press('Control+k');
  await input.fill('github');
  await page.evaluate(() => document.dispatchEvent(new Event('finish-copy')));
  await expect(
    page
      .getByRole('status', { includeHidden: true })
      .filter({ hasText: SITE.email })
  ).toContainText('Copied');
  await expect(input).toHaveValue('github');
  await expect(input).toBeFocused();
  await expect(
    page.getByRole('option', { name: /GitHub profile/ })
  ).toBeVisible();
});

test('a failed clipboard write offers the address and a mail link', async ({
  page,
}) => {
  const input = await openPalette(page);
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: () => Promise.reject(new Error('denied')) },
    });
    document.execCommand = () => {
      throw new Error('blocked');
    };
  });
  await input.fill('copy email');
  await page.keyboard.press('Enter');
  const status = page
    .getByRole('status')
    .filter({ hasText: /could not copy/i });
  await expect(status).toContainText(SITE.email);
  await expect(status.getByRole('link')).toHaveAttribute(
    'href',
    `mailto:${SITE.email}`
  );
  await expect(page.locator('textarea')).toHaveCount(0);
});

test('project search includes focus areas and product aliases', async ({
  page,
}) => {
  const input = await openPalette(page);
  for (const [query, project] of [
    ['mcp', 'WildBots'],
    ['agent interface', 'WildBots'],
    ['maintenance', 'SteadLog'],
    ['ai', 'Azure SRE Agent'],
  ] as const) {
    await input.fill(query);
    await expect(
      page.getByRole('option').filter({ hasText: project })
    ).toBeVisible();
  }
});
