# Passkey Authentication Frontend

React frontend for the Passkey Authentication application, demonstrating WebAuthn/Passkey authentication.

## 🏗️ Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router 6** - Client-side routing
- **Axios** - HTTP client
- **Web Authentication API** - Native browser passkey support
- **CSS Variables** - Modern styling with theming

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/              # Reusable components
│   │   ├── Navbar.jsx          # Navigation bar
│   │   └── ProtectedRoute.jsx  # Route protection wrapper
│   │
│   ├── pages/                   # Page components
│   │   ├── Home.jsx            # Public landing page
│   │   ├── Register.jsx        # Registration page
│   │   ├── Login.jsx           # Login page
│   │   ├── Dashboard.jsx       # Protected dashboard
│   │   └── Profile.jsx         # Protected profile page
│   │
│   ├── services/                # Services
│   │   ├── api.js              # Backend API client
│   │   └── webauthn.js         # WebAuthn operations
│   │
│   ├── contexts/                # React contexts
│   │   └── AuthContext.jsx     # Authentication state
│   │
│   ├── styles/                  # Stylesheets
│   │   └── index.css           # Global styles
│   │
│   ├── App.jsx                  # Main app component
│   └── main.jsx                 # Entry point
│
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

```bash
# From the frontend directory
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The application will start on `http://localhost:3000`

### Building for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## ⚙️ Configuration

### Vite Configuration

Edit `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',  // Backend URL
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
```

### API Configuration

Edit `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: 'http://localhost:8080/api',  // Backend URL
  withCredentials: true,  // Important: Enable cookies
});
```

## 🔐 WebAuthn Implementation

### WebAuthn Service (`src/services/webauthn.js`)

The WebAuthn service provides high-level methods for passkey operations:

#### Check Support

```javascript
import { isWebAuthnSupported, isPlatformAuthenticatorAvailable } from './services/webauthn';

// Check if WebAuthn is supported
if (isWebAuthnSupported()) {
  console.log('WebAuthn is supported');
}

// Check if platform authenticator (Touch ID, etc.) is available
const available = await isPlatformAuthenticatorAvailable();
```

#### Register Passkey

```javascript
import { registerPasskey } from './services/webauthn';

try {
  // Get options from server
  const options = await api.post('/auth/register/start', {
    username: 'john_doe',
    displayName: 'John Doe'
  });

  // Create credential
  const credential = await registerPasskey(options.data);

  // Send credential to server
  await api.post('/auth/register/finish', credential);
} catch (error) {
  console.error('Registration failed:', error);
}
```

#### Authenticate with Passkey

```javascript
import { authenticatePasskey } from './services/webauthn';

try {
  // Get options from server
  const options = await api.post('/auth/login/start', {
    username: 'john_doe'  // Optional
  });

  // Get credential
  const assertion = await authenticatePasskey(options.data);

  // Send assertion to server
  await api.post('/auth/login/finish', assertion);
} catch (error) {
  console.error('Authentication failed:', error);
}
```

### Base64URL Encoding

WebAuthn uses Base64URL encoding for binary data:

```javascript
// Decode Base64URL to Uint8Array
function base64urlDecode(base64url) {
  const base64 = base64url.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

// Encode ArrayBuffer to Base64URL
function base64urlEncode(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '');
}
```

## 🎨 Styling

### CSS Variables

The application uses CSS variables for consistent theming:

```css
:root {
  --primary-color: #4f46e5;
  --primary-hover: #4338ca;
  --success-color: #10b981;
  --error-color: #ef4444;
  --warning-color: #f59e0b;
  --text-primary: #1f2937;
  --text-secondary: #6b7280;
  --bg-primary: #ffffff;
  --bg-secondary: #f9fafb;
  --border-color: #e5e7eb;
  --border-radius: 8px;
}
```

### Utility Classes

```css
/* Buttons */
.btn                  /* Base button */
.btn-primary          /* Primary action */
.btn-secondary        /* Secondary action */
.btn-danger           /* Destructive action */
.btn-full-width       /* Full width button */

/* Cards */
.card                 /* Container card */

/* Forms */
.form-group           /* Form field wrapper */
.form-label           /* Field label */
.form-input           /* Input field */
.form-error           /* Error message */

/* Alerts */
.alert                /* Base alert */
.alert-success        /* Success message */
.alert-error          /* Error message */
.alert-info           /* Info message */
.alert-warning        /* Warning message */

/* Layout */
.container            /* Page container */
.page                 /* Page wrapper */
.page-header          /* Page header */
.page-title           /* Page title */
.page-subtitle        /* Page subtitle */
```

## 🧭 Routing

### Route Structure

```javascript
// Public routes
/                     // Home page
/register             // Registration
/login                // Login

// Protected routes (require authentication)
/dashboard            // Dashboard
/profile              // User profile
```

### Protected Routes

Protected routes use the `ProtectedRoute` component:

```jsx
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

If not authenticated, users are redirected to `/login`.

## 🔄 State Management

### Authentication Context

The `AuthContext` provides authentication state throughout the app:

```jsx
import { useAuth } from './contexts/AuthContext';

function MyComponent() {
  const { user, authenticated, loading, logout, setAuthenticatedUser } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!authenticated) {
    return <div>Please log in</div>;
  }

  return <div>Welcome, {user.username}!</div>;
}
```

### Context Methods

- `user` - Current user object (null if not authenticated)
- `authenticated` - Boolean authentication status
- `loading` - Boolean loading state
- `setAuthenticatedUser(userData)` - Set authenticated user
- `logout()` - Logout and clear state
- `checkAuthStatus()` - Refresh authentication status

## 📡 API Integration

### API Service (`src/services/api.js`)

Organized API methods by domain:

```javascript
import { authApi, userApi, publicApi } from './services/api';

// Authentication
authApi.registerStart({ username, displayName });
authApi.registerFinish(credentialData);
authApi.loginStart({ username });
authApi.loginFinish(assertionData);
authApi.logout();
authApi.checkStatus();

// User (protected)
userApi.getProfile();
userApi.getDashboard();

// Public
publicApi.getInfo();
publicApi.health();
```

### Axios Configuration

```javascript
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  withCredentials: true,  // IMPORTANT: Send cookies
  headers: {
    'Content-Type': 'application/json',
  },
});
```

## 🎯 Page Components

### Home Page (`src/pages/Home.jsx`)

- Public landing page
- Application information
- Browser compatibility check
- Call-to-action buttons

### Register Page (`src/pages/Register.jsx`)

- Registration form (username, display name)
- WebAuthn credential creation
- Error handling and user feedback
- Redirect to dashboard on success

### Login Page (`src/pages/Login.jsx`)

- Optional username field
- WebAuthn authentication
- Support for discoverable credentials
- Redirect to dashboard on success

### Dashboard Page (`src/pages/Dashboard.jsx`)

- Protected page
- Personalized content
- User statistics
- Quick actions

### Profile Page (`src/pages/Profile.jsx`)

- Protected page
- User account details
- Security information
- Credential management

## 🧪 Browser Compatibility

### Supported Browsers

| Browser | Version | Platform Auth | Security Keys |
|---------|---------|---------------|---------------|
| Chrome  | 67+     | ✅            | ✅            |
| Firefox | 60+     | ✅            | ✅            |
| Safari  | 13+     | ✅            | ✅            |
| Edge    | 18+     | ✅            | ✅            |

### Platform Authenticators

- **macOS**: Touch ID, Face ID
- **Windows**: Windows Hello (face, fingerprint, PIN)
- **Android**: Fingerprint, face unlock
- **iOS**: Touch ID, Face ID

### Checking Support

```javascript
// Check WebAuthn support
if (window.PublicKeyCredential) {
  console.log('WebAuthn supported');

  // Check platform authenticator
  PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
    .then(available => {
      if (available) {
        console.log('Platform authenticator available');
      }
    });
}
```

## 🐛 Error Handling

### WebAuthn Errors

The WebAuthn service provides user-friendly error messages:

```javascript
try {
  const credential = await registerPasskey(options);
} catch (error) {
  // error.message contains user-friendly message
  if (error.message.includes('cancelled')) {
    // User cancelled the operation
  } else if (error.message.includes('already registered')) {
    // Credential already exists
  }
}
```

### Common Error Types

- `NotAllowedError` - User cancelled or timeout
- `InvalidStateError` - Credential already registered
- `NotSupportedError` - Feature not supported
- `SecurityError` - Security requirements not met

## 🚀 Production Deployment

### Build

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Deployment Options

1. **Static Hosting** (Vercel, Netlify, GitHub Pages)
   ```bash
   # Deploy dist folder
   ```

2. **CDN** (Cloudflare, AWS CloudFront)
   - Upload dist folder to CDN

3. **Traditional Web Server** (nginx, Apache)
   - Serve dist folder as static files

### Production Checklist

- [ ] Update API URLs to production backend
- [ ] Enable HTTPS (required for WebAuthn)
- [ ] Configure CORS on backend
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Configure analytics
- [ ] Optimize images and assets
- [ ] Test on multiple devices and browsers

### Environment Variables

For different environments, update `src/services/api.js`:

```javascript
const baseURL = import.meta.env.PROD
  ? 'https://api.yourproduction.com/api'
  : 'http://localhost:8080/api';
```

## 📚 Key Concepts

### Passkey Registration Flow

1. User enters username and display name
2. Frontend calls `/auth/register/start`
3. Backend generates challenge and options
4. Frontend calls `navigator.credentials.create()`
5. Browser prompts for biometric/PIN
6. Authenticator creates credential
7. Frontend sends credential to `/auth/register/finish`
8. Backend validates and stores public key
9. User is registered and logged in

### Passkey Authentication Flow

1. User optionally enters username
2. Frontend calls `/auth/login/start`
3. Backend generates challenge
4. Frontend calls `navigator.credentials.get()`
5. Browser prompts for biometric/PIN
6. Authenticator signs challenge
7. Frontend sends assertion to `/auth/login/finish`
8. Backend verifies signature
9. User is authenticated and logged in

## 🔒 Security Best Practices

- Always use HTTPS in production (WebAuthn requires secure context)
- Enable `withCredentials` for session cookies
- Validate all user inputs
- Handle errors securely (don't expose sensitive info)
- Use secure session cookies (httpOnly, secure, sameSite)
- Implement CORS correctly
- Keep dependencies updated

## 📖 Learn More

- [WebAuthn Guide](https://webauthn.guide/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Web Authentication API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API)

---

**Built with React and the Web Authentication API**
