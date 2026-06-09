# AM

Full-stack project: Laravel backend, static HTML/CSS/JS frontend, PostgreSQL database — all orchestrated with Docker Compose.

## Structure

```
.
├── docker-compose.yml
└── src/
    ├── backend/        # Laravel 13 (PHP 8.4 + Apache)
    │   ├── Dockerfile
    │   └── docker/entrypoint.sh   # waits for DB, runs migrations
    └── frontend/       # Static HTML/CSS/JS (nginx)
        ├── Dockerfile
        ├── nginx.conf  # proxies /api/* to the backend
        ├── index.html
        ├── css/style.css
        └── js/app.js
```

## Run

```bash
docker compose up --build
```

| Service  | URL                          |
|----------|------------------------------|
| Frontend | http://localhost:8080        |
| Backend  | http://localhost:8000        |
| Health   | http://localhost:8000/api/health |
| Postgres | localhost:5432 (laravel/secret) |

The backend entrypoint waits for PostgreSQL, runs `php artisan migrate --force`, then starts Apache. The frontend's nginx proxies `/api/*` to the backend container, so the JS can call the API without CORS configuration.

## Local development (without Docker)

```bash
cd src/backend
cp .env.example .env        # already configured for pgsql (host "db" → change to 127.0.0.1)
composer install
php artisan key:generate
php artisan migrate
php artisan serve
```

## Notes

- The `APP_KEY` in `docker-compose.yml` is a development key — regenerate it for any real deployment (`php artisan key:generate --show`) and move secrets to an `.env` file.
- Database data persists in the `pgdata` Docker volume; `docker compose down -v` wipes it.
