# CinemaHub

[![Java](https://img.shields.io/badge/Java-21-007396?logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.0.6-6DB33F?logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![Spring Security](https://img.shields.io/badge/Spring%20Security-OAuth2%20Resource%20Server-6DB33F?logo=springsecurity&logoColor=white)](https://spring.io/projects/spring-security)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-Session%20Storage-DC382D?logo=redis&logoColor=white)](https://redis.io/)
[![MinIO](https://img.shields.io/badge/MinIO-Object%20Storage-C72E49?logo=minio&logoColor=white)](https://min.io/)
[![React](https://img.shields.io/badge/React-19.2.5-61DAFB?logo=react&logoColor=111111)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0.2-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0.10-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![TanStack Query](https://img.shields.io/badge/TanStack%20Query-5.100.9-FF4154?logo=reactquery&logoColor=white)](https://tanstack.com/query/latest)

CinemaHub is a full-stack cinema booking application built as a university project. It supports movie screenings, seat reservations, cashier operations, administrator management pages, reports, and role-based access control.

The project focuses on building a complete application flow instead of a simple CRUD demo. The backend exposes a Spring Boot REST API with JWT Bearer authentication, while the frontend is a React SPA structured by features and connected through React Query.

## At a Glance

| Area | What this project demonstrates |
|------|--------------------------------|
| Backend development | REST controllers, services, repositories, DTOs, mappers, validation and exception handling |
| Authentication | Spring Security, OAuth2 Resource Server, JWT access tokens, refresh token cookie flow |
| Database | PostgreSQL schema migrations with Flyway and relational entities for users, movies, halls, screenings and tickets |
| Frontend development | React, TypeScript, feature-based structure, protected routes, reusable hooks and responsive pages |
| Server state | TanStack React Query queries and mutations for API data, cache invalidation and loading states |
| Infrastructure | Docker Compose setup for PostgreSQL, Redis and MinIO, with a Makefile for local development |
| Documentation | Installation guide and user manual with application screenshots |

## Project Goals

- Provide a complete cinema booking flow from screening selection to seat reservation.
- Separate the application into customer, cashier and administrator responsibilities.
- Use Spring Security with a practical SPA authentication flow.
- Keep the frontend organised by features instead of keeping all code in page-level components.
- Include local infrastructure setup so the project can run on another machine with minimal manual steps.
- Document the system clearly enough for university review and future portfolio use.

## Key Features

- **Customer flow** with signup, signin, screening browsing, seat selection and ticket history.
- **Seat booking page** with a visual seat map, unavailable seats and selected seat state.
- **Cashier flow** for today's screenings, issuing tickets for users, validating reservations and cancelling bookings.
- **Administrator pages** for managing movies, posters, halls and screening schedules.
- **Reports page** with booked seats, capacity and occupancy information per screening.
- **Role-based routing** so each user type only sees the pages they are allowed to access.
- **Responsive UI** for desktop and mobile layouts.
- **Object storage** through MinIO for movie poster uploads.
- **Docker-based local services** for PostgreSQL, Redis and MinIO.

## Technology Stack

| Layer | Choice |
|-------|--------|
| Backend | Java 21, Spring Boot 4, Spring Web MVC |
| Security | Spring Security, OAuth2 Resource Server, JWT Bearer tokens |
| Persistence | Spring Data JPA, PostgreSQL, Flyway |
| Session support | Redis through Spring Session |
| File storage | MinIO using the AWS S3 SDK |
| Frontend | React 19, TypeScript, Vite |
| Routing | React Router |
| Server state | TanStack React Query |
| Forms | React Hook Form, Zod |
| Styling | Tailwind CSS |
| Local setup | Docker Compose, Makefile, pnpm |

## Architecture

```text
CinemaHub/
├── backend/
│   ├── src/main/java/com/unipi/cinemahub/
│   │   ├── config/          Application and security configuration
│   │   ├── controller/      REST controllers
│   │   ├── dto/             Request and response objects
│   │   ├── entity/          JPA entities
│   │   ├── exception/       Custom exceptions and global error handling
│   │   ├── mapper/          DTO/entity mapping
│   │   ├── repository/      Spring Data repositories
│   │   ├── security/        JWT, cookies and user details logic
│   │   └── service/         Business logic
│   ├── src/main/resources/db/migration/
│   ├── docker/
│   └── Makefile
├── frontend/
│   └── src/
│       ├── features/
│       │   ├── users/
│       │   ├── movies/
│       │   ├── halls/
│       │   ├── screenings/
│       │   └── tickets/
│       ├── shared/
│       └── lib/
└── docs/
    ├── INSTALLATION.md
    ├── USER_MANUAL.md
    └── screenshots/
```

The frontend follows a feature-based structure. Each domain area keeps its own pages, hooks, services, schemas, types and components where needed. Shared layout, API utilities and common types live under `shared`.

The backend follows a layered structure with controllers, services, repositories, DTOs and mappers. Database changes are handled with Flyway migrations.

## Authentication Flow

CinemaHub uses a hybrid SPA authentication approach.

1. The user signs in with username and password.
2. The backend returns an access token and also sets a refresh token cookie.
3. The frontend sends protected requests with:

```text
Authorization: Bearer <access-token>
```

4. If the access token expires, the frontend calls the refresh endpoint.
5. The backend validates the refresh token cookie and returns a new access token.
6. Protected backend endpoints are checked by Spring Security as an OAuth2 Resource Server.

This keeps the API close to a standard Bearer-token flow while still allowing the session to be renewed through an HTTP cookie.

## Main User Flows

### Customer

1. Create an account or sign in.
2. Browse available screenings.
3. Open a screening and select an available seat.
4. Confirm the booking.
5. View future and previous tickets from the My Tickets page.

### Cashier

1. Open today's screenings.
2. Select a screening and issue a ticket for a registered user.
3. Validate a reservation number when the customer arrives.
4. Cancel a reservation when needed.

### Administrator

1. Add, edit or delete movies.
2. Upload movie poster images.
3. Create and remove cinema halls.
4. Schedule new screenings by selecting movie, hall, date and time.
5. View reports with booked seats and occupancy information.

## Local Development

Full setup instructions are available in:

```text
docs/INSTALLATION.md
```

Required tools:

- Java 21
- Docker and Docker Compose
- Node.js
- pnpm

Start backend services:

```bash
cd backend
make docker-up
```

Run the backend:

```bash
cd backend
make run
```

Run the frontend:

```bash
cd frontend
pnpm install
pnpm dev
```

Local URLs:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:8080/api
MinIO:    http://localhost:9001
```

## Documentation

The `docs` folder contains the university hand-in documentation:

```text
INSTALLATION.md    Developer setup guide
USER_MANUAL.md     User manual with screenshots
screenshots/       Application screenshots used by the manual
```

## Notes

This project is not intended to be a production cinema system. It is a personal university project, but it was built with a production-like structure where it made sense: clear roles, separated frontend features, backend layers, Docker services, migrations, authentication flow and documentation.

Some choices are intentionally practical for the scope of the project. For example, the frontend uses Bearer access tokens and a refresh cookie instead of a full cookie-based Spring Security session flow, because the application is a React SPA and the goal was to keep the API behaviour straightforward.
