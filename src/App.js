import React, { useState, useEffect } from 'react';

const App = () => {
  // Initialize state from localStorage or use defaults
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('onwords-theme');
    return savedTheme || 'light';
  });
  
  const [accentColor, setAccentColor] = useState(() => {
    const savedAccent = localStorage.getItem('onwords-accent');
    return savedAccent || '#dc2626';
  });

  // Theme configurations
  const themes = {
    light: {
      background: '#ffffff',
      surface: '#ffffff',
      text: '#333333',
      textSecondary: '#666666',
      border: '#e0e0e0',
      hover: '#f9fafb'
    },
    dark: {
      background: '#1a1a1a',
      surface: '#2d2d2d',
      text: '#ffffff',
      textSecondary: '#a0a0a0',
      border: '#404040',
      hover: '#3a3a3a'
    }
  };

  const currentTheme = themes[theme];

  // Update body background color when theme changes
  useEffect(() => {
    document.body.style.backgroundColor = currentTheme.background;
  }, [theme, currentTheme.background]);

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('onwords-theme', theme);
  }, [theme]);

  // Save accent color to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('onwords-accent', accentColor);
  }, [accentColor]);

  // Icon components that respond to theme and accent
  const ThemeIcon = ({ theme }) => (
    <div style={{
      width: '20px',
      height: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '14px'
    }}>
      {theme === 'light' ? '☀️' : '🌙'}
    </div>
  );

  const ProfileIcon = () => (
    <div style={{
      width: '32px',
      height: '32px',
      backgroundColor: currentTheme.hover,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '16px',
      color: accentColor,
      cursor: 'pointer',
      border: `2px solid ${accentColor}20`,
      transition: 'all 0.2s ease'
    }}>
      👤
    </div>
  );

  const NavIcon = ({ icon, isActive = false }) => (
    <span style={{
      marginRight: '0.75rem',
      fontSize: '16px',
      color: isActive ? accentColor : currentTheme.textSecondary,
      transition: 'color 0.2s ease'
    }}>
      {icon}
    </span>
  );

  const AccentIcon = () => (
    <div style={{
      width: '20px',
      height: '20px',
      backgroundColor: accentColor,
      borderRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '10px',
      color: '#fff',
      fontWeight: 'bold'
    }}>
      A
    </div>
  );

  const styles = {
    toolbar: {
      height: '60px',
      backgroundColor: currentTheme.surface,
      borderBottom: `1px solid ${currentTheme.border}`,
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
    selector: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '0.875rem',
      color: currentTheme.textSecondary
    },
    select: {
      padding: '0.25rem 0.5rem',
      border: `1px solid ${currentTheme.border}`,
      borderRadius: '4px',
      fontSize: '0.875rem',
      backgroundColor: currentTheme.background,
      color: currentTheme.text,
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
      border: `2px solid ${currentTheme.text}`
    },
    appContainer: {
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: currentTheme.background
    },
    contentContainer: {
      display: 'flex',
      flex: 1
    },
    sidebar: {
      width: '250px',
      backgroundColor: currentTheme.surface,
      borderRight: `1px solid ${currentTheme.border}`,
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
      color: currentTheme.text
    },
    navLinks: {
      display: 'flex',
      flexDirection: 'column',
      listStyle: 'none',
      margin: '0',
      padding: '0',
      gap: '0.5rem'
    },
    navLink: {
      color: currentTheme.textSecondary,
      textDecoration: 'none',
      fontSize: '0.95rem',
      transition: 'all 0.2s ease',
      padding: '0.75rem 0.5rem',
      borderRadius: '8px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      marginBottom: '0.25rem'
    },
    navLinkActive: {
      backgroundColor: `${accentColor}15`,
      color: accentColor,
      fontWeight: '500'
    },
    navLinkHover: {
      backgroundColor: `${accentColor}10`,
      color: accentColor
    },
    mainContent: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '2rem',
      backgroundColor: currentTheme.background,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    container: {
      textAlign: 'center'
    },
    heading: {
      fontSize: '2rem',
      fontWeight: 'normal',
      color: currentTheme.text,
      margin: '0'
    }
  };

  const accentOptions = [
    { name: 'Red', color: '#dc2626', icon: '🔴' },
    { name: 'Blue', color: '#2563eb', icon: '🔵' },
    { name: 'Green', color: '#16a34a', icon: '🟢' },
    { name: 'Purple', color: '#9333ea', icon: '🟣' },
    { name: 'Orange', color: '#ea580c', icon: '🟠' },
    { name: 'Pink', color: '#db2777', icon: '🩷' }
  ];

  const navigationItems = [
    { name: 'Home', icon: '🏠', path: '/', isActive: true },
    { name: 'About', icon: '👥', path: '/about', isActive: false },
    { name: 'Services', icon: '⚙️', path: '/services', isActive: false },
    { name: 'Contact', icon: '📞', path: '/contact', isActive: false }
  ];

  return (
    <div style={styles.appContainer}>
      {/* Top Toolbar */}
      <div style={styles.toolbar}>
        {/* Theme Selector */}
        <div style={styles.selector}>
          <ThemeIcon theme={theme} />
          <select 
            style={styles.select}
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        {/* Accent Color Selector */}
        <div style={styles.selector}>
          <AccentIcon />
          <div style={styles.accentSelector}>
            {accentOptions.map((accent) => (
              <div
                key={accent.name}
                style={{
                  ...styles.accentColor,
                  backgroundColor: accent.color,
                  ...(accentColor === accent.color ? styles.accentColorActive : {}),
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px'
                }}
                onClick={() => setAccentColor(accent.color)}
                title={accent.name}
              >
                {accentColor === accent.color ? '✓' : ''}
              </div>
            ))}
          </div>
        </div>

        {/* Profile Section */}
        <div style={styles.profileSection}>
          <ProfileIcon />
        </div>
      </div>

      {/* Content Container */}
      <div style={styles.contentContainer}>
        {/* Left Sidebar Navigation */}
        <nav style={styles.sidebar}>
          <a href="#" style={styles.logo}>
            <span style={styles.logoOn}>On</span>
            <span style={styles.logoWords}>words</span>
          </a>
          <ul style={styles.navLinks}>
            {navigationItems.map((item) => (
              <li key={item.name}>
                <a 
                  href={item.path} 
                  style={{
                    ...styles.navLink,
                    ...(item.isActive ? styles.navLinkActive : {})
                  }}
                  onMouseEnter={(e) => {
                    if (!item.isActive) {
                      Object.assign(e.target.style, styles.navLinkHover);
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!item.isActive) {
                      Object.assign(e.target.style, {
                        backgroundColor: 'transparent',
                        color: currentTheme.textSecondary
                      });
                    }
                  }}
                >
                  <NavIcon icon={item.icon} isActive={item.isActive} />
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Main Content */}
        <div style={styles.mainContent}>
          <div style={styles.container}>
            <h1 style={styles.heading}>Hello Onwords</h1>
            <div style={{
              marginTop: '2rem',
              padding: '1rem',
              backgroundColor: currentTheme.surface,
              borderRadius: '8px',
              border: `2px solid ${accentColor}20`,
              maxWidth: '400px'
            }}>
              <p style={{ 
                color: currentTheme.textSecondary, 
                margin: '0 0 0.5rem 0',
                fontSize: '0.9rem' 
              }}>
                Current Settings:
              </p>
              <div style={{ 
                display: 'flex', 
                gap: '1rem', 
                alignItems: 'center',
                fontSize: '0.85rem'
              }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem' 
                }}>
                  <div style={{
                    width: '12px',
                    height: '12px',
                    backgroundColor: accentColor,
                    borderRadius: '2px'
                  }} />
                  <span style={{ color: currentTheme.text }}>
                    Accent: {accentOptions.find(a => a.color === accentColor)?.name}
                  </span>
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem' 
                }}>
                  <span style={{ fontSize: '12px' }}>
                    {theme === 'light' ? '☀️' : '🌙'}
                  </span>
                  <span style={{ color: currentTheme.text }}>
                    {theme === 'light' ? 'Light' : 'Dark'} Theme
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
