import { test, expect } from '@playwright/test'

import db from '../helpers/db'

test.describe('LoginForm', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/user/login')
        await page.evaluate(() => localStorage.removeItem('job_token'))
        await db.reset()
    })

    test('Проверка что при попытке отправить пустую форму показываются ошибки', async ({ page }) => {
        await page.getByRole('button', { name: 'войти' }).click()

        await expect(page.getByText('Введите почту или имя пользователя')).toBeVisible()
        await expect(page.getByText('Введите пароль')).toBeVisible()
    })

    test('Проверка что при попытке отправить форму без пароля форма выдаст нужные ошибки', async ({ page }) => {
        await page.getByRole('button', { name: 'войти' }).click()
        await page.getByRole('textbox', { name: 'ввод идентификатора' }).fill('oleg')

        await expect(page.getByText('Введите почту или имя пользователя')).not.toBeVisible()
        await expect(page.getByText('Введите пароль')).toBeVisible()
    })

    test('Проверка что при попытке отправить форму без идентификатора форма выдаст нужные ошибки', async ({ page }) => {
        await page.getByRole('button', { name: 'войти' }).click()
        await page.getByRole('textbox', { name: 'ввод пароля' }).fill('123514asdfasA!')

        await expect(page.getByText('Введите почту или имя пользователя')).toBeVisible()
        await expect(page.getByText('Введите пароль')).not.toBeVisible()
    })

    test('Проверка что при попытке входа несуществующего пользователя форма выдаст ошибку', async ({ page }) => {
        await page.getByRole('textbox', { name: 'ввод идентификатора' }).fill('oleg')
        await page.getByRole('textbox', { name: 'ввод пароля' }).fill('1232314asfasfA!')
        await page.getByRole('button', { name: 'войти' }).click()

        await expect(page.getByText('Неверный логин или пароль')).toBeVisible()
    })

    test('Проверка что при нажатии submit кнопки с корректно введёнными данными кнопка меняет текст внутри', async ({ page }) => {
        await page.goto('/user/register')

        await page.getByLabel('Ввод почты').fill('oleg@gmail.com')
        await page.getByLabel('Ввод имени').fill('oleg')
        await page.getByLabel('Ввод пароля').fill('14532safafA!sadf')
        await page.getByLabel('Подтверждение пароля').fill('14532safafA!sadf')
        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await page.goto('/user/login')

        await page.getByRole('textbox', { name: 'ввод идентификатора' }).fill('oleg')
        await page.getByRole('textbox', { name: 'ввод пароля' }).fill('14532safafA!sadf')
        await page.getByRole('button', { name: 'войти' }).click()

        expect(page.getByRole('button', { name: '...вход' }))
    })

    test('Проверка что при попытке входа существующего пользователя с корректно введёнными данными форма делает перенос на главную и не выдаёт ошибок', async ({ page }) => {
        await page.goto('/user/register')

        await page.getByLabel('Ввод почты').fill('oleg@gmail.com')
        await page.getByLabel('Ввод имени').fill('oleg')
        await page.getByLabel('Ввод пароля').fill('14532safafA!sadf')
        await page.getByLabel('Подтверждение пароля').fill('14532safafA!sadf')
        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await page.goto('/user/login')

        await page.getByRole('textbox', { name: 'ввод идентификатора' }).fill('oleg')
        await page.getByRole('textbox', { name: 'ввод пароля' }).fill('14532safafA!sadf')
        await page.getByRole('button', { name: 'войти' }).click()

        await expect(page.getByText('Неверный логин или пароль')).not.toBeVisible()
        await expect(page).toHaveURL('/', { timeout: 50000 })
    })

    test('Проверка что при выполненном входе в аккаунт добавляется токен входа', async ({ page }) => {
        await page.goto('/user/register')

        await page.getByLabel('Ввод почты').fill('oleg@gmail.com')
        await page.getByLabel('Ввод имени').fill('oleg')
        await page.getByLabel('Ввод пароля').fill('14532safafA!sadf')
        await page.getByLabel('Подтверждение пароля').fill('14532safafA!sadf')
        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await page.goto('/user/login')

        await page.evaluate(() => localStorage.removeItem('job_token'))

        await page.getByRole('textbox', { name: 'ввод идентификатора' }).fill('oleg')
        await page.getByRole('textbox', { name: 'ввод пароля' }).fill('14532safafA!sadf')
        await page.getByRole('button', { name: 'войти' }).click()

        expect(page.evaluate(() => localStorage.getItem('job_token'))).not.toBeNull()
        expect(page.evaluate(() => localStorage.getItem('job_token'))).not.toBe("")
    })
})
