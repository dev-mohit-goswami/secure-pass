
package com.pwanalyzer.entity;

import java.time.Instant;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class ScoreRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String clientId;

    private int score;

    private String label;

    private int length;

    private Instant createdAt = Instant.now();

    // Default constructor
    protected ScoreRecord() {
    }

    // Constructor to save password analysis results
    public ScoreRecord(String clientId, int score, String label, int length) {
        this.clientId = clientId;
        this.score = score;
        this.label = label;
        this.length = length;
    }

    // Getters
    public Long getId() {
        return id;
    }

    public int getScore() {
        return score;
    }

    public String getLabel() {
        return label;
    }

    public int getLength() {
        return length;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
