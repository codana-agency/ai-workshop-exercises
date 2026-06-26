// Flat ESLint config (ESLint v9+).
//
// EXERCISE: deze lint-config is bewust TE SOEPEL. Ze laat ongewenst gedrag door
// (any, console.log, losse gelijkheid, ongebruikte variabelen ...). Scherp de
// guards hier aan zodat de agent gedwongen wordt netjes te werken. Stuur NIET
// via prompts — enkel via deze regels, de tests, de hook en de CI.
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

export default tseslint.config(
  {
    ignores: ['dist/**', 'node_modules/**', 'coverage/**'],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
    },
    rules: {
      // Bewust uitgezet/afgezwakt — dit is wat je mag aanscherpen:
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'no-console': 'off',
      eqeqeq: 'off',
      'prefer-const': 'off',
    },
  },
);
