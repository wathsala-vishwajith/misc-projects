/**
 * Home Page
 *
 * Public landing page that introduces the application.
 * Accessible without authentication.
 */
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { publicApi } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { isPlatformAuthenticatorAvailable } from '../services/webauthn';

export default function Home() {
  const { authenticated } = useAuth();
  const [appInfo, setAppInfo] = useState(null);
  const [platformAuthAvailable, setPlatformAuthAvailable] = useState(false);

  /**
   * Load public application info
   */
  useEffect(() => {
    const loadInfo = async () => {
      try {
        const response = await publicApi.getInfo();
        if (response.data.success) {
          setAppInfo(response.data.data);
        }
      } catch (error) {
        console.error('Error loading app info:', error);
      }
    };

    loadInfo();
  }, []);

  /**
   * Check if platform authenticator is available
   */
  useEffect(() => {
    const checkPlatformAuth = async () => {
      const available = await isPlatformAuthenticatorAvailable();
      setPlatformAuthAvailable(available);
    };

    checkPlatformAuth();
  }, []);

  return (
    <div className="page">
      <div className="container">
        {/* Hero section */}
        <div className="page-header">
          <h1 className="page-title">
            Welcome to Passkey Authentication
          </h1>
          <p className="page-subtitle">
            Experience the future of passwordless authentication
          </p>
        </div>

        {/* Main content */}
        <div className="card">
          {appInfo && (
            <>
              <h2>{appInfo.applicationName}</h2>
              <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
                {appInfo.description}
              </p>

              <h3>Features</h3>
              <ul style={{ marginBottom: '2rem', lineHeight: '2' }}>
                {appInfo.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </>
          )}

          {/* Browser compatibility info */}
          <div className={`alert ${platformAuthAvailable ? 'alert-success' : 'alert-warning'}`}>
            <strong>Browser Compatibility:</strong><br />
            {platformAuthAvailable ? (
              <>
                ✅ Your browser supports platform authenticators!<br />
                You can use Touch ID, Face ID, Windows Hello, or similar features.
              </>
            ) : (
              <>
                ⚠️ Platform authenticator not detected.<br />
                You may still be able to use security keys like YubiKey.
              </>
            )}
          </div>

          {/* Call to action */}
          {!authenticated && (
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <Link to="/register">
                <button className="btn btn-primary" style={{ marginRight: '1rem' }}>
                  Get Started - Register Now
                </button>
              </Link>
              <Link to="/login">
                <button className="btn btn-secondary">
                  Already Registered? Login
                </button>
              </Link>
            </div>
          )}

          {authenticated && (
            <div style={{ marginTop: '2rem', textAlign: 'center' }}>
              <Link to="/dashboard">
                <button className="btn btn-primary">
                  Go to Dashboard
                </button>
              </Link>
            </div>
          )}
        </div>

        {/* How it works section */}
        <div className="card" style={{ marginTop: '2rem' }}>
          <h2>How Passkeys Work</h2>

          <div style={{ marginTop: '1.5rem' }}>
            <h3>1. Registration</h3>
            <p>
              When you register, your device creates a unique cryptographic key pair.
              The private key stays securely on your device, while the public key
              is stored on our server.
            </p>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <h3>2. Authentication</h3>
            <p>
              When you sign in, the server sends a challenge. Your device signs
              this challenge using the private key. The server verifies the signature
              using the public key, confirming your identity.
            </p>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <h3>3. Security Benefits</h3>
            <ul style={{ lineHeight: '2' }}>
              <li>
                <strong>Phishing Resistant:</strong> Passkeys are bound to the website
                domain and can't be used on fake sites.
              </li>
              <li>
                <strong>No Password Breaches:</strong> No passwords to steal or leak
                in a data breach.
              </li>
              <li>
                <strong>Convenient:</strong> Use biometrics or PIN instead of
                remembering complex passwords.
              </li>
              <li>
                <strong>Multi-Device:</strong> Passkeys can sync across your devices
                via iCloud Keychain, Google Password Manager, etc.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
