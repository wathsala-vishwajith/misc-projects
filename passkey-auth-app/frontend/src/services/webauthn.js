/**
 * WebAuthn Service
 *
 * Handles WebAuthn API interactions in the browser.
 * Provides high-level methods for passkey registration and authentication.
 *
 * Key concepts:
 * - Registration: Creates a new passkey credential
 * - Authentication: Uses an existing passkey to sign in
 * - All data is Base64URL-encoded for transmission
 *
 * Browser support:
 * - Chrome/Edge 67+
 * - Firefox 60+
 * - Safari 13+
 */

/**
 * Base64URL decode
 *
 * Converts Base64URL string to Uint8Array
 *
 * @param {string} base64url - Base64URL-encoded string
 * @returns {Uint8Array} - Decoded bytes
 */
function base64urlDecode(base64url) {
  // Convert base64url to base64
  const base64 = base64url
    .replace(/-/g, '+')
    .replace(/_/g, '/');

  // Decode base64
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
}

/**
 * Base64URL encode
 *
 * Converts Uint8Array or ArrayBuffer to Base64URL string
 *
 * @param {ArrayBuffer|Uint8Array} buffer - Bytes to encode
 * @returns {string} - Base64URL-encoded string
 */
function base64urlEncode(buffer) {
  // Convert to Uint8Array if ArrayBuffer
  const bytes = new Uint8Array(buffer);

  // Convert to binary string
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }

  // Encode to base64 and convert to base64url
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}

/**
 * Check if WebAuthn is supported
 *
 * @returns {boolean} - True if WebAuthn is available
 */
export function isWebAuthnSupported() {
  return !!(
    window.PublicKeyCredential &&
    navigator.credentials &&
    navigator.credentials.create &&
    navigator.credentials.get
  );
}

/**
 * Check if platform authenticator is available
 *
 * Platform authenticators include Touch ID, Face ID, Windows Hello, etc.
 *
 * @returns {Promise<boolean>} - True if platform authenticator available
 */
export async function isPlatformAuthenticatorAvailable() {
  if (!isWebAuthnSupported()) {
    return false;
  }

  try {
    return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch (error) {
    console.error('Error checking platform authenticator:', error);
    return false;
  }
}

/**
 * Register a new passkey
 *
 * Creates a new credential using the browser's WebAuthn API.
 *
 * @param {Object} options - PublicKeyCredentialCreationOptions from server
 * @returns {Promise<Object>} - Credential data to send to server
 * @throws {Error} - If registration fails
 */
export async function registerPasskey(options) {
  if (!isWebAuthnSupported()) {
    throw new Error('WebAuthn is not supported in this browser');
  }

  try {
    // Convert base64url strings to ArrayBuffers
    const publicKey = {
      ...options,
      challenge: base64urlDecode(options.challenge),
      user: {
        ...options.user,
        id: base64urlDecode(options.user.id),
      },
    };

    console.log('Creating credential with options:', publicKey);

    // Call browser WebAuthn API to create credential
    const credential = await navigator.credentials.create({ publicKey });

    if (!credential) {
      throw new Error('Failed to create credential');
    }

    console.log('Credential created:', credential);

    // Prepare credential data for server
    const credentialData = {
      username: options.user.name,
      displayName: options.user.displayName,
      id: credential.id,
      rawId: base64urlEncode(credential.rawId),
      type: credential.type,
      response: {
        clientDataJSON: base64urlEncode(credential.response.clientDataJSON),
        attestationObject: base64urlEncode(credential.response.attestationObject),
        transports: credential.response.getTransports ? credential.response.getTransports() : [],
      },
      transports: credential.response.getTransports ? credential.response.getTransports() : [],
    };

    return credentialData;
  } catch (error) {
    console.error('Registration error:', error);

    // Provide user-friendly error messages
    if (error.name === 'NotAllowedError') {
      throw new Error('Registration was cancelled or timed out');
    } else if (error.name === 'InvalidStateError') {
      throw new Error('This passkey is already registered');
    } else {
      throw new Error(`Registration failed: ${error.message}`);
    }
  }
}

/**
 * Authenticate with a passkey
 *
 * Signs a challenge using an existing credential.
 *
 * @param {Object} options - PublicKeyCredentialRequestOptions from server
 * @returns {Promise<Object>} - Assertion data to send to server
 * @throws {Error} - If authentication fails
 */
export async function authenticatePasskey(options) {
  if (!isWebAuthnSupported()) {
    throw new Error('WebAuthn is not supported in this browser');
  }

  try {
    // Convert base64url strings to ArrayBuffers
    const publicKey = {
      ...options,
      challenge: base64urlDecode(options.challenge),
      allowCredentials: options.allowCredentials?.map(cred => ({
        ...cred,
        id: base64urlDecode(cred.id),
      })) || [],
    };

    console.log('Getting credential with options:', publicKey);

    // Call browser WebAuthn API to get credential
    const credential = await navigator.credentials.get({ publicKey });

    if (!credential) {
      throw new Error('Failed to get credential');
    }

    console.log('Credential retrieved:', credential);

    // Prepare assertion data for server
    const assertionData = {
      id: credential.id,
      rawId: base64urlEncode(credential.rawId),
      type: credential.type,
      response: {
        clientDataJSON: base64urlEncode(credential.response.clientDataJSON),
        authenticatorData: base64urlEncode(credential.response.authenticatorData),
        signature: base64urlEncode(credential.response.signature),
        userHandle: credential.response.userHandle
          ? base64urlEncode(credential.response.userHandle)
          : null,
      },
    };

    return assertionData;
  } catch (error) {
    console.error('Authentication error:', error);

    // Provide user-friendly error messages
    if (error.name === 'NotAllowedError') {
      throw new Error('Authentication was cancelled or timed out');
    } else if (error.name === 'InvalidStateError') {
      throw new Error('No passkey found for this account');
    } else {
      throw new Error(`Authentication failed: ${error.message}`);
    }
  }
}

export default {
  isWebAuthnSupported,
  isPlatformAuthenticatorAvailable,
  registerPasskey,
  authenticatePasskey,
};
