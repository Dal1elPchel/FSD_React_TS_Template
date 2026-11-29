
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
    {
        ignores: ['dist', 'node_modules'],
    },
    {
        files: ['**/*.{ts,tsx}'],

        extends: [js.configs.recommended, ...tseslint.configs.recommended],

        languageOptions: {
            ecmaVersion: 'latest',
            globals: globals.browser,
        },

        plugins: {
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
            'simple-import-sort': simpleImportSort,
        },

        rules: {
            ...reactHooks.configs.recommended.rules,

            // Сортировка импортов и экспортов
            'simple-import-sort/imports': 'error',
            'simple-import-sort/exports': 'error',

            // Проверка React Fast Refresh
            'react-refresh/only-export-components': [
                'warn',
                { allowConstantExport: true },
            ],

            // Неиспользуемые переменные
            '@typescript-eslint/no-unused-vars': [
                'warn',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                },
            ],
        },
    },
    prettier,
);
