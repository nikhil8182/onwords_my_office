import React from 'react';
import { useOutletContext } from 'react-router-dom';

const HomePage = () => {
  const { currentTheme, accentColor, sidebarVisible } = useOutletContext();
  const styles = {
    mainContent: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '2rem',
      backgroundColor: currentTheme.background,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      marginLeft: sidebarVisible ? '250px' : '0',
      transition: 'margin-left 0.3s ease',
      minHeight: 'calc(100vh - 60px)'
    },
    container: {
      textAlign: 'center'
    },
    heading: {
      fontSize: '2rem',
      fontWeight: 'normal',
      color: currentTheme.text,
      margin: '0'
    },
    welcomeCard: {
      marginTop: '3rem',
      padding: '2rem',
      backgroundColor: currentTheme.surface,
      borderRadius: '12px',
      border: `1px solid ${currentTheme.border}`,
      maxWidth: '600px',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    },
    featureGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1.5rem',
      marginTop: '2rem'
    },
    featureCard: {
      padding: '1.5rem',
      backgroundColor: currentTheme.hover,
      borderRadius: '8px',
      border: `1px solid ${currentTheme.border}`,
      textAlign: 'center'
    },
    featureIcon: {
      fontSize: '2rem',
      marginBottom: '1rem',
      display: 'block'
    },
    featureTitle: {
      fontSize: '1.1rem',
      fontWeight: '600',
      color: currentTheme.text,
      marginBottom: '0.5rem'
    },
    featureDescription: {
      fontSize: '0.9rem',
      color: currentTheme.textSecondary,
      lineHeight: '1.5'
    },
    loginPrompt: {
      marginTop: '2rem',
      padding: '1.5rem',
      backgroundColor: `${accentColor}15`,
      border: `1px solid ${accentColor}30`,
      borderRadius: '8px',
      color: currentTheme.text
    },
    loginText: {
      margin: '0 0 1rem 0',
      fontSize: '1rem',
      color: currentTheme.text
    },
    loginNote: {
      fontSize: '0.875rem',
      color: currentTheme.textSecondary,
      margin: 0
    }
  };

  const features = [];

  return (
    <div style={styles.mainContent}>
      <div style={styles.container}>
        <h1 style={styles.heading}>Welcome to Onwords Office</h1>
        
        <div style={styles.welcomeCard}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1.5rem',
            justifyContent: 'center'
          }}>
            <div style={{
              width: '8px',
              height: '8px',
              backgroundColor: accentColor,
              borderRadius: '50%'
            }} />
            <h3 style={{
              margin: 0,
              fontSize: '1.2rem',
              fontWeight: '600',
              color: currentTheme.text
            }}>
              All-in-One Office Management System
            </h3>
          </div>
          
          <p style={{ 
            color: currentTheme.textSecondary, 
            margin: '0 0 2rem 0',
            fontSize: '1rem',
            lineHeight: '1.6'
          }}>
            Streamline your business operations with our comprehensive office management platform.
            From lead tracking to HR management, everything you need in one place.
          </p>

          {features.length === 0 && (
            <div style={{
              padding: '1rem',
              border: `1px dashed ${currentTheme.border}`,
              borderRadius: '8px',
              color: currentTheme.textSecondary,
              textAlign: 'center'
            }}>
              No features to display yet.
            </div>
          )}

          <div style={styles.loginPrompt}>
            <p style={styles.loginText}>
              Sign in with your Google account to access your dashboard.
            </p>
            <p style={styles.loginNote}>
              Click the "Sign in with Google" button in the top-right corner to begin.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
