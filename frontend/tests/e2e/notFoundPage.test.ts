import { test, expect } from '@playwright/test';

test('Проверка что видна страница 404', async ({ page }) => {
  await page.goto('/some-random-page');

  await expect(page.getByText('404')).toBeVisible();
});