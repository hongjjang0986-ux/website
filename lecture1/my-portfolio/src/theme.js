import { createTheme } from '@mui/material/styles';

/**
 * 컬러 팔레트 디자인 시스템 기반 MUI 테마
 *
 * 출처: Eyefly - 글래스모피즘 디자인 웹사이트
 * 스타일: Glassmorphism
 */

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#7B8FE8',
      light: '#8BA5F5',
      dark: '#5B6FD7',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#C8D5F5',
      light: '#E0E8FF',
      dark: '#B5C4EF',
      contrastText: '#2D3748',
    },
    error: {
      main: '#FF9B9B',
      light: '#FFB5B5',
      dark: '#FF7B7B',
    },
    background: {
      default: '#7B8FE8',
      paper: 'rgba(200, 213, 245, 0.4)',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#F0F4FF',
      disabled: 'rgba(255, 255, 255, 0.5)',
    },
    divider: 'rgba(255, 255, 255, 0.4)',
  },
  typography: {
    fontFamily: [
      'Roboto',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '3rem',
      fontWeight: 700,
      color: '#FFFFFF',
    },
    h2: {
      fontSize: '2.5rem',
      fontWeight: 700,
      color: '#FFFFFF',
    },
    h3: {
      fontSize: '2rem',
      fontWeight: 600,
      color: '#FFFFFF',
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      color: '#FFFFFF',
    },
    body1: {
      fontSize: '1rem',
      color: '#F0F4FF',
      lineHeight: 1.6,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '50px',
          textTransform: 'none',
          fontWeight: 600,
          padding: '0.75rem 2rem',
          boxShadow: '0 4px 15px rgba(123, 143, 232, 0.3)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 20px rgba(123, 143, 232, 0.4)',
          },
        },
        contained: {
          backgroundColor: '#FFFFFF',
          color: '#2D3748',
          '&:hover': {
            backgroundColor: '#F0F4FF',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: 'rgba(200, 213, 245, 0.4)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          borderRadius: '20px',
          boxShadow: '0 8px 32px 0 rgba(91, 111, 215, 0.2)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(200, 213, 245, 0.4)',
          backdropFilter: 'blur(15px)',
          WebkitBackdropFilter: 'blur(15px)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          borderRadius: '20px',
          boxShadow: '0 8px 32px 0 rgba(91, 111, 215, 0.2)',
          transition: 'transform 0.3s ease',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 12px 40px 0 rgba(91, 111, 215, 0.3)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(200, 213, 245, 0.4)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          boxShadow: 'none',
        },
      },
    },
  },
  shape: {
    borderRadius: 20,
  },
});

export default theme;
