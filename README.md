# Production-Style Inventory Management DevOps Project

## Project Overview

A Flask-based Inventory Management REST API built as an end-to-end Cloud and DevOps portfolio project.

The project demonstrates application development, automated testing, CI pipeline execution, Docker containerization, and Kubernetes deployment.

## Technologies Used

- Python and Flask
- Pytest
- Git and GitHub
- Linux (Ubuntu / WSL)
- Jenkins
- Docker and Docker Compose
- Kubernetes (Kind, kubectl)

## Architecture

Developer → GitHub → Jenkins CI Pipeline → Docker Image → Kubernetes Deployment → Kubernetes Service → Flask REST API

## Project Features

- Create, read, update and delete inventory products.
- Health-check API endpoint.
- Automated application tests using Pytest.
- Jenkins pipeline for dependency installation, testing and Docker image building.
- Docker containerization.
- Docker Compose configuration and volume.
- Kubernetes Deployment with replica management.
- Kubernetes NodePort Service for application access.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Home |
| GET | `/health` | Health check |
| POST | `/products` | Add product |
| GET | `/products` | Get all products |
| GET | `/products/<id>` | Get product by ID |
| PUT | `/products/<id>` | Update product |
| DELETE | `/products/<id>` | Delete product |

## Kubernetes Deployment

- Namespace: `inventory-project`
- Deployment: `inventory-deployment`
- Service: `inventory-service`
- Service Type: NodePort
- Container Port: `5000`
- NodePort: `30807`
- Desired Replicas: `1`

The application was deployed on a local Kind Kubernetes cluster.

## Jenkins CI Pipeline

The Jenkins pipeline performs:

1. Create Python virtual environment and install dependencies.
2. Execute automated tests using Pytest.
3. Build the Docker image.

## Docker

The application is containerized using a Dockerfile and can also be run using Docker Compose.

## Installation and Setup

### Clone the repository

```bash
git clone https://github.com/virendrarajputdev26-bot/production-devops-inventory-management.git
cd production-devops-inventory-management
```

### Install dependencies

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Run the application

```bash
python app/app.py
```

Application URL: `http://localhost:5000`

Health check: `http://localhost:5000/health`

### Run automated tests

```bash
python -m pytest
```

## Project Learning Outcomes

- Built and tested a Flask REST API.
- Practiced Git and GitHub version control.
- Created a Jenkins CI pipeline.
- Built and ran Docker containers.
- Practiced Docker Compose and volumes.
- Deployed an application using Kubernetes.
- Worked with Deployments, Pods, ReplicaSets, Services and EndpointSlices.

## Future Improvements

- Professional frontend dashboard.
- Frontend and backend integration.
- Improved project documentation and screenshots.

## Author

Cloud and DevOps Engineering Learner

