import { chromium, Browser, BrowserContext, Page } from "@playwright/test";

export class BrowserFactory {
  browser!: Browser
  context!: BrowserContext
  page!: Page

  async launch() {
  const isCI = !!process.env.CI
  this.browser = await chromium.launch({ headless: isCI })
  this.context = await this.browser.newContext({
    viewport: { width: 1280, height: 720 }
  })
  this.page = await this.context.newPage()
  return this.page
}

  async connectToCDP(endpoint: string) {
    this.browser = await chromium.connectOverCDP(endpoint);

    const contexts = this.browser.contexts()
    if (!contexts.length) {
      throw new Error("No context found in attached browser");
    }
    this.context = contexts[0]
    const pages = this.context.pages()
    
    this.page = pages.length ? pages[0] : await this.context.newPage()
    return this.page
  }
}