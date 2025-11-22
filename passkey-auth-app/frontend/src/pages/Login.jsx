/**
 * Login Page
 *
 * Allows users to authenticate using their passkey.
 *
 * Authentication flow:
 * 1. User optionally enters username (or leaves blank for discoverable credentials)
 * 2. Click "Login with Passkey" button
 * 3. Server generates challenge
 * 4. Browser prompts for biometric/PIN
 * 5. Authenticator signs challenge
 * 6. Signature sent to server for verification
 * 7. User is authenticated and logged in
 */
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../services/api';
import { authenticatePasskey, isWebAuthnSupported } from '../services/webauthn';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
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
      // Step 1: Start authentication - get challenge from server
      console.log('Starting authentication for:', username || 'any user');
      const startResponse = await authApi.loginStart({
        username: username.trim() || undefined,
      });

      console.log('Authentication options received:', startResponse.data);

      // Step 2: Get credential using browser WebAuthn API
      setSuccess('Please use your device to authenticate...');
      const assertionData = await authenticatePasskey(startResponse.data);

      console.log('Assertion created:', assertionData);

      // Step 3: Send assertion to server for verification
      setSuccess('Verifying passkey...');
      const finishResponse = await authApi.loginFinish(assertionData);

      console.log('Authentication complete:', finishResponse.data);

      if (finishResponse.data.success) {
        // Set authenticated user
        setAuthenticatedUser(finishResponse.data.data);

        setSuccess('Login successful! Redirecting...');

        // Redirect to dashboard
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        throw new Error(finishResponse.data.message || 'Authentication failed');
      }
    } catch (err) {
      console.error('Authentication error:', err);

      // Display user-friendly error message
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError(err.message || 'Authentication failed. Please try again.');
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
            <h1 className="page-title">Login</h1>
            <p className="page-subtitle">
              Sign in with your passkey
            </p>
          </div>

          <div className="card">
            {/* Info alert */}
            <div className="alert alert-info mb-3">
              <strong>Quick Sign In</strong><br />
              You can leave the username blank to see all available passkeys,
              or enter your username for a faster experience.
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

            {/* Login form */}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="username" className="form-label">
                  Username (Optional)
                </label>
                <input
                  type="text"
                  id="username"
                  className="form-input"
                  placeholder="Enter your username or leave blank"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={loading}
                  autoFocus
                />
                <small className="form-error">
                  Leave blank to use discoverable credentials
                </small>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full-width"
                disabled={loading}
              >
                {loading ? 'Authenticating...' : '🔐 Login with Passkey'}
              </button>
            </form>

            {/* Link to register */}
            <div className="text-center mt-3">
              <p>
                Don't have an account?{' '}
                <Link to="/register" style={{ color: 'var(--primary-color)' }}>
                  Register here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
