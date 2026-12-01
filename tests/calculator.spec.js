import { test, expect } from '@playwright/test'
import { gotoApp } from './helpers/index.js'

test.describe('Майнинг-калькулятор', () => {
  test.beforeEach(async ({ page }) => {
    await gotoApp(page, '/calculator')
  })

  test('отображает hero и форму калькулятора', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /КАЛЬКУЛЯТОР/i }).first()).toBeVisible()
    await expect(page.getByRole('heading', { name: /ДОХОДНОСТИ/i }).first()).toBeVisible()
    await expect(
      page.getByRole('region', { name: 'Калькулятор доходности', exact: true }),
    ).toBeVisible()
  })

  test('показывает шаг выбора модели', async ({ page }) => {
    await expect(page.getByText('Выберите модель').first()).toBeVisible()
    await expect(page.getByRole('button', { name: 'Рассчитать' })).toBeVisible()
  })

  test('содержит блок конвертера хешрейта', async ({ page }) => {
    await expect(page.getByText('Конвертер хешрейта').first()).toBeVisible()
    await expect(page.getByRole('link', { name: 'Перейти' }).first()).toBeVisible()
  })

  test('показывает вкладки типа устройства ASIC / GPU / CPU', async ({ page }) => {
    const form = page.locator('.calculator-form')
    await expect(form.locator('.calculator-form__tab', { hasText: 'ASIC' })).toBeVisible()
    await expect(form.locator('.calculator-form__tab', { hasText: 'GPU' })).toBeVisible()
    await expect(form.locator('.calculator-form__tab', { hasText: 'CPU' })).toBeVisible()
  })
})
