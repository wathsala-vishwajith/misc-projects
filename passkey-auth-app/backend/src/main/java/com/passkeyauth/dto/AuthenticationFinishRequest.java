package com.passkeyauth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Authentication Finish Request DTO
 *
 * Contains the PublicKeyCredential assertion from the authenticator
 * The client sends this after calling navigator.credentials.get()
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthenticationFinishRequest {

    /**
     * Credential ID - identifies which credential was used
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
     * Authenticator assertion response
     */
    private AssertionResponse response;

    /**
     * Assertion response data
     */
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AssertionResponse {
        /**
         * Client data JSON
         * Contains challenge, origin, and type
         * Base64URL-encoded
         */
        private String clientDataJSON;

        /**
         * Authenticator data
         * Contains RP ID hash, flags, and sign count
         * Base64URL-encoded
         */
        private String authenticatorData;

        /**
         * Signature over authenticatorData and clientDataJSON
         * Created using the credential's private key
         * Base64URL-encoded
         */
        private String signature;

        /**
         * User handle (optional)
         * Returned for discoverable credentials
         * Base64URL-encoded
         */
        private String userHandle;
    }
}
