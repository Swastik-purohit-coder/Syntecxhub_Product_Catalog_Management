# Product Catalog Management

A full-stack web application for managing a product catalog with secure JWT authentication, search, pagination, and MongoDB aggregation.

## Features

- JWT authentication with register and login
- Password visibility toggle (eye icon)
- Forgot password and reset password flow
- Protected product write routes (create, update, delete)
- Product CRUD API
- Search by product name or category
- Category filter and sorting
- Pagination with metadata
- MongoDB aggregation pipeline for advanced querying
- Request validation with `express-validator`

## Tech Stack

- Frontend: React, Vite, Axios
- Backend: Node.js, Express
- Database: MongoDB, Mongoose
- Auth/Security: JWT, bcryptjs

## Project Structure

```text
Product Catalog Management/
  backend/
  frontend/
```

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password/:token`

### Products

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

## Product Query Parameters

Use these with `GET /api/products`:

- `page` (integer, min 1)
- `limit` (integer, min 1, max 100)
- `search` (string, searches `name` and `category`)
- `category` (string, exact match case-insensitive)
- `sort` (`price_asc`, `price_desc`, `newest`, `oldest`)

## Environment Variables (Backend)

Create `backend/.env`:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secure_jwt_secret
FRONTEND_URL=http://localhost:5173
```

## Local Setup

1. Clone the repository.
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```
4. Start backend:
   ```bash
   cd ../backend
   npm run dev
   ```
5. Start frontend:
   ```bash
   cd ../frontend
   npm run dev
   ```
6. Open the Vite URL shown in terminal (usually `http://localhost:5173`).

## Authentication Flow

1. Register a new account or login.
2. JWT token is stored in local storage.
3. Protected API calls send `Authorization: Bearer <token>`.
4. For password recovery:
   - Use **Forgot password** with your email.
   - Use the generated reset token (development mode) to set a new password.

## Security Notes

- `.env` files are ignored by Git.
- Passwords are hashed before saving to database.
- Reset tokens are hashed in database and expire automatically.

## Future Improvements

- Send reset links via real email (Nodemailer SMTP)
- Add role-based authorization
- Add refresh token support
- Add automated tests
