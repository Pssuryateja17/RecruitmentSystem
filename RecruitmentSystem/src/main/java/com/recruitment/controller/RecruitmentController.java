package com.recruitment.controller;

import com.recruitment.model.*;
import com.recruitment.service.RecruitmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api")
public class RecruitmentController {
    @Autowired
    private RecruitmentService service;

    @PostMapping("/jobs")
    public Job addJob(@RequestBody Job j) {
        return service.saveJob(j);
    }

    @GetMapping("/jobs")
    public List<Job> getJobs() {
        return service.getAllJobs();
    }

    @PostMapping("/candidates")
    public Candidate apply(@RequestBody Candidate c) {
        return service.apply(c);
    }

    @GetMapping("/candidates")
    public List<Candidate> getCands() {
        return service.getAllCandidates();
    }

    @PutMapping("/candidates/{id}/status")
    public Candidate update(@PathVariable Long id, @RequestBody String status) {
        return service.updateStatus(id, status.replace("\"", ""));
    }

    @GetMapping("/candidates/filter/skill")
    public List<Candidate> fSkill(@RequestParam String skill) {
        return service.filterSkill(skill);
    }

    @GetMapping("/candidates/filter/experience")
    public List<Candidate> fExp(@RequestParam int exp) {
        return service.filterExp(exp);
    }

    @GetMapping("/analytics")
    public Map<String, Long> getStats() {
        return service.getStats();
    }
}