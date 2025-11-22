package com.passkeyauth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Registration Start Response DTO
 *
 * Response containing PublicKeyCredentialCreationOptions
 * Sent to the client to initiate the passkey creation ceremony
 *
 * This contains the challenge and parameters needed for
 * navigator.credentials.create() on the frontend
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegistrationStartResponse {

    /**
     * Relying Party (RP) information
     */
    private RelyingParty rp;

    /**
     * User information for credential creation
     */
    private UserInfo user;

    /**
     * Challenge - random bytes that must be signed
     * Base64URL-encoded
     */
    private String challenge;

    /**
     * Acceptable credential types and algorithms
     */
    private PubKeyCredParam[] pubKeyCredParams;

    /**
     * Timeout for the ceremony in milliseconds
     */
    private Long timeout;

    /**
     * Attestation conveyance preference
     * "none", "indirect", or "direct"
     */
    private String attestation;

    /**
     * Authenticator selection criteria
     */
    private AuthenticatorSelection authenticatorSelection;

    /**
     * Relying Party information
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RelyingParty {
        private String name;
        private String id;
    }

    /**
     * User information for WebAuthn
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UserInfo {
        private String id; // Base64URL-encoded user handle
        private String name; // Username
        private String displayName; // Display name
    }

    /**
     * Public key credential parameters
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class PubKeyCredParam {
        private String type; // Always "public-key"
        private int alg; // COSE algorithm identifier (e.g., -7 for ES256)
    }

    /**
     * Authenticator selection criteria
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AuthenticatorSelection {
        private String authenticatorAttachment; // "platform" or "cross-platform"
        private String residentKey; // "required", "preferred", or "discouraged"
        private boolean requireResidentKey; // Legacy field
        private String userVerification; // "required", "preferred", or "discouraged"
    }
}
