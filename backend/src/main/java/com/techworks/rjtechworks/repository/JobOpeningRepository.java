package com.techworks.rjtechworks.repository;

import com.techworks.rjtechworks.model.JobOpening;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface JobOpeningRepository extends JpaRepository<JobOpening, String> {
}
