import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { CurrencyProvider } from './context/CurrencyContext';
import Layout from './components/Layout';
import Auth from './views/Auth';

// Usar carga diferida (lazy auto) para las vistas para optimizar más adelante, pero importar normalmente por ahora
import POS from './views/POS';
import Inventory from './views/Inventory';
import Debts from './views/Debts';
import SalesHistory from './views/SalesHistory';
import Notes from './views/Notes';

// Envoltura de Ruta Protegida
const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    // Verificación rápida desde localStorage
    const user = localStorage.getItem('app-user');
    setIsAuthenticated(!!user);
  }, []);

  if (isAuthenticated === null) return null; // cargando
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const App = () => {
  return (
    <ThemeProvider>
      <CurrencyProvider>
        <Router>
          <Routes>
          <Route path="/login" element={<Auth />} />
          
          {/* Protected Routes wrap Layout */}
          <Route 
            path="/" 
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
             <Route index element={<POS />} />
             <Route path="inventory" element={<Inventory />} />
             <Route path="debts" element={<Debts />} />
             <Route path="history" element={<SalesHistory />} />
             <Route path="notes" element={<Notes />} />
          </Route>
        </Routes>
        </Router>
      </CurrencyProvider>
    </ThemeProvider>
  );
};

export default App;
