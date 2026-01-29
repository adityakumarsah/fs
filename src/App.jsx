import * as React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';

import Sidenav from './pages/components/Sidenav';
import Home from './pages/Home';
import About from './pages/About';
import Settings from './pages/Settings';

//yaha daliyo wapas
const theme = createTheme({
  palette: {
    mode: 'dark',
    text: {
      primary: 'rgba(255, 255, 255, 0.87)',
    },
    background: {
      default: '#242424',
      paper: '#1a1a1a',
    },
    primary: {
      main: '#646cff',
    },
  },

  typography: {
    fontFamily: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
    fontWeightRegular: 400,
    h1: {
      fontSize: '3.2em',
      lineHeight: 1.1,
    },
    button: {
      fontWeight: 500,
      textTransform: 'none',
    },
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ':root': {
          lineHeight: 1.5,
          fontWeight: 400,
          fontSynthesis: 'none',
          textRendering: 'optimizeLegibility',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        body: {
          margin: 0,
          minWidth: 320,
          minHeight: '100vh',
          display: 'flex',
          placeItems: 'center',
        },
        a: {
          fontWeight: 500,
          color: '#646cff',
          textDecoration: 'inherit',
        },
        'a:hover': {
          color: '#535bf2',
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          border: '1px solid transparent',
          padding: '0.6em 1.2em',
          fontSize: '1em',
          fontWeight: 500,
          fontFamily: 'inherit',
          backgroundColor: '#1a1a1a',
          cursor: 'pointer',
          transition: 'border-color 0.25s',
        },
        rootHover: {
          borderColor: '#646cff',
        },
      },
    },
  },
});

export default function App() {
  return (
    //theme proovider+ cssbaseline tag yaha 
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>
        <Sidenav />

        {/* paste box here */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 4,
            ml: '240px',
            minHeight: '100vh',
            bgcolor: 'background.default',
          }}
        >
          <Toolbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/About" element={<About />} />
            <Route path="/Settings" element={<Settings />} />
          </Routes>
        </Box>
      </BrowserRouter>

      {/* themeprovider closing yaha */}
    </ThemeProvider>
  );
}
