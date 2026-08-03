import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  html {
    font-family: ${({ theme }) =>
      theme.typography.fontFamily.primary};
  }

  body {
    min-width: 320px;
    min-height: 100vh;
    margin: 0;
    color: ${({ theme }) =>
      theme.colors.neutral.textPrimary};
    background: ${({ theme }) =>
      theme.colors.neutral.background};
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
  }

  button {
    cursor: pointer;
  }

  img,
  svg {
    display: block;
  }

  a {
    color: inherit;
  }
`;