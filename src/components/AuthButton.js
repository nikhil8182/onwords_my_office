import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const AuthButton = ({ currentTheme, accentColor }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial user session
    const getUser = async () => {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) {
        console.error('Error getting user:', error);
      }
      setUser(user);
      setLoading(false);
    };

    getUser();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth event:', event, session);
        setUser(session?.user ?? null);
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin
        }
      });

      if (error) {
        console.error('Error signing in with Google:', error);
        alert('Error signing in with Google: ' + error.message);
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      alert('Unexpected error occurred');
    }
    setLoading(false);
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('Error signing out:', error);
        alert('Error signing out: ' + error.message);
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      alert('Unexpected error occurred');
    }
    setLoading(false);
  };

  const buttonStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    border: `1px solid ${currentTheme.border}`,
    backgroundColor: user ? currentTheme.hover : accentColor,
    color: user ? currentTheme.text : 'white',
    cursor: loading ? 'not-allowed' : 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    opacity: loading ? 0.7 : 1
  };

  if (loading) {
    return (
      <div style={buttonStyle}>
        <div style={{
          width: '16px',
          height: '16px',
          border: `2px solid ${user ? currentTheme.textSecondary : 'rgba(255,255,255,0.3)'}`,
          borderTop: `2px solid ${user ? currentTheme.text : 'white'}`,
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        Loading...
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (user) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        {/* User Avatar */}
        {user.user_metadata?.avatar_url ? (
          <img 
            src={user.user_metadata.avatar_url}
            alt={user.user_metadata?.full_name || user.email}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: `2px solid ${accentColor}`
            }}
          />
        ) : (
          <div style={{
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
          }}>
            {(user.user_metadata?.full_name || user.email)?.[0]?.toUpperCase()}
          </div>
        )}
        
        {/* User Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ 
            fontSize: '0.875rem', 
            fontWeight: '500',
            color: currentTheme.text
          }}>
            {user.user_metadata?.full_name || 'User'}
          </span>
          <span style={{ 
            fontSize: '0.75rem',
            color: currentTheme.textSecondary
          }}>
            {user.email}
          </span>
        </div>

        {/* Sign Out Button */}
        <button
          onClick={handleSignOut}
          disabled={loading}
          style={{
            ...buttonStyle,
            backgroundColor: 'transparent',
            color: currentTheme.textSecondary,
            border: `1px solid ${currentTheme.border}`,
            padding: '0.25rem 0.5rem',
            fontSize: '0.75rem'
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.target.style.backgroundColor = currentTheme.hover;
              e.target.style.color = currentTheme.text;
            }
          }}
          onMouseLeave={(e) => {
            if (!loading) {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = currentTheme.textSecondary;
            }
          }}
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleGoogleSignIn}
      disabled={loading}
      style={buttonStyle}
      onMouseEnter={(e) => {
        if (!loading) {
          e.target.style.transform = 'translateY(-1px)';
          e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        }
      }}
      onMouseLeave={(e) => {
        if (!loading) {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = 'none';
        }
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
        <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
        <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
        <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
        <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      </svg>
      Sign in with Google
    </button>
  );
};

export default AuthButton;
