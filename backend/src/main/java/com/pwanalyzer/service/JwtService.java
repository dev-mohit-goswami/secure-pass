
package com.pwanalyzer.service;

import java.nio.charset.StandardCharsets;
import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {

    private final SecretKey key;
    private final long ttlMs;

    public JwtService(
            @Value("${app.jwt.secret}") String secret,
            @Value("${app.jwt.ttl-minutes}") long ttlMinutes
    ) {
        this.key = Keys.hmacShaKeyFor(
                secret.getBytes(StandardCharsets.UTF_8)
        );

        this.ttlMs = ttlMinutes * 60_000;
    }

    // Generate JWT token for a user
    public String create(String email) {

        Date currentTime = new Date();

        Date expirationTime = new Date(
                currentTime.getTime() + ttlMs
        );

        return Jwts.builder()
                .subject(email)
                .issuedAt(currentTime)
                .expiration(expirationTime)
                .signWith(key)
                .compact();
    }

    // Validate JWT token and extract user email
    public String subject(String token) {

        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject();
    }
}
