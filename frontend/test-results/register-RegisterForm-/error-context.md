# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: register.test.ts >> RegisterForm >> 
- Location: tests\e2e\register.test.ts:16:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByLabel(/Введите почту:/i)

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - banner [ref=e3]:
    - link "JOB" [ref=e5] [cursor=pointer]:
      - /url: /
    - generic [ref=e6]: oleg
  - main [ref=e7]:
    - generic [ref=e8]:
      - generic [ref=e9]:
        - generic [ref=e10]: "Введите почту:"
        - textbox "Ввод почты" [ref=e11]
      - generic [ref=e12]:
        - generic [ref=e13]: "Введите имя:"
        - textbox "Ввод имени" [ref=e14]
      - generic [ref=e15]:
        - generic [ref=e16]: "Введите пароль:"
        - textbox "Ввод пароля" [ref=e17]
      - generic [ref=e18]:
        - generic [ref=e19]: "Подтвердите пароль:"
        - textbox "Подтверждение пароля" [ref=e20]
      - button "зарегестрироваться" [ref=e21] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test'
  2  | 
  3  | test.describe('RegisterForm', () => {
  4  |     test.beforeEach(async ({ page }) => {
  5  |         await page.goto('/user')
  6  |     })
  7  | 
  8  |     test('Проверка валидации пустой формы', async ({ page }) => {
  9  |         await page.getByRole('button', { name: 'зарегестрироваться' }).click()
  10 | 
  11 |         await expect(page.getByText('Почта должна состоять не менее чем из 3-х символов')).toBeVisible()
  12 |         await expect(page.getByText('Имя должно состоять не менее чем из 1-й буквы')).toBeVisible()
  13 |         await expect(page.getByText('Пароль должен содержать как минимум 8-мь символов')).toBeVisible()
  14 |     })
  15 | 
  16 |     test('', async ({ page }) => {
  17 |         console.log(page)
  18 | 
> 19 |         await page.getByLabel(/Введите почту:/i).fill('oleggmail.com')
     |                                                  ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  20 |         await page.getByLabel('Введите имя:').fill('oleg')
  21 |         await page.getByLabel('Введите пароль:').fill('14532safafA!sadf')
  22 |         await page.getByLabel('Подтвердите пароль:').fill('14532safafA!sadf')
  23 | 
  24 |         await expect(page.getByText('Некорректная почта')).toBeVisible()
  25 |     })
  26 | })
```