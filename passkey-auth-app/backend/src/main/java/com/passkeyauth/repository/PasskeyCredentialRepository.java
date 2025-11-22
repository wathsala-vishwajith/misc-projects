package com.passkeyauth.repository;

import com.passkeyauth.model.PasskeyCredential;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Passkey Credential Repository
 *
 * Data access layer for PasskeyCredential entities.
 * Handles storage and retrieval of WebAuthn credentials.
 */
@Repository
public interface PasskeyCredentialRepository extends JpaRepository<PasskeyCredential, Long> {

    /**
     * Find a credential by its credential ID
     * This is the primary way to look up credentials during authentication
     *
     * @param credentialId The credential ID (base64-encoded)
     * @return Optional containing the credential if found
     */
    Optional<PasskeyCredential> findByCredentialId(String credentialId);

    /**
     * Find all credentials belonging to a specific user
     *
     * @param userId The user's ID
     * @return List of credentials for the user
     */
    List<PasskeyCredential> findByUserId(Long userId);

    /**
     * Find all credentials for a user by username
     *
     * @param username The username
     * @return List of credentials for the user
     */
    List<PasskeyCredential> findByUserUsername(String username);

    /**
     * Check if a credential ID already exists
     *
     * @param credentialId The credential ID to check
     * @return true if credential exists, false otherwise
     */
    boolean existsByCredentialId(String credentialId);

    /**
     * Delete all credentials for a specific user
     * Useful when deleting a user account
     *
     * @param userId The user's ID
     */
    void deleteByUserId(Long userId);
}
