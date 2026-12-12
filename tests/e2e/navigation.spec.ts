import { expect, test, type Page } from '@playwright/test';
import { navSections } from '../../src/lib/navigation';
import { projectCommands } from '../../src/lib/projects';

const jump = async (page: Page, name: string) => {
  await page.keyboard.press('Control+k');
  const input = page.getByRole('combobox');
  await expect(input).toBeFocused();
  await input.fill(name);
  await input.press('Enter');
  await expect(page.getByRole('dialog')).toBeHidden();
};

for (const height of [320, 720, 1024]) {
  test(`section jumps keep focus, history and current location at ${height}px height`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height });
    await page.goto('/?from=profile');
    const nav = page.getByRole('navigation', { name: 'Primary navigation' });
    await expect(
      page.getByRole('button', { name: /Open command menu/ })
    ).toBeVisible();
    for (const { href, label } of navSections) {
      await nav.getByRole('link', { name: label }).click();
      await expect(nav.locator('[aria-current=location]')).toHaveText(label);
      await expect(page.locator(href)).toBeFocused();
    }
    await jump(page, 'Back to top');
    await expect(page).toHaveURL('/?from=profile#top');
    await expect(page.locator('#top')).toBeFocused();
    await jump(page, 'Jump to Work');
    await expect(page.locator('#work')).toBeFocused();
    await page.evaluate(() => window.scrollTo(0, 0));
    await jump(page, 'Jump to Work');
    await expect(
      page.getByRole('heading', { name: 'Selected work' })
    ).toBeInViewport();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('button', { name: 'All work' })).toBeFocused();
    await page.goBack();
    await expect(page).toHaveURL('/?from=profile#top');
    await page.goBack();
    await expect(page).toHaveURL('/?from=profile#contact');
    await expect(nav.locator('[aria-current=location]')).toHaveText('Contact');
  });
}

test('search reveals every project, including targets hidden by a filter', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'AI systems' }).click();
  await expect(page.getByRole('heading', { name: 'SteadLog' })).toHaveCount(0);
  await jump(page, 'SteadLog');
  await expect(page.locator('#independent-steadlog')).toBeFocused();
  await expect(page.getByRole('button', { name: 'All work' })).toHaveAttribute(
    'aria-pressed',
    'true'
  );
  expect(projectCommands.length).toBeGreaterThan(0);
  for (const { name, hash } of projectCommands) {
    await jump(page, name);
    await expect(page).toHaveURL('/' + hash);
    await expect(page.locator(hash)).toBeFocused();
    await expect(page.locator(hash)).toBeInViewport();
  }
});

test('focus filters show distinct projects and scope the earlier roles', async ({
  page,
}) => {
  await page.goto('/');
  const cards = page.locator('#work article');
  for (const [label, ids] of [
    [
      'Front-end depth',
      [
        'app-service-revamp',
        'app-service-builder',
        'sre-agent',
        'logic-apps-data-mapper',
        'wildbots',
      ],
    ],
    ['End-to-end & cloud', ['app-service-builder', 'wildbots', 'steadlog']],
    ['AI systems', ['app-service-revamp', 'sre-agent', 'wildbots']],
    [
      'All work',
      [
        'app-service-revamp',
        'app-service-builder',
        'sre-agent',
        'logic-apps-data-mapper',
        'wildbots',
        'steadlog',
      ],
    ],
  ] as const) {
    await page.getByRole('button', { name: label, exact: true }).click();
    await expect(cards).toHaveCount(ids.length);
    expect(
      await cards.evaluateAll((nodes) =>
        nodes.map((n) =>
          n
            .getAttribute('aria-labelledby')
            ?.replace(/^(project|independent)-/, '')
        )
      )
    ).toEqual(ids);
    await expect(
      page.getByRole('heading', { name: 'Earlier Azure work' })
    ).toHaveCount(label === 'All work' ? 1 : 0);
  }
});
