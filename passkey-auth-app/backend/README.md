# Passkey Authentication Backend

Spring Boot backend implementing WebAuthn/Passkey authentication.

## 🏗️ Technology Stack

- **Spring Boot 3.2.0** - Application framework
- **Spring Security** - Security and authentication
- **Spring Data JPA** - Data persistence
- **WebAuthn4J 0.21.8** - WebAuthn protocol implementation
- **H2 Database** - In-memory database (development)
- **Lombok** - Reduce boilerplate code
- **Maven** - Dependency management

## 📁 Project Structure

```
backend/
├── src/main/
│   ├── java/com/passkeyauth/
│   │   ├── controller/              # REST API controllers
│   │   │   ├── AuthController.java  # Authentication endpoints
│   │   │   ├── UserController.java  # User endpoints (protected)
│   │   │   └── PublicController.java # Public endpoints
│   │   │
│   │   ├── service/                 # Business logic
│   │   │   └── WebAuthnService.java # WebAuthn operations
│   │   │
│   │   ├── model/                   # JPA entities
│   │   │   ├── User.java            # User entity
│   │   │   └── PasskeyCredential.java # Credential entity
│   │   │
│   │   ├── repository/              # Data access layer
│   │   │   ├── UserRepository.java
│   │   │   └── PasskeyCredentialRepository.java
│   │   │
│   │   ├── config/                  # Configuration
│   │   │   └── SecurityConfig.java  # Spring Security config
│   │   │
│   │   ├── dto/                     # Data transfer objects
│   │   │   ├── RegistrationStartRequest.java
│   │   │   ├── RegistrationStartResponse.java
│   │   │   ├── RegistrationFinishRequest.java
│   │   │   ├── AuthenticationStartRequest.java
│   │   │   ├── AuthenticationStartResponse.java
│   │   │   ├── AuthenticationFinishRequest.java
│   │   │   ├── ApiResponse.java
│   │   │   └── UserInfoResponse.java
│   │   │
│   │   └── PasskeyAuthApplication.java # Main application class
│   │
│   └── resources/
│       └── application.properties   # Application configuration
│
└── pom.xml                          # Maven dependencies
```

## 🚀 Getting Started

### Prerequisites

- Java 17 or higher
- Maven 3.6 or higher

### Running the Application

```bash
# From the backend directory
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

### Building the Application

```bash
# Create JAR file
mvn clean package

# Run the JAR
java -jar target/passkey-auth-backend-1.0.0.jar
```

## ⚙️ Configuration

### Application Properties

Edit `src/main/resources/application.properties`:

#### Server Configuration
```properties
server.port=8080
server.servlet.context-path=/api
```

#### Database Configuration
```properties
# H2 In-Memory Database (Development)
spring.datasource.url=jdbc:h2:mem:passkeydb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# For Production: Use PostgreSQL, MySQL, etc.
# spring.datasource.url=jdbc:postgresql://localhost:5432/passkeydb
# spring.datasource.username=your_username
# spring.datasource.password=your_password
```

#### WebAuthn Configuration
```properties
# Relying Party (your application) configuration
webauthn.rp.id=localhost              # Domain name
webauthn.rp.name=Passkey Auth Demo    # Display name
webauthn.rp.origin=http://localhost:3000  # Frontend URL

# Challenge timeout (5 minutes)
webauthn.challenge.timeout=300000
```

#### CORS Configuration
```properties
# Allowed frontend origins
cors.allowed.origins=http://localhost:3000,http://localhost:5173
```

## 🔐 WebAuthn Flow

### Registration (Creating a Passkey)

1. **Start Registration** (`POST /auth/register/start`)
   - Client sends username and display name
   - Server generates challenge and user handle
   - Server returns `PublicKeyCredentialCreationOptions`

2. **Finish Registration** (`POST /auth/register/finish`)
   - Client creates credential using browser WebAuthn API
   - Client sends attestation response
   - Server validates attestation
   - Server stores public key and credential info
   - User is registered and logged in

### Authentication (Using a Passkey)

1. **Start Authentication** (`POST /auth/login/start`)
   - Client sends username (optional)
   - Server generates challenge
   - Server returns `PublicKeyCredentialRequestOptions`

2. **Finish Authentication** (`POST /auth/login/finish`)
   - Client gets credential using browser WebAuthn API
   - Client sends assertion response
   - Server verifies signature using stored public key
   - Server checks sign counter
   - User is authenticated and logged in

## 📡 API Endpoints

### Authentication Endpoints

#### POST `/api/auth/register/start`
Start passkey registration.

**Request:**
```json
{
  "username": "john_doe",
  "displayName": "John Doe"
}
```

**Response:**
```json
{
  "rp": {
    "name": "Passkey Auth Demo",
    "id": "localhost"
  },
  "user": {
    "id": "base64url-encoded-user-handle",
    "name": "john_doe",
    "displayName": "John Doe"
  },
  "challenge": "base64url-encoded-challenge",
  "pubKeyCredParams": [
    { "type": "public-key", "alg": -7 },
    { "type": "public-key", "alg": -257 }
  ],
  "timeout": 300000,
  "attestation": "none",
  "authenticatorSelection": {
    "authenticatorAttachment": "platform",
    "residentKey": "required",
    "requireResidentKey": true,
    "userVerification": "required"
  }
}
```

#### POST `/api/auth/register/finish`
Complete passkey registration.

**Request:**
```json
{
  "username": "john_doe",
  "id": "credential-id",
  "rawId": "base64url-credential-id",
  "type": "public-key",
  "response": {
    "clientDataJSON": "base64url-encoded",
    "attestationObject": "base64url-encoded",
    "transports": ["internal"]
  },
  "credentialName": "My iPhone"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "id": 1,
    "username": "john_doe",
    "displayName": "John Doe",
    "createdAt": "2024-01-01T12:00:00",
    "lastLoginAt": null,
    "credentialCount": 1
  }
}
```

#### POST `/api/auth/login/start`
Start passkey authentication.

**Request:**
```json
{
  "username": "john_doe"  // Optional
}
```

**Response:**
```json
{
  "challenge": "base64url-encoded-challenge",
  "timeout": 300000,
  "rpId": "localhost",
  "allowCredentials": [
    {
      "type": "public-key",
      "id": "base64url-credential-id",
      "transports": ["internal"]
    }
  ],
  "userVerification": "required"
}
```

#### POST `/api/auth/login/finish`
Complete passkey authentication.

**Request:**
```json
{
  "id": "credential-id",
  "rawId": "base64url-credential-id",
  "type": "public-key",
  "response": {
    "clientDataJSON": "base64url-encoded",
    "authenticatorData": "base64url-encoded",
    "signature": "base64url-encoded",
    "userHandle": "base64url-encoded"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Authentication successful",
  "data": {
    "id": 1,
    "username": "john_doe",
    "displayName": "John Doe",
    "createdAt": "2024-01-01T12:00:00",
    "lastLoginAt": "2024-01-02T10:30:00",
    "credentialCount": 1
  }
}
```

#### POST `/api/auth/logout`
Logout user.

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

#### GET `/api/auth/status`
Check authentication status.

**Response (Authenticated):**
```json
{
  "success": true,
  "message": "Authenticated",
  "data": {
    "id": 1,
    "username": "john_doe",
    "displayName": "John Doe",
    "credentialCount": 1
  }
}
```

**Response (Not Authenticated):**
```json
{
  "success": false,
  "message": "Not authenticated"
}
```

### User Endpoints (Protected)

#### GET `/api/user/profile`
Get user profile (requires authentication).

**Response:**
```json
{
  "success": true,
  "message": "Profile retrieved",
  "data": {
    "id": 1,
    "username": "john_doe",
    "displayName": "John Doe",
    "createdAt": "2024-01-01T12:00:00",
    "lastLoginAt": "2024-01-02T10:30:00",
    "credentialCount": 1
  }
}
```

#### GET `/api/user/dashboard`
Get dashboard data (requires authentication).

**Response:**
```json
{
  "success": true,
  "message": "Dashboard data retrieved",
  "data": {
    "welcomeMessage": "Welcome to your secure dashboard, john_doe!",
    "message": "You are authenticated using a passkey (WebAuthn).",
    "securityInfo": "Passkeys provide strong, phishing-resistant authentication..."
  }
}
```

### Public Endpoints

#### GET `/api/public/info`
Get public application information.

**Response:**
```json
{
  "success": true,
  "message": "Public info retrieved",
  "data": {
    "applicationName": "Passkey Authentication Demo",
    "version": "1.0.0",
    "description": "A demonstration of passwordless authentication...",
    "features": [
      "Passwordless authentication using WebAuthn",
      "Support for platform authenticators",
      "..."
    ]
  }
}
```

#### GET `/api/public/health`
Health check endpoint.

**Response:**
```json
{
  "status": "UP",
  "message": "Passkey Authentication API is running",
  "timestamp": 1704196800000
}
```

## 🗄️ Database Schema

### User Table
```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) UNIQUE NOT NULL,
  display_name VARCHAR(255) NOT NULL,
  user_handle BLOB UNIQUE NOT NULL,
  created_at TIMESTAMP NOT NULL,
  last_login_at TIMESTAMP,
  active BOOLEAN NOT NULL DEFAULT TRUE
);
```

### Passkey Credential Table
```sql
CREATE TABLE passkey_credentials (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  credential_id VARCHAR(1024) UNIQUE NOT NULL,
  public_key BLOB NOT NULL,
  sign_count BIGINT NOT NULL DEFAULT 0,
  aaguid VARCHAR(36),
  credential_type VARCHAR(255) NOT NULL,
  transports VARCHAR(255),
  credential_name VARCHAR(255),
  backed_up BOOLEAN NOT NULL DEFAULT FALSE,
  attestation_type VARCHAR(50),
  created_at TIMESTAMP NOT NULL,
  last_used_at TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## 🔒 Security Features

### Authentication Security

- **Challenge-Response** - Random 32-byte challenges for each ceremony
- **Public Key Cryptography** - RSA and ECDSA support
- **Sign Counter Validation** - Detects cloned authenticators
- **Origin Verification** - Ensures requests come from correct domain
- **User Verification Required** - Enforces biometric/PIN

### Application Security

- **Spring Security** - Comprehensive security framework
- **CORS Protection** - Configured allowed origins
- **Session Management** - Secure HTTP-only cookies
- **Input Validation** - All inputs validated
- **Error Handling** - Secure error messages

## 🧪 Testing

### H2 Console (Development Only)

Access the H2 console at `http://localhost:8080/api/h2-console`

- **JDBC URL**: `jdbc:h2:mem:passkeydb`
- **Username**: `sa`
- **Password**: (empty)

### Testing Endpoints

```bash
# Health check
curl http://localhost:8080/api/public/health

# Public info
curl http://localhost:8080/api/public/info

# Register start
curl -X POST http://localhost:8080/api/auth/register/start \
  -H "Content-Type: application/json" \
  -d '{"username":"test","displayName":"Test User"}'
```

## 🚀 Production Deployment

### Checklist

- [ ] Switch to production database (PostgreSQL, MySQL)
- [ ] Update `webauthn.rp.id` to production domain
- [ ] Update `webauthn.rp.origin` to production frontend URL
- [ ] Enable HTTPS
- [ ] Set `server.servlet.session.cookie.secure=true`
- [ ] Configure proper logging
- [ ] Set up database backups
- [ ] Implement rate limiting
- [ ] Remove H2 console configuration
- [ ] Set up monitoring and alerts

### Production Database Example

```properties
# PostgreSQL
spring.datasource.url=jdbc:postgresql://your-db-host:5432/passkeydb
spring.datasource.username=your_username
spring.datasource.password=your_password
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
```

## 📚 Dependencies

Key Maven dependencies:

```xml
<!-- Spring Boot -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-web</artifactId>
</dependency>

<!-- Spring Security -->
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-security</artifactId>
</dependency>

<!-- WebAuthn4J -->
<dependency>
  <groupId>com.webauthn4j</groupId>
  <artifactId>webauthn4j-core</artifactId>
  <version>0.21.8.RELEASE</version>
</dependency>
```

## 🐛 Troubleshooting

### Common Issues

**Issue**: CORS errors in browser console
- **Solution**: Verify `cors.allowed.origins` in `application.properties`

**Issue**: WebAuthn registration fails
- **Solution**: Ensure `webauthn.rp.origin` matches frontend URL exactly

**Issue**: Session not persisting
- **Solution**: Check that frontend sends credentials: `withCredentials: true`

**Issue**: Database connection errors
- **Solution**: Verify database configuration and connection

## 📖 Learn More

- [WebAuthn4J Documentation](https://github.com/webauthn4j/webauthn4j)
- [Spring Security Documentation](https://docs.spring.io/spring-security/reference/)
- [W3C WebAuthn Specification](https://www.w3.org/TR/webauthn-2/)

---

**Built with Spring Boot and WebAuthn4J**
