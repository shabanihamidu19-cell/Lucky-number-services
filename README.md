# Lucky Number Microservice 🎲

A production-ready Node.js + Express microservice that generates lucky numbers.  
Designed as a boilerplate for developers who want a simple, testable, and containerized API service.

---

## 📌 Purpose
This repository demonstrates how to build a lightweight microservice with:
- RESTful API endpoints
- Health check monitoring
- Automated testing with Jest + Supertest
- Dockerized deployment

It is intended as a **reference implementation** and starter kit for backend developers.

---

## 🚀 Features
- `GET /lucky?name=YourName` → Returns a lucky number in JSON format
- `GET /health` → Service health status and uptime
- Jest integration tests for reliability
- Nodemon for local development hot reload
- Dockerfile for containerized deployment

---

## ⚡ Quick Start
```bash
# Install dependencies
npm install

# Run locally
npm start

# Development mode
npm run dev

# Run tests
npm test