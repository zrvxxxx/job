import { test, expect } from '@playwright/test';

import db from '../helpers/db';

test.describe('Header', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await db.reset()
    await page.evaluate(() => localStorage.removeItem('job_token'));
  });

  test('Проверка что нажатие на ссылку register перенаправляет пользователя на страницу регистрации', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'register' }).click({ force: true });

    await expect(page).toHaveURL(/register/, { timeout: 20000 });
  });

  test('Проверка что нажатие на ссылку login перенаправляет пользователя на страницу входа', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'login' }).click({ force: true });

    await expect(page).toHaveURL(/login/, { timeout: 20000 });
  });

  test('Проверка что после регистрации в header отображается имя пользователя вместо ссылок', async ({
    page,
  }) => {
    await page.getByRole('link', { name: 'register' }).click({ force: true });

    await page.getByLabel('Ввод почты').fill('oleg@gmail.com');
    await page.getByLabel('Ввод имени').fill('oleg');
    await page.getByLabel('Ввод пароля').fill('sdfasdfasd!A234');
    await page.getByLabel('Подтверждение пароля').fill('sdfasdfasd!A234');
    await page.getByRole('button', { name: 'зарегестрироваться' }).click();

    await expect(page.getByText('oleg')).toBeVisible();
    await expect(page.getByRole('link', { name: 'register' })).not.toBeVisible();
    await expect(page.getByRole('link', { name: 'login' })).not.toBeVisible();
  });

  test('Проверка что кнопка "Ищу работу" корректно перенаправляет пользователя на нужную страницу', async ({ page }) => {
    await page.goto('/user/login')

    await page.getByRole('link', { name: 'Ищу работу' }).click()

    await expect(page).toHaveURL('/')
  })
  
  test('Проверка что кнопка "Ищу сотрудника" корректно перенаправляет пользователя на нужную страницу', async ({ page }) => {
    await page.getByRole('link', { name: 'Ищу сотрудника' }).click()
    
    await expect(page).toHaveURL('/employer/get-started')
  })
  
  test('Проверка что кнопка "Ищу сотрудника" корректно перенаправляет пользователя на нужную страницу при условии что пользователь зарегестрирован', async ({ page }) => {
    test.setTimeout(50000)
    
    await page.goto('/user/register')
    
    await page.getByLabel('Ввод почты').fill(`oleg2@gmail.com`);
    await page.getByLabel('Ввод имени').fill('olegasf');
    await page.getByLabel('Ввод пароля').fill('sdfasdfasd!A234');
    await page.getByLabel('Подтверждение пароля').fill('sdfasdfasd!A234');
    await page.getByRole('button', { name: 'зарегестрироваться' }).click();
    
    await page.getByRole('link', { name: 'Ищу сотрудника' }).click()
    
    await expect(page).toHaveURL('/employer', { timeout: 20000 })
  })
});
