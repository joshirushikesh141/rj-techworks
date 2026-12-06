package com.techworks.rjtechworks.repository;

import com.techworks.rjtechworks.model.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {
    Optional<JobApplication> findByApplicationId(String applicationId);
    List<JobApplication> findByJobId(String jobId);
}
