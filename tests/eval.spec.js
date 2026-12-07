import {test, expect} from '@playwright/test'

test ('Read text using $eval',async ({page})=>{
    await page.goto('http://127.0.0.1:5500/eval.html');

    const headingText = await page.$eval ('#title', el => el.textContent);
    expect (headingText).toBe('Welcome to Playwright');
});