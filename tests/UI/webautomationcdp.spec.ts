import { test, expect } from '@playwright/test'
import { GooglePage } from '../../support/pageObjects/googlePage'
import { WikipediaPage } from '../../support/pageObjects/wikipediaPage'
import { BrowserFactory } from '../../utils/browserFactory'

test('Run automation using Chrome + CDP @cdp', async () => {
  test.skip(!!process.env.CI, 'CDP test runs only locally')
  test.setTimeout(60000)

  const browser = new BrowserFactory()
  const page = await browser.connectToCDP('http://localhost:9222')
  //"/c/Program Files/Google/Chrome/Application/chrome.exe" --remote-debugging-port=9222 --user-data-dir="/c/chrome-debug"
  const googlePage = new GooglePage(page)
  const wikiPage = new WikipediaPage(page)

  await googlePage.openGoogle()
  await googlePage.searchFor('Automation')
  await googlePage.openWikipediaResult()


  await expect(page).toHaveURL(/wikipedia/)

  const year = await wikiPage.getFirstYearMentioned()
  console.log('First Year in Page:', year)

  await wikiPage.captureScreenshot('wikipedia-cdp.png')
})