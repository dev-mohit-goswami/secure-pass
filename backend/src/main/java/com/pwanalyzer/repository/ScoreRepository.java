
package com.pwanalyzer.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

import com.pwanalyzer.entity.ScoreRecord;

public interface ScoreRepository extends JpaRepository<ScoreRecord, Long> {

    // Get the latest 50 records of a specific user
    List<ScoreRecord> findTop50ByClientIdOrderByCreatedAtDesc(String clientId);

    // Delete all history records of a specific user
    @Transactional
    void deleteByClientId(String clientId);
}
