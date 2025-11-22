package com.passkeyauth.controller;

import com.passkeyauth.dto.ApiResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Public Controller
 *
 * REST API endpoints accessible without authentication.
 * These endpoints demonstrate publicly accessible content.
 *
 * Endpoints:
 * - GET /public/info - Get public application information
 * - GET /public/health - Health check endpoint
 */
@RestController
@RequestMapping("/public")
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"}, allowCredentials = "true")
public class PublicController {

    /**
     * Get public information
     *
     * Returns information about the application.
     * This endpoint is accessible without authentication.
     *
     * @return Public application information
     */
    @GetMapping("/info")
    public ResponseEntity<?> getInfo() {
        log.info("Public info requested");

        PublicInfo info = new PublicInfo();
        info.setApplicationName("Passkey Authentication Demo");
        info.setVersion("1.0.0");
        info.setDescription(
                "A demonstration of passwordless authentication using WebAuthn/Passkeys. " +
                "Register with your device's biometrics or security key to experience " +
                "secure, convenient authentication without passwords."
        );
        info.setFeatures(new String[]{
                "Passwordless authentication using WebAuthn",
                "Support for platform authenticators (Face ID, Touch ID, Windows Hello)",
                "Support for security keys (YubiKey, etc.)",
                "Phishing-resistant authentication",
                "No passwords to remember or manage"
        });
        info.setAuthenticationRequired(false);

        return ResponseEntity.ok(ApiResponse.success("Public info retrieved", info));
    }

    /**
     * Health check endpoint
     *
     * Simple health check to verify the API is running.
     *
     * @return Health status
     */
    @GetMapping("/health")
    public ResponseEntity<?> health() {
        HealthStatus status = new HealthStatus();
        status.setStatus("UP");
        status.setMessage("Passkey Authentication API is running");
        status.setTimestamp(System.currentTimeMillis());

        return ResponseEntity.ok(status);
    }

    /**
     * Public info data class
     */
    public static class PublicInfo {
        private String applicationName;
        private String version;
        private String description;
        private String[] features;
        private boolean authenticationRequired;

        public String getApplicationName() {
            return applicationName;
        }

        public void setApplicationName(String applicationName) {
            this.applicationName = applicationName;
        }

        public String getVersion() {
            return version;
        }

        public void setVersion(String version) {
            this.version = version;
        }

        public String getDescription() {
            return description;
        }

        public void setDescription(String description) {
            this.description = description;
        }

        public String[] getFeatures() {
            return features;
        }

        public void setFeatures(String[] features) {
            this.features = features;
        }

        public boolean isAuthenticationRequired() {
            return authenticationRequired;
        }

        public void setAuthenticationRequired(boolean authenticationRequired) {
            this.authenticationRequired = authenticationRequired;
        }
    }

    /**
     * Health status data class
     */
    public static class HealthStatus {
        private String status;
        private String message;
        private long timestamp;

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }

        public long getTimestamp() {
            return timestamp;
        }

        public void setTimestamp(long timestamp) {
            this.timestamp = timestamp;
        }
    }
}
