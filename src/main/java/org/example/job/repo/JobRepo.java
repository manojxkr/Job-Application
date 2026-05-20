package org.example.job.repo;

import java.util.List;

import org.example.job.model.jobPost;

import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;

// import java.util.ArrayList;
// import java.util.List;

@Repository
public interface JobRepo extends JpaRepository<jobPost, Integer> {
    List<jobPost> findByPostProfileContainingIgnoreCase(String keyword);

    // List<jobPost> jobs = new ArrayList<>();

    // public List<jobPost> getAllJobs() {
    // return jobs;
    // }

    // public void addJobPost(jobPost jobPost) {
    // jobs.add(jobPost);
    // }

    // public jobPost getJob(int postId) {
    // for (jobPost jobPost : jobs) {
    // if (jobPost.getPostId() == postId)
    // return jobPost;

    // }
    // return null;

    // }

    // public void update(jobPost jobPost) {
    // for (jobPost jobPost1 : jobs) {
    // if (jobPost1.getPostId() == jobPost.getPostId()) {
    // jobPost1.setPostProfile(jobPost.getPostProfile());
    // jobPost1.setPostDesc(jobPost.getPostDesc());
    // jobPost1.setPostTechStack(jobPost.getPostTechStack());
    // jobPost1.setReqExperience(jobPost.getReqExperience());
    // }
    // }

    // }

    // public void deleteJob(int postId) {
    // jobs.removeIf(jobPost -> jobPost.getPostId() == postId);
    // }
}
