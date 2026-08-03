import { breakpoints, media } from "./breakpoints";
import { colors } from "./colors";
import { shadows } from "./shadows";
import { spacing } from "./spacing";
import { typography } from "./typography";

export const theme = {
  colors,
  spacing,
  typography,
  shadows,
  breakpoints,
  media,

  radius: {
    small: "0.375rem",
    medium: "0.625rem",
    large: "0.9rem",
    pill: "999px",
  },

  transition: {
    fast: "150ms ease",
    normal: "250ms ease",
  },
} as const;

export type AppTheme = typeof theme;