package com.passkeyauth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Registration Finish Request DTO
 *
 * Contains the PublicKeyCredential created by the authenticator
 * The client sends this after calling navigator.credentials.create()
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegistrationFinishRequest {

    /**
     * Username of the user registering
     */
    private String username;

    /**
     * Credential ID - unique identifier for this credential
     * Base64URL-encoded
     */
    private String id;

    /**
     * Raw credential ID (same as id)
     * Base64URL-encoded
     */
    private String rawId;

    /**
     * Type of credential (always "public-key")
     */
    private String type;

    /**
     * Attestation response from the authenticator
     */
    private AttestationResponse response;

    /**
     * Transports supported by the authenticator
     * E.g., ["usb", "nfc", "ble", "internal"]
     */
    private String[] transports;

    /**
     * Optional: Friendly name for this credential
     */
    private String credentialName;

    /**
     * Attestation response data
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AttestationResponse {
        /**
         * Client data JSON
         * Contains challenge, origin, and type
         * Base64URL-encoded
         */
        private String clientDataJSON;

        /**
         * Attestation object
         * Contains authenticator data and attestation statement
         * Base64URL-encoded
         */
        private String attestationObject;

        /**
         * Transports (duplicate of parent field)
         */
        private String[] transports;
    }
}
