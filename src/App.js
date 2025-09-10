import React, { useState, useEffect } from 'react';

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
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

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
      background: '#0F172A',
      surface: '#1E293B',
      text: '#F8FAFC',
      textSecondary: '#94A3B8',
      border: '#334155',
      hover: '#334155'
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
      borderRadius: '50%',
      cursor: 'pointer',
      border: `2px solid ${currentTheme.border}`,
      transition: 'all 0.2s ease'
    }} />
  );

  const AccentSelector = () => (
    <div style={{
      position: 'fixed',
      top: '70px',
      right: '20px',
      backgroundColor: currentTheme.surface,
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      border: `1px solid ${currentTheme.border}`,
      zIndex: 1000,
      minWidth: '280px'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px'
      }}>
        <h3 style={{
          margin: 0,
          fontSize: '16px',
          fontWeight: '600',
          color: currentTheme.text
        }}>
          Choose accent color
        </h3>
        <button
          onClick={() => setShowAccentSelector(false)}
          style={{
            background: 'none',
            border: 'none',
            color: currentTheme.textSecondary,
            fontSize: '20px',
            cursor: 'pointer',
            padding: '0',
            width: '24px',
            height: '24px'
          }}
        >
          ×
        </button>
      </div>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '12px',
        marginBottom: '16px'
      }}>
        {accentOptions.map((accent) => (
          <div
            key={accent.name}
            onClick={() => setAccentColor(accent.color)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              padding: '12px',
              borderRadius: '8px',
              cursor: 'pointer',
              backgroundColor: accentColor === accent.color ? `${accent.color}20` : 'transparent',
              border: accentColor === accent.color ? `2px solid ${accent.color}` : `1px solid ${currentTheme.border}`,
              transition: 'all 0.2s ease'
            }}
          >
            <div style={{
              width: '32px',
              height: '32px',
              backgroundColor: accent.color,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '14px',
              fontWeight: 'bold'
            }}>
              {accentColor === accent.color ? '✓' : ''}
            </div>
            <span style={{
              fontSize: '12px',
              color: currentTheme.text,
              fontWeight: accentColor === accent.color ? '600' : '400',
              textAlign: 'center'
            }}>
              {accent.name}
            </span>
          </div>
        ))}
      </div>
      
      <button
        onClick={() => {
          setAccentColor('#3B82F6');
          setShowAccentSelector(false);
        }}
        style={{
          width: '100%',
          padding: '8px 16px',
          backgroundColor: 'transparent',
          border: `1px solid ${currentTheme.border}`,
          borderRadius: '6px',
          color: currentTheme.textSecondary,
          fontSize: '14px',
          cursor: 'pointer',
          transition: 'all 0.2s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = currentTheme.hover;
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = 'transparent';
        }}
      >
        Reset
      </button>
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
      gap: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      position: 'relative'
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
      flex: 1,
      position: 'relative'
    },
    sidebar: {
      width: sidebarCollapsed ? '70px' : '250px',
      backgroundColor: currentTheme.surface,
      borderRight: `1px solid ${currentTheme.border}`,
      padding: '1rem 0',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      height: 'calc(100vh - 60px)',
      position: 'fixed',
      left: '0',
      top: '60px',
      zIndex: 1000,
      transition: 'all 0.3s ease',
      overflow: 'visible'
    },
    logo: {
      fontSize: '1.25rem',
      fontWeight: '600',
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center'
    },
    logoOn: {
      color: '#dc2626'  // Fixed brand red - never changes
    },
    logoWords: {
      color: currentTheme.text
    },
    navSection: {
      marginBottom: sidebarCollapsed ? '1rem' : '2rem'
    },
    navSectionTitle: {
      fontSize: '0.75rem',
      fontWeight: '600',
      color: currentTheme.textSecondary,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      margin: '0 0 1rem 0',
      padding: sidebarCollapsed ? '0' : '0 1.5rem',
      display: sidebarCollapsed ? 'none' : 'block'
    },
    navLinks: {
      display: 'flex',
      flexDirection: 'column',
      listStyle: 'none',
      margin: '0',
      padding: '0'
    },
    navLink: {
      color: currentTheme.textSecondary,
      textDecoration: 'none',
      fontSize: '0.95rem',
      transition: 'all 0.2s ease',
      padding: sidebarCollapsed ? '0.75rem 0' : '0.75rem 1.5rem',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: sidebarCollapsed ? 'center' : 'space-between',
      position: 'relative'
    },
    navLinkActive: {
      backgroundColor: accentColor,
      color: 'white',
      fontWeight: '500',
      borderRadius: sidebarCollapsed ? '8px' : '0 25px 25px 0',
      marginRight: sidebarCollapsed ? '0' : '1rem',
      margin: sidebarCollapsed ? '0 0.5rem' : '0 1rem 0 0'
    },
    navLinkHover: {
      backgroundColor: `${accentColor}15`,
      color: accentColor
    },
    userProfile: {
      marginTop: 'auto',
      padding: sidebarCollapsed ? '1rem 0.5rem' : '1rem 1.5rem',
      borderTop: `1px solid ${currentTheme.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
      gap: sidebarCollapsed ? '0' : '0.75rem'
    },
    userAvatar: {
      width: '32px',
      height: '32px',
      backgroundColor: accentColor,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '14px',
      fontWeight: 'bold'
    },
    sidebarHeader: {
      display: 'flex',
      justifyContent: sidebarCollapsed ? 'center' : 'space-between',
      alignItems: 'center',
      padding: sidebarCollapsed ? '1rem 0.5rem' : '1rem 1.5rem',
      marginBottom: '1rem',
      borderBottom: `1px solid ${currentTheme.border}`
    },
    toggleButton: {
      background: 'none',
      border: `1px solid ${currentTheme.border}`,
      color: currentTheme.textSecondary,
      fontSize: '14px',
      cursor: 'pointer',
      padding: '6px',
      borderRadius: '6px',
      transition: 'all 0.2s ease',
      width: '28px',
      height: '28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    showSidebarButton: {
      position: 'fixed',
      left: '10px',
      top: '70px',
      background: currentTheme.surface,
      border: `1px solid ${currentTheme.border}`,
      color: currentTheme.text,
      fontSize: '16px',
      cursor: 'pointer',
      padding: '8px',
      borderRadius: '6px',
      transition: 'all 0.2s ease',
      zIndex: 1001,
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    userInfo: {
      flex: 1
    },
    userName: {
      fontSize: '0.9rem',
      fontWeight: '500',
      color: currentTheme.text,
      margin: 0
    },
    userRole: {
      fontSize: '0.8rem',
      color: currentTheme.textSecondary,
      margin: 0
    },
    mainContent: {
      flex: 1,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '2rem',
      backgroundColor: currentTheme.background,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      marginLeft: sidebarCollapsed ? '70px' : '250px',
      transition: 'margin-left 0.3s ease'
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
    { name: 'Ocean Blue', color: '#3B82F6' },
    { name: 'Cyan', color: '#06B6D4' },
    { name: 'Teal', color: '#14B8A6' },
    { name: 'Emerald', color: '#10B981' },
    { name: 'Violet', color: '#8B5CF6' },
    { name: 'Purple', color: '#A855F7' },
    { name: 'Indigo', color: '#6366F1' },
    { name: 'Rose', color: '#F43F5E' }
  ];

  const navigationSections = {
    NAVIGATION: [
      { name: 'Home', icon: '🏠', path: '/', isActive: true },
      { name: 'About', icon: '👥', path: '/about', isActive: false },
      { name: 'Services', icon: '⚙️', path: '/services', isActive: false },
      { name: 'Contact', icon: '📞', path: '/contact', isActive: false }
    ]
  };

  return (
    <div style={styles.appContainer}>
      {/* Backdrop for accent selector */}
      {showAccentSelector && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            zIndex: 999
          }}
          onClick={() => setShowAccentSelector(false)}
        />
      )}

      {/* Accent Selector Modal */}
      {showAccentSelector && <AccentSelector />}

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
          <span style={{ fontSize: '14px' }}>Accent</span>
          <div onClick={() => setShowAccentSelector(!showAccentSelector)}>
            <AccentIcon />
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
          <div style={styles.sidebarHeader}>
            <a href="#" style={styles.logo}>
              <span style={styles.logoOn}>On</span>
              {!sidebarCollapsed && <span style={styles.logoWords}>words</span>}
            </a>
            {!sidebarCollapsed && (
              <button
                onClick={() => setSidebarCollapsed(true)}
                style={styles.toggleButton}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = currentTheme.hover;
                  e.target.style.color = accentColor;
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = 'transparent';
                  e.target.style.color = currentTheme.textSecondary;
                }}
                title="Collapse sidebar"
              >
                ◀
              </button>
            )}
            {sidebarCollapsed && (
              <button
                onClick={() => setSidebarCollapsed(false)}
                style={{
                  ...styles.toggleButton,
                  position: 'absolute',
                  right: '-45px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  backgroundColor: currentTheme.surface,
                  boxShadow: '2px 0 8px rgba(0,0,0,0.1)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = currentTheme.hover;
                  e.target.style.color = accentColor;
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = currentTheme.surface;
                  e.target.style.color = currentTheme.textSecondary;
                }}
                title="Expand sidebar"
              >
                ▶
              </button>
            )}
          </div>
            
            {/* Navigation Sections */}
            {Object.entries(navigationSections).map(([sectionName, items]) => (
              <div key={sectionName} style={styles.navSection}>
                <h3 style={styles.navSectionTitle}>{sectionName}</h3>
                <ul style={styles.navLinks}>
                  {items.map((item) => (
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
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: sidebarCollapsed ? '0' : '0.75rem',
                          justifyContent: sidebarCollapsed ? 'center' : 'flex-start'
                        }}>
                          <NavIcon icon={item.icon} isActive={item.isActive} />
                          {!sidebarCollapsed && item.name}
                        </div>
                        {item.badge && !sidebarCollapsed && (
                          <span style={{
                            fontSize: '0.75rem',
                            color: item.isActive ? 'rgba(255,255,255,0.8)' : currentTheme.textSecondary,
                            fontWeight: '400'
                          }}>
                            {item.badge}
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          {/* User Profile Section */}
          <div style={styles.userProfile}>
            <div style={styles.userAvatar}>CE</div>
            {!sidebarCollapsed && (
              <div style={styles.userInfo}>
                <p style={styles.userName}>CEO</p>
                <p style={styles.userRole}>onwords.in</p>
              </div>
            )}
          </div>
        </nav>

        {/* Main Content */}
        <div style={styles.mainContent}>
          <div style={styles.container}>
            <h1 style={styles.heading}>Hello Onwords</h1>
            <div style={{
              marginTop: '3rem',
              padding: '2rem',
              backgroundColor: currentTheme.surface,
              borderRadius: '12px',
              border: `1px solid ${currentTheme.border}`,
              maxWidth: '500px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '1.5rem'
              }}>
                <div style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: accentColor,
                  borderRadius: '50%'
                }} />
                <h3 style={{
                  margin: 0,
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  color: currentTheme.text
                }}>
                  Professional CRM Interface
                </h3>
              </div>
              <p style={{ 
                color: currentTheme.textSecondary, 
                margin: '0 0 1.5rem 0',
                fontSize: '0.95rem',
                lineHeight: '1.5'
              }}>
                Experience the power of modern design with our theme and accent system.
              </p>
              <div style={{ 
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
                fontSize: '0.85rem'
              }}>
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: currentTheme.hover,
                  borderRadius: '8px',
                  border: `1px solid ${currentTheme.border}`
                }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem',
                    marginBottom: '0.5rem'
                  }}>
                    <div style={{
                      width: '12px',
                      height: '12px',
                      backgroundColor: accentColor,
                      borderRadius: '2px'
                    }} />
                    <span style={{ color: currentTheme.text, fontWeight: '500' }}>
                      Accent Color
                    </span>
                  </div>
                  <span style={{ color: currentTheme.textSecondary }}>
                    {accentOptions.find(a => a.color === accentColor)?.name}
                  </span>
                </div>
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: currentTheme.hover,
                  borderRadius: '8px',
                  border: `1px solid ${currentTheme.border}`
                }}>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem',
                    marginBottom: '0.5rem'
                  }}>
                    <span style={{ fontSize: '12px' }}>
                      {theme === 'light' ? '☀️' : '🌙'}
                    </span>
                    <span style={{ color: currentTheme.text, fontWeight: '500' }}>
                      Theme Mode
                    </span>
                  </div>
                  <span style={{ color: currentTheme.textSecondary }}>
                    {theme === 'light' ? 'Light Theme' : 'Dark Theme'}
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
