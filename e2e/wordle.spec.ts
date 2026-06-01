import { test, expect } from '@playwright/test'

const SOLUTION = 'crane'

function gotoGame(page: import('@playwright/test').Page, solution = SOLUTION) {
  return page.goto(`/?solution=${solution}`)
}

async function clickKeys(page: import('@playwright/test').Page, word: string) {
  for (const letter of word) {
    await page.getByRole('button', { name: letter, exact: true }).click()
  }
}

async function submitWord(page: import('@playwright/test').Page, word: string) {
  await clickKeys(page, word)
  await page.getByRole('button', { name: 'Enter' }).click()
}

test.describe('Wordle E2E', () => {
  test.beforeEach(async ({ page }) => {
    await gotoGame(page)
  })

  test('page loads with grid and keyboard', async ({ page }) => {
    await expect(page).toHaveTitle('Wordle')
    const rows = page.locator('.grid > div')
    await expect(rows).toHaveCount(6)

    const keyboard = page.locator('button')
    await expect(keyboard.first()).toBeVisible()
  })

  test('typing letters fills the current row', async ({ page }) => {
    await clickKeys(page, 'hello')

    const currentRow = page.locator('.grid > div').first()
    const tiles = currentRow.locator('div')
    await expect(tiles.nth(0)).toHaveText('h')
    await expect(tiles.nth(1)).toHaveText('e')
    await expect(tiles.nth(2)).toHaveText('l')
    await expect(tiles.nth(3)).toHaveText('l')
    await expect(tiles.nth(4)).toHaveText('o')
  })

  test('backspace deletes the last letter', async ({ page }) => {
    await clickKeys(page, 'he')
    const currentRow = page.locator('.grid > div').first()
    const tiles = currentRow.locator('div')

    await expect(tiles.nth(0)).toHaveText('h')
    await expect(tiles.nth(1)).toHaveText('e')
    await expect(tiles.nth(2)).toHaveText('')

    await page.getByRole('button', { name: 'Backspace' }).click()

    await expect(tiles.nth(0)).toHaveText('h')
    await expect(tiles.nth(1)).toHaveText('')
  })

  test('submitting a valid guess shows color feedback', async ({ page }) => {
    await submitWord(page, 'fifty')

    const firstRow = page.locator('.grid > div').first()
    const tiles = firstRow.locator('[aria-label]')
    await expect(tiles).toHaveCount(5)

    for (let i = 0; i < 5; i++) {
      const label = await tiles.nth(i).getAttribute('aria-label')
      expect(label).toMatch(/, (green|yellow|grey)/)
    }
  })

  test('submitting an invalid word shows shake animation', async ({ page }) => {
    await submitWord(page, 'zzzzz')

    const firstRow = page.locator('.grid > div').first()
    await expect(firstRow).toHaveClass(/animate-shake/)
  })

  test('winning the game shows success modal', async ({ page }) => {
    await submitWord(page, 'crane')

    const modal = page.getByRole('dialog')
    await expect(modal).toBeVisible({ timeout: 3000 })
    await expect(modal.locator('#modal-title')).toHaveText('You Won!')
    await expect(modal.getByText('Guessed in 1 turn')).toBeVisible()
  })

  test('losing the game shows loss modal', async ({ page }) => {
    const wrongGuesses = ['fifty', 'bumpy', 'dusty', 'glyph', 'lynch', 'mound']
    for (const word of wrongGuesses) {
      await submitWord(page, word)
    }

    const modal = page.getByRole('dialog')
    await expect(modal).toBeVisible({ timeout: 5000 })
    await expect(modal.locator('#modal-title')).toHaveText('Game Over')
    await expect(modal.getByText(`The word was ${SOLUTION}`)).toBeVisible()
  })

  test('keyboard keys update color after guesses', async ({ page }) => {
    await submitWord(page, 'fifty')

    const keyF = page.getByRole('button', { name: 'f', exact: true })
    await expect(keyF).toHaveClass(/bg-wordle-darkgrey/)

    const keyI = page.getByRole('button', { name: 'i', exact: true })
    await expect(keyI).toHaveClass(/bg-wordle-darkgrey/)
  })

  test('theme toggle switches to dark mode', async ({ page }) => {
    const toggle = page.getByRole('button', { name: /switch to (dark|light) mode/i })
    await toggle.click()

    const html = page.locator('div.min-h-dvh')
    await expect(html).toHaveClass(/dark/)
  })

  test('play again starts a new game', async ({ page }) => {
    await submitWord(page, 'crane')

    const modal = page.getByRole('dialog')
    await expect(modal).toBeVisible({ timeout: 3000 })

    await modal.getByRole('button', { name: 'Play Again' }).click()

    await expect(modal).toBeHidden()

    const firstRow = page.locator('.grid > div').first()
    const tiles = firstRow.locator('div')
    for (let i = 0; i < 5; i++) {
      await expect(tiles.nth(i)).toHaveText('')
    }
  })
})
