import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { supabase } from '../lib/supabase';

const Dashboard = () => {
  const { currentTheme, accentColor, sidebarVisible } = useOutletContext();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) {
        console.error('Error getting user:', error);
      }
      setUser(user);
      setLoading(false);
    };

    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const styles = {
    mainContent: {
      flex: 1,
      padding: '2rem',
      backgroundColor: currentTheme.background,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      marginLeft: sidebarVisible ? '250px' : '0',
      transition: 'margin-left 0.3s ease',
      minHeight: 'calc(100vh - 60px)'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto'
    },
    header: {
      marginBottom: '2rem'
    },
    greeting: {
      fontSize: '2rem',
      fontWeight: '600',
      color: currentTheme.text,
      margin: '0 0 0.5rem 0'
    },
    subtitle: {
      fontSize: '1rem',
      color: currentTheme.textSecondary,
      margin: 0
    },
    statsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem',
      marginBottom: '2rem'
    },
    statCard: {
      padding: '1.5rem',
      backgroundColor: currentTheme.surface,
      borderRadius: '12px',
      border: `1px solid ${currentTheme.border}`,
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
    },
    statIcon: {
      width: '40px',
      height: '40px',
      backgroundColor: `${accentColor}20`,
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.25rem',
      marginBottom: '1rem'
    },
    statValue: {
      fontSize: '2rem',
      fontWeight: '700',
      color: currentTheme.text,
      marginBottom: '0.5rem'
    },
    statLabel: {
      fontSize: '0.875rem',
      color: currentTheme.textSecondary,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      fontWeight: '500'
    },
    quickActions: {
      marginBottom: '2rem'
    },
    sectionTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: currentTheme.text,
      marginBottom: '1rem'
    },
    actionGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '1rem'
    },
    actionCard: {
      padding: '1.5rem',
      backgroundColor: currentTheme.surface,
      borderRadius: '8px',
      border: `1px solid ${currentTheme.border}`,
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      textAlign: 'center'
    },
    actionIcon: {
      fontSize: '2rem',
      marginBottom: '1rem',
      display: 'block'
    },
    actionTitle: {
      fontSize: '1rem',
      fontWeight: '500',
      color: currentTheme.text,
      marginBottom: '0.5rem'
    },
    actionDescription: {
      fontSize: '0.875rem',
      color: currentTheme.textSecondary
    },
    recentActivity: {
      backgroundColor: currentTheme.surface,
      borderRadius: '12px',
      border: `1px solid ${currentTheme.border}`,
      padding: '1.5rem'
    },
    activityItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '1rem',
      padding: '1rem 0',
      borderBottom: `1px solid ${currentTheme.border}`
    },
    activityIcon: {
      width: '32px',
      height: '32px',
      backgroundColor: `${accentColor}20`,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.875rem'
    },
    activityContent: {
      flex: 1
    },
    activityTitle: {
      fontSize: '0.875rem',
      fontWeight: '500',
      color: currentTheme.text,
      marginBottom: '0.25rem'
    },
    activityTime: {
      fontSize: '0.75rem',
      color: currentTheme.textSecondary
    }
  };

  const stats = [];

  const quickActions = [];

  const recentActivities = [];

  if (loading) {
    return (
      <div style={{
        ...styles.mainContent,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: `4px solid ${accentColor}30`,
          borderTop: `4px solid ${accentColor}`,
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={styles.mainContent}>
      <div style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <h1 style={styles.greeting}>
            Welcome back, {user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'}! 👋
          </h1>
          <p style={styles.subtitle}>
            Here's what's happening with your office today.
          </p>
        </div>

        {/* Stats Grid */}
        {stats.length === 0 && (
          <div style={{
            padding: '1rem',
            border: `1px dashed ${currentTheme.border}`,
            borderRadius: '8px',
            color: currentTheme.textSecondary,
            marginBottom: '2rem'
          }}>
            No statistics available.
          </div>
        )}

        {/* Quick Actions */}
        <div style={styles.quickActions}>
          <h2 style={styles.sectionTitle}>Quick Actions</h2>
          {quickActions.length === 0 && (
            <div style={{
              padding: '1rem',
              border: `1px dashed ${currentTheme.border}`,
              borderRadius: '8px',
              color: currentTheme.textSecondary
            }}>
              No quick actions configured.
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div style={styles.recentActivity}>
          <h2 style={styles.sectionTitle}>Recent Activity</h2>
          {recentActivities.length === 0 && (
            <div style={{
              padding: '1rem',
              border: `1px dashed ${currentTheme.border}`,
              borderRadius: '8px',
              color: currentTheme.textSecondary
            }}>
              No recent activity.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
