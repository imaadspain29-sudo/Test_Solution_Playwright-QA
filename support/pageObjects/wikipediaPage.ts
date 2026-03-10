import { Page } from "@playwright/test"

export class WikipediaPage {
  constructor(private page: Page) {}

  async getFirstYearMentioned(): Promise<string | null> {
    const content = await this.page.locator('#mw-content-text .mw-parser-output').innerText()
    const yearMatch = content.match(/\b(17|18|19|20)\d{2}\b/)
    return yearMatch ? yearMatch[0] : null
  }

  async captureScreenshot(fileName = 'wikipediaScreenshot.png') {
    await this.page.waitForTimeout(1500)
    await this.page.screenshot({
      path: `test-results/${fileName}`
    })
  }
}