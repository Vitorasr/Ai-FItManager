FROM composer:2 AS vendor
WORKDIR /app
COPY apps/backend ./
RUN composer install --no-dev --prefer-dist --no-interaction --no-progress --optimize-autoloader

FROM php:8.3-cli-alpine
WORKDIR /app

RUN apk add --no-cache bash postgresql-dev \
  && docker-php-ext-install pdo pdo_pgsql

COPY --from=vendor /app ./
COPY infra/docker/backend/entrypoint.sh /usr/local/bin/fitmanager-backend-entrypoint
RUN chmod +x /usr/local/bin/fitmanager-backend-entrypoint

EXPOSE 8000
ENTRYPOINT ["fitmanager-backend-entrypoint"]
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
