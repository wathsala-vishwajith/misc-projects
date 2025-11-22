package com.passkeyauth.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * User Info Response DTO
 *
 * Returns user information for authenticated users
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserInfoResponse {

    /**
     * User ID
     */
    private Long id;

    /**
     * Username
     */
    private String username;

    /**
     * Display name
     */
    private String displayName;

    /**
     * Account creation date
     */
    private LocalDateTime createdAt;

    /**
     * Last login date
     */
    private LocalDateTime lastLoginAt;

    /**
     * Number of registered credentials
     */
    private int credentialCount;
}
