#!/bin/sh
set -e

# Wait for PostgreSQL to accept connections before migrating
echo "Waiting for PostgreSQL at ${DB_HOST:-db}:${DB_PORT:-5432}..."
until pg_isready -h "${DB_HOST:-db}" -p "${DB_PORT:-5432}" -U "${DB_USERNAME:-laravel}" -q; do
    sleep 1
done
echo "PostgreSQL is ready."

php artisan migrate --force

php artisan config:cache
php artisan route:cache

exec "$@"
