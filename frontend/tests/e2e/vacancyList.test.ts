import { test, expect } from '@playwright/test';
import db from 'tests/helpers/db';

test.describe('VacancyList', () => {
  test('Проверка что первый рендер состоит из 20 вакансий', async ({ page }) => {
    await db.createOneHundredVacancies()
    
    page.goto('/');
    
    await expect(page.getByTestId('vacancy-card')).toHaveCount(20, { timeout: 50000 });
  });
});
