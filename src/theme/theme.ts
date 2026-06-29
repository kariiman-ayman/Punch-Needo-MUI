import { createTheme } from "@mui/material/styles";

function getCssVar(name: string, fallback: string): string {
  if (typeof document === "undefined") return fallback;
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

export const theme = createTheme({
  palette: {
    primary: {
      main: getCssVar("--color-primary", "#794834"),
      dark: getCssVar("--color-primary-dark", "#503221"),
    },
    background: {
      default: getCssVar("--color-bg", "#d7bdb0"),
    },
  },
  typography: {
    fontFamily: "inherit",
  },
  shape: {
    borderRadius: 12,
  },
});
