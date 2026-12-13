package com.pwanalyzer.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.pwanalyzer.entity.ContactMessage;

public interface ContactRepository extends JpaRepository<ContactMessage, Long> {}
