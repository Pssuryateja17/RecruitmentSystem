package com.recruitment.service;

import com.recruitment.model.*;
import com.recruitment.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class RecruitmentService {
    @Autowired
    private JobRepository jobRepo;

    @Autowired
    private CandidateRepository candRepo;

    public List<Job> getAllJobs() {
        return jobRepo.findAll();
    }

    public Job saveJob(Job job) {
        return jobRepo.save(job);
    }

    public Candidate apply(Candidate c) {
        return candRepo.save(c);
    }

    public List<Candidate> getAllCandidates() {
        return candRepo.findAll();
    }

    public Candidate updateStatus(Long id, String status) {
        Candidate c = candRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Candidate not found"));
        c.setStatus(status);
        return candRepo.save(c);
    }

    public List<Candidate> filterSkill(String s) {
        return candRepo.findBySkillsContainingIgnoreCase(s);
    }

    public List<Candidate> filterExp(int e) {
        return candRepo.findByExperienceGreaterThanEqual(e);
    }

    public Map<String, Long> getStats() {
        Map<String, Long> m = new HashMap<>();
        m.put("totalJobs", jobRepo.count());
        m.put("totalCandidates", candRepo.count());
        m.put("shortlisted", candRepo.countByStatus("Shortlisted"));
        m.put("rejected", candRepo.countByStatus("Rejected"));
        return m;
    }
}