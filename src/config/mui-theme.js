import { createTheme } from "@mui/material";
import { colors } from "./color";

export const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 518,
      md: 730,
      lg: 1094,
      xl: 1480,
    },
  },
  typography: {
    fontFamily: ["Jost", "sans-serif"].join(","),
    h1: {
      fontWeight: 400,
      fontSize: "57px",
      lineHeight: "112%",
      letterSpacing: "0em",
      color: colors.light.shadow,
    },
    h2: {
      fontWeight: 400,
      fontSize: "45px",
      lineHeight: "116%",
      color: colors.light.shadow,
    },
    h3: {
      fontWeight: 400,
      fontSize: "36px",
      lineHeight: "122%",
      color: colors.light.shadow,
    },
    subtitle1: {
      fontWeight: 400,
      fontSize: "32px",
      lineHeight: "125%",
      color: colors.light.shadow,
    },
    subtitle2: {
      fontWeight: 400,
      fontSize: "28px",
      lineHeight: "129%",
      color: colors.light.shadow,
    },
    body1: {
      fontWeight: 400,
      fontSize: "24px",
      lineHeight: "133%",
      color: colors.light.shadow,
    },
    body2: {
      fontWeight: 400,
      fontSize: "22px",
      lineHeight: "127%",
      color: colors.light.shadow,
    },
    titleMedium: {
      fontWeight: 500,
      fontSize: "16px",
      lineHeight: "150%",
      letterSpacing: "0.01em",
      color: colors.light.shadow,
    },
    titleSmall: {
      fontWeight: 500,
      fontSize: "14px",
      lineHeight: "143%",
      letterSpacing: "0.01em",
      color: colors.light.shadow,
    },
    labelLarge: {
      fontWeight: 500,
      fontSize: "14px",
      lineHeight: "143%",
      letterSpacing: "0.01em",
      color: colors.light.shadow,
    },
    labelMedium: {
      fontWeight: 500,
      fontSize: "12px",
      lineHeight: "133%",
      letterSpacing: "0.04em",
      color: colors.light.shadow,
    },
    labelSmall: {
      fontWeight: 500,
      fontSize: "11px",
      lineHeight: "145%",
      letterSpacing: "0.05em",
      color: colors.light.shadow,
    },
    bodyLarge: {
      fontWeight: 400,
      fontSize: "14px",
      lineHeight: "143%",
      letterSpacing: "0.02em",
      color: colors.light.shadow,
    },
    bodyMedium: {
      fontWeight: 500,
      fontSize: "11px",
      lineHeight: "145%",
      letterSpacing: "0.05em",
      color: colors.light.shadow,
    },
    bodySmall: {
      fontWeight: 400,
      fontSize: "12px",
      lineHeight: "133%",
      letterSpacing: "0.03em",
      color: colors.light.shadow,
    },
  },
});
