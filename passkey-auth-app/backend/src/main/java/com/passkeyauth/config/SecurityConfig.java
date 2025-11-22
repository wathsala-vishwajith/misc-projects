package com.passkeyauth.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

/**
 * Security Configuration
 *
 * Configures Spring Security for the passkey authentication application.
 *
 * Key configurations:
 * 1. CORS - Allow frontend to communicate with backend
 * 2. CSRF - Disabled for stateless API (use in production with proper setup)
 * 3. Session management - Stateful sessions for authenticated users
 * 4. Authorization - Public endpoints for registration/authentication, protected endpoints for user data
 *
 * Security notes:
 * - Registration and authentication endpoints are public
 * - User info endpoint requires authentication
 * - Sessions are used to maintain authentication state
 * - In production, enable HTTPS and secure cookies
 */
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Value("${cors.allowed.origins}")
    private String allowedOrigins;

    /**
     * Configure HTTP security
     *
     * Defines which endpoints require authentication and security policies.
     *
     * @param http HttpSecurity object to configure
     * @return SecurityFilterChain
     * @throws Exception if configuration fails
     */
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                // Enable CORS with our configuration
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))

                // Disable CSRF for API endpoints
                // In production, you may want to enable CSRF protection
                .csrf(csrf -> csrf.disable())

                // Configure authorization rules
                .authorizeHttpRequests(auth -> auth
                        // Public endpoints - no authentication required
                        .requestMatchers(
                                "/auth/register/start",
                                "/auth/register/finish",
                                "/auth/login/start",
                                "/auth/login/finish",
                                "/public/**",
                                "/h2-console/**",
                                "/error"
                        ).permitAll()

                        // Protected endpoints - authentication required
                        .requestMatchers("/user/**").authenticated()

                        // All other requests require authentication
                        .anyRequest().authenticated()
                )

                // Configure session management
                // Using stateful sessions to track authenticated users
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED)
                        .maximumSessions(1) // One session per user
                        .maxSessionsPreventsLogin(false) // Allow new session, invalidate old
                )

                // Disable frame options for H2 console
                // Remove this in production if not using H2 console
                .headers(headers -> headers.frameOptions(frameOptions -> frameOptions.disable()));

        return http.build();
    }

    /**
     * Configure CORS
     *
     * Allows frontend application to make requests to the backend API.
     *
     * @return CorsConfigurationSource
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();

        // Allowed origins (frontend URLs)
        configuration.setAllowedOrigins(Arrays.asList(allowedOrigins.split(",")));

        // Allowed HTTP methods
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));

        // Allowed headers
        configuration.setAllowedHeaders(Arrays.asList("*"));

        // Allow credentials (cookies, authorization headers)
        configuration.setAllowCredentials(true);

        // How long browsers can cache CORS preflight responses (1 hour)
        configuration.setMaxAge(3600L);

        // Apply CORS configuration to all paths
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}
