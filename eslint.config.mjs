import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextCoreWebVitals,
  {
    // **/._* : macOS AppleDouble junk files that appear on exFAT volumes.
    ignores: [
      ".next/**",
      "node_modules/**",
      ".opencode/**",
      ".npm-cache/**",
      "**/._*",
    ],
  },
];

export default eslintConfig;
