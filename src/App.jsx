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

export default function App() {
  const theme = createTheme({
    palette: {
      mode: 'dark',
      background: {
        default: '#0f172a',
        paper: '#111827',
      },
      primary: {
        main: '#6366f1',
      },
      secondary: {
        main: '#22d3ee',
      },
      text: {
        primary: '#e5e7eb',
        secondary: '#94a3b8',
      },
    },
    shape: {
      borderRadius: 16,
    },
    typography: {
      fontFamily: 'Inter, Roboto, Arial, sans-serif',
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <BrowserRouter>
        <Sidenav />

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
    </ThemeProvider>
  );
}
