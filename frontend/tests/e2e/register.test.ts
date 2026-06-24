import { test, expect } from '@playwright/test'

import db from '../helpers/db'

test.describe('RegisterForm', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/user/register')
        await page.evaluate(() => localStorage.removeItem('job_token'))
        await db.reset()
    })

    test('Проверка валидации пустой формы', async ({ page }) => {
        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await expect(page.getByText('Почта должна состоять не менее чем из 3-х символов')).toBeVisible()
        await expect(page.getByText('Имя должно состоять не менее чем из 1-й буквы')).toBeVisible()
        await expect(page.getByText('Пароль должен содержать как минимум 8-мь символов')).toBeVisible()
    })

    test('Проверка что при вводе неккоректной почты форма выдаёт ошибку', async ({ page }) => {
        await page.getByLabel('Ввод почты').fill('oleg@gmailcom')
        await page.getByLabel('Ввод имени').fill('oleg')
        await page.getByLabel('Ввод пароля').fill('14532safafA!sadf')
        await page.getByLabel('Подтверждение пароля').fill('14532safafA!sadf')

        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await expect(page.getByText('Некорректная почта')).toBeVisible()
    })

    test('Проверка что при вводе пароля без заглавной буквы форма выдаёт ошибку', async ({ page }) => {
        await page.getByLabel('Ввод почты').fill('oleg@gmail.com')
        await page.getByLabel('Ввод имени').fill('oleg')
        await page.getByLabel('Ввод пароля').fill('14532safaf!sadf')
        await page.getByLabel('Подтверждение пароля').fill('14532safaf!sadf')

        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await expect(page.getByText('Пароль должен содержать хотя бы одну заглавную (большую) букву')).toBeVisible()
    })

    test('Проверка что при вводе пароля без строчной буквы форма выдаёт ошибку', async ({ page }) => {
        await page.getByLabel('Ввод почты').fill('oleg@gmail.com')
        await page.getByLabel('Ввод имени').fill('oleg')
        await page.getByLabel('Ввод пароля').fill('145322222!A')
        await page.getByLabel('Подтверждение пароля').fill('145322222!A')

        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await expect(page.getByText('Пароль должен содержать хотя бы одну строчную (маленькую) букву')).toBeVisible()
    })

    test('Проверка что при вводе пароля без цифры форма выдаст ошибку', async ({ page }) => {
        await page.getByLabel('Ввод почты').fill('oleg@gmail.com')
        await page.getByLabel('Ввод имени').fill('oleg')
        await page.getByLabel('Ввод пароля').fill('sdfasdfasd!A')
        await page.getByLabel('Подтверждение пароля').fill('sdfasdfasd!A')

        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await expect(page.getByText('Пароль должен содержать хотя бы одну цифру')).toBeVisible()
    })

    test('Проверка что если подтверждаемый пароль не совпадет форма выдаст ошибку', async ({ page }) => {
        await page.getByLabel('Ввод почты').fill('oleg@gmail.com')
        await page.getByLabel('Ввод имени').fill('oleg')
        await page.getByLabel('Ввод пароля').fill('sdfasdfasd!A234')
        await page.getByLabel('Подтверждение пароля').fill('sdfasdfasd!A244141')

        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await expect(page.getByText('Пароли не совпадают')).toBeVisible()
    })

    test('Проверка что при нажатии submit кнопки с корректно введёнными данными кнопка меняет текст внутри', async ({ page }) => {
        await page.getByLabel('Ввод почты').fill('oleg@gmail.com')
        await page.getByLabel('Ввод имени').fill('oleg')
        await page.getByLabel('Ввод пароля').fill('sdfasdfasd!A234')
        await page.getByLabel('Подтверждение пароля').fill('sdfasdfasd!A244141')

        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        expect(page.getByRole('button', { name: '...регистрация' }))
    })

    test('Проверка что при вводе корректных данных после регистрации пользователя переносит на главную страницу', async ({ page }) => {
        await page.getByLabel('Ввод почты').fill(`oleg2@gmail.com`)
        await page.getByLabel('Ввод имени').fill('olegasf')
        await page.getByLabel('Ввод пароля').fill('sdfasdfasd!A234')
        await page.getByLabel('Подтверждение пароля').fill('sdfasdfasd!A234')

        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await expect(page).toHaveURL('/')
    })

    test('Проверка что при вводе данных уже существущего пользователя выводится сообщение о ошибке и страница остаётся прежней', async ({ page }) => {
        await page.getByLabel('Ввод почты').fill(`oleg2@gmail.com`)
        await page.getByLabel('Ввод имени').fill('olegasf')
        await page.getByLabel('Ввод пароля').fill('sdfasdfasd!A234')
        await page.getByLabel('Подтверждение пароля').fill('sdfasdfasd!A234')
        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await page.goto('/user/register')

        await page.getByLabel('Ввод почты').fill(`oleg2@gmail.com`)
        await page.getByLabel('Ввод имени').fill('olegasf')
        await page.getByLabel('Ввод пароля').fill('sdfasdfasd!A234')
        await page.getByLabel('Подтверждение пароля').fill('sdfasdfasd!A234')
        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        await expect(page.getByText('пользователь с таким именем или почтой уже существует')).toBeVisible()
        await expect(page).toHaveURL('/user/register')
    })

    test('Проверка что при выполненной регистрации добавляется токен входа', async ({ page }) => {
        await page.getByLabel('Ввод почты').fill(`oleg2@gmail.com`)
        await page.getByLabel('Ввод имени').fill('olegasf')
        await page.getByLabel('Ввод пароля').fill('sdfasdfasd!A234')
        await page.getByLabel('Подтверждение пароля').fill('sdfasdfasd!A234')

        await page.getByRole('button', { name: 'зарегестрироваться' }).click()

        expect(page.evaluate(() => localStorage.getItem('job_token'))).not.toBeNull()
        expect(page.evaluate(() => localStorage.getItem('job_token'))).not.toBe("")
    })
})