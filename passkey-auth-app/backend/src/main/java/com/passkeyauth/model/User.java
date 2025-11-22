package com.passkeyauth.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * User Entity
 *
 * Represents a user in the system. Each user can have multiple passkey credentials
 * associated with their account, allowing them to authenticate from different devices.
 *
 * In a passkey system:
 * - Users are identified by username and a unique user handle (byte array)
 * - No passwords are stored (passwordless authentication)
 * - Each user can register multiple authenticators (devices)
 */
@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {

    /**
     * Primary key - auto-generated
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Username - unique identifier chosen by the user
     * This is displayed to the user during authentication
     */
    @Column(nullable = false, unique = true)
    private String username;

    /**
     * Display name - friendly name shown during authentication ceremonies
     */
    @Column(nullable = false)
    private String displayName;

    /**
     * User handle - a unique byte array identifier
     * This is NOT shown to the user but is used internally by WebAuthn
     * Should be randomly generated and persistent for each user
     */
    @Column(nullable = false, unique = true)
    @Lob
    private byte[] userHandle;

    /**
     * Account creation timestamp
     */
    @Column(nullable = false)
    private LocalDateTime createdAt;

    /**
     * Last login timestamp
     */
    private LocalDateTime lastLoginAt;

    /**
     * Whether the account is active
     * Inactive accounts cannot authenticate
     */
    @Column(nullable = false)
    private boolean active = true;

    /**
     * List of passkey credentials associated with this user
     * One user can have multiple credentials (different devices/authenticators)
     * Cascade operations ensure credentials are managed with the user
     */
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<PasskeyCredential> credentials = new ArrayList<>();

    /**
     * Pre-persist callback to set creation timestamp
     */
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    /**
     * Add a credential to this user
     *
     * @param credential The passkey credential to add
     */
    public void addCredential(PasskeyCredential credential) {
        credentials.add(credential);
        credential.setUser(this);
    }

    /**
     * Remove a credential from this user
     *
     * @param credential The passkey credential to remove
     */
    public void removeCredential(PasskeyCredential credential) {
        credentials.remove(credential);
        credential.setUser(null);
    }
}
