const js = require('@eslint/js');
const globals = require('globals');
const tsParser = require('@typescript-eslint/parser');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const reactPlugin = require('eslint-plugin-react');
const reactHooksPlugin = require('eslint-plugin-react-hooks');
const unusedImports = require('eslint-plugin-unused-imports');
const importPlugin = require('eslint-plugin-import');
const prettierConfig = require('eslint-config-prettier');
const rnxKitPlugin = require('@rnx-kit/eslint-plugin');

module.exports = [
  js.configs.recommended,

  // Source code (app + src)
  {
    files: ['**/*.{ts,tsx}'],
    ignores: ['**/*.config.js', '**/*.config.ts'],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.browser,
      },
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
      'unused-imports': unusedImports,
      import: importPlugin,
      '@rnx-kit': rnxKitPlugin,
    },
    settings: {
      react: { version: 'detect' },
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: './tsconfig.json',
        },
      },
    },
    rules: {
      ...tsPlugin.configs.recommended.rules,
      ...reactPlugin.configs.recommended.rules,
      ...reactHooksPlugin.configs.recommended.rules,
      ...rnxKitPlugin.configs.recommended.rules,

      'no-undef': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'unused-imports/no-unused-imports': 'error',
    },
  },

  // Test files (Jest globals)
  {
    files: ['**/__tests__/**/*.{ts,tsx}', '**/*.test.{ts,tsx}'],
    languageOptions: {
      globals: {
        ...globals.jest,
      },
    },
  },

  // Node-based config files (babel.config.js, metro.config.js, dll)
  {
    files: ['*.config.js', '.prettierrc.js', 'jest.config.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        ...globals.node,
      },
    },
  },

  prettierConfig,

  {
    ignores: ['node_modules', 'android', 'ios', 'dist', 'build', 'coverage'],
  },
];
