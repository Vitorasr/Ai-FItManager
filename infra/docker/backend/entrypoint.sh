#!/usr/bin/env sh
set -eu

if [ "${DB_CONNECTION:-}" = "pgsql" ]; then
  echo "Waiting for PostgreSQL at ${DB_HOST:-postgres}:${DB_PORT:-5432}..."
  until php -r "new PDO('pgsql:host=${DB_HOST:-postgres};port=${DB_PORT:-5432};dbname=${DB_DATABASE:-fitmanager}', '${DB_USERNAME:-fitmanager}', '${DB_PASSWORD:-fitmanager}');" >/dev/null 2>&1; do
    sleep 2
  done
fi

php artisan config:clear --no-interaction
php artisan migrate --force --no-interaction

exec "$@"

