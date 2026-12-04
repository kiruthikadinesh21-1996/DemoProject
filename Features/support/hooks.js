import {Before,After} from '@cucumber/cucumber';
import {chromium} from '@playwright/test';

Before(async function(){
    console.log('================Before Hooks started ====================')
     this.browser = await chromium.launch();
     this.context = await this.browser.newContext();
     this.page = await this.context.newPage();
})

After(async function(){
    console.log('================After Hooks executed==================');
})


