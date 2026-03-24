import globals from "globals";
import js from "@eslint/js";

export default [
  // Configuration for source files and server
  {
    files: ["src/**/*.js", "server.js", "*.js"],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
    rules: js.configs.recommended.rules,
  },
  // Configuration for test files
  {
    files: ["__tests__/**/*.js"],
    languageOptions: {
      globals: {
        ...globals.jest,
        ...globals.node,
      },
    },
    rules: js.configs.recommended.rules,
  },
];
