// Generated from: tests\UI_Test\feature\login.feature
import { test } from '../../../../tests/UI_Test/fixture/fixtures.ts';

test.describe('Verify login', () => {
  test(
    'Verify user is able to login with valid credentials',
    { tag: ['@login'] },
    async ({ Given, When, Then, And, logInPage, page }) => {
      await Given(
        'I navigate to "https://ecommerce-playground.lambdatest.io/"',
        null,
        { logInPage }
      );
      await And('I click on My account', null, { logInPage });
      await And(
        'I enter E-Mail Address "pranav@testroverautomation.com"',
        null,
        { logInPage }
      );
      await And('I enter password "Test1234"', null, { logInPage });
      await When('I click on submit button', null, { logInPage });
      await Then('I should verify url contains "route=account/account"', null, {
        page,
      });
    }
  );

  test.describe('Verify user is not able login with following "<emailaddress>" and "<password>"', () => {
    test(
      'Verify user is not able login with following "xzy@gmail.com" and "TesMeTest"',
      { tag: ['@login'] },
      async ({ Given, When, Then, And, logInPage }) => {
        await Given(
          'I navigate to "https://ecommerce-playground.lambdatest.io/"',
          null,
          { logInPage }
        );
        await And('I click on My account', null, { logInPage });
        await And('I enter E-Mail Address "xzy@gmail.com"', null, {
          logInPage,
        });
        await And('I enter password "TesMeTest"', null, { logInPage });
        await When('I click on submit button', null, { logInPage });
        await Then(
          'I should verify user is not able to login and url contains "route=account/login"'
        );
      }
    );

    test(
      'Verify user is not able login with following "srk@testroverautomation.com" and "Jawan123"',
      { tag: ['@login'] },
      async ({ Given, When, Then, And, logInPage }) => {
        await Given(
          'I navigate to "https://ecommerce-playground.lambdatest.io/"',
          null,
          { logInPage }
        );
        await And('I click on My account', null, { logInPage });
        await And(
          'I enter E-Mail Address "srk@testroverautomation.com"',
          null,
          { logInPage }
        );
        await And('I enter password "Jawan123"', null, { logInPage });
        await When('I click on submit button', null, { logInPage });
        await Then(
          'I should verify user is not able to login and url contains "route=account/login"'
        );
      }
    );

    test(
      'Verify user is not able login with following "testerrgreat@123.com" and "Tesrxzy123"',
      { tag: ['@login'] },
      async ({ Given, When, Then, And, logInPage }) => {
        await Given(
          'I navigate to "https://ecommerce-playground.lambdatest.io/"',
          null,
          { logInPage }
        );
        await And('I click on My account', null, { logInPage });
        await And('I enter E-Mail Address "testerrgreat@123.com"', null, {
          logInPage,
        });
        await And('I enter password "Tesrxzy123"', null, { logInPage });
        await When('I click on submit button', null, { logInPage });
        await Then(
          'I should verify user is not able to login and url contains "route=account/login"'
        );
      }
    );

    test(
      'Verify user is not able login with following "srk_jawan@test.com" and "great123"',
      { tag: ['@login'] },
      async ({ Given, When, Then, And, logInPage }) => {
        await Given(
          'I navigate to "https://ecommerce-playground.lambdatest.io/"',
          null,
          { logInPage }
        );
        await And('I click on My account', null, { logInPage });
        await And('I enter E-Mail Address "srk_jawan@test.com"', null, {
          logInPage,
        });
        await And('I enter password "great123"', null, { logInPage });
        await When('I click on submit button', null, { logInPage });
        await Then(
          'I should verify user is not able to login and url contains "route=account/login"'
        );
      }
    );
  });
});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [
    ({}, use) => use('tests\\UI_Test\\feature\\login.feature'),
    { scope: 'test', box: true },
  ],
  $bddFileData: [({}, use) => use(bddFileData), { scope: 'test', box: true }],
});

const bddFileData = [
  // bdd-data-start
  {
    pwTestLine: 6,
    pickleLine: 9,
    tags: ['@login'],
    steps: [
      {
        pwStepLine: 7,
        gherkinStepLine: 10,
        keywordType: 'Context',
        textWithKeyword:
          'Given I navigate to "https://ecommerce-playground.lambdatest.io/"',
        stepMatchArguments: [
          {
            group: {
              start: 14,
              value: '"https://ecommerce-playground.lambdatest.io/"',
              children: [
                {
                  start: 15,
                  value: 'https://ecommerce-playground.lambdatest.io/',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 8,
        gherkinStepLine: 11,
        keywordType: 'Context',
        textWithKeyword: 'And I click on My account',
        stepMatchArguments: [],
      },
      {
        pwStepLine: 9,
        gherkinStepLine: 12,
        keywordType: 'Context',
        textWithKeyword:
          'And I enter E-Mail Address "pranav@testroverautomation.com"',
        stepMatchArguments: [
          {
            group: {
              start: 23,
              value: '"pranav@testroverautomation.com"',
              children: [
                {
                  start: 24,
                  value: 'pranav@testroverautomation.com',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 10,
        gherkinStepLine: 13,
        keywordType: 'Context',
        textWithKeyword: 'And I enter password "Test1234"',
        stepMatchArguments: [
          {
            group: {
              start: 17,
              value: '"Test1234"',
              children: [
                { start: 18, value: 'Test1234', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 11,
        gherkinStepLine: 14,
        keywordType: 'Action',
        textWithKeyword: 'When I click on submit button',
        stepMatchArguments: [],
      },
      {
        pwStepLine: 12,
        gherkinStepLine: 15,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should verify url contains "route=account/account"',
        stepMatchArguments: [
          {
            group: {
              start: 29,
              value: '"route=account/account"',
              children: [
                {
                  start: 30,
                  value: 'route=account/account',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
    ],
  },
  {
    pwTestLine: 17,
    pickleLine: 27,
    tags: ['@login'],
    steps: [
      {
        pwStepLine: 18,
        gherkinStepLine: 18,
        keywordType: 'Context',
        textWithKeyword:
          'Given I navigate to "https://ecommerce-playground.lambdatest.io/"',
        stepMatchArguments: [
          {
            group: {
              start: 14,
              value: '"https://ecommerce-playground.lambdatest.io/"',
              children: [
                {
                  start: 15,
                  value: 'https://ecommerce-playground.lambdatest.io/',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 19,
        gherkinStepLine: 19,
        keywordType: 'Context',
        textWithKeyword: 'And I click on My account',
        stepMatchArguments: [],
      },
      {
        pwStepLine: 20,
        gherkinStepLine: 20,
        keywordType: 'Context',
        textWithKeyword: 'And I enter E-Mail Address "xzy@gmail.com"',
        stepMatchArguments: [
          {
            group: {
              start: 23,
              value: '"xzy@gmail.com"',
              children: [
                {
                  start: 24,
                  value: 'xzy@gmail.com',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 21,
        gherkinStepLine: 21,
        keywordType: 'Context',
        textWithKeyword: 'And I enter password "TesMeTest"',
        stepMatchArguments: [
          {
            group: {
              start: 17,
              value: '"TesMeTest"',
              children: [
                { start: 18, value: 'TesMeTest', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 22,
        gherkinStepLine: 22,
        keywordType: 'Action',
        textWithKeyword: 'When I click on submit button',
        stepMatchArguments: [],
      },
      {
        pwStepLine: 23,
        gherkinStepLine: 23,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should verify user is not able to login and url contains "route=account/login"',
        stepMatchArguments: [
          {
            group: {
              start: 59,
              value: '"route=account/login"',
              children: [
                {
                  start: 60,
                  value: 'route=account/login',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
    ],
  },
  {
    pwTestLine: 26,
    pickleLine: 28,
    tags: ['@login'],
    steps: [
      {
        pwStepLine: 27,
        gherkinStepLine: 18,
        keywordType: 'Context',
        textWithKeyword:
          'Given I navigate to "https://ecommerce-playground.lambdatest.io/"',
        stepMatchArguments: [
          {
            group: {
              start: 14,
              value: '"https://ecommerce-playground.lambdatest.io/"',
              children: [
                {
                  start: 15,
                  value: 'https://ecommerce-playground.lambdatest.io/',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 28,
        gherkinStepLine: 19,
        keywordType: 'Context',
        textWithKeyword: 'And I click on My account',
        stepMatchArguments: [],
      },
      {
        pwStepLine: 29,
        gherkinStepLine: 20,
        keywordType: 'Context',
        textWithKeyword:
          'And I enter E-Mail Address "srk@testroverautomation.com"',
        stepMatchArguments: [
          {
            group: {
              start: 23,
              value: '"srk@testroverautomation.com"',
              children: [
                {
                  start: 24,
                  value: 'srk@testroverautomation.com',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 30,
        gherkinStepLine: 21,
        keywordType: 'Context',
        textWithKeyword: 'And I enter password "Jawan123"',
        stepMatchArguments: [
          {
            group: {
              start: 17,
              value: '"Jawan123"',
              children: [
                { start: 18, value: 'Jawan123', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 31,
        gherkinStepLine: 22,
        keywordType: 'Action',
        textWithKeyword: 'When I click on submit button',
        stepMatchArguments: [],
      },
      {
        pwStepLine: 32,
        gherkinStepLine: 23,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should verify user is not able to login and url contains "route=account/login"',
        stepMatchArguments: [
          {
            group: {
              start: 59,
              value: '"route=account/login"',
              children: [
                {
                  start: 60,
                  value: 'route=account/login',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
    ],
  },
  {
    pwTestLine: 35,
    pickleLine: 29,
    tags: ['@login'],
    steps: [
      {
        pwStepLine: 36,
        gherkinStepLine: 18,
        keywordType: 'Context',
        textWithKeyword:
          'Given I navigate to "https://ecommerce-playground.lambdatest.io/"',
        stepMatchArguments: [
          {
            group: {
              start: 14,
              value: '"https://ecommerce-playground.lambdatest.io/"',
              children: [
                {
                  start: 15,
                  value: 'https://ecommerce-playground.lambdatest.io/',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 37,
        gherkinStepLine: 19,
        keywordType: 'Context',
        textWithKeyword: 'And I click on My account',
        stepMatchArguments: [],
      },
      {
        pwStepLine: 38,
        gherkinStepLine: 20,
        keywordType: 'Context',
        textWithKeyword: 'And I enter E-Mail Address "testerrgreat@123.com"',
        stepMatchArguments: [
          {
            group: {
              start: 23,
              value: '"testerrgreat@123.com"',
              children: [
                {
                  start: 24,
                  value: 'testerrgreat@123.com',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 39,
        gherkinStepLine: 21,
        keywordType: 'Context',
        textWithKeyword: 'And I enter password "Tesrxzy123"',
        stepMatchArguments: [
          {
            group: {
              start: 17,
              value: '"Tesrxzy123"',
              children: [
                {
                  start: 18,
                  value: 'Tesrxzy123',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 40,
        gherkinStepLine: 22,
        keywordType: 'Action',
        textWithKeyword: 'When I click on submit button',
        stepMatchArguments: [],
      },
      {
        pwStepLine: 41,
        gherkinStepLine: 23,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should verify user is not able to login and url contains "route=account/login"',
        stepMatchArguments: [
          {
            group: {
              start: 59,
              value: '"route=account/login"',
              children: [
                {
                  start: 60,
                  value: 'route=account/login',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
    ],
  },
  {
    pwTestLine: 44,
    pickleLine: 30,
    tags: ['@login'],
    steps: [
      {
        pwStepLine: 45,
        gherkinStepLine: 18,
        keywordType: 'Context',
        textWithKeyword:
          'Given I navigate to "https://ecommerce-playground.lambdatest.io/"',
        stepMatchArguments: [
          {
            group: {
              start: 14,
              value: '"https://ecommerce-playground.lambdatest.io/"',
              children: [
                {
                  start: 15,
                  value: 'https://ecommerce-playground.lambdatest.io/',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 46,
        gherkinStepLine: 19,
        keywordType: 'Context',
        textWithKeyword: 'And I click on My account',
        stepMatchArguments: [],
      },
      {
        pwStepLine: 47,
        gherkinStepLine: 20,
        keywordType: 'Context',
        textWithKeyword: 'And I enter E-Mail Address "srk_jawan@test.com"',
        stepMatchArguments: [
          {
            group: {
              start: 23,
              value: '"srk_jawan@test.com"',
              children: [
                {
                  start: 24,
                  value: 'srk_jawan@test.com',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 48,
        gherkinStepLine: 21,
        keywordType: 'Context',
        textWithKeyword: 'And I enter password "great123"',
        stepMatchArguments: [
          {
            group: {
              start: 17,
              value: '"great123"',
              children: [
                { start: 18, value: 'great123', children: [{ children: [] }] },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
      {
        pwStepLine: 49,
        gherkinStepLine: 22,
        keywordType: 'Action',
        textWithKeyword: 'When I click on submit button',
        stepMatchArguments: [],
      },
      {
        pwStepLine: 50,
        gherkinStepLine: 23,
        keywordType: 'Outcome',
        textWithKeyword:
          'Then I should verify user is not able to login and url contains "route=account/login"',
        stepMatchArguments: [
          {
            group: {
              start: 59,
              value: '"route=account/login"',
              children: [
                {
                  start: 60,
                  value: 'route=account/login',
                  children: [{ children: [] }],
                },
                { children: [{ children: [] }] },
              ],
            },
            parameterTypeName: 'string',
          },
        ],
      },
    ],
  },
]; // bdd-data-end
