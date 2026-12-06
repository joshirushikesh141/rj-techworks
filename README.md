# RJ-TechWorks Corporate Website & REST API

This repository contains the complete, production-ready full-stack application for **RJ-TechWorks** (based in Pradhikaran Nigdi, Pune, Maharashtra, India). It features a premium, responsive frontend client built using React and Vite, paired with a Java 8 compatible Spring Boot backend API.

---

## 📁 Repository Structure

```
rj-techworks/
├── frontend/                  # React.js + Vite Web Client
│   ├── src/                   # Components, Pages, Assets, Styles, Services
│   ├── index.html             # SEO Optimized Entry Point
│   ├── package.json           # Frontend Dependencies
│   └── vite.config.js         # Vite Configuration
│
└── backend/                   # Spring Boot REST API
    ├── src/                   # Controllers, Services, Models, Repositories, Tests
    ├── mvnw.cmd               # Custom self-provisioning Maven Wrapper (Windows)
    └── pom.xml                # Maven Dependencies (Spring Boot 2.7.18)
```

---

## 🛠️ Prerequisites

To run this application locally, ensure you have the following installed on your host system:
- **Node.js**: v18.0.0 or higher (v20.18.0 is recommended and verified)
- **Java JDK**: JDK 8 (1.8) or higher (JDK 8 is recommended and verified)
- **Web Browser**: Modern browser (Chrome, Edge, Firefox, Safari)

*Note: Maven is NOT required to be pre-installed; the embedded wrapper will automatically provision it upon execution.*

---

## 🚀 Getting Started

### 1. Run the Frontend Web Client
Scaffolded using Vite, the frontend compiles into a highly optimized client bundle.

1. Navigate to the frontend directory:
   ```powershell
   cd frontend
   ```
2. Install npm packages:
   ```powershell
   npm install
   ```
3. Boot the Vite local development server:
   ```powershell
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`. The client includes a persistent dark/light theme switch, interactive forms, responsive sliders, modals, and dynamic transitions.

---

### 2. Run the Backend REST API
Engineered using Spring Boot 2.7.18, the backend services handle form validation, career submissions, database transactions, and dynamic portfolio deliveries.

1. Navigate to the backend directory:
   ```powershell
   cd backend
   ```
2. Run the Spring Boot application using the embedded custom Maven Wrapper:
   ```powershell
   .\mvnw.cmd spring-boot:run
   ```
   *Note: On first execution, the wrapper will leverage native Windows PowerShell to download and extract Maven 3.8.6 and retrieve all required Spring boot jars. This may take 2-3 minutes depending on your network speed.*
3. The server will boot on port `8080` (`http://localhost:8080`).

---

## 🗄️ Database Configurations

### Default: In-Memory H2 Database
Out of the box, the backend utilizes an **in-memory H2 database** profile. The tables are generated and seeded automatically on startup.
- **H2 Console URL**: `http://localhost:8080/h2-console`
- **JDBC URL**: `jdbc:h2:mem:rjtechworksdb`
- **Username**: `sa`
- **Password**: *(leave blank)*

### Optional: PostgreSQL / MySQL Production Setup
To transition from H2 to PostgreSQL or MySQL:
1. Open the [application.properties](file:///C:/Users/joshi/.gemini/antigravity/scratch/rj-techworks/backend/src/main/resources/application.properties) file.
2. Comment out the H2 Database configuration block.
3. Uncomment and adjust the PostgreSQL / MySQL datasource lines:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/rjtechworks
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   spring.datasource.driverClassName=org.postgresql.Driver
   ```
4. Restart the Spring Boot backend. The tables and core career records will be automatically created in your PostgreSQL database.

---

## 📈 REST API Endpoints

- `GET /api/jobs`: Returns a list of all open positions in the corporate career grid.
- `POST /api/jobs/{id}/apply`: Registers a new career application. Inputs are validated for format and experience.
- `POST /api/contact`: Persists lead captures, maps them to contact requests, generates unique reference tracking IDs, and handles errors.
- `GET /api/portfolio/products` & `/services`: Hydrates portfolio assets on client layouts dynamically.

---

## ⚙️ Compilation & Testing

To compile the codebase and run all backend JUnit and Integration test cases, execute:
```powershell
cd backend
.\mvnw.cmd clean test
```
To verify the React frontend client production builds:
```powershell
cd frontend
npm run build
```
 All build stages have been verified and compile successfully.
