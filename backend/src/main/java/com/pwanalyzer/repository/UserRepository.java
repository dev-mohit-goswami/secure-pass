
package com.pwanalyzer.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pwanalyzer.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    // Find a user using their email address
    Optional<User> findByEmail(String email);

    // Check whether an email is already registered
    boolean existsByEmail(String email);
}
