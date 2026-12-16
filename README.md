# Petals & Stem Shop
Laravel 12 web app and API, plus an Expo companion app in `mobile/`.

## Backend
    composer install
    copy .env.example .env
    php artisan key:generate
    php artisan migrate --seed
    php artisan serve --host=0.0.0.0 --port=8000

## Mobile
    cd mobile
    npm install
    echo EXPO_PUBLIC_API_URL=http://YOUR_PC_IP:8000/api> .env.local
    npx expo start -c

Demo login: admin@petals.test / password123 (local demo only).

## API
Headers: `Accept: application/json`, `Content-Type: application/json`. All except login need `Authorization: Bearer <token>`.

| Method | URL | Request | Success response |
|---|---|---|---|
| POST | /api/login | {"email","password"} | 200 {"token","user"} |
| GET | /api/me | none | 200 user |
| POST | /api/logout | none | 200 {"message"} |
| GET | /api/products?search= | none | 200 [product] |
| GET | /api/products/{id} | none | 200 product |
| POST | /api/products | {"name","price","category","stock","description"} | 201 product |
| PUT | /api/products/{id} | same as POST | 200 product |
| PATCH | /api/products/{id} | any of the fields, e.g. {"stock":4} | 200 product |
| DELETE | /api/products/{id} | none | 200 {"message"} |

product = {"id":1,"name":"Rose","price":"150.00","category":"Stem","stock":10,"description":null,"created_at":"...","updated_at":"..."}

Errors: 401 {"message"}, 404 {"message"}, 422 {"message","errors":{"field":["..."]}}
