# Automated CI/CD Pipeline Using GitHub Actions and Docker

## Project Overview

This project demonstrates an automated Continuous Integration and Continuous Delivery (CI/CD) pipeline using GitHub Actions and Docker.

A portfolio website developed using HTML, CSS, and JavaScript is containerized using Docker with Nginx as the web server.

Whenever source code changes are pushed to the main branch, GitHub Actions automatically builds the Docker image, performs application smoke testing, and publishes the successfully tested image to Docker Hub.

## Project Objectives

- Automate the application build and delivery process.
- Containerize a web application using Docker.
- Implement CI/CD using GitHub Actions.
- Perform automated application testing.
- Securely manage credentials using GitHub Secrets.
- Prevent image publishing when application tests fail.
- Reduce repetitive manual operations.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML, CSS, JavaScript | Web application development |
| Git | Version control |
| GitHub | Source code management |
| Docker | Application containerization |
| Nginx | Web server |
| GitHub Actions | CI/CD automation |
| Docker Hub | Container image registry |
| YAML | Workflow configuration |
| curl | Automated application testing |
| Ubuntu | GitHub-hosted runner environment |

## Project Architecture

```mermaid
flowchart TD
    A[Developer - VS Code] --> B[Git Push]
    B --> C[GitHub Repository]
    C --> D[GitHub Actions - Ubuntu Runner]
    D --> E[Checkout Source Code]
    E --> F[Build Docker Image]
    F --> G[Run Test Container]
    G --> H[Application Smoke Test]
    H --> I{Test Passed?}
    I -->|No| J[Block Image Publishing]
    I -->|Yes| K[Authenticate with Docker Hub]
    L[GitHub Secrets] --> K
    K --> M[Tag and Push Docker Image]
    M --> N[Docker Hub Registry]
    N --> O[Manual Docker Pull]
    O --> P[Run Docker Container]
    P --> Q[Access Website in Browser]
```

## CI/CD Pipeline Workflow

1. The developer modifies the application source code.
2. Changes are committed and pushed to GitHub.
3. GitHub Actions automatically triggers the workflow.
4. A GitHub-hosted Ubuntu runner is allocated.
5. The runner checks out the source code.
6. Docker builds the application image using the Dockerfile.
7. A temporary container is created for testing.
8. Automated smoke tests verify the HTML, CSS, and JavaScript resources.
9. If the tests pass, the runner authenticates with Docker Hub using GitHub Secrets.
10. The Docker image is tagged and published to Docker Hub.
11. The temporary test container is removed.
12. The published image can be pulled and executed locally.

## Project Structure

```text
automated-cicd-pipeline/
├── .github/
│   └── workflows/
│       └── ci-cd.yml
├── assets/
├── certificates/
├── images/
├── .dockerignore
├── .gitignore
├── Dockerfile
├── index.html
├── style.css
├── script.js
└── README.md
```

## Docker Image Versioning

The pipeline publishes images using two tags:

- `latest`: Convenient reference to the most recently published image.
- `Commit SHA`: Identifies the source code commit used to build the image.

Commit-based tagging provides traceability between source code versions and Docker images.

## Security Implementation

- Docker Hub Personal Access Token for authentication.
- GitHub Secrets for secure credential storage.
- Read and Write permissions without Delete access.
- Read-only GitHub workflow permissions.
- Git and Docker ignore files to exclude unnecessary files.
- Revocation of unused access tokens.

The following GitHub repository secrets are configured:

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`

Actual credentials are never stored in the source code.

## Running the Application Locally

### Prerequisites

- Docker Desktop or Docker Engine
- Git

### Method 1: Build from Source

Clone the repository:

```bash
git clone https://github.com/kavitha222004/automated-cicd-pipeline.git
cd automated-cicd-pipeline
```

Build the Docker image:

```bash
docker build -t portfolio-app:local .
```

Run the container:

```bash
docker run -d -p 127.0.0.1:8080:80 --name portfolio-demo portfolio-app:local
```

Open the application:

http://localhost:8080

### Method 2: Run the Published Docker Image

Authenticate with Docker Hub if the repository is private:

```bash
docker login
```

Pull the latest image:

```bash
docker pull kavithav2004/portfolio-app:latest
```

Run the container:

```bash
docker run -d -p 127.0.0.1:8082:80 --name portfolio-cicd-demo kavithav2004/portfolio-app:latest
```

Open the application:

http://localhost:8082

Private repositories require appropriate access permissions.

## Automated Testing

The pipeline performs smoke testing using curl to verify:

- Application availability.
- Correct HTML content.
- CSS resource availability.
- JavaScript resource availability.

A retry mechanism handles temporary connection errors during application startup.

If a required test fails, Docker image publishing is skipped.

## Failure Handling

An intentional failure experiment was performed by requesting a nonexistent CSS resource.

The automated test failed with an HTTP error, preventing the image publishing stages from executing.

The original test was then restored, and the pipeline was executed successfully.

## Challenges Faced and Solutions

| Challenge | Solution |
|---|---|
| Docker Hub insufficient token scopes | Generated a token with Read and Write permissions |
| Connection reset during application testing | Implemented an improved retry mechanism |
| Secure credential management | Configured GitHub repository secrets |
| Preventing failed application delivery | Implemented automated testing as a quality gate |

## Project Outcomes

- Successfully containerized a web application.
- Automated Docker image building, testing, and publishing.
- Implemented secure authentication between GitHub Actions and Docker Hub.
- Verified automatic pipeline execution after source code changes.
- Successfully pulled and executed the automatically published image.
- Demonstrated pipeline failure handling and recovery.

## Project Screenshots

### 1. Successful CI/CD Pipeline

Automated building, testing, and publishing of the Docker image.

![Successful Pipeline](screenshots/pipeline-success.jpeg)

### 2. Pipeline Failure Handling

Intentional test failure demonstrating that image publishing is prevented when application tests fail.

![Failure Handling](screenshots/pipeline-failure.jpeg)

### 3. Docker Hub Image Repository

Automatically published Docker images with latest and commit-based tags.

![Docker Hub](screenshots/dockerhub-tags.jpeg)

### 4. Running Docker Container

Application container running successfully in the local Docker environment.

![Docker Container](screenshots/docker-container.jpeg)

### 5. Final Application Output

Updated application delivered through the automated CI/CD pipeline.

![Application Output](screenshots/application-output.jpeg)

## Future Enhancements

- Integrate Trivy for container vulnerability scanning.
- Implement additional functional and security tests.
- Automate deployment to a cloud server.
- Integrate Kubernetes for container orchestration.
- Implement monitoring and notifications.

## Project Scope

This project implements Continuous Integration and Continuous Delivery. Deployment to the local environment is performed manually using Docker.

## Author

**Kavitha V**

Aspiring DevOps Engineer

GitHub: https://github.com/kavitha222004
