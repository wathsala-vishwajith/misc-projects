package com.passkeyauth.controller;

import com.passkeyauth.dto.*;
import com.passkeyauth.service.WebAuthnService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Authentication Controller
 *
 * REST API endpoints for passkey registration and authentication.
 *
 * Endpoints:
 * - POST /auth/register/start - Initiate passkey registration
 * - POST /auth/register/finish - Complete passkey registration
 * - POST /auth/login/start - Initiate passkey authentication
 * - POST /auth/login/finish - Complete passkey authentication
 * - POST /auth/logout - Logout user
 *
 * All endpoints return JSON responses and follow REST conventions.
 */
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"}, allowCredentials = "true")
public class AuthController {

    private final WebAuthnService webAuthnService;

    /**
     * Start passkey registration
     *
     * Initiates the registration ceremony by generating a challenge
     * and returning PublicKeyCredentialCreationOptions to the client.
     *
     * Flow:
     * 1. Client calls this endpoint with username and display name
     * 2. Server generates challenge and user handle
     * 3. Client uses response to call navigator.credentials.create()
     * 4. Client sends created credential to /register/finish
     *
     * @param request Registration start request
     * @return PublicKeyCredentialCreationOptions for the client
     */
    @PostMapping("/register/start")
    public ResponseEntity<?> startRegistration(@RequestBody RegistrationStartRequest request) {
        log.info("Registration start requested for username: {}", request.getUsername());

        try {
            // Validate request
            if (request.getUsername() == null || request.getUsername().trim().isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(ApiResponse.error("Username is required"));
            }
            if (request.getDisplayName() == null || request.getDisplayName().trim().isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(ApiResponse.error("Display name is required"));
            }

            // Generate registration options
            RegistrationStartResponse response = webAuthnService.startRegistration(request);
            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            log.warn("Registration start failed: {}", e.getMessage());
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            log.error("Registration start error", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Registration failed: " + e.getMessage()));
        }
    }

    /**
     * Finish passkey registration
     *
     * Completes the registration ceremony by validating the attestation
     * response and storing the credential.
     *
     * Flow:
     * 1. Client calls navigator.credentials.create() with options from /register/start
     * 2. Authenticator creates credential and returns attestation
     * 3. Client sends attestation to this endpoint
     * 4. Server validates and stores credential
     * 5. User is registered and logged in
     *
     * @param request Registration finish request with credential data
     * @param session HTTP session to establish authentication
     * @return Success response with user info
     */
    @PostMapping("/register/finish")
    public ResponseEntity<?> finishRegistration(
            @RequestBody RegistrationFinishRequest request,
            HttpSession session
    ) {
        log.info("Registration finish requested for username: {}", request.getUsername());

        try {
            // Validate and store credential
            ApiResponse<UserInfoResponse> response = webAuthnService.finishRegistration(request);

            // Establish session
            session.setAttribute("username", request.getUsername());
            session.setAttribute("authenticated", true);

            log.info("User registered and logged in: {}", request.getUsername());
            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            log.warn("Registration finish failed: {}", e.getMessage());
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            log.error("Registration finish error", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Registration failed: " + e.getMessage()));
        }
    }

    /**
     * Start passkey authentication
     *
     * Initiates the authentication ceremony by generating a challenge
     * and returning PublicKeyCredentialRequestOptions to the client.
     *
     * Flow:
     * 1. Client calls this endpoint (optionally with username)
     * 2. Server generates challenge
     * 3. Client uses response to call navigator.credentials.get()
     * 4. Client sends credential assertion to /login/finish
     *
     * @param request Authentication start request (username optional)
     * @return PublicKeyCredentialRequestOptions for the client
     */
    @PostMapping("/login/start")
    public ResponseEntity<?> startAuthentication(@RequestBody AuthenticationStartRequest request) {
        log.info("Authentication start requested for username: {}",
                request.getUsername() != null ? request.getUsername() : "any");

        try {
            // Generate authentication options
            AuthenticationStartResponse response = webAuthnService.startAuthentication(request);
            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            log.warn("Authentication start failed: {}", e.getMessage());
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            log.error("Authentication start error", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Authentication failed: " + e.getMessage()));
        }
    }

    /**
     * Finish passkey authentication
     *
     * Completes the authentication ceremony by validating the assertion
     * response and authenticating the user.
     *
     * Flow:
     * 1. Client calls navigator.credentials.get() with options from /login/start
     * 2. Authenticator signs challenge with private key
     * 3. Client sends assertion to this endpoint
     * 4. Server validates signature and authenticates user
     * 5. Session is established
     *
     * @param request Authentication finish request with assertion data
     * @param session HTTP session to establish authentication
     * @return Success response with user info
     */
    @PostMapping("/login/finish")
    public ResponseEntity<?> finishAuthentication(
            @RequestBody AuthenticationFinishRequest request,
            HttpSession session
    ) {
        log.info("Authentication finish requested for credential ID: {}", request.getId());

        try {
            // Validate assertion and authenticate
            ApiResponse<UserInfoResponse> response = webAuthnService.finishAuthentication(request);

            // Establish session
            if (response.isSuccess() && response.getData() != null) {
                session.setAttribute("username", response.getData().getUsername());
                session.setAttribute("authenticated", true);

                log.info("User authenticated: {}", response.getData().getUsername());
            }

            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            log.warn("Authentication finish failed: {}", e.getMessage());
            return ResponseEntity.badRequest()
                    .body(ApiResponse.error(e.getMessage()));
        } catch (Exception e) {
            log.error("Authentication finish error", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Authentication failed: " + e.getMessage()));
        }
    }

    /**
     * Logout user
     *
     * Invalidates the session and logs out the user.
     *
     * @param session HTTP session to invalidate
     * @return Success response
     */
    @PostMapping("/logout")
    public ResponseEntity<?> logout(HttpSession session) {
        String username = (String) session.getAttribute("username");
        log.info("Logout requested for user: {}", username != null ? username : "unknown");

        // Invalidate session
        session.invalidate();

        return ResponseEntity.ok(ApiResponse.success("Logged out successfully"));
    }

    /**
     * Check authentication status
     *
     * Returns whether the user is currently authenticated.
     *
     * @param session HTTP session
     * @return Authentication status
     */
    @GetMapping("/status")
    public ResponseEntity<?> checkStatus(HttpSession session) {
        Boolean authenticated = (Boolean) session.getAttribute("authenticated");
        String username = (String) session.getAttribute("username");

        if (Boolean.TRUE.equals(authenticated) && username != null) {
            try {
                UserInfoResponse userInfo = webAuthnService.getUserInfo(username);
                return ResponseEntity.ok(ApiResponse.success("Authenticated", userInfo));
            } catch (Exception e) {
                // Session exists but user not found, invalidate session
                session.invalidate();
                return ResponseEntity.ok(ApiResponse.error("Not authenticated"));
            }
        }

        return ResponseEntity.ok(ApiResponse.error("Not authenticated"));
    }
}
