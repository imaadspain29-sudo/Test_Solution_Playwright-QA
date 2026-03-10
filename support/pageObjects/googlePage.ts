import { Page } from "@playwright/test"

export class GooglePage {
  constructor(private page: Page) {}

  async openGoogle() {
    await this.page.goto("https://www.google.com")
    await this.acceptCookiesIfPresent()
  }

  async acceptCookiesIfPresent() {
    const acceptButton = this.page.locator('#L2AGLb')
    if (await acceptButton.isVisible().catch(() => false)) {
      await acceptButton.click()
    }
  }

  async searchFor(term: string) {
    const searchBox = this.page.locator('textarea[name="q"]')
    await searchBox.waitFor({ state: 'visible' })
    await searchBox.fill(term)
    await searchBox.press('Enter')
  }

  async isTrafficBlocked(): Promise<boolean> {
  return this.page.url().includes('/sorry/')
}

  async openWikipediaResult() {
  const wikiLink = this.page.locator('a[href*="wikipedia.org"]').first()

  if (await wikiLink.isVisible().catch(() => false)) {
    await wikiLink.click()
  } else {
    throw new Error('Wikipedia link not found in Google results')
  }
}
}