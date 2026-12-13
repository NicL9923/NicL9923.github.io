import { expect, test } from '@playwright/test';
import { SITE } from '../../src/lib/site';

test('static profile identifies the person and keeps a working email link before hydration', async ({
  page,
}) => {
  await page.route('**/*.js', (route) => route.abort());
  await page.goto('/');
  const profile: unknown = JSON.parse(
    await page.locator('script[type="application/ld+json"]').innerText()
  );
  expect(profile).toMatchObject({
    '@type': 'Person',
    sameAs: [SITE.githubUrl, SITE.linkedinUrl],
  });
  await expect(
    page.getByRole('link', { name: /Have a hard problem/ })
  ).toHaveAttribute('href', `mailto:${SITE.email}`);
  await expect(page.getByRole('button')).toHaveCount(0);
  await expect(
    page.getByRole('article', { name: 'Azure App Service Builder' })
  ).toContainText('Public preview');
});

for (const mode of ['throw', 'false'] as const) {
  test(`copy fallback handles ${mode} and keeps a retry usable`, async ({
    page,
  }) => {
    await page.addInitScript((failure) => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: () => Promise.reject(new Error('denied')) },
      });
      document.execCommand = () => {
        if (failure === 'throw') throw new Error('denied');
        return false;
      };
    }, mode);
    await page.goto('/');
    const button = page.getByRole('button', {
      name: 'Copy ' + SITE.email,
      exact: true,
    });
    await button.focus();
    await button.press('Enter');
    const error = page
      .getByRole('status')
      .filter({ hasText: /couldn't copy/i });
    await expect(error.getByRole('link')).toHaveAttribute(
      'href',
      'mailto:' + SITE.email
    );
    await expect(button).toBeFocused();
    await expect(page.locator('textarea')).toHaveCount(0);
    await page.evaluate(() => {
      document.execCommand = () => true;
    });
    await button.press('Enter');
    await expect(
      page.getByRole('button', { name: 'Copied ' + SITE.email })
    ).toBeVisible();
    await expect(error).toHaveCount(0);
    await expect(page.locator('textarea')).toHaveCount(0);
  });
}
