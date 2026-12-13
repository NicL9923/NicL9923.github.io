import { expect, test } from '@playwright/test';

test.use({
  launchOptions: {
    args: ['--blink-settings=defaultFontSize=32,defaultFixedFontSize=26'],
  },
});
for (const width of [320, 390]) {
  test(`fits the heading, navigation and contact controls at ${width}px`, async ({
    page,
    context,
  }) => {
    await context.grantPermissions(['clipboard-write']);
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/');
    await expect(page.locator('html')).toHaveCSS('font-size', '32px');
    await page.evaluate(() => document.fonts.ready);
    await page.locator('header summary').click();
    await expect(
      page.getByRole('navigation', { name: 'Mobile navigation' })
    ).toBeInViewport({ ratio: 0.99 });
    await page.keyboard.press('Escape');
    const copy = page.locator('#contact button');
    await expect(copy).toBeVisible();
    const checkBounds = async () => {
      const overflow = await page
        .locator(
          'html,header,header button,h1,h1 span,article,#contact button,#contact button span'
        )
        .evaluateAll((nodes) =>
          nodes
            .filter((el) => {
              const rect = el.getBoundingClientRect();
              return (
                rect.left < -1 ||
                rect.right > innerWidth + 1 ||
                el.scrollWidth > el.clientWidth + 1
              );
            })
            .map((el) => el.outerHTML.slice(0, 100))
        );
      expect(overflow).toEqual([]);
    };
    await checkBounds();
    await copy.click();
    await expect(copy).toContainText('Copied');
    await checkBounds();
  });
}

test('the current section tracks the enlarged header offset', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-ready', 'true');
  const nav = page.getByRole('navigation', { name: 'Primary navigation' });
  const work = nav.getByRole('link', { name: 'Work' });
  await work.click();
  await expect(work).toHaveAttribute('aria-current', 'location');
});

test('mobile navigation can scroll to Contact in landscape', async ({
  page,
}) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto('/');
  await page.getByText('Sections').click();
  const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(menu).toBeInViewport({ ratio: 0.99 });
  await menu.getByRole('link', { name: 'Contact' }).click();
  await expect(page.locator('#contact')).toBeFocused();
});
