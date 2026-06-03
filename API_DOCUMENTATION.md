# API Documentation

All API requests should be sent to the base URL: `http://localhost:5000/api`

---

## User Endpoints

### 1. Get All Users
Returns a paginated list of users. Supports search, status filtering, and sorting.

* **Method**: `GET`
* **Route**: `/users`
* **Query Parameters**:
  - `search` (optional): Filter users whose names match the search string (case-insensitive).
  - `status` (optional): Filter by status (`ACTIVE` or `INACTIVE`).
  - `sortBy` (optional): Field to sort by (`name`, `role`, `status`, `createdAt`). Default: `createdAt`.
  - `order` (optional): Sort order (`asc` or `desc`). Default: `desc`.
  - `page` (optional): Page number. Default: `1`.
  - `limit` (optional): Users per page. Default: `10`.

* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": [
      {
        "_id": "65b8e9a2c3a5e12f00a7b6d1",
        "name": "Alice Johnson",
        "email": "alice@example.com",
        "role": "Admin",
        "status": "ACTIVE",
        "createdAt": "2026-05-08T10:00:00.000Z",
        "__v": 0
      }
    ],
    "pagination": {
      "total": 11,
      "page": 1,
      "limit": 10,
      "pages": 2
    }
  }
  ```

---

### 2. Get User By ID
Retrieve a single user's detailed profile.

* **Method**: `GET`
* **Route**: `/users/:id`

* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "65b8e9a2c3a5e12f00a7b6d1",
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "role": "Admin",
      "status": "ACTIVE",
      "createdAt": "2026-05-08T10:00:00.000Z"
    }
  }
  ```

* **Error Response (404 Not Found)**:
  ```json
  {
    "success": false,
    "error": "User not found with id of 65b8e9a2c3a5e12f00a7b6d1"
  }
  ```

---

### 3. Create User
Create a new user.

* **Method**: `POST`
* **Route**: `/users`
* **Headers**: `Content-Type: application/json`
* **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john.doe@example.com",
    "role": "User",
    "status": "ACTIVE"
  }
  ```
  *Note: `status` defaults to `ACTIVE` if omitted. `role` must be one of `['Admin', 'Manager', 'User']`.*

* **Success Response (210 Created)**:
  ```json
  {
    "success": true,
    "data": {
      "name": "John Doe",
      "email": "john.doe@example.com",
      "role": "User",
      "status": "ACTIVE",
      "_id": "65b8e9f4c3a5e12f00a7b6d2",
      "createdAt": "2026-06-02T02:30:00.000Z",
      "__v": 0
    }
  }
  ```

* **Error Response (400 Bad Request)**:
  ```json
  {
    "success": false,
    "error": "Please provide a valid email address"
  }
  ```

---

### 4. Update User
Update an existing user's attributes.

* **Method**: `PUT`
* **Route**: `/users/:id`
* **Headers**: `Content-Type: application/json`
* **Request Body**:
  ```json
  {
    "name": "Johnathan Doe",
    "status": "INACTIVE"
  }
  ```

* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "65b8e9f4c3a5e12f00a7b6d2",
      "name": "Johnathan Doe",
      "email": "john.doe@example.com",
      "role": "User",
      "status": "INACTIVE",
      "createdAt": "2026-06-02T02:30:00.000Z",
      "__v": 0
    }
  }
  ```

---

### 5. Delete User
Removes a user account.

* **Method**: `DELETE`
* **Route**: `/users/:id`

* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {},
    "message": "User deleted successfully"
  }
  ```

---

## Dashboard Endpoints

### 1. Get Dashboard Statistics
Provides aggregated values for analytics cards and Recharts visual graphs.

* **Method**: `GET`
* **Route**: `/dashboard/stats`

* **Success Response (200 OK)**:
  ```json
  {
    "success": true,
    "data": {
      "totalUsers": 11,
      "activeUsers": 8,
      "inactiveUsers": 3,
      "roleStats": [
        { "count": 2, "role": "Admin" },
        { "count": 3, "role": "Manager" },
        { "count": 6, "role": "User" }
      ],
      "registrationTrend": [
        { "count": 1, "date": "2026-05-08" },
        { "count": 1, "date": "2026-05-13" },
        { "count": 2, "date": "2026-06-02" }
      ]
    }
  }
  ```
