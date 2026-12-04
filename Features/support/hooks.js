import {Before,After,setDefaultTimeout} from '@cucumber/cucumber';
import {chromium} from '@playwright/test';

setDefaultTimeout(15 * 1000);

Before(async function(){
    console.log('================Before Hooks started ====================')
     this.browser = await chromium.launch({ headless: true });
     this.context = await this.browser.newContext();
     this.page = await this.context.newPage();
})

After(async function(){
    console.log('================After Hooks executed==================');
    if (this.context) {
        await this.context.close();
    }
    if (this.browser) {
        await this.browser.close();
    }
})


