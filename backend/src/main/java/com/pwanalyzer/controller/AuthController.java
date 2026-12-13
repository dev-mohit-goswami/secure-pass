
package com.pwanalyzer.controller;

import java.time.Instant;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.pwanalyzer.entity.User;
import com.pwanalyzer.repository.ScoreRepository;
import com.pwanalyzer.repository.UserRepository;
import com.pwanalyzer.service.JwtService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    // Registration details
    public record RegisterRequest(
            @NotBlank @Size(max = 80) String name,
            @NotBlank @Email @Size(max = 150) String email,
            @NotBlank @Size(min = 8, max = 72) String password
    ) {}

    // Login details
    public record LoginRequest(
            @NotBlank String email,
            @NotBlank String password
    ) {}

    // Profile update details
    public record ProfileRequest(
            @NotBlank @Size(max = 80) String name,
            @Size(max = 300) String bio
    ) {}

    // Password change details
    public record PasswordRequest(
            @NotBlank String current,
            @NotBlank @Size(min = 8, max = 72) String newPassword
    ) {}

    // User information returned to frontend
    public record UserDto(
            Long id,
            String name,
            String email,
            String bio,
            Instant createdAt
    ) {
        static UserDto from(User user) {
            return new UserDto(
                    user.getId(),
                    user.getName(),
                    user.getEmail(),
                    user.getBio(),
                    user.getCreatedAt()
            );
        }
    }

    // Login response
    public record AuthResponse(
            String token,
            UserDto user
    ) {}

    private final UserRepository userRepository;
    private final ScoreRepository scoreRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(
            UserRepository userRepository,
            ScoreRepository scoreRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.scoreRepository = scoreRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // Get the currently logged-in user
    private User getCurrentUser(Authentication authentication) {

        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "Please log in again."
                        )
                );
    }

    // Register a new user
    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse register(
            @Valid @RequestBody RegisterRequest request
    ) {
        String email = request.email().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "An account with this email already exists."
            );
        }

        String encodedPassword =
                passwordEncoder.encode(request.password());

        User user = new User(
                request.name().trim(),
                email,
                encodedPassword
        );

        userRepository.save(user);

        String token = jwtService.create(email);

        return new AuthResponse(token, UserDto.from(user));
    }

    // Login an existing user
    @PostMapping("/login")
    public AuthResponse login(
            @Valid @RequestBody LoginRequest request
    ) {
        String email = request.email().trim().toLowerCase();

        User user = userRepository.findByEmail(email)
                .filter(existingUser ->
                        passwordEncoder.matches(
                                request.password(),
                                existingUser.getPasswordHash()
                        )
                )
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "Incorrect email or password."
                        )
                );

        String token = jwtService.create(user.getEmail());

        return new AuthResponse(token, UserDto.from(user));
    }

    // Get user profile
    @GetMapping("/me")
    public UserDto getProfile(Authentication authentication) {

        User user = getCurrentUser(authentication);

        return UserDto.from(user);
    }

    // Update user profile
    @PutMapping("/me")
    public UserDto updateProfile(
            Authentication authentication,
            @Valid @RequestBody ProfileRequest request
    ) {
        User user = getCurrentUser(authentication);

        user.setName(request.name().trim());

        user.setBio(
                request.bio() == null ? null : request.bio().trim()
        );

        userRepository.save(user);

        return UserDto.from(user);
    }

    // Change account password
    @PutMapping("/password")
    public ResponseEntity<Void> changePassword(
            Authentication authentication,
            @Valid @RequestBody PasswordRequest request
    ) {
        User user = getCurrentUser(authentication);

        if (!passwordEncoder.matches(
                request.current(),
                user.getPasswordHash()
        )) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Your current password is incorrect."
            );
        }

        user.setPasswordHash(
                passwordEncoder.encode(request.newPassword())
        );

        userRepository.save(user);

        return ResponseEntity.noContent().build();
    }

    // Delete user account
    @DeleteMapping("/me")
    public ResponseEntity<Void> deleteAccount(
            Authentication authentication
    ) {
        User user = getCurrentUser(authentication);

        scoreRepository.deleteByClientId(user.getEmail());

        userRepository.delete(user);

        return ResponseEntity.noContent().build();
    }
}
