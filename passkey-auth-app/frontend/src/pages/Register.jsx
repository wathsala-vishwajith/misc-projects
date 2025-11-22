/**
 * Register Page
 *
 * Allows users to create a new account using passkeys.
 *
 * Registration flow:
 * 1. User enters username and display name
 * 2. Click "Register with Passkey" button
 * 3. Server generates challenge and options
 * 4. Browser prompts for biometric/PIN
 * 5. Authenticator creates credential
 * 6. Credential sent to server for validation
 * 7. User is registered and logged in
 */
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../services/api';
import { registerPasskey, isWebAuthnSupported } from '../services/webauthn';
import { useAuth } from '../contexts/AuthContext';

export default function Register() {
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
  const { setAuthenticatedUser } = useAuth();

  /**
   * Handle form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate inputs
    if (!username.trim()) {
      setError('Username is required');
      return;
    }

    if (!displayName.trim()) {
      setError('Display name is required');
      return;
    }

    // Check WebAuthn support
    if (!isWebAuthnSupported()) {
      setError(
        'WebAuthn is not supported in this browser. ' +
        'Please use a modern browser like Chrome, Firefox, Safari, or Edge.'
      );
      return;
    }

    setLoading(true);

    try {
      // Step 1: Start registration - get challenge from server
      console.log('Starting registration for:', username);
      const startResponse = await authApi.registerStart({
        username: username.trim(),
        displayName: displayName.trim(),
      });

      console.log('Registration options received:', startResponse.data);

      // Step 2: Create credential using browser WebAuthn API
      setSuccess('Please use your device to create a passkey...');
      const credentialData = await registerPasskey(startResponse.data);

      console.log('Credential created:', credentialData);

      // Step 3: Send credential to server for validation
      setSuccess('Validating passkey...');
      const finishResponse = await authApi.registerFinish(credentialData);

      console.log('Registration complete:', finishResponse.data);

      if (finishResponse.data.success) {
        // Set authenticated user
        setAuthenticatedUser(finishResponse.data.data);

        setSuccess('Registration successful! Redirecting...');

        // Redirect to dashboard
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        throw new Error(finishResponse.data.message || 'Registration failed');
      }
    } catch (err) {
      console.error('Registration error:', err);

      // Display user-friendly error message
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError(err.message || 'Registration failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="container">
        <div className="auth-container">
          <div className="page-header">
            <h1 className="page-title">Register</h1>
            <p className="page-subtitle">
              Create a new account using a passkey
            </p>
          </div>

          <div className="card">
            {/* Info alert */}
            <div className="alert alert-info mb-3">
              <strong>What is a passkey?</strong><br />
              A passkey is a secure way to sign in without passwords.
              You'll use your device's biometrics (fingerprint, face recognition)
              or PIN to create and use your passkey.
            </div>

            {/* Error alert */}
            {error && (
              <div className="alert alert-error">
                {error}
              </div>
            )}

            {/* Success alert */}
            {success && (
              <div className="alert alert-success">
                {success}
              </div>
            )}

            {/* Registration form */}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  className="form-input"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={loading}
                  required
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label htmlFor="displayName" className="form-label">
                  Display Name
                </label>
                <input
                  type="text"
                  id="displayName"
                  className="form-input"
                  placeholder="Enter your display name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  disabled={loading}
                  required
                />
                <small className="form-error">
                  This is the name that will be shown when you sign in
                </small>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full-width"
                disabled={loading}
              >
                {loading ? 'Creating Passkey...' : '🔐 Register with Passkey'}
              </button>
            </form>

            {/* Link to login */}
            <div className="text-center mt-3">
              <p>
                Already have an account?{' '}
                <Link to="/login" style={{ color: 'var(--primary-color)' }}>
                  Login here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
