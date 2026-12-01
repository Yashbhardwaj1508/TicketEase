# TicketEase — Event Ticket Booking Platform

TicketEase is an event ticket booking platform built using Java, Spring Boot and React. It allows organizers to manage events and ticket types while attendees can purchase and access their tickets.

## Tech Stack

- **Backend:** Java 21, Spring Boot 3.4.4
- **Frontend:** React, TypeScript, Vite
- **Database:** PostgreSQL
- **Authentication:** Keycloak
- **ORM:** Spring Data JPA, Hibernate
- **QR Code:** QR-based ticket validation
- **Build Tool:** Maven

## Features

- Event creation and management
- Ticket type management
- Event publishing
- Ticket booking and management
- QR code ticket validation
- Authentication and authorization with Keycloak
- Organizer and attendee workflows

## Project Structure

| Directory | Description |
|---|---|
| `backend/` | Spring Boot application |
| `frontend/` | React frontend application |

## Local Setup

### Prerequisites

- Java 21
- Node.js
- Docker
- Git

### 1. Clone the repository

```bash
git clone https://github.com/YashBhardwaj1508/TicketEase.git
cd TicketEase
```

### 2. Start backend services

```bash
cd backend
docker compose up -d
```

### 3. Run the backend

$env:JAVA_TOOL_OPTIONS="-Duser.timezone=Asia/Kolkata"
.\mvnw.cmd spring-boot:run

```powershell
.\mvnw.cmd spring-boot:run
```

### 4. Run the frontend

Open another terminal:

Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
npm install
npm run dev

Frontend: http://localhost:5173

Backend: http://localhost:8080

database: http://localhost:8888

## Authentication

Keycloak is used for authentication and authorization. The backend and frontend require the appropriate Keycloak realm, client and configuration to be set up.

## License and Attribution

This project is licensed under the MIT License. See the `LICENSE` file for details.