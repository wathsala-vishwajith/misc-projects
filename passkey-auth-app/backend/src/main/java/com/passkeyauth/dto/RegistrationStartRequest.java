package com.passkeyauth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Registration Start Request DTO
 *
 * Request payload to initiate passkey registration.
 * The client sends this to start the registration ceremony.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegistrationStartRequest {

    /**
     * Username chosen by the user
     * Must be unique in the system
     */
    private String username;

    /**
     * Display name for the user
     * Shown during authentication (e.g., "John Doe")
     */
    private String displayName;
}
