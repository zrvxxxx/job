import { test, expect } from '@playwright/test';

import db from '../helpers/db';

test.describe('VacancyCreateForm', () => {
  test.beforeEach(async ({ page }) => {
    await db.reset();

    await page.goto('/user/register');

    await page.getByLabel('Ввод почты').fill(`oleg2@gmail.com`);
    await page.getByLabel('Ввод имени').fill('olegasf');
    await page.getByLabel('Ввод пароля').fill('sdfasdfasd!A234');
    await page.getByLabel('Подтверждение пароля').fill('sdfasdfasd!A234');
    await page.getByRole('button', { name: 'зарегестрироваться' }).click();

    await page.goto('/company/register');

    await page.getByLabel('Ввод названия компании').fill('oleg');
    await page.getByRole('button', { name: 'зарегистрировать компанию' }).click();

    await page.goto('/vacancy/create')
  });
  
  test('Проверка валидации пустой формы', async ({ page }) => {
    await page.getByRole('button', { name: 'создать вакансию' }).click();
  
    await expect(page.getByText('Введите должность')).toBeVisible();
    await expect(page.getByText('Введите оклад')).toBeVisible();
    await expect(page.getByText('Введите местонахождение')).toBeVisible();
    await expect(page.getByText('Введите описание')).toBeVisible();
  });
});
