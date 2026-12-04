import { colors, radius, spacing } from '@/constants/styles'

export const lightTheme = {
  colors: {
    accent: {
      primary: colors.blue[500],
      primaryPressed: colors.blue[600],
      highlight: colors.yellow[500],
      secondary: colors.purple[500],
    },
    background: {
      primary: colors.white,
      surface: colors.white,
      tertiary: colors.gray[100],
      elevated: colors.gray[200],
    },
    text: {
      primary: colors.dark[900],
      secondary: colors.gray[600],
      inverse: colors.white,
      tertiary: colors.gray[500],
    },
    border: {
      default: colors.gray[200],
      strong: colors.gray[300],
    },
    success: {
      primary: colors.success[500],
      background: colors.success[100],
      text: colors.success[700],
    },
    error: {
      primary: colors.error[500],
      background: colors.error[100],
      text: colors.error[700],
    },
  },
  spacing,
  radius,
}
