# Production-Style Inventory Management DevOps Project

## Project Overview

A Flask-based Inventory Management application developed as a Cloud and DevOps portfolio project. It includes a REST API, frontend dashboard, automated testing, Jenkins CI pipeline, Docker containerization, Docker Compose and Kubernetes deployment.

## Technologies Used

- Python and Flask
- HTML, CSS and JavaScript
- Pytest
- Git and GitHub
- Linux (Ubuntu / WSL)
- Jenkins
- Docker and Docker Compose
- Kubernetes (Kind and kubectl)

## Architecture

Developer → GitHub → Jenkins CI Pipeline → Automated Testing → Docker Image → Kubernetes Deployment → Kubernetes Service → Inventory Dashboard

## Project Features

- Create, read, update and delete inventory products.
- Web-based inventory dashboard.
- Flask REST API.
- Health-check endpoint.
- Automated application testing using Pytest.
- Jenkins pipeline for dependency installation, testing and Docker image building.
- Docker containerization.
- Docker Compose with persistent data volume.
- Kubernetes Deployment and NodePort Service.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Home endpoint |
| GET | `/dashboard` | Inventory dashboard |
| GET | `/health` | Application health check |
| POST | `/products` | Add a product |
| GET | `/products` | Get all products |
| GET | `/products/<id>` | Get product by ID |
| PUT | `/products/<id>` | Update a product |
| DELETE | `/products/<id>` | Delete a product |

## Jenkins CI Pipeline

The Jenkins pipeline contains three stages:

1. **Install Dependencies:** Creates a Python virtual environment and installs dependencies.
2. **Run Tests:** Executes automated tests using Pytest.
3. **Build Docker Image:** Builds the application Docker image.

Latest successful pipeline result:
- Pipeline Status: SUCCESS
- Automated Tests: 4 passed
- Docker Image: `inventory-management:v1`

## Docker and Docker Compose

The application is containerized using a Dockerfile.

Docker Compose is configured to:
- Build and run the Flask application.
- Expose application port 5000.
- Restart the application automatically.
- Store inventory data using a persistent Docker volume.
- Perform application health checks.

## Kubernetes Deployment

The application was deployed on a local Kind Kubernetes cluster.

| Resource | Configuration |
|---|---|
| Cluster | `famm-lab` |
| Namespace | `inventory-project` |
| Deployment | `inventory-deployment` |
| Service | `inventory-service` |
| Service Type | NodePort |
| Container Port | 5000 |
| NodePort | 30807 |
| Desired Replicas | 1 |

### Access the Dashboard Through Port Forwarding

Set the Kubernetes configuration:

```bash
export KUBECONFIG=~/.kube/famm-lab.yaml
```

Start port forwarding:

```bash
kubectl port-forward -n inventory-project svc/inventory-service 8081:5000
```

Open the dashboard in your browser:

`http://localhost:8081/dashboard`

Keep the port-forward terminal running while accessing the dashboard.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/virendrarajputdev26-bot/production-devops-inventory-management.git
cd production-devops-inventory-management
```

### 2. Create a Python Virtual Environment

```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the Application

```bash
python app/app.py
```

Application URL: `http://localhost:5000`

Dashboard URL: `http://localhost:5000/dashboard`

Health Check: `http://localhost:5000/health`

### 5. Run Automated Tests

```bash
python -m pytest -v
```

### 6. Run with Docker Compose

```bash
docker compose up -d --build
```

Check running containers:

```bash
docker compose ps
```

## Project Learning Outcomes

- Developed a Flask-based REST API.
- Integrated a frontend dashboard with the backend.
- Practiced Git and GitHub version control.
- Created and executed a Jenkins CI pipeline.
- Automated application testing using Pytest.
- Built and managed Docker images and containers.
- Practiced Docker Compose and persistent volumes.
- Deployed an application on Kubernetes.
- Worked with Pods, Deployments, ReplicaSets and Services.

## Future Improvements

- Implement a Jenkins Continuous Deployment stage.
- Deploy the application to a cloud Kubernetes environment.
- Add monitoring and logging.
- Improve application security and authentication.

## Author

Cloud and DevOps Engineering Learner

GitHub: https://github.com/virendrarajputdev26-bot
