import { expect, test } from '@playwright/test';

import generateAccessToken from '../../../backend/src/config/jwt.js'
import pool from '../../../backend/src/config/postgres.js';
import db from '../helpers/db.js';

const putTokenToStorage = async (page: any, token: string) => {
  await page.addInitScript((value) => {
    localStorage.setItem('job_token', value);
  }, token);
};

test.describe('RespondButton', () => {
  test.beforeEach(async ({ page }) => {
    await db.reset();

    await db.createOneHundredVacancies();

    const { rows: users } = await pool.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING *;
      `,
      ['responder', 'responder@gmail.com', 'hashed-password'],
    );

    const token = await generateAccessToken({
      userId: users[0].id,
      username: users[0].name,
    });

    await putTokenToStorage(page, token);

    await page.goto('/');
  });

  test('Проверка что на главной странице видна кнопка отклика', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Откликнуться' }).first()).toBeVisible();
  });

  test('Проверка что при нажатии на кнопку отклика создаётся отклик', async ({ page }) => {
    const responsePromise = page.waitForResponse(
      (response) =>
        response.url().includes('/responses') &&
        response.request().method() === 'POST' &&
        response.status() === 201,
    );

    await page.getByRole('button', { name: 'Откликнуться' }).first().click();

    await responsePromise;

    const { rows: responseRows } = await pool.query(
      `
        SELECT *
        FROM responses
      `,
    );

    expect(responseRows).toHaveLength(1);
  });
  
  test('Проверка что при попытке откликнуться два раза второй отклик не создаётся', async ({ page }) => {
    const responsePromise = page.waitForResponse(
      (response) =>
        response.url().includes('/responses') &&
        response.request().method() === 'POST' &&
        response.status() === 201,
    );

    await page.getByRole('button', { name: 'Откликнуться' }).first().click();

    await responsePromise;
    
    await page.getByRole('button', { name: 'Откликнуться' }).first().click();
    
    await responsePromise;

    const { rows: responseRows } = await pool.query(
      `
        SELECT *
        FROM responses
      `,
    );

    expect(responseRows).toHaveLength(1);
  });
});

test.describe('RespondButton', () => {
  test.beforeEach(async ({ page }) => {
    await db.reset();
    await db.createOneHundredVacancies();

    await page.goto('/');
  });

  test('Проверка что без токена при клике уводит на /user/login', async ({ page }) => {
    await page.getByRole('button', { name: 'Откликнуться' }).first().click();

    await expect(page).toHaveURL(/\/user\/login$/);
  });
});