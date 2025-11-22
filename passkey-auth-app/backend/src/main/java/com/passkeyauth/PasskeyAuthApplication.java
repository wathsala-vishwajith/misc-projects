package com.passkeyauth;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main Spring Boot Application for Passkey Authentication
 *
 * This application demonstrates WebAuthn/Passkey authentication using:
 * - Spring Boot 3.x for the backend framework
 * - Spring Security for security management
 * - WebAuthn4J for passkey/WebAuthn protocol implementation
 * - H2 in-memory database for user and credential storage
 *
 * Passkeys provide passwordless authentication using public key cryptography,
 * offering better security and user experience than traditional passwords.
 *
 * @author Passkey Auth Team
 * @version 1.0.0
 */
@SpringBootApplication
public class PasskeyAuthApplication {

    /**
     * Application entry point
     *
     * @param args Command line arguments
     */
    public static void main(String[] args) {
        SpringApplication.run(PasskeyAuthApplication.class, args);
    }
}
