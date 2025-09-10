import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';

const App = () => {
  // Initialize state from localStorage or use defaults
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('onwords-theme');
    return savedTheme || 'dark';
  });
  
  const [accentColor, setAccentColor] = useState(() => {
    const savedAccent = localStorage.getItem('onwords-accent');
    return savedAccent || '#3B82F6';
  });

  const [showAccentSelector, setShowAccentSelector] = useState(false);

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('onwords-theme', theme);
  }, [theme]);

  // Save accent color to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('onwords-accent', accentColor);
  }, [accentColor]);

  return (
    <Router>
      <Routes>
        <Route element={
          <Layout 
            theme={theme}
            setTheme={setTheme}
            accentColor={accentColor}
            setAccentColor={setAccentColor}
            showAccentSelector={showAccentSelector}
            setShowAccentSelector={setShowAccentSelector}
          />
        }>
          <Route index element={<HomePage />} />
          <Route path="dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;