package com.recruitment.repository;

import com.recruitment.model.Candidate;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CandidateRepository extends JpaRepository<Candidate, Long> {
    List<Candidate> findBySkillsContainingIgnoreCase(String skill);
    List<Candidate> findByExperienceGreaterThanEqual(int exp);
    long countByStatus(String status);
}