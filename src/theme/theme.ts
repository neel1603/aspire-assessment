import { createTheme } from '@mui/material/styles';
import { COLORS } from '@/constants/colors';

const theme = createTheme({
  palette: {
    primary: {
      main: COLORS.primaryGreen,
      dark: COLORS.primaryGreenDark,
    },
    background: {
      default: COLORS.background,
      paper: COLORS.white,
    },
    text: {
      primary: COLORS.textPrimary,
      secondary: COLORS.textSecondary,
    },
    error: {
      main: COLORS.error,
    },
  },
  typography: {
    fontFamily: "'Open Sans', sans-serif",
    button: {
      textTransform: 'none',
    },
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 414,
      md: 768,
      lg: 1366,
      xl: 1920,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 8,
        },
      },
    },
  },
});

export default theme;
