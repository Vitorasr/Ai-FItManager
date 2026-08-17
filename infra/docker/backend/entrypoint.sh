#!/usr/bin/env sh
set -eu

if [ "${DB_CONNECTION:-}" = "sqlite" ]; then
  db_file="${DB_DATABASE:-/app/database/database.sqlite}"
  if [ "$db_file" != ":memory:" ]; then
    mkdir -p "$(dirname "$db_file")"
    touch "$db_file"
  fi
fi

php artisan config:clear --no-interaction
php artisan migrate --force --no-interaction

exec "$@"
