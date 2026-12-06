package com.techworks.rjtechworks.model;

import javax.persistence.*;

@Entity
@Table(name = "job_openings")
public class JobOpening {

    @Id
    private String id; // e.g. "sr-java", "full-stack", "devops-lead"

    @Column(nullable = false, length = 150)
    private String title;

    @Column(nullable = false, length = 100)
    private String department;

    @Column(nullable = false, length = 100)
    private String location;

    @Column(name = "experience_required", nullable = false, length = 50)
    private String experienceRequired;

    @Column(nullable = false, length = 1000)
    private String description;

    @Column(nullable = false, length = 1000)
    private String requirements; // Comma or newline separated

    public JobOpening() {}

    public JobOpening(String id, String title, String department, String location, String experienceRequired, String description, String requirements) {
        this.id = id;
        this.title = title;
        this.department = department;
        this.location = location;
        this.experienceRequired = experienceRequired;
        this.description = description;
        this.requirements = requirements;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getExperienceRequired() { return experienceRequired; }
    public void setExperienceRequired(String experienceRequired) { this.experienceRequired = experienceRequired; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getRequirements() { return requirements; }
    public void setRequirements(String requirements) { this.requirements = requirements; }
}
