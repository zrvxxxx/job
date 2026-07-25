import { test, expect } from '@playwright/test';

import db from '../helpers/db';

test.describe('CompanyInfo', () => {
  test.beforeEach(async () => {
    await db.reset();
  });

  test('Проверка отображения информации о компании по умолчанию', async ({ page }) => {
    const { company } = await db.createCompany();

    await page.goto(`/company/${company.id}`);

    await expect(
      page.getByRole('heading', { name: company.name }),
    ).toBeVisible();

    await expect(
      page.getByText(company.description),
    ).toBeVisible();

    await expect(
      page.getByRole('heading', { name: 'О компании' }),
    ).toBeVisible();
  });

  test('Проверка переключения на вкладку вакансий', async ({ page }) => {
    const { company } = await db.createOneHundredVacancies();

    await page.goto(`/company/${company.id}`);

    await page.getByRole('button', { name: 'Вакансии' }).click();

    await expect(
      page.getByRole('heading', { name: 'Вакансии' }),
    ).toBeVisible();

    await expect(
      page.getByText('Frontend Developer #1', { exact: true }),
    ).toBeVisible();

    await expect(
      page.getByText('Frontend Developer #2', { exact: true }),
    ).toBeVisible();
  });

  test('Проверка возврата на вкладку информации о компании', async ({ page }) => {
    const { company } = await db.createOneHundredVacancies();

    await page.goto(`/company/${company.id}`);

    await page.getByRole('button', { name: 'Вакансии' }).click();

    await expect(
      page.getByText('Frontend Developer #1', { exact: true }),
    ).toBeVisible();

    await page.getByRole('button', { name: 'О компании' }).click();

    await expect(
      page.getByText(company.description),
    ).toBeVisible();

    await expect(
      page.getByText('Frontend Developer #1'),
    ).not.toBeVisible();
  });
});