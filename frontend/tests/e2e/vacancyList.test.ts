import { test, expect } from '@playwright/test'

test.describe('VacancyList', () => {
    test('Проверка что первый рендер состоит из 20 вакансий', async ({ page }) => {
        page.goto('/')
        await expect(page.getByTestId('vacancy-card')).toHaveCount(20, { timeout: 50000 });
    })
})