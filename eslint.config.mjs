import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
        },
      ],
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/domains/numerology/engine/internal/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/domains/numerology/engine/internal",
                "@/domains/numerology/engine/internal/*",
                "@/domains/numerology/engine/internal/**",
                "**/numerology/engine/internal",
                "**/numerology/engine/internal/*",
                "**/numerology/engine/internal/**",
              ],
              message:
                "The numerology engine internal module is not part of the application API.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/domains/numerology/engine/index.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["./internal", "./internal/*", "./internal/**"],
              message:
                "The public engine module does not import internal calculations.",
            },
          ],
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
