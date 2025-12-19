import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#B4A7FF',
      light: '#D4CBFF',
      dark: '#9A8AFF',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FFB4D5',
      light: '#FFD4E8',
      dark: '#FF9AC4',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#FFB4B4',
      light: '#FFD4D4',
      dark: '#FF9A9A',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F8F9FF',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.125rem',
      fontWeight: 600,
    },
  },
  spacing: 8,
});

export default theme;
