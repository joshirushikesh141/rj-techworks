package com.techworks.rjtechworks.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/portfolio")
@CrossOrigin(origins = "*")
public class PortfolioController {

    @GetMapping("/products")
    public ResponseEntity<?> getProducts() {
        List<Map<String, Object>> products = new ArrayList<>();

        Map<String, Object> nexus = new HashMap<>();
        nexus.put("id", "nexus");
        nexus.put("name", "TechWorks Nexus");
        nexus.put("tagline", "AI-driven Multi-Cloud Orchestrator");
        nexus.put("description", "Enables operations teams to manage thousands of nodes across public and private clouds.");
        nexus.put("uptime", "99.99%");
        products.add(nexus);

        Map<String, Object> coreflow = new HashMap<>();
        coreflow.put("id", "coreflow");
        coreflow.put("name", "TechWorks CoreFlow");
        coreflow.put("tagline", "Agile Operations & Workflow automation");
        coreflow.put("description", "Specialized workflow engine designed for high-concurrency sectors like Banking and Retail.");
        coreflow.put("latency", "<5ms");
        products.add(coreflow);

        return ResponseEntity.ok(products);
    }

    @GetMapping("/services")
    public ResponseEntity<?> getServices() {
        List<String> services = new ArrayList<>();
        services.add("Custom Software Development");
        services.add("Web Development");
        services.add("Mobile App Development");
        services.add("Cloud Solutions");
        services.add("AI & Automation");
        services.add("IT Consulting");
        services.add("Product Engineering");
        services.add("DevOps & Support Services");
        return ResponseEntity.ok(services);
    }
}
