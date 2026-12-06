package com.techworks.rjtechworks.repository;

import com.techworks.rjtechworks.model.ContactRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ContactRequestRepository extends JpaRepository<ContactRequest, Long> {
    Optional<ContactRequest> findByReferenceId(String referenceId);
}
