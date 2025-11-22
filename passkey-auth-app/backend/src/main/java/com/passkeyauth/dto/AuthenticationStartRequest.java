package com.passkeyauth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Authentication Start Request DTO
 *
 * Request to initiate passkey authentication (login)
 * Username is optional - if not provided, the authenticator
 * will suggest available credentials (discoverable credentials)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthenticationStartRequest {

    /**
     * Username (optional)
     * If provided, only credentials for this user will be allowed
     * If not provided, any registered credential can be used
     */
    private String username;
}
