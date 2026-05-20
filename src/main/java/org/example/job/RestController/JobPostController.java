package org.example.job.RestController;

import org.example.job.model.jobPost;
import org.example.job.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(value = "http://localhost:5173/")
public class JobPostController {
    @Autowired
    private JobService service;

    @GetMapping(path = "jobPosts", produces = { "application/json" })
    @ResponseBody
    public List<jobPost> getAllJobs() {
        return service.getAllJobs();

    }

    @GetMapping("jobPost/{jobId}")
    public jobPost getJobById(@PathVariable int jobId) {
        return service.getJobPostById(jobId);
    }

    @PostMapping(path = "jobPost", consumes = { "application/json", "application/xml" })
    public jobPost addJob(@RequestBody jobPost jobPost) {
        return service.addJobPost(jobPost);
    }

    @PutMapping("jobPost")
    public String updatejob(@RequestBody jobPost jobPost) {
        return service.updateJob(jobPost);
        // return service.getJobPostById(jobPost.getPostId());
    }

    @DeleteMapping("jobPost/{id}")
    public String delete(@PathVariable int id) {
        service.deleteJob(id);
        return "deleted";
    }

    @GetMapping("load")
    public String load() {
        service.load();
        return "Jobs loaded successfully";
    }

    @GetMapping("/jobPosts/keyword/{keyword}")
    public List<jobPost> searchByKeyWord(@PathVariable String keyword) {
        return service.findByKeyword(keyword);

    }

}
