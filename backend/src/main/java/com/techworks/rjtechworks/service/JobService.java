package com.techworks.rjtechworks.service;

import com.techworks.rjtechworks.model.JobApplication;
import com.techworks.rjtechworks.model.JobOpening;
import com.techworks.rjtechworks.repository.JobApplicationRepository;
import com.techworks.rjtechworks.repository.JobOpeningRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.annotation.PostConstruct;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class JobService {

    private final JobOpeningRepository openingRepository;
    private final JobApplicationRepository applicationRepository;

    @Autowired
    public JobService(JobOpeningRepository openingRepository, JobApplicationRepository applicationRepository) {
        this.openingRepository = openingRepository;
        this.applicationRepository = applicationRepository;
    }

    @PostConstruct
    public void seedJobOpenings() {
        if (openingRepository.count() == 0) {
            System.out.println("Careers Database: Empty opening table detected. Seeding corporate roles...");
            openingRepository.save(new JobOpening(
                "sr-java",
                "Senior Java & Spring Boot Developer",
                "Backend Engineering",
                "Pune (Hybrid)",
                "5+ Years",
                "We are looking for a Senior Developer to lead the construction of high-concurrency Spring Boot microservice architectures. You will write clean transaction workflows, configure Hibernate repositories, and integrate REST APIs.",
                "Deep expertise in Java 8+, Spring Boot, JPA, and SQL,Experience designing concurrent distributed systems,Familiarity with Docker and Git workflows"
            ));

            openingRepository.save(new JobOpening(
                "full-stack",
                "Full Stack React Engineer",
                "Product Engineering",
                "Pune (Hybrid)",
                "3+ Years",
                "Join our team to build next-generation interactive dashboards. You will bridge our REST API gateways and our responsive, glassmorphic React.js frontends styled with premium vanilla CSS.",
                "Strong skill set in JavaScript (ES6+), React.js, and CSS3 layouts,Understanding of REST consumption and client state systems,Familiarity with Git and Agile development processes"
            ));

            openingRepository.save(new JobOpening(
                "devops-lead",
                "Lead Cloud Operations Architect",
                "Cloud & Infrastructure",
                "Pune (On-Site)",
                "6+ Years",
                "Lead our DevOps initiatives! You will manage multi-cloud deployments on AWS and Azure, automate continuous build configurations, and orchestrate Kubernetes clusters.",
                "Proven experience with Kubernetes, Docker, and GitHub Actions,Strong scripting skills (Bash/Python) and cloud network config,Experience managing PostgreSQL/MySQL database backups"
            ));
            System.out.println("Careers Database: Seeding complete.");
        }
    }

    public List<JobOpening> getAllOpenings() {
        return openingRepository.findAll();
    }

    public JobOpening getOpeningById(String id) {
        return openingRepository.findById(id).orElse(null);
    }

    public JobApplication submitApplication(JobApplication application) {
        // Validate that the target job exists
        JobOpening opening = getOpeningById(application.getJobId());
        if (opening == null) {
            throw new IllegalArgumentException("Invalid Job ID. Specified position does not exist.");
        }

        // Generate application tracking ID
        String applicationId = "APP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        application.setApplicationId(applicationId);
        application.setCreatedAt(LocalDateTime.now());

        System.out.println("Processing Career Application. Tracking ID: " + applicationId + " | Candidate: " + application.getName() + " | Position: " + opening.getTitle());

        return applicationRepository.save(application);
    }
}
