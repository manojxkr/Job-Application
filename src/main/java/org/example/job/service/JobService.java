package org.example.job.service;

import org.example.job.repo.JobRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import io.micrometer.common.lang.NonNull;

import org.example.job.model.jobPost;

import java.util.ArrayList;
import java.util.List;

@Service
public class JobService {
    @Autowired
    public JobRepo repo;



    @Transactional(readOnly = true)
    @Cacheable("jobs_all")
    public List<jobPost> getAllJobs() {
        return repo.findAll();
    }

  
    @Transactional
    @CacheEvict(cacheNames = { "jobs_all", "jobs_search" }, allEntries = true)
    public jobPost addJobPost(@NonNull jobPost jobPost) {
        return repo.save(jobPost);
    }

    @Transactional(readOnly = true)
    @Cacheable(cacheNames = "job_by_id", key = "#id")
    public jobPost getJobPostById(int id) {
        return repo.findById(id).orElse(null);
    }


    @Transactional
    @CacheEvict(cacheNames = { "jobs_all", "jobs_search", "job_by_id" }, allEntries = true)
    public String updateJob(jobPost jobPost) {
        repo.save(jobPost);
        return "updated sucess";
    }


    @Transactional
    @CacheEvict(cacheNames = { "jobs_all", "jobs_search", "job_by_id" }, allEntries = true)
    public void deleteJob(int postId) {
        repo.deleteById(postId);
    }

    @Transactional
    @CacheEvict(cacheNames = { "jobs_all", "jobs_search", "job_by_id" }, allEntries = true)
    public void load() {

        List<jobPost> jobs = new ArrayList<>(List.of(
                new jobPost(1, "Software Engineer", "Exciting opportunity for a skilled software engineer.", 3,
                        List.of("Java", "Spring", "SQL")),
                new jobPost(2, "Data Scientist", "Join our data science team and work on cutting-edge projects.", 5,
                        List.of("Python", "Machine Learning", "TensorFlow")),
                new jobPost(3, "Frontend Developer", "Create amazing user interfaces with our talented frontend team.",
                        2, List.of("JavaScript", "React", "CSS")),
                new jobPost(4, "Network Engineer", "Design and maintain our robust network infrastructure.", 4,
                        List.of("Cisco", "Routing", "Firewalls")),
                new jobPost(5, "UX Designer", "Shape the user experience with your creative design skills.", 3,
                        List.of("UI/UX Design", "Adobe XD", "Prototyping"))

        ));

        repo.saveAll(jobs);

    }

    @Transactional(readOnly = true)
    @Cacheable(cacheNames = "jobs_search", key = "#keyword")
    public List<jobPost> findByKeyword(String keyword) {
        return repo.findByPostProfileContainingIgnoreCase(keyword);

    }

}
