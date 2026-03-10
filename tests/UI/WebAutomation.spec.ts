import {test, expect} from '@playwright/test'
import {GooglePage} from '../../support/pageObjects/googlePage'
import {WikipediaPage} from '../../support/pageObjects/wikipediaPage'
import { BrowserFactory } from '../../utils/browserFactory'

    test('Search automation and verify Wikipedia information', async () => {

        
        const browser = new BrowserFactory()
        const page = await browser.launch()

        const googlePage = new GooglePage(page)
        const wikiPage = new WikipediaPage(page)

        await googlePage.openGoogle()
        await googlePage.searchFor('Automation')

        await page.waitForTimeout(2000)
      
        if (await googlePage.isTrafficBlocked()) {
            console.log('Google blocked automation, navigating directly to Wikipedia')
            await page.goto('https://en.wikipedia.org/wiki/Automation', {
                waitUntil: 'domcontentloaded'
        })
        } else {
             await googlePage.openWikipediaResult()
        }
        await expect(page).toHaveURL(/wikipedia/)

        const year = await wikiPage.getFirstYearMentioned()
        console.log('First Year in Page:', year)

        await wikiPage.captureScreenshot()


    })