package com.passkeyauth.controller;

import com.passkeyauth.dto.ApiResponse;
import com.passkeyauth.dto.UserInfoResponse;
import com.passkeyauth.service.WebAuthnService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * User Controller
 *
 * REST API endpoints for authenticated users.
 * All endpoints in this controller require authentication.
 *
 * Endpoints:
 * - GET /user/profile - Get current user's profile
 * - GET /user/dashboard - Get dashboard data
 */
@RestController
@RequestMapping("/user")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"}, allowCredentials = "true")
public class UserController {

    private final WebAuthnService webAuthnService;

    /**
     * Get current user's profile
     *
     * Returns detailed information about the authenticated user.
     *
     * @param session HTTP session containing authentication info
     * @return User profile data
     */
    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(HttpSession session) {
        // Check authentication
        String username = (String) session.getAttribute("username");
        Boolean authenticated = (Boolean) session.getAttribute("authenticated");

        if (!Boolean.TRUE.equals(authenticated) || username == null) {
            log.warn("Unauthorized access attempt to /user/profile");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponse.error("Not authenticated"));
        }

        try {
            log.info("Profile requested for user: {}", username);
            UserInfoResponse userInfo = webAuthnService.getUserInfo(username);
            return ResponseEntity.ok(ApiResponse.success("Profile retrieved", userInfo));

        } catch (Exception e) {
            log.error("Error retrieving profile for user: {}", username, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Failed to retrieve profile"));
        }
    }

    /**
     * Get dashboard data
     *
     * Returns data for the user's dashboard.
     * This is a protected endpoint demonstrating authenticated access.
     *
     * @param session HTTP session containing authentication info
     * @return Dashboard data
     */
    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboard(HttpSession session) {
        // Check authentication
        String username = (String) session.getAttribute("username");
        Boolean authenticated = (Boolean) session.getAttribute("authenticated");

        if (!Boolean.TRUE.equals(authenticated) || username == null) {
            log.warn("Unauthorized access attempt to /user/dashboard");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponse.error("Not authenticated"));
        }

        try {
            log.info("Dashboard requested for user: {}", username);

            // Build dashboard data
            DashboardData data = new DashboardData();
            data.setWelcomeMessage("Welcome to your secure dashboard, " + username + "!");
            data.setMessage("You are authenticated using a passkey (WebAuthn).");
            data.setSecurityInfo(
                    "Passkeys provide strong, phishing-resistant authentication " +
                    "without passwords. Your private key never leaves your device."
            );

            return ResponseEntity.ok(ApiResponse.success("Dashboard data retrieved", data));

        } catch (Exception e) {
            log.error("Error retrieving dashboard for user: {}", username, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponse.error("Failed to retrieve dashboard"));
        }
    }

    /**
     * Dashboard data class
     */
    public static class DashboardData {
        private String welcomeMessage;
        private String message;
        private String securityInfo;

        public String getWelcomeMessage() {
            return welcomeMessage;
        }

        public void setWelcomeMessage(String welcomeMessage) {
            this.welcomeMessage = welcomeMessage;
        }

        public String getMessage() {
            return message;
        }

        public void setMessage(String message) {
            this.message = message;
        }

        public String getSecurityInfo() {
            return securityInfo;
        }

        public void setSecurityInfo(String securityInfo) {
            this.securityInfo = securityInfo;
        }
    }
}
