import { test, expect } from '@playwright/test'

test.describe('RegisterForm', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/user')
    })

    test('Проверка валидации пустой формы', async ({ page }) => {
        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await expect(page.getByText('Почта должна состоять не менее чем из 3-х символов')).toBeVisible()
        await expect(page.getByText('Имя должно состоять не менее чем из 1-й буквы')).toBeVisible()
        await expect(page.getByText('Пароль должен содержать как минимум 8-мь символов')).toBeVisible()
    })

    test('', async ({ page }) => {
        await page.getByLabel(/Введите почту:/i).fill('oleggmail.com')
        await page.getByLabel('Введите имя:').fill('oleg')
        await page.getByLabel('Введите пароль:').fill('14532safafA!sadf')
        await page.getByLabel('Подтвердите пароль:').fill('14532safafA!sadf')

        await expect(page.getByText('Некорректная почта')).toBeVisible()
    })
})