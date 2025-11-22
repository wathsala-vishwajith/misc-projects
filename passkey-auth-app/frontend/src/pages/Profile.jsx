/**
 * Profile Page
 *
 * Protected page showing user profile information.
 * Accessible only to authenticated users.
 */
import React, { useState, useEffect } from 'react';
import { userApi } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

export default function Profile() {
  const { user: authUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /**
   * Load user profile
   */
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await userApi.getProfile();

        if (response.data.success) {
          setProfile(response.data.data);
        } else {
          setError('Failed to load profile');
        }
      } catch (err) {
        console.error('Error loading profile:', err);
        setError('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Profile</h1>
          <p className="page-subtitle">
            Your account information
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

        {/* Profile content */}
        {!loading && !error && profile && (
          <>
            {/* Basic information */}
            <div className="card">
              <h2>Basic Information</h2>

              <div style={{ marginTop: '1.5rem' }}>
                <div className="form-group">
                  <label className="form-label">User ID</label>
                  <input
                    type="text"
                    className="form-input"
                    value={profile.id}
                    disabled
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    className="form-input"
                    value={profile.username}
                    disabled
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Display Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={profile.displayName}
                    disabled
                  />
                </div>
              </div>
            </div>

            {/* Account details */}
            <div className="card">
              <h2>Account Details</h2>

              <div style={{ marginTop: '1.5rem' }}>
                <div className="form-group">
                  <label className="form-label">Account Created</label>
                  <input
                    type="text"
                    className="form-input"
                    value={profile.createdAt ?
                      new Date(profile.createdAt).toLocaleString() :
                      'N/A'
                    }
                    disabled
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Last Login</label>
                  <input
                    type="text"
                    className="form-input"
                    value={profile.lastLoginAt ?
                      new Date(profile.lastLoginAt).toLocaleString() :
                      'N/A'
                    }
                    disabled
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Registered Passkeys</label>
                  <input
                    type="text"
                    className="form-input"
                    value={`${profile.credentialCount} passkey${profile.credentialCount !== 1 ? 's' : ''}`}
                    disabled
                  />
                </div>
              </div>
            </div>

            {/* Security section */}
            <div className="card">
              <h2>Security</h2>

              <div className="alert alert-success" style={{ marginTop: '1.5rem' }}>
                <strong>Your account is secured with passkeys!</strong><br />
                Passkeys provide strong, phishing-resistant authentication
                without the need for passwords.
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <h3>Security Features</h3>
                <ul style={{ lineHeight: '2', marginTop: '1rem' }}>
                  <li>✅ Passwordless authentication</li>
                  <li>✅ Biometric or PIN verification</li>
                  <li>✅ Device-bound private keys</li>
                  <li>✅ Phishing protection</li>
                  <li>✅ No password to forget or steal</li>
                </ul>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <button className="btn btn-primary">
                  Manage Passkeys
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
