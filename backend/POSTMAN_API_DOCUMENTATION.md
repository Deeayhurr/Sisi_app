# Book Reading App - API Documentation

## Base URL
```
http://localhost:5000
```

## Table of Contents
1. [Authentication](#authentication)
2. [Books](#books)
3. [Marketplace](#marketplace)
4. [User](#user)
5. [Voice Commands](#voice-commands)
6. [Admin](#admin)

---

## Authentication

### 1. Register User
**Endpoint:** `POST /api/auth/register`  
**Access:** Public  
**Description:** Register a new user account

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "SecurePassword123!",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "user",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**
- `400 Bad Request` - User already exists
- `500 Internal Server Error` - Server error

---

### 2. Login User
**Endpoint:** `POST /api/auth/login`  
**Access:** Public  
**Description:** Login with email and password

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "SecurePassword123!"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "user",
  "avatar": "https://example.com/avatar.jpg",
  "preferences": {
    "theme": "dark",
    "fontSize": "medium"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**
- `401 Unauthorized` - Invalid email or password
- `500 Internal Server Error` - Server error

---

### 3. Get Current User
**Endpoint:** `GET /api/auth/me`  
**Access:** Private (Requires Authentication)  
**Description:** Get the currently authenticated user's information

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "user",
  "avatar": "https://example.com/avatar.jpg",
  "preferences": {
    "theme": "dark",
    "fontSize": "medium"
  },
  "createdAt": "2025-11-25T00:00:00.000Z",
  "updatedAt": "2025-11-25T00:00:00.000Z"
}
```

---

### 4. Update Profile
**Endpoint:** `PUT /api/auth/profile`  
**Access:** Private (Requires Authentication)  
**Description:** Update user profile information

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Smith",
  "avatar": "https://example.com/new-avatar.jpg",
  "preferences": {
    "theme": "light",
    "fontSize": "large",
    "notifications": true
  }
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "email": "john.doe@example.com",
  "firstName": "John",
  "lastName": "Smith",
  "role": "user",
  "avatar": "https://example.com/new-avatar.jpg",
  "preferences": {
    "theme": "light",
    "fontSize": "large",
    "notifications": true
  }
}
```

---

## Books

### 1. Get All Books
**Endpoint:** `GET /api/books`  
**Access:** Public  
**Description:** Get all books with optional filtering and pagination

**Query Parameters:**
- `page` (optional) - Page number (default: 1)
- `limit` (optional) - Items per page (default: 20)
- `category` (optional) - Filter by category
- `search` (optional) - Search by title or author
- `author` (optional) - Filter by author

**Request:**
```
GET /api/books?page=1&limit=20&category=fiction
```

**Response (200 OK):**
```json
{
  "books": [
    {
      "id": 1,
      "title": "The Great Gatsby",
      "description": "A classic American novel",
      "isbn": "9780743273565",
      "coverImage": "https://example.com/gatsby.jpg",
      "publishedYear": 1925,
      "language": "English",
      "pageCount": 180,
      "isFeatured": true,
      "category": {
        "id": 1,
        "name": "Fiction"
      },
      "authors": [
        {
          "id": 1,
          "name": "F. Scott Fitzgerald"
        }
      ],
      "averageRating": 4.5,
      "totalReviews": 250
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 10,
    "totalItems": 200,
    "itemsPerPage": 20
  }
}
```

---

### 2. Get Featured Books
**Endpoint:** `GET /api/books/featured`  
**Access:** Public  
**Description:** Get featured books for homepage

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "title": "The Great Gatsby",
    "coverImage": "https://example.com/gatsby.jpg",
    "authors": ["F. Scott Fitzgerald"],
    "averageRating": 4.5
  }
]
```

---

### 3. Get Categories
**Endpoint:** `GET /api/books/categories`  
**Access:** Public  
**Description:** Get all book categories

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Fiction",
    "description": "Fictional works",
    "bookCount": 150
  },
  {
    "id": 2,
    "name": "Non-Fiction",
    "description": "Non-fictional works",
    "bookCount": 100
  }
]
```

---

### 4. Get Book by ID
**Endpoint:** `GET /api/books/:id`  
**Access:** Public  
**Description:** Get detailed information about a specific book

**Request:**
```
GET /api/books/1
```

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "The Great Gatsby",
  "description": "A classic American novel set in the Jazz Age",
  "isbn": "9780743273565",
  "coverImage": "https://example.com/gatsby.jpg",
  "publishedYear": 1925,
  "language": "English",
  "pageCount": 180,
  "isFeatured": true,
  "category": {
    "id": 1,
    "name": "Fiction",
    "description": "Fictional works"
  },
  "authors": [
    {
      "id": 1,
      "name": "F. Scott Fitzgerald",
      "bio": "American novelist"
    }
  ],
  "reviews": [
    {
      "id": 1,
      "rating": 5,
      "comment": "Excellent book!",
      "user": {
        "id": 2,
        "firstName": "Jane",
        "lastName": "Smith"
      },
      "createdAt": "2025-11-20T00:00:00.000Z"
    }
  ],
  "averageRating": 4.5,
  "totalReviews": 250
}
```

---

### 5. Update Reading Progress
**Endpoint:** `POST /api/books/:id/progress`  
**Access:** Private (Requires Authentication)  
**Description:** Update reading progress for a book

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "currentPage": 50,
  "totalPages": 180,
  "status": "reading",
  "lastReadAt": "2025-11-25T12:00:00.000Z"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "userId": 1,
  "bookId": 1,
  "currentPage": 50,
  "totalPages": 180,
  "status": "reading",
  "progress": 27.78,
  "lastReadAt": "2025-11-25T12:00:00.000Z",
  "updatedAt": "2025-11-25T12:00:00.000Z"
}
```

---

### 6. Get Reading Progress
**Endpoint:** `GET /api/books/:id/progress`  
**Access:** Private (Requires Authentication)  
**Description:** Get reading progress for a specific book

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "userId": 1,
  "bookId": 1,
  "currentPage": 50,
  "totalPages": 180,
  "status": "reading",
  "progress": 27.78,
  "lastReadAt": "2025-11-25T12:00:00.000Z"
}
```

---

### 7. Add Book Review
**Endpoint:** `POST /api/books/:id/reviews`  
**Access:** Private (Requires Authentication)  
**Description:** Add a review and rating for a book

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "rating": 5,
  "comment": "An absolute masterpiece! Highly recommended."
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "bookId": 1,
  "userId": 1,
  "rating": 5,
  "comment": "An absolute masterpiece! Highly recommended.",
  "createdAt": "2025-11-25T12:00:00.000Z"
}
```

---

## Marketplace

### 1. Get All Listings
**Endpoint:** `GET /api/marketplace/listings`  
**Access:** Public  
**Description:** Get all marketplace listings

**Query Parameters:**
- `page` (optional) - Page number
- `limit` (optional) - Items per page
- `status` (optional) - Filter by status (active, sold, pending)
- `minPrice` (optional) - Minimum price
- `maxPrice` (optional) - Maximum price
- `condition` (optional) - Book condition (new, like-new, good, fair)

**Request:**
```
GET /api/marketplace/listings?status=active&condition=like-new
```

**Response (200 OK):**
```json
{
  "listings": [
    {
      "id": 1,
      "bookId": 1,
      "sellerId": 5,
      "price": 12.99,
      "condition": "like-new",
      "status": "active",
      "description": "Excellent condition, barely read",
      "book": {
        "id": 1,
        "title": "The Great Gatsby",
        "coverImage": "https://example.com/gatsby.jpg",
        "authors": ["F. Scott Fitzgerald"]
      },
      "seller": {
        "id": 5,
        "firstName": "Sarah",
        "lastName": "Johnson"
      },
      "createdAt": "2025-11-20T00:00:00.000Z"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 100
  }
}
```

---

### 2. Get Listing by ID
**Endpoint:** `GET /api/marketplace/listings/:id`  
**Access:** Public  
**Description:** Get detailed information about a marketplace listing

**Response (200 OK):**
```json
{
  "id": 1,
  "bookId": 1,
  "sellerId": 5,
  "price": 12.99,
  "condition": "like-new",
  "status": "active",
  "description": "Excellent condition, barely read. No markings or damages.",
  "book": {
    "id": 1,
    "title": "The Great Gatsby",
    "isbn": "9780743273565",
    "coverImage": "https://example.com/gatsby.jpg",
    "authors": ["F. Scott Fitzgerald"]
  },
  "seller": {
    "id": 5,
    "firstName": "Sarah",
    "lastName": "Johnson",
    "email": "sarah@example.com"
  },
  "createdAt": "2025-11-20T00:00:00.000Z",
  "updatedAt": "2025-11-20T00:00:00.000Z"
}
```

---

### 3. Create Listing
**Endpoint:** `POST /api/marketplace/listings`  
**Access:** Private (Requires Authentication)  
**Description:** Create a new marketplace listing

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "bookId": 1,
  "price": 12.99,
  "condition": "like-new",
  "description": "Excellent condition, barely read. No markings or damages."
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "bookId": 1,
  "sellerId": 1,
  "price": 12.99,
  "condition": "like-new",
  "status": "active",
  "description": "Excellent condition, barely read. No markings or damages.",
  "createdAt": "2025-11-25T12:00:00.000Z"
}
```

---

### 4. Update Listing
**Endpoint:** `PUT /api/marketplace/listings/:id`  
**Access:** Private (Requires Authentication - Must be listing owner)  
**Description:** Update a marketplace listing

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "price": 10.99,
  "condition": "good",
  "description": "Good condition with some wear",
  "status": "active"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "bookId": 1,
  "sellerId": 1,
  "price": 10.99,
  "condition": "good",
  "status": "active",
  "description": "Good condition with some wear",
  "updatedAt": "2025-11-25T12:00:00.000Z"
}
```

---

### 5. Delete Listing
**Endpoint:** `DELETE /api/marketplace/listings/:id`  
**Access:** Private (Requires Authentication - Must be listing owner)  
**Description:** Delete a marketplace listing

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
{
  "message": "Listing deleted successfully"
}
```

---

### 6. Get My Listings
**Endpoint:** `GET /api/marketplace/my-listings`  
**Access:** Private (Requires Authentication)  
**Description:** Get all listings created by the authenticated user

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "bookId": 1,
    "price": 12.99,
    "condition": "like-new",
    "status": "active",
    "book": {
      "id": 1,
      "title": "The Great Gatsby",
      "coverImage": "https://example.com/gatsby.jpg"
    },
    "createdAt": "2025-11-20T00:00:00.000Z"
  }
]
```

---

### 7. Create Order
**Endpoint:** `POST /api/marketplace/orders`  
**Access:** Private (Requires Authentication)  
**Description:** Create a purchase order for a listing

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "listingId": 1,
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  }
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "listingId": 1,
  "buyerId": 1,
  "totalAmount": 12.99,
  "status": "pending",
  "shippingAddress": {
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA"
  },
  "createdAt": "2025-11-25T12:00:00.000Z"
}
```

---

### 8. Get User Orders
**Endpoint:** `GET /api/marketplace/orders`  
**Access:** Private (Requires Authentication)  
**Description:** Get all orders for the authenticated user

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "listingId": 1,
    "buyerId": 1,
    "totalAmount": 12.99,
    "status": "pending",
    "listing": {
      "id": 1,
      "book": {
        "id": 1,
        "title": "The Great Gatsby",
        "coverImage": "https://example.com/gatsby.jpg"
      },
      "condition": "like-new"
    },
    "createdAt": "2025-11-25T12:00:00.000Z"
  }
]
```

---

## User

### 1. Get Reading History
**Endpoint:** `GET /api/user/reading-progress`  
**Access:** Private (Requires Authentication)  
**Description:** Get all reading progress for the authenticated user

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "userId": 1,
    "bookId": 1,
    "currentPage": 50,
    "totalPages": 180,
    "status": "reading",
    "progress": 27.78,
    "book": {
      "id": 1,
      "title": "The Great Gatsby",
      "coverImage": "https://example.com/gatsby.jpg",
      "authors": ["F. Scott Fitzgerald"]
    },
    "lastReadAt": "2025-11-25T12:00:00.000Z"
  }
]
```

---

### 2. Get Completed Books
**Endpoint:** `GET /api/user/completed-books`  
**Access:** Private (Requires Authentication)  
**Description:** Get all completed books for the authenticated user

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200 OK):**
```json
[
  {
    "id": 2,
    "userId": 1,
    "bookId": 2,
    "status": "completed",
    "progress": 100,
    "book": {
      "id": 2,
      "title": "1984",
      "coverImage": "https://example.com/1984.jpg",
      "authors": ["George Orwell"]
    },
    "completedAt": "2025-11-20T12:00:00.000Z"
  }
]
```

---

## Voice Commands

### 1. Process Voice Command
**Endpoint:** `POST /api/voice/command`  
**Access:** Private (Requires Authentication)  
**Description:** Process voice commands for navigation and actions

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "command": "open book The Great Gatsby",
  "context": "library"
}
```

**Response (200 OK):**
```json
{
  "action": "navigate",
  "target": "/books/1",
  "feedback": "Opening The Great Gatsby",
  "data": {
    "bookId": 1,
    "title": "The Great Gatsby"
  }
}
```

**Example Commands:**
- "open book [title]"
- "search for [query]"
- "go to marketplace"
- "show my reading history"
- "mark current page as [page number]"

---

## Admin

**Note:** All admin routes require authentication AND admin role.

**Headers Required:**
```
Authorization: Bearer {admin_token}
```

### 1. Get Dashboard Stats
**Endpoint:** `GET /api/admin/stats`  
**Access:** Admin Only  
**Description:** Get dashboard statistics

**Response (200 OK):**
```json
{
  "totalUsers": 1250,
  "totalBooks": 5000,
  "totalListings": 320,
  "totalOrders": 450,
  "totalRevenue": 5847.50
}
```

---

### 2. Get All Users
**Endpoint:** `GET /api/admin/users`  
**Access:** Admin Only  
**Description:** Get all users in the system

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "email": "john.doe@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "user",
    "createdAt": "2025-11-01T00:00:00.000Z",
    "updatedAt": "2025-11-25T00:00:00.000Z"
  }
]
```

---

### 3. Update User Role
**Endpoint:** `PUT /api/admin/users/:id/role`  
**Access:** Admin Only  
**Description:** Update a user's role

**Request Body:**
```json
{
  "role": "admin"
}
```

**Response (200 OK):**
```json
{
  "message": "User role updated",
  "user": {
    "id": 1,
    "email": "john.doe@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "admin"
  }
}
```

---

### 4. Create Book
**Endpoint:** `POST /api/admin/books`  
**Access:** Admin Only  
**Description:** Create a new book in the library

**Request Body:**
```json
{
  "title": "The Great Gatsby",
  "description": "A classic American novel",
  "isbn": "9780743273565",
  "coverImage": "https://example.com/gatsby.jpg",
  "publishedYear": 1925,
  "language": "English",
  "pageCount": 180,
  "categoryId": 1,
  "authorIds": [1],
  "isFeatured": true
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "title": "The Great Gatsby",
  "description": "A classic American novel",
  "isbn": "9780743273565",
  "coverImage": "https://example.com/gatsby.jpg",
  "publishedYear": 1925,
  "language": "English",
  "pageCount": 180,
  "categoryId": 1,
  "isFeatured": true,
  "createdAt": "2025-11-25T12:00:00.000Z"
}
```

---

### 5. Update Book
**Endpoint:** `PUT /api/admin/books/:id`  
**Access:** Admin Only  
**Description:** Update book information

**Request Body:**
```json
{
  "title": "The Great Gatsby - Revised Edition",
  "isFeatured": false,
  "description": "Updated description"
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "title": "The Great Gatsby - Revised Edition",
  "description": "Updated description",
  "isFeatured": false,
  "updatedAt": "2025-11-25T12:00:00.000Z"
}
```

---

### 6. Delete Book
**Endpoint:** `DELETE /api/admin/books/:id`  
**Access:** Admin Only  
**Description:** Delete a book from the library

**Response (200 OK):**
```json
{
  "message": "Book deleted"
}
```

---

### 7. Create Category
**Endpoint:** `POST /api/admin/categories`  
**Access:** Admin Only  
**Description:** Create a new book category

**Request Body:**
```json
{
  "name": "Science Fiction",
  "description": "Futuristic and speculative fiction"
}
```

**Response (201 Created):**
```json
{
  "id": 3,
  "name": "Science Fiction",
  "description": "Futuristic and speculative fiction",
  "createdAt": "2025-11-25T12:00:00.000Z"
}
```

---

### 8. Create Author
**Endpoint:** `POST /api/admin/authors`  
**Access:** Admin Only  
**Description:** Create a new author

**Request Body:**
```json
{
  "name": "F. Scott Fitzgerald",
  "bio": "American novelist and short story writer",
  "birthYear": 1896,
  "deathYear": 1940,
  "nationality": "American"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "name": "F. Scott Fitzgerald",
  "bio": "American novelist and short story writer",
  "birthYear": 1896,
  "deathYear": 1940,
  "nationality": "American",
  "createdAt": "2025-11-25T12:00:00.000Z"
}
```

---

### 9. Get All Orders (Admin View)
**Endpoint:** `GET /api/admin/orders`  
**Access:** Admin Only  
**Description:** Get all orders in the system

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "listingId": 1,
    "buyerId": 3,
    "totalAmount": 12.99,
    "status": "pending",
    "listing": {
      "id": 1,
      "condition": "like-new",
      "book": {
        "id": 1,
        "title": "The Great Gatsby"
      }
    },
    "buyer": {
      "id": 3,
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com"
    },
    "createdAt": "2025-11-25T12:00:00.000Z"
  }
]
```

---

### 10. Get All Reviews
**Endpoint:** `GET /api/admin/reviews`  
**Access:** Admin Only  
**Description:** Get all reviews in the system

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "bookId": 1,
    "userId": 2,
    "rating": 5,
    "comment": "Excellent book!",
    "book": {
      "id": 1,
      "title": "The Great Gatsby"
    },
    "user": {
      "id": 2,
      "firstName": "Jane",
      "lastName": "Smith"
    },
    "createdAt": "2025-11-20T00:00:00.000Z"
  }
]
```

---

### 11. Delete Review
**Endpoint:** `DELETE /api/admin/reviews/:id`  
**Access:** Admin Only  
**Description:** Delete a review

**Response (200 OK):**
```json
{
  "message": "Review deleted"
}
```

---

## Health Check

### Health Check
**Endpoint:** `GET /health`  
**Access:** Public  
**Description:** Check server health status

**Response (200 OK):**
```json
{
  "status": "ok",
  "message": "Server is running"
}
```

---

## Common Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid request data",
  "error": "Validation error details"
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, token required"
}
```

### 403 Forbidden
```json
{
  "message": "Access denied. Admin privileges required."
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error",
  "error": "Error details"
}
```

---

## Authentication Flow

1. **Register** or **Login** to receive a JWT token
2. Include the token in the `Authorization` header for protected routes:
   ```
   Authorization: Bearer {your_jwt_token}
   ```
3. Token expires based on `JWT_EXPIRES_IN` configuration
4. For admin routes, ensure the user has `role: "admin"`

---

## Data Models

### User
```json
{
  "id": 1,
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "role": "user", // or "admin"
  "avatar": "url",
  "preferences": {},
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Book
```json
{
  "id": 1,
  "title": "Book Title",
  "description": "Description",
  "isbn": "ISBN",
  "coverImage": "url",
  "publishedYear": 2000,
  "language": "English",
  "pageCount": 300,
  "isFeatured": true,
  "categoryId": 1,
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### MarketplaceListing
```json
{
  "id": 1,
  "bookId": 1,
  "sellerId": 1,
  "price": 12.99,
  "condition": "like-new", // "new", "like-new", "good", "fair"
  "status": "active", // "active", "sold", "pending"
  "description": "Description",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### Order
```json
{
  "id": 1,
  "listingId": 1,
  "buyerId": 1,
  "totalAmount": 12.99,
  "status": "pending", // "pending", "completed", "cancelled"
  "shippingAddress": {},
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### ReadingProgress
```json
{
  "id": 1,
  "userId": 1,
  "bookId": 1,
  "currentPage": 50,
  "totalPages": 200,
  "status": "reading", // "reading", "completed", "paused"
  "progress": 25.0,
  "lastReadAt": "timestamp",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

---

## Environment Variables

Make sure to configure the following in your `.env` file:

```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=book_reading_app
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=30d
CORS_ORIGIN=*
```

---

## Postman Collection Setup

### Setting Up Environment Variables in Postman

1. Create a new environment in Postman
2. Add the following variables:
   - `base_url`: `http://localhost:5000`
   - `auth_token`: (will be set automatically after login)
   - `admin_token`: (for admin user token)

### Auto-Setting Auth Token

After successful login, add this to the **Tests** tab in Postman:

```javascript
if (pm.response.code === 200) {
    const response = pm.response.json();
    pm.environment.set("auth_token", response.token);
}
```

### Using Auth Token

For protected routes, in the **Authorization** tab:
- Type: Bearer Token
- Token: `{{auth_token}}`

---

## Testing Guide

### 1. Setup
1. Import this documentation into Postman
2. Create environment with `base_url`
3. Start your backend server

### 2. Basic Flow
1. **Register** a new user → Save token
2. **Login** with credentials → Verify token
3. **Get current user** → Test authentication
4. Browse **books** and **featured books**
5. Add **reading progress** for a book
6. Create a **marketplace listing**
7. Create an **order** for a listing

### 3. Admin Flow
1. Login as admin user
2. Test admin stats endpoint
3. Create books, categories, and authors
4. Manage users and roles
5. View all orders and reviews

---

## Need Help?

For issues or questions:
- Check server logs for detailed error messages
- Verify JWT token is valid and not expired
- Ensure all required fields are provided in requests
- Check user role for admin endpoints
- Verify database connection is active

---

**Last Updated:** November 25, 2025  
**API Version:** 1.0.0  
**Base URL:** http://localhost:5000
