import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import json from "@eslint/json";
import { defineConfig } from "eslint/config";
import playwright from "eslint-plugin-playwright";


// export default defineConfig([
//   { files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], plugins: { js }, extends: ["js/recommended"], languageOptions: { globals: {...globals.browser, ...globals.node} } },
//   tseslint.configs.recommended,
//   { files: ["**/*.json"], plugins: { json }, language: "json/json", extends: ["json/recommended"] },
// ]);

export default defineConfig([
{
  files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
  languageOptions: {
    parser: tseslint.parser,
    globals: { ...globals.browser, ...globals.node },
  },
  plugins: { js, '@typescript-eslint': tseslint.plugin },
  extends: [
    js.configs.recommended,
    ...tseslint.configs.recommended, 
    playwright.configs["flat/recommended"],
  ],
  rules:{
    "playwright/no-standalone-expect": "off",
    "no-restricted-syntax": [
      "error",
      {
        selector: "CallExpression[calleeobject.name='page'][callee.property.name='pause']",
        message: "Do not use page.pause() in tests",
      }, 
    ],
  },
},
  {
    files: ["**/*.json"],
    plugins: { json },
    language: "json/json",
    extends: ["json/recommended"],
  }
]);
