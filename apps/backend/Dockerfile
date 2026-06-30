FROM composer:2 AS vendor
WORKDIR /app
COPY apps/backend/composer.json apps/backend/composer.lock ./
RUN composer install --no-dev --prefer-dist --no-interaction --no-progress --optimize-autoloader

FROM php:8.3-cli-alpine
WORKDIR /app
RUN apk add --no-cache postgresql-dev && docker-php-ext-install pdo pdo_pgsql
COPY --from=vendor /app/vendor ./vendor
COPY apps/backend ./
EXPOSE 8000
CMD ["sh", "-c", "php artisan migrate --force && php artisan serve --host=0.0.0.0 --port=8000"]

