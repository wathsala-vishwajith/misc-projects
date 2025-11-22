/**
 * Dashboard Page
 *
 * Protected page accessible only to authenticated users.
 * Displays personalized content and dashboard data.
 */
import React, { useState, useEffect } from 'react';
import { userApi } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /**
   * Load dashboard data
   */
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await userApi.getDashboard();

        if (response.data.success) {
          setDashboardData(response.data.data);
        } else {
          setError('Failed to load dashboard data');
        }
      } catch (err) {
        console.error('Error loading dashboard:', err);
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">
            Welcome back, {user?.displayName || user?.username}!
          </p>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="spinner"></div>
        )}

        {/* Error state */}
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        {/* Dashboard content */}
        {!loading && !error && dashboardData && (
          <>
            <div className="card">
              <h2>{dashboardData.welcomeMessage}</h2>
              <p style={{ fontSize: '1.1rem', marginTop: '1rem' }}>
                {dashboardData.message}
              </p>

              <div className="alert alert-info" style={{ marginTop: '2rem' }}>
                <strong>Security Information:</strong><br />
                {dashboardData.securityInfo}
              </div>
            </div>

            {/* User stats */}
            <div className="card">
              <h3>Your Account</h3>

              <div style={{ marginTop: '1.5rem' }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1rem'
                }}>
                  <div style={{
                    padding: '1rem',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--border-radius)'
                  }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      Username
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '600', marginTop: '0.25rem' }}>
                      {user?.username}
                    </div>
                  </div>

                  <div style={{
                    padding: '1rem',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--border-radius)'
                  }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      Passkeys Registered
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '600', marginTop: '0.25rem' }}>
                      {user?.credentialCount || 0}
                    </div>
                  </div>

                  <div style={{
                    padding: '1rem',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--border-radius)'
                  }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      Account Created
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '600', marginTop: '0.25rem' }}>
                      {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>

                  <div style={{
                    padding: '1rem',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--border-radius)'
                  }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                      Last Login
                    </div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '600', marginTop: '0.25rem' }}>
                      {user?.lastLoginAt ? new Date(user.lastLoginAt).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="card">
              <h3>Quick Actions</h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '1rem',
                marginTop: '1.5rem'
              }}>
                <button className="btn btn-primary">
                  Add Another Passkey
                </button>
                <button className="btn btn-secondary">
                  Manage Passkeys
                </button>
                <button className="btn btn-secondary">
                  Security Settings
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
