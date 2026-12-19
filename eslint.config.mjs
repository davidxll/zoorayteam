import angular from 'angular-eslint';
import { defineConfig } from 'eslint/config';
import sort from 'eslint-plugin-simple-import-sort';
import ts from 'typescript-eslint';
export default defineConfig(
  {
    files: ['**/*.mjs'],
    plugins: { sort },
    rules: {
      curly: 'error',
      'sort/imports': 'error',
      'no-unused-vars': 'error',
    },
  },
  {
    files: ['**/*.ts'],
    extends: [ts.configs.recommended, angular.configs.tsRecommended],
    plugins: { sort },
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/prefer-on-push-component-change-detection': 'off',
      curly: 'error',
      'sort/imports': 'error',
      'sort/exports': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/explicit-member-accessibility': [
        'error',
        { accessibility: 'no-public' },
      ],
    },
  },
  {
    files: ['**/*.html'],
    extends: [angular.configs.templateRecommended],
    rules: { '@angular-eslint/template/prefer-control-flow': 'off' },
  },
);
