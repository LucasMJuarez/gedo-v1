import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme/theme';
import MainLayout from './components/layout/MainLayout';
import ErrorBoundary from './components/common/ErrorBoundary';
import Home from './pages/Home';
import Documentos from './pages/Documentos';
import Expedientes from './pages/Expedientes';
import Consultas from './pages/Consultas';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundary>
        <Router>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/documentos" element={<Documentos />} />
              <Route path="/expedientes" element={<Expedientes />} />
              <Route path="/consultas" element={<Consultas />} />
            </Routes>
          </MainLayout>
        </Router>
      </ErrorBoundary>
    </ThemeProvider>
  );
}

export default App;
