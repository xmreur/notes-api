# Notes API (Express Learning Project)

This project is a personal backend exercise built to learn Express by applying good engineering practices from day one.

I came from a Flask background and used this project to practice the Express + TypeScript ecosystem with a production-style structure (routing, service layer, validation, auth, error mapping, and Prisma ORM).

## Goals

- Learn Express fundamentals through a real CRUD API
- Keep business logic separated from transport logic
- Enforce input validation and predictable error handling
- Use JWT authentication and protected routes
- Practice TypeScript-first backend development
- Model relational data with Prisma

## Tech Stack

- Node.js + Express 5
- TypeScript
- Prisma ORM + PostgreSQL adapter
- Zod (request validation)
- JWT (authentication)
- bcryptjs (password hashing)

## Project Structure

- `src/modules/auth`: auth routes, DTOs, controllers, services
- `src/modules/notes`: notes routes, DTOs, controllers, services
- `src/middlewares`: auth, logger, and validator middleware
- `src/errors`: domain error codes and HTTP maps
- `src/utils`: shared helpers (for example result handling)
- `prisma/schema.prisma`: database schema

## API Overview

### Auth

- `POST /auth/register`
- `POST /auth/login`

### Notes (JWT required)

- `POST /notes`
- `GET /notes`
- `GET /notes/shared`
- `GET /notes/:id`
- `PATCH /notes/:id`
- `DELETE /notes/:id`
- `POST /notes/share`
- `DELETE /notes/share`
- `PATCH /notes/privacy`

## Getting Started

## 1) Install dependencies

```bash
npm install
```

## 2) Configure environment variables

Create a `.env` file with at least:

```env
DATABASE_URL=postgres://user:password@localhost:5432/notes_exp
JWT_SECRET=your-long-random-secret
JWT_EXPIRATION=1d
PORT=3000
```

## 3) Build

```bash
npm run build
```

## 4) Run

Production mode:

```bash
npm start
```

Development mode:

```bash
npm run dev
```

## Scripts

- `npm run build`: compile TypeScript to `dist`
- `npm start`: run compiled server
- `npm run dev`: watch and rebuild on source changes

## What I Practiced

- Feature-based module organization
- DTO validation with Zod before controller logic
- Result-based service return patterns and HTTP mapping
- Authentication middleware for route protection
- ORM-backed models and relations with Prisma

## Notes

This repository is intentionally focused on learning and clean structure.
It is not presented as a finished production system, but as a practical Express learning milestone with good habits baked in.
