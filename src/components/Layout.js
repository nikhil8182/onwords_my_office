import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Outlet } from 'react-router-dom';
import AuthButton from './AuthButton';
import { supabase } from '../lib/supabase';

const Layout = ({ children, theme, setTheme, accentColor, setAccentColor, showAccentSelector, setShowAccentSelector }) => {
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [user, setUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) console.error('Error getting user:', error);
      setUser(user);
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        const newUser = session?.user ?? null;
        setUser(newUser);
        
        // Auto-redirect to dashboard after login
        if (event === 'SIGNED_IN' && location.pathname === '/') {
          navigate('/dashboard');
        }
        // Redirect to home after logout
        if (event === 'SIGNED_OUT' && location.pathname === '/dashboard') {
          navigate('/');
        }
      }
    );

    return () => subscription.unsubscribe();
  }, [location.pathname, navigate]);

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

  // Icon components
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

  const navigationSections = {
    NAVIGATION: [
      { name: 'Home', icon: '🏠', path: '/', isActive: location.pathname === '/' },
      { name: 'Dashboard', icon: '📊', path: '/dashboard', isActive: location.pathname === '/dashboard', requiresAuth: true }
    ]
  };

  const styles = {
    toolbar: {
      height: '60px',
      backgroundColor: currentTheme.surface,
      borderBottom: `1px solid ${currentTheme.border}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 2rem',
      gap: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      position: 'relative'
    },
    leftSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem'
    },
    rightSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '2rem'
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
    toggleButton: {
      background: 'none',
      border: 'none',
      color: currentTheme.text,
      fontSize: '20px',
      cursor: 'pointer',
      padding: '8px',
      borderRadius: '4px',
      transition: 'background-color 0.2s ease'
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
      width: sidebarVisible ? '250px' : '0',
      backgroundColor: currentTheme.surface,
      borderRight: sidebarVisible ? `1px solid ${currentTheme.border}` : 'none',
      padding: sidebarVisible ? '2rem 0' : '0',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      height: 'calc(100vh - 60px)',
      position: 'fixed',
      left: '0',
      top: '60px',
      zIndex: 1000,
      transition: 'all 0.3s ease',
      overflow: sidebarVisible ? 'visible' : 'hidden'
    },
    logo: {
      fontSize: '1.25rem',
      fontWeight: '600',
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      padding: '0 1.5rem',
      marginBottom: '2rem'
    },
    logoOn: {
      color: '#dc2626'  // Fixed brand red - never changes
    },
    logoWords: {
      color: currentTheme.text
    },
    navSection: {
      marginBottom: '2rem'
    },
    navSectionTitle: {
      fontSize: '0.75rem',
      fontWeight: '600',
      color: currentTheme.textSecondary,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      margin: '0 0 1rem 0',
      padding: '0 1.5rem'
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
      padding: '0.75rem 1.5rem',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'relative'
    },
    navLinkActive: {
      backgroundColor: accentColor,
      color: 'white',
      fontWeight: '500',
      borderRadius: '0 25px 25px 0',
      marginRight: '1rem'
    },
    navLinkHover: {
      backgroundColor: `${accentColor}15`,
      color: accentColor
    },
    userProfile: {
      marginTop: 'auto',
      padding: '1rem 1.5rem',
      borderTop: `1px solid ${currentTheme.border}`,
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem'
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
    }
  };

  const handleNavigation = (path) => {
    navigate(path);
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
        <div style={styles.leftSection}>
          {/* Sidebar Toggle */}
          <button
            onClick={() => setSidebarVisible(!sidebarVisible)}
            style={styles.toggleButton}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = currentTheme.hover;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
            }}
            title={sidebarVisible ? 'Hide sidebar' : 'Show sidebar'}
          >
            {sidebarVisible ? '◀' : '▶'}
          </button>

          {/* Logo */}
          <a href="/" style={styles.logo}>
            <span style={styles.logoOn}>On</span>
            <span style={styles.logoWords}>words</span>
          </a>
        </div>

        <div style={styles.rightSection}>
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

          {/* Authentication Section */}
          <div style={styles.profileSection}>
            <AuthButton currentTheme={currentTheme} accentColor={accentColor} />
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div style={styles.contentContainer}>
        {/* Left Sidebar Navigation */}
        {sidebarVisible && (
          <nav style={styles.sidebar}>
            {/* Navigation Sections */}
            {Object.entries(navigationSections).map(([sectionName, items]) => (
              <div key={sectionName} style={styles.navSection}>
                <h3 style={styles.navSectionTitle}>{sectionName}</h3>
                <ul style={styles.navLinks}>
                  {items.map((item) => {
                    // Hide dashboard link if user is not authenticated
                    if (item.requiresAuth && !user) return null;
                    
                    return (
                      <li key={item.name}>
                        <a 
                          onClick={() => handleNavigation(item.path)}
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
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <span style={{
                              marginRight: '0.75rem',
                              fontSize: '16px',
                              color: item.isActive ? 'white' : currentTheme.textSecondary,
                              transition: 'color 0.2s ease'
                            }}>
                              {item.icon}
                            </span>
                            {item.name}
                          </div>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}

            {/* User Profile Section - Only show when authenticated */}
            {user && (
              <div style={styles.userProfile}>
                <div style={styles.userAvatar}>
                  {user?.user_metadata?.avatar_url ? (
                    <img 
                      src={user.user_metadata.avatar_url}
                      alt={user.user_metadata?.full_name || user.email}
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%'
                      }}
                    />
                  ) : (
                    (user?.user_metadata?.full_name || user?.email)?.[0]?.toUpperCase()
                  )}
                </div>
                <div style={styles.userInfo}>
                  <p style={styles.userName}>{user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'}</p>
                  <p style={styles.userRole}>{user?.email}</p>
                </div>
              </div>
            )}
          </nav>
        )}

        {/* Main Content */}
        <Outlet context={{ currentTheme, accentColor, sidebarVisible }} />
      </div>
    </div>
  );
};

export default Layout;
