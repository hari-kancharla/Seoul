import { expect, test } from '@playwright/test'

test('app loads with the shipped font and the ground token', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Seoul' })).toBeVisible()
  const fontLoaded = await page.evaluate(async () => {
    await document.fonts.ready
    return document.fonts.check('600 17px "Schibsted Grotesk"')
  })
  expect(fontLoaded).toBe(true)
  const ground = await page.locator('main').evaluate((el) => getComputedStyle(el).backgroundColor)
  expect(ground).toBe('rgb(243, 244, 245)')
})
