import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  :root {
    --color-bg: #0c0c0f;
    --color-surface: #16161a;
    --color-surface-hover: #1e1e24;
    --color-border: #2a2a32;
    --color-border-hover: #3a3a46;
    --color-text: #ececf1;
    --color-text-secondary: #8e8ea0;
    --color-text-muted: #5a5a6e;
    --color-accent: #7c6aef;
    --color-accent-soft: rgba(124, 106, 239, 0.12);
    --color-error: #ef4444;
    --font-body: 'DM Sans', system-ui, sans-serif;
    --font-display: 'Sora', system-ui, sans-serif;
    --radius: 12px;
    --transition: 200ms ease;
  }

  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    font-family: var(--font-body);
    background: var(--color-bg);
    color: var(--color-text);
    line-height: 1.6;
    min-height: 100vh;
  }

  ::selection {
    background: var(--color-accent);
    color: #fff;
  }

  input {
    font-family: inherit;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border-width: 0;
  }
`;
