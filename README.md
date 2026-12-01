# TM Electronics Backend

A REST API for a technology ecommerce platform. It provides public product browsing, guest and registered-user shopping carts, checkout, order management, authentication, inventory variants, and administrator catalog controls.

**Repository:** [manik-babu/tmelectronics](https://github.com/manik-babu/tmelectronics)

**Live Demo:** [tmelectronics.vercel.app](https://tmelectronics.vercel.app)

## Features

### Storefront

- Browse products with text, brand, category, offer, price, and pagination filters
- View product descriptions, images, colors, stock, and pricing
- Browse brands, categories, and offers
- Build a guest cart or an authenticated user cart
- Place guest or authenticated orders
- View guest or user order details
- Cancel pending orders

### Administration

- Manage products, descriptions, prices, discounts, categories, brands, offers, and images
- Manage product colors and inventory stock
- Add catalog brands and categories
- Review, search, and filter orders
- Update order status
- Seed an initial administrator account

### Platform

- Role-based JWT authentication for users and administrators
- Cookie and bearer-token authentication
- Zod request validation
- PostgreSQL persistence with Prisma ORM
- Cloudinary image storage
- Prisma database migrations
- Centralized API, validation, and not-found error responses
- Vercel serverless deployment support

## Tech Stack

| Area | Technology |
| --- | --- |
| Runtime | Node.js 20+, TypeScript |
| Framework | Express 5 |
| Database | PostgreSQL |
| ORM | Prisma 7 |
| Authentication | JWT, bcryptjs |
| Validation | Zod |
| File uploads | Multer |
| Image storage | Cloudinary |
| Build | tsup |
| Deployment | Vercel |

## Project Structure

```text
api/                 Vercel build output
generated/prisma/    Generated Prisma client
prisma/
  migrations/        PostgreSQL migration history
  schema/            Split Prisma schema files
src/
  @types/            Express and application types
  config/            Environment and Cloudinary configuration
  helper/            Application error helpers
  lib/               Prisma client setup
  middleware/        Auth, logging, validation, and error middleware
  module/            Feature controllers, services, routes, and schemas
  routes/            Top-level API route registration
  scripts/           Administrative scripts
  templates/         Application templates
  utils/             Shared utilities
```

## Data Model

The Prisma models represent:

- **User**: accounts and their carts, orders, and reviews
- **Product**: SKU, title, description, pricing, offer, brand, category, images, colors, and featured status
- **Brand** and **Category**: product catalog classifications
- **Offer**: promotional name and expiration date
- **Color**: product-specific variant names and stock levels
- **Cart**: authenticated user's product and color selections
- **Order** and **OrderItem**: checkout details and immutable order-line snapshots
- **Review**: customer feedback associated with users and products

Supported order statuses:

```text
PENDING -> CONFIRMED -> SHIPPED -> DELIVERED
PENDING -> CANCELLED
```

## Prerequisites

- Node.js 20 or newer
- npm
- PostgreSQL 15 or newer
- A Cloudinary account

## Installation

1. Clone the repository:

```bash
git clone https://github.com/manik-babu/tmelectronics.git
cd tmelectronics/backend
```

2. Install dependencies:

```bash
npm install
```

3. Create the environment file:

```bash
cp .env.example .env
```

4. Configure every required variable described below.

5. Generate the Prisma client and apply migrations:

```bash
npx prisma generate
npx prisma migrate deploy
```

For local migration development, use:

```bash
npx prisma migrate dev
```

6. Start the API:

```bash
npm run dev
```

The API will be available at `http://localhost:8080` unless `PORT` is changed.

## Environment Variables

| Variable | Description |
| --- | --- |
| `NODE_ENV` | `development`, `test`, or `production` |
| `PORT` | HTTP server port, such as `8080` |
| `DATABASE_URL` | PostgreSQL connection URL |
| `FRONTEND_URL` | Allowed CORS origin |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `BACKEND_URL` | Public API base URL |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `CLOUDINARY_FOLDER` | Base Cloudinary folder |
| `APP_EMAIL` | Application sender email |
| `APP_PASSWORD` | Application email password |
| `APP_HOST` | SMTP or application email host |
| `ADMIN_EMAIL` | Initial administrator email |
| `ADMIN_PASSWORD` | Initial administrator password |
| `ADMIN_NAME` | Initial administrator name |
| `ADMIN_PHONE` | Initial administrator phone |

Example:

```dotenv
NODE_ENV=development
PORT=8080
DATABASE_URL="postgresql://user:password@localhost:5432/tmelectronics"
FRONTEND_URL="http://localhost:3000"
JWT_SECRET="replace-with-a-long-random-secret"
BACKEND_URL="http://localhost:8080"

CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"
CLOUDINARY_FOLDER="tmelectronics"

APP_EMAIL="mailer@example.com"
APP_PASSWORD="replace-with-mail-password"
APP_HOST="smtp.example.com"

ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="replace-with-a-strong-password"
ADMIN_NAME="Administrator"
ADMIN_PHONE="01XXXXXXXXX"
```

All variables are required at startup.

## Seed the Administrator

After configuring the database and administrator variables:

```bash
npm run seed:admin
```

The script creates one administrator only when no administrator account already exists.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the TypeScript API with watch mode |
| `npm run build` | Generate Prisma and build `api/server.js` |
| `npm run seed:admin` | Seed the initial administrator |
| `npm run contract:emit` | Emit the Prisma contract |
| `npx prisma generate` | Generate the Prisma client |
| `npx prisma migrate dev` | Create and apply a local migration |
| `npx prisma migrate deploy` | Apply migrations in a deployment environment |

This project does not currently define an automated test suite.

## API

Base URL:

```text
/api/v1
```

### Authentication

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/auth/signup` | Public | Create a user |
| `POST` | `/auth/login` | Public | Login with phone and password |

### Products

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/products` | Public | List and filter products |
| `GET` | `/products/:id` | Public | Get product details |

List-query parameters include `text`, `brand`, `category`, `offer`, `price`, and `page`. `price` accepts `asc` or `desc`.

### Public Catalog and Orders

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/public/categories` | Public | List categories |
| `GET` | `/public/brands` | Public | List brands |
| `GET` | `/public/offers` | Public | List offers |
| `POST` | `/public/carts` | Public | Resolve guest cart details |
| `POST` | `/public/orders` | Public/optional auth | Place a guest or user order |
| `PATCH` | `/public/orders/:orderId` | Public/optional auth | Cancel an eligible order |
| `GET` | `/public/guests/orders` | Public | Resolve guest order details |
| `GET` | `/public/orders/:orderId` | Public/optional auth | Get order details |

### Authenticated Carts

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/carts` | User | Add an item |
| `GET` | `/carts` | User | Get the user's cart |
| `DELETE` | `/carts/:id` | User | Delete a cart item |
| `PATCH` | `/carts/quantity/:id` | User | Update quantity |
| `PATCH` | `/carts/color/:id` | User | Update color |

### User Orders

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/users/orders` | User | List the user's orders |

### Admin Products

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/admin/products` | Admin | Create a product |
| `PUT` | `/admin/products/:productId` | Admin | Edit a product |
| `POST` | `/admin/products/colors` | Admin | Add a product color |
| `PATCH` | `/admin/products/colors/:colorId` | Admin | Update a product color |
| `DELETE` | `/admin/products/images/:imageId` | Admin | Delete a product image |
| `PUT` | `/admin/products/images/:productId` | Admin | Add product images |

### Admin Catalog

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/admin/catalog/brands` | Admin | Add a brand |
| `POST` | `/admin/catalog/categories` | Admin | Add a category |
| `POST` | `/admin/catalog/offers` | Admin | Add an offer |

### Admin Orders

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/admin/orders` | Admin | List and filter orders |
| `GET` | `/admin/orders/:orderId` | Admin | Get order details |
| `PATCH` | `/admin/orders/:orderId` | Admin | Update order status |

## Authentication

The login endpoint issues a JWT valid for 30 days and sets an HTTP-only `token` cookie. Clients may also send:

```http
Authorization: Bearer <token>
```

Protected routes require the appropriate `USER` or `ADMIN` role encoded in the JWT.

## Health Check

```http
GET /
```

Example response:

```json
{
  "ok": true,
  "message": "Welcome to the Electronics Inventory Management System API",
  "data": null
}
```

## Deployment

The project includes a Vercel configuration that routes requests to `api/server.js`.

1. Set the environment variables in the Vercel project.
2. Run migrations against the production PostgreSQL database.
3. Run:

```bash
npm run build
```

4. Deploy the repository with Vercel.

The build generates the Prisma client and creates `api/server.js`.

## Development Notes

- Prisma schemas are split across `prisma/schema/*.prisma`.
- Database migrations are stored in `prisma/migrations`.
- Uploaded product images are limited to 5 MB each.
- Admin product creation accepts up to 5 images.
- Additional product images accept up to 4 images per request.
- Product listings currently use a page size of 10.
- The `/public/guests/orders` endpoint is based on order IDs supplied by the client.
- This backend is not expected to expose the frontend application itself; set `FRONTEND_URL` to its origin.

## License

ISC, as specified in `package.json`.