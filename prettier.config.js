/** @type {import('prettier').Config} */
module.exports = {
  // Line length
  printWidth: 100,
  
  // Indentation
  tabWidth: 2,
  useTabs: false,
  
  // Semicolons
  semi: true,
  
  // Quotes
  singleQuote: false,
  quoteProps: "as-needed",
  jsxSingleQuote: false,
  
  // Trailing commas
  trailingComma: "es5",
  
  // Brackets
  bracketSpacing: true,
  bracketSameLine: false,
  
  // Arrow functions
  arrowParens: "always",
  
  // Line endings
  endOfLine: "lf",
  
  // Prose wrap
  proseWrap: "preserve",
  
  // HTML whitespace
  htmlWhitespaceSensitivity: "css",
  
  // Embedded language formatting
  embeddedLanguageFormatting: "auto",
  
  // Single attribute per line
  singleAttributePerLine: false,
  
  // Plugins
  plugins: [],
  
  // Overrides
  overrides: [
    {
      files: "*.md",
      options: {
        proseWrap: "always",
      },
    },
    {
      files: "*.json",
      options: {
        printWidth: 80,
      },
    },
  ],
};
