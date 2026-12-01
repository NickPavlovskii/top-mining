import { test, expect } from '@playwright/test'
import { gotoApp } from './helpers/index.js'

/**
 * SSR карточки org не видит Playwright-моки (серверный useFetch).
 * Smoke: страница открывается. Форму отзыва допишите, когда backend отдаёт org,
 * или после client-side перехода по NuxtLink (тогда сработает мок POST /reviews).
 */
test.describe('Отзыв об организации', () => {
  test.beforeEach(async ({ page }) => {
    await gotoApp(page, '/sale_asic/test-miner')
  })

  test('открывает страницу организации', async ({ page }) => {
    await expect(page.locator('main.sale-asic-page')).toBeVisible()
  })
})
