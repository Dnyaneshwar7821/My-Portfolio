import js from "@eslint/js"
import globals from "globals"
import hooks from "eslint-plugin-react-hooks"
import ts from "typescript-eslint"
import { defineConfig, globalIgnores } from "eslint/config"
export default defineConfig([
  globalIgnores(["dist", ".next", "studio-backup.local", "next-env.d.ts"]),
  { files: ["**/*.{ts,tsx}"], extends: [ts.configs.recommended] },
  { files: ["**/*.{js,jsx}"], extends: [js.configs.recommended] },
  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    extends: [hooks.configs.flat.recommended],
    languageOptions: { globals: {...globals.browser,...globals.node}, parserOptions: { ecmaFeatures: { jsx: true } } },
  },
])
