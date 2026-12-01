import { test, expect } from '@playwright/test'
import { gotoApp } from './helpers/index.js'

/**
 * Smoke формы лида. Полный POST-сценарий допишите сами:
 * 1) fill контакт + checkbox
 * 2) waitForResponse('/api/leads')
 * 3) click Отправить
 * 4) expect toast «Заявка отправлена»
 * Мок POST уже есть в helpers/install-api-mocks.js
 */
test.describe('Заявка из футера (лид)', () => {
  test.beforeEach(async ({ page }) => {
    await gotoApp(page, '/')
  })

  test('показывает форму контакта в футере', async ({ page }) => {
    const contact = page.locator('footer .site-footer__contact')
    await expect(contact.getByText('Есть вопросы?')).toBeVisible()
    await expect(contact.getByPlaceholder('Телефон Telegram')).toBeVisible()
    await expect(contact.getByRole('button', { name: 'Отправить' })).toBeDisabled()
  })

  test('кнопка отправки активна только после согласия', async ({ page }) => {
    const form = page.locator('footer form.site-footer__contact-form')
    const submit = form.getByRole('button', { name: 'Отправить' })

    await form.getByPlaceholder('Телефон Telegram').fill('+79990001122')
    await expect(submit).toBeDisabled()

    await form.locator('.site-footer__contact-consent input[type="checkbox"]').check()
    await expect(submit).toBeEnabled()
  })

  test('отправить заявкуэ', async ({page}) => {
    
  }
) 
})
