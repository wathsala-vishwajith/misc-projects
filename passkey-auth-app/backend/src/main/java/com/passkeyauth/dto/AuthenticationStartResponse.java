package com.passkeyauth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Authentication Start Response DTO
 *
 * Response containing PublicKeyCredentialRequestOptions
 * Sent to client to initiate passkey authentication ceremony
 *
 * This contains the challenge and parameters needed for
 * navigator.credentials.get() on the frontend
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthenticationStartResponse {

    /**
     * Challenge - random bytes that must be signed
     * Base64URL-encoded
     */
    private String challenge;

    /**
     * Timeout for the ceremony in milliseconds
     */
    private Long timeout;

    /**
     * Relying Party ID
     */
    private String rpId;

    /**
     * List of acceptable credentials
     * If empty, any credential can be used (discoverable credentials)
     */
    private AllowCredential[] allowCredentials;

    /**
     * User verification requirement
     * "required", "preferred", or "discouraged"
     */
    private String userVerification;

    /**
     * Allowed credential descriptor
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AllowCredential {
        private String type; // Always "public-key"
        private String id; // Credential ID (Base64URL-encoded)
        private String[] transports; // Supported transports
    }
}
