import { test, expect } from '@playwright/test';

import db from '../helpers/db';

test.describe('VacancyList', () => {
  test.beforeEach(async () => {
    await db.reset()
    await db.createOneHundredVacancies();
  });

  test('Проверка что первый рендер состоит из 20 вакансий', async ({ page }) => {
    test.setTimeout(50000)
    
    page.goto('/', { timeout: 20000 });

    await expect(page.getByTestId('vacancy-card')).toHaveCount(20, { timeout: 20000 });
  });
});
