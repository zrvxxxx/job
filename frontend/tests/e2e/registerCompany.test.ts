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
      page.getByText('Название компании должно состоять не менее чем из 2-х букв'),
    ).toBeVisible();
    await expect(
      page.getByText('Введите описание'),
    ).toBeVisible();
  });

  test('Проверка валидации слишком короткого названия компании', async ({ page }) => {
    await page.getByLabel('Ввод названия компании').fill('A');
    await page.getByLabel('Ввод описания').fill('Aфыафыа');

    await page
      .getByRole('button', {
        name: 'зарегистрировать компанию',
      })
      .click();

    await expect(
      page.getByText('Название компании должно состоять не менее чем из 2-х букв'),
    ).toBeVisible();
    await expect(
      page.getByText('Введите описание'),
    ).not.toBeVisible();
  });

  test('Проверка что название компании не может содержать цифры', async ({ page }) => {
    await page.getByLabel('Ввод названия компании').fill('oleg123');
    await page.getByLabel('Ввод описания').fill('Aфыафыа');

    await page
      .getByRole('button', {
        name: 'зарегистрировать компанию',
      })
      .click();

    await expect(page.getByText('Имя не должно состоять из цифр или спецсимволов')).toBeVisible();
  });

  test('Проверка что название компании не может содержать спецсимволы', async ({ page }) => {
    await page.getByLabel('Ввод названия компании').fill('oleg@');
    await page.getByLabel('Ввод описания').fill('Aфыафыа');

    await page
      .getByRole('button', {
        name: 'зарегистрировать компанию',
      })
      .click();

    await expect(page.getByText('Имя не должно состоять из цифр или спецсимволов')).toBeVisible();
  });

  test('Проверка что во время отправки меняется текст кнопки', async ({ page }) => {
    await page.getByLabel('Ввод названия компании').fill('oleg');
    await page.getByLabel('Ввод описания').fill('Aфыафыа');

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
});
