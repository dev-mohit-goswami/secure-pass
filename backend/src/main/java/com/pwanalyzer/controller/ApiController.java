
package com.pwanalyzer.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.pwanalyzer.entity.ContactMessage;
import com.pwanalyzer.entity.ScoreRecord;
import com.pwanalyzer.repository.ContactRepository;
import com.pwanalyzer.repository.ScoreRepository;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@RestController
@RequestMapping("/api")
public class ApiController {

    public record ScoreRequest(
            @Min(0) @Max(100) int score,
            @NotBlank @Size(max = 20) String label,
            @Min(0) @Max(256) int length
    ) {}

    public record ContactRequest(
            @NotBlank @Size(max = 100) String name,
            @NotBlank @Email @Size(max = 150) String email,
            @Size(max = 150) String subject,
            @NotBlank @Size(max = 2000) String message
    ) {}

    private final ScoreRepository scoreRepository;
    private final ContactRepository contactRepository;

    public ApiController(
            ScoreRepository scoreRepository,
            ContactRepository contactRepository
    ) {
        this.scoreRepository = scoreRepository;
        this.contactRepository = contactRepository;
    }

    // Get the user's password history
    @GetMapping("/history")
    public List<ScoreRecord> getHistory(Authentication authentication) {

        return scoreRepository.findTop50ByClientIdOrderByCreatedAtDesc(
                authentication.getName()
        );
    }

    // Save a password strength score
    @PostMapping("/history")
    @ResponseStatus(HttpStatus.CREATED)
    public ScoreRecord saveScore(
            Authentication authentication,
            @Valid @RequestBody ScoreRequest request
    ) {

        ScoreRecord record = new ScoreRecord(
                authentication.getName(),
                request.score(),
                request.label(),
                request.length()
        );

        return scoreRepository.save(record);
    }

    // Clear the user's password history
    @DeleteMapping("/history")
    public ResponseEntity<Void> clearHistory(Authentication authentication) {

        scoreRepository.deleteByClientId(authentication.getName());

        return ResponseEntity.noContent().build();
    }

    // Submit the contact form
    @PostMapping("/contact")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> sendContactMessage(
            @Valid @RequestBody ContactRequest request
    ) {

        ContactMessage message = new ContactMessage(
                request.name(),
                request.email(),
                request.subject(),
                request.message()
        );

        contactRepository.save(message);

        return Map.of("status", "received");
    }
}
