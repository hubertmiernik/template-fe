import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import reactPlugin from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import jsxA11y from "eslint-plugin-jsx-a11y";
import prettier from "eslint-config-prettier";
import storybook from "eslint-plugin-storybook";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  // Global ignores
  globalIgnores(["dist", "node_modules", "*.config.js"]),

  // TypeScript/React files
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactPlugin.configs.flat.recommended,
      reactPlugin.configs.flat["jsx-runtime"], // React 19 - no need to import React
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      jsxA11y.flatConfigs.recommended,
    ],
    languageOptions: {
      ecmaVersion: 2022,
      globals: {
        ...globals.browser,
        ...globals.es2022,
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    settings: {
      react: {
        version: "detect", // Auto-detect React version
      },
    },
    rules: {
      // TypeScript - disable rules already covered by TypeScript
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],

      // React
      "react/prop-types": "off", // TypeScript replaces prop-types
      "react/display-name": "off", // Often unnecessary with arrow functions
      // Allow custom attributes from libraries (cmdk, GridStack)
      "react/no-unknown-property": [
        "error",
        {
          ignore: [
            "cmdk-input-wrapper",
            "gs-id",
            "gs-x",
            "gs-y",
            "gs-w",
            "gs-h",
            "gs-min-w",
            "gs-max-w",
            "gs-min-h",
            "gs-max-h",
          ],
        },
      ],

      // React Refresh
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },

  // Storybook files
  ...storybook.configs["flat/recommended"],

  // Prettier must be LAST - disables conflicting rules
  prettier,
]);
