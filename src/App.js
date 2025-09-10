import React, { useState } from 'react';

const App = () => {
  const [theme, setTheme] = useState('light');
  const [accentColor, setAccentColor] = useState('#dc2626');

  const styles = {
    toolbar: {
      height: '60px',
      backgroundColor: '#fff',
      borderBottom: '1px solid #e0e0e0',
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      padding: '0 2rem',
      gap: '1.5rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    profileSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    profileIcon: {
      width: '32px',
      height: '32px',
      backgroundColor: '#f3f4f6',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '16px',
      color: '#666',
      cursor: 'pointer'
    },
    selector: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '0.875rem',
      color: '#666'
    },
    select: {
      padding: '0.25rem 0.5rem',
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      fontSize: '0.875rem',
      backgroundColor: '#fff',
      cursor: 'pointer'
    },
    accentSelector: {
      display: 'flex',
      gap: '0.5rem',
      alignItems: 'center'
    },
    accentColor: {
      width: '20px',
      height: '20px',
      borderRadius: '50%',
      cursor: 'pointer',
      border: '2px solid transparent',
      transition: 'border-color 0.2s ease'
    },
    accentColorActive: {
      border: '2px solid #333'
    },
    appContainer: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh'
    },
    contentContainer: {
      display: 'flex',
      flex: 1
    },
    sidebar: {
      width: '250px',
      backgroundColor: '#fff',
      borderRight: '1px solid #e0e0e0',
      padding: '2rem 1rem',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    logo: {
      fontSize: '1.25rem',
      fontWeight: '600',
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      marginBottom: '3rem'
    },
    logoOn: {
      color: accentColor
    },
    logoWords: {
      color: '#333'     // Black color
    },
    navLinks: {
      display: 'flex',
      flexDirection: 'column',
      listStyle: 'none',
      margin: '0',
      padding: '0',
      gap: '1.5rem'
    },
    navLink: {
      color: '#666',
      textDecoration: 'none',
      fontSize: '0.95rem',
      transition: 'color 0.2s ease',
      padding: '0.5rem 0'
    },
    mainContent: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    container: {
      textAlign: 'center'
    },
    heading: {
      fontSize: '2rem',
      fontWeight: 'normal',
      color: '#333',
      margin: '0'
    }
  };

  return (
    <div style={styles.appContainer}>
      {/* Left Sidebar Navigation */}
      <nav style={styles.sidebar}>
        <a href="#" style={styles.logo}>
          <span style={styles.logoOn}>On</span>
          <span style={styles.logoWords}>words</span>
        </a>
        <ul style={styles.navLinks}>
          <li><a href="#" style={styles.navLink}>Home</a></li>
          <li><a href="#" style={styles.navLink}>About</a></li>
          <li><a href="#" style={styles.navLink}>Services</a></li>
          <li><a href="#" style={styles.navLink}>Contact</a></li>
        </ul>
      </nav>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <div style={styles.container}>
          <h1 style={styles.heading}>Hello Onwords</h1>
        </div>
      </div>
    </div>
  );
};

export default App;
