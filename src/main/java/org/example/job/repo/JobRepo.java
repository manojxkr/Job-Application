package org.example.job.repo;

import java.util.List;

import org.example.job.model.jobPost;

import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;

@Repository
public interface JobRepo extends JpaRepository<jobPost, Integer> {
    List<jobPost> findByPostProfileContainingIgnoreCase(String keyword);

}
