# IBM Full-Stack Application Development Capstone — Cars Dealership

This repository contains a working implementation of the Cars Dealership capstone application using Django, React, Express and MongoDB.

## Stack
- Django: authentication, car make/model administration and API aggregation
- React: dealership list, filtering, registration, login, dealer detail and review form
- Express + Mongoose: dealership and review endpoints
- MongoDB: dealership and review persistence
- Docker Compose: local multi-service environment
- GitHub Actions: backend checks, Node syntax check and React production build

## Run locally with Docker Compose

Requirements: Docker Engine with the Compose plugin.

From the repository root:

```bash
docker compose up --build
```

Open:
- React application: http://localhost:3000
- Django landing page: http://localhost:8000
- Django admin: http://localhost:8000/admin/
- Express API: http://localhost:3030

The first Django container start creates the database tables and seeds sample car makes/models. MongoDB is seeded with the dealership and review JSON files.

Create an admin user in a second terminal:

```bash
docker compose exec django python manage.py createsuperuser
```

Stop services with `Ctrl+C`, then:

```bash
docker compose down
```

To remove the persisted MongoDB volume and reset the sample database, use `docker compose down -v`. This deletes local database data.

## Important implementation notes

- The dealership and review seed JSON comes from the official IBM Skills Network capstone starter repository.
- If `sentiment_analyzer_url` is configured, Django attempts to call that service. If it is not configured or unavailable, the demo uses a small local keyword-based sentiment fallback. That fallback is not IBM Watson Natural Language Understanding and should not be represented as equivalent to the course service.
- The Docker Compose configuration is intended for local development, not production. Replace development secrets, configure HTTPS, tighten `ALLOWED_HOSTS`, add proper CSRF protection, and use a production web server before deployment.
- Course submission evidence (terminal output, screenshots, deployed URL and CI/CD proof) must be captured from a real run of this repository. Existing images in the Week folders are reference material, not proof that this working copy has passed those tasks.

## CI

GitHub Actions runs on pushes and pull requests to `main`. It checks Python compilation and Django configuration, validates the Express entrypoint syntax, and builds the React frontend.
