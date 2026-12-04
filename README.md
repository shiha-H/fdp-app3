# FDP App

A full-stack containerized application for the Faculty Internship Program, deployed to AWS EC2 (`3.26.70.199`) using separate Dockerfiles (`Dockerfile.frontend` and `Dockerfile.backend`), separate GHCR image names (`-frontend` and `-backend`), and GitHub Actions CI/CD.

## Live Endpoints

- **Frontend:** `http://3.26.70.199`
- **Backend Health:** `http://3.26.70.199:5000/health`
- **Backend API:** `http://3.26.70.199:5000/api/fdp?topic=DevOps`
