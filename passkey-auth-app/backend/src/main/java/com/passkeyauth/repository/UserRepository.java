package com.passkeyauth.repository;

import com.passkeyauth.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * User Repository
 *
 * Data access layer for User entities.
 * Provides CRUD operations and custom queries for user management.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Find a user by username
     *
     * @param username The username to search for
     * @return Optional containing the user if found
     */
    Optional<User> findByUsername(String username);

    /**
     * Find a user by user handle (byte array)
     * User handle is the unique WebAuthn identifier
     *
     * @param userHandle The user handle byte array
     * @return Optional containing the user if found
     */
    Optional<User> findByUserHandle(byte[] userHandle);

    /**
     * Check if a username already exists
     *
     * @param username The username to check
     * @return true if username exists, false otherwise
     */
    boolean existsByUsername(String username);
}
