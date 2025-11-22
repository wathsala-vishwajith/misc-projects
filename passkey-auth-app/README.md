# Passkey Authentication Application

A full-stack demonstration of **passwordless authentication** using **WebAuthn/Passkeys** with React and Spring Boot.

## 🔐 Overview

This project showcases modern passwordless authentication using passkeys (WebAuthn). Users can register and log in using biometrics (Face ID, Touch ID, Windows Hello) or security keys (YubiKey) instead of traditional passwords.

### Key Features

- ✅ **Passwordless Authentication** - No passwords to remember or manage
- ✅ **Phishing Resistant** - Passkeys are bound to domains and can't be used on fake sites
- ✅ **Biometric Support** - Use Face ID, Touch ID, Windows Hello, or PIN
- ✅ **Security Keys** - Support for hardware security keys like YubiKey
- ✅ **Multi-Device Sync** - Passkeys can sync across devices via platform providers
- ✅ **Public & Protected Pages** - Demonstrates both authenticated and unauthenticated access
- ✅ **Session Management** - Stateful sessions for authenticated users
- ✅ **RESTful API** - Clean, documented API endpoints

## 🏗️ Architecture

### Backend (Spring Boot)

- **Framework**: Spring Boot 3.2.0
- **Security**: Spring Security
- **WebAuthn Library**: WebAuthn4J 0.21.8
- **Database**: H2 (in-memory, easily switchable to PostgreSQL/MySQL)
- **API**: RESTful endpoints with JSON responses

### Frontend (React)

- **Framework**: React 18
- **Build Tool**: Vite (fast development and optimized builds)
- **Routing**: React Router 6
- **HTTP Client**: Axios
- **WebAuthn**: Native Web Authentication API
- **Styling**: Modern CSS with variables

## 📁 Project Structure

```
passkey-auth-app/
├── backend/                          # Spring Boot backend
│   ├── src/main/
│   │   ├── java/com/passkeyauth/
│   │   │   ├── controller/          # REST controllers
│   │   │   ├── service/             # Business logic
│   │   │   ├── model/               # JPA entities
│   │   │   ├── repository/          # Data access
│   │   │   ├── config/              # Configuration
│   │   │   ├── dto/                 # Data transfer objects
│   │   │   └── PasskeyAuthApplication.java
│   │   └── resources/
│   │       └── application.properties
│   ├── pom.xml                      # Maven dependencies
│   └── README.md                    # Backend documentation
│
├── frontend/                         # React frontend
│   ├── src/
│   │   ├── components/              # Reusable components
│   │   ├── pages/                   # Page components
│   │   ├── services/                # API and WebAuthn services
│   │   ├── contexts/                # React contexts
│   │   ├── styles/                  # CSS files
│   │   ├── App.jsx                  # Main app component
│   │   └── main.jsx                 # Entry point
│   ├── package.json                 # npm dependencies
│   ├── vite.config.js               # Vite configuration
│   └── README.md                    # Frontend documentation
│
└── README.md                         # This file
```

## 🚀 Quick Start

### Prerequisites

- **Java 17+** (for backend)
- **Maven 3.6+** (for backend)
- **Node.js 18+** (for frontend)
- **npm or yarn** (for frontend)
- **Modern browser** with WebAuthn support (Chrome 67+, Firefox 60+, Safari 13+, Edge 18+)

### 1. Start the Backend

```bash
cd backend
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:3000`

### 3. Open in Browser

Navigate to `http://localhost:3000` in your browser.

## 📖 How to Use

### Registration (Creating a Passkey)

1. Click "Register" in the navigation
2. Enter a username and display name
3. Click "Register with Passkey"
4. Your device will prompt for biometric verification (Face ID, Touch ID, etc.) or PIN
5. Once verified, your passkey is created and you're logged in

### Authentication (Using a Passkey)

1. Click "Login" in the navigation
2. Optionally enter your username (or leave blank for discoverable credentials)
3. Click "Login with Passkey"
4. Your device will prompt for verification
5. Once verified, you're logged in

### Exploring the App

- **Home** - Public landing page with information about passkeys
- **Dashboard** - Protected page showing personalized content
- **Profile** - Protected page with user account details

## 🔧 Configuration

### Backend Configuration

Edit `backend/src/main/resources/application.properties`:

```properties
# Server port
server.port=8080

# Database (switch to PostgreSQL, MySQL, etc.)
spring.datasource.url=jdbc:h2:mem:passkeydb

# WebAuthn configuration
webauthn.rp.id=localhost
webauthn.rp.name=Passkey Auth Demo
webauthn.rp.origin=http://localhost:3000

# CORS allowed origins
cors.allowed.origins=http://localhost:3000,http://localhost:5173
```

### Frontend Configuration

Edit `frontend/vite.config.js`:

```javascript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
    }
  }
}
```

## 🌐 API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register/start` | Initiate passkey registration | No |
| POST | `/api/auth/register/finish` | Complete passkey registration | No |
| POST | `/api/auth/login/start` | Initiate passkey authentication | No |
| POST | `/api/auth/login/finish` | Complete passkey authentication | No |
| POST | `/api/auth/logout` | Logout user | Yes |
| GET | `/api/auth/status` | Check authentication status | No |

### User Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/user/profile` | Get user profile | Yes |
| GET | `/api/user/dashboard` | Get dashboard data | Yes |

### Public Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/public/info` | Get app information | No |
| GET | `/api/public/health` | Health check | No |

## 🔐 Security Features

### WebAuthn Protocol

- **Challenge-Response Authentication** - Cryptographic proof of possession
- **Public Key Cryptography** - Private keys never leave the device
- **Origin Binding** - Credentials are bound to the website domain
- **User Verification** - Biometric or PIN required

### Backend Security

- **Spring Security** - Industry-standard security framework
- **Session Management** - Secure, HTTP-only session cookies
- **CORS Protection** - Configured allowed origins
- **Input Validation** - All inputs validated
- **Sign Counter Checking** - Detects cloned authenticators

### Frontend Security

- **Credential Storage** - Credentials managed by browser/OS
- **Session Cookies** - HTTP-only, secure flags in production
- **Protected Routes** - Authentication required for sensitive pages
- **Error Handling** - Secure error messages

## 🧪 Testing

### Testing with Different Authenticators

1. **Platform Authenticators** (recommended)
   - macOS: Touch ID, Face ID
   - Windows: Windows Hello (facial recognition, fingerprint, PIN)
   - Android: Fingerprint, face unlock
   - iOS: Touch ID, Face ID

2. **Security Keys**
   - YubiKey (USB, NFC)
   - Google Titan Key
   - Any FIDO2-compliant security key

### Browser Compatibility

| Browser | Version | Platform Auth | Security Keys |
|---------|---------|---------------|---------------|
| Chrome | 67+ | ✅ | ✅ |
| Firefox | 60+ | ✅ | ✅ |
| Safari | 13+ | ✅ | ✅ |
| Edge | 18+ | ✅ | ✅ |

## 📚 Learn More

### WebAuthn Resources

- [WebAuthn Guide](https://webauthn.guide/) - Excellent visual guide
- [W3C WebAuthn Specification](https://www.w3.org/TR/webauthn-2/)
- [FIDO Alliance](https://fidoalliance.org/)
- [Passkeys.dev](https://passkeys.dev/) - Passkey resources

### Libraries Used

- [WebAuthn4J](https://github.com/webauthn4j/webauthn4j) - Java WebAuthn library
- [Spring Security](https://spring.io/projects/spring-security)
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)

## 🚀 Production Deployment

### Backend Checklist

- [ ] Switch to production database (PostgreSQL, MySQL)
- [ ] Enable HTTPS
- [ ] Update `webauthn.rp.origin` to production URL
- [ ] Configure secure session cookies
- [ ] Enable CSRF protection
- [ ] Set up proper logging
- [ ] Configure rate limiting
- [ ] Remove H2 console

### Frontend Checklist

- [ ] Build for production: `npm run build`
- [ ] Deploy to CDN or static hosting
- [ ] Update API URLs
- [ ] Enable HTTPS
- [ ] Configure proper CORS

## 🤝 Contributing

This is a demonstration project. Feel free to fork and modify for your needs.

### Development Setup

1. Clone the repository
2. Follow the Quick Start guide
3. Make your changes
4. Test thoroughly with different authenticators

## 📝 License

This project is provided as-is for educational and demonstration purposes.

## 🙏 Acknowledgments

- WebAuthn4J team for the excellent Java library
- FIDO Alliance for the WebAuthn standard
- The Spring and React communities

## 💡 Tips

1. **Use HTTPS in production** - WebAuthn requires secure contexts
2. **Test with multiple devices** - Ensure compatibility
3. **Provide fallback options** - Not all users have compatible devices
4. **Clear error messages** - Help users understand authentication failures
5. **Keep credentials backed up** - Encourage users to register multiple devices

---

**Built with ❤️ using React, Spring Boot, and WebAuthn**
