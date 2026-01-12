import tseslint from "typescript-eslint";
import prettierConfig from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";

export default [
    ...tseslint.configs.recommended,
    {
        plugins: {
            prettier: prettierPlugin,
        },

        rules: {
            ...tseslint.configs.recommended.rules,
            ...prettierConfig.rules,
            "@typescript-eslint/no-unused-vars": "warn",
            "no-console": "warn",
            semi: ["error", "always"],
            quotes: ["error", "double"],
            "prettier/prettier": "error",
        },
    },
];
