package com.techworks.rjtechworks.service;

import com.techworks.rjtechworks.model.ContactRequest;
import com.techworks.rjtechworks.repository.ContactRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class ContactService {

    private final ContactRequestRepository repository;

    @Autowired
    public ContactService(ContactRequestRepository repository) {
        this.repository = repository;
    }

    public ContactRequest processContactRequest(ContactRequest request) {
        // Generate unique reference ID
        String referenceId = "REF-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        request.setReferenceId(referenceId);
        request.setCreatedAt(LocalDateTime.now());
        
        // Log transaction (simulating production log)
        System.out.println("Processing Lead Request. Reference ID: " + referenceId + " | Name: " + request.getName());
        
        return repository.save(request);
    }
}
