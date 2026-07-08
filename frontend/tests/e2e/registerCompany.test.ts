import { test, expect } from '@playwright/test';

import db from '../helpers/db';

test.describe('CompanyRegisterForm', () => {
  test.beforeEach(async ({ page }) => {
    await db.reset();

    await page.goto('/company/register');
  });

  test('Проверка валидации пустой формы', async ({ page }) => {
    await page
      .getByRole('button', {
        name: 'зарегистрировать компанию',
      })
      .click();

    await expect(
      page.getByText(
        'Название компании должно состоять не менее чем из 2-х букв',
      ),
    ).toBeVisible();
  });

  test('Проверка валидации слишком короткого названия компании', async ({
    page,
  }) => {
    await page.getByLabel('Ввод названия компании').fill('A');

    await page
      .getByRole('button', {
        name: 'зарегистрировать компанию',
      })
      .click();

    await expect(
      page.getByText(
        'Название компании должно состоять не менее чем из 2-х букв',
      ),
    ).toBeVisible();
  });

  test('Проверка что название компании не может содержать цифры', async ({
    page,
  }) => {
    await page.getByLabel('Ввод названия компании').fill('oleg123');

    await page
      .getByRole('button', {
        name: 'зарегистрировать компанию',
      })
      .click();

    await expect(
      page.getByText(
        'Имя не должно состоять из цифр или спецсимволов',
      ),
    ).toBeVisible();
  });

  test('Проверка что название компании не может содержать спецсимволы', async ({
    page,
  }) => {
    await page.getByLabel('Ввод названия компании').fill('oleg@');

    await page
      .getByRole('button', {
        name: 'зарегистрировать компанию',
      })
      .click();

    await expect(
      page.getByText(
        'Имя не должно состоять из цифр или спецсимволов',
      ),
    ).toBeVisible();
  });

  test('Проверка что во время отправки меняется текст кнопки', async ({
    page,
  }) => {
    await page.getByLabel('Ввод названия компании').fill('oleg');

    await page
      .getByRole('button', {
        name: 'зарегистрировать компанию',
      })
      .click();

    await expect(
      page.getByRole('button', {
        name: '...регистрация',
      }),
    ).toBeVisible();
  });

  test('Проверка что после успешной регистрации компании происходит переход на главную страницу', async ({
    page,
  }) => {
    await page.goto('/user/register')

    await page.getByLabel('Ввод почты').fill(`oleg2@gmail.com`)
    await page.getByLabel('Ввод имени').fill('olegasf')
    await page.getByLabel('Ввод пароля').fill('sdfasdfasd!A234')
    await page.getByLabel('Подтверждение пароля').fill('sdfasdfasd!A234')
    await page.getByRole('button', { name: 'зарегестрироваться' }).click()

    await page.goto('/company/register')

    await page.getByLabel('Ввод названия компании').fill('oleg');
    await page
      .getByRole('button', {
        name: 'зарегистрировать компанию',
      })
      .click();

    await expect(page).toHaveURL('/', { timeout: 70000 });
  });
});