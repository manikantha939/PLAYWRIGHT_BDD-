import { test as base } from 'playwright-bdd';
import * as Pages from '../page/index';
import { Page } from '@playwright/test';

type myFixture = {
  logInPage: Pages.LoginPage;
};

const createTestFunction =
  <T extends new (page: Page) => InstanceType<T>>(PageClass: T) =>
  (
    { page }: { page: Page },
    use: (fixture: InstanceType<T>) => Promise<void>
  ) =>
    use(new PageClass(page));

// export const test=base.extend<myFixture>({
//     logInPage: async({page}, use)=>{
//         const loginObj=new Pages.LoginPage(page);
//         await use(loginObj);
//     }
// })

export const test = base.extend<myFixture>({
  logInPage: createTestFunction(Pages.LoginPage),
});
