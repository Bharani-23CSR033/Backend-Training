## Authentication API Endpoints

### 1. **SIGN UP**
**Endpoint:** `POST /auth/signup`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Success Response (201):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (400):**
```json
{
  "message": "Email already exists"
}
```

---

### 2. **LOGIN**
**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Success Response (200):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Error Response (401):**
```json
{
  "message": "Invalid email or password"
}
```

---

## How to Use the Token

After login/signup, include the token in the Authorization header for protected routes:

```
Authorization: Bearer <token>
```

Example:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Features Implemented

✅ User registration (Sign Up)
✅ User login
✅ Password hashing with bcryptjs
✅ JWT token generation (7-day expiration)
✅ Email uniqueness validation
✅ Input validation
✅ Authentication middleware for protected routes
✅ Secure password comparison

---

## What Was Changed

1. **StudentModel.js** - Added password field and unique email constraint
2. **AuthRoutes.js** - Created new authentication routes for signup and login
3. **authMiddleware.js** - Created middleware to verify JWT tokens
4. **index.js** - Added auth routes to express app
5. **package.json** - Added bcryptjs and jsonwebtoken dependencies
