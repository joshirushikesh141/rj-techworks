package com.techworks.rjtechworks.controller;

import com.techworks.rjtechworks.model.JobApplication;
import com.techworks.rjtechworks.model.JobOpening;
import com.techworks.rjtechworks.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "*")
public class JobController {

    private final JobService jobService;

    @Autowired
    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @GetMapping
    public ResponseEntity<List<JobOpening>> getJobOpenings() {
        return ResponseEntity.ok(jobService.getAllOpenings());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getJobOpening(@PathVariable String id) {
        JobOpening opening = jobService.getOpeningById(id);
        if (opening == null) {
            Map<String, String> err = new HashMap<>();
            err.put("message", "Job opening not found");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(err);
        }
        return ResponseEntity.ok(opening);
    }

    @PostMapping("/{id}/apply")
    public ResponseEntity<?> applyForJob(@PathVariable String id, @Valid @RequestBody JobApplication application, BindingResult bindingResult) {
        if (bindingResult.hasErrors()) {
            Map<String, String> errors = new HashMap<>();
            bindingResult.getFieldErrors().forEach(error ->
                errors.put(error.getField(), error.getDefaultMessage())
            );
            return ResponseEntity.badRequest().body(errors);
        }

        try {
            application.setJobId(id); // Ensure correct URL variable mapping
            JobApplication savedApp = jobService.submitApplication(application);
            Map<String, Object> response = new HashMap<>();
            response.put("applicationId", savedApp.getApplicationId());
            response.put("message", "Application submitted successfully.");
            response.put("candidate", savedApp.getName());
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (IllegalArgumentException e) {
            Map<String, String> errResponse = new HashMap<>();
            errResponse.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errResponse);
        } catch (Exception e) {
            Map<String, String> errResponse = new HashMap<>();
            errResponse.put("message", "An unexpected error occurred during resume processing.");
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errResponse);
        }
    }
}
