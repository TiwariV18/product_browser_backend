# Product Browser Backend

## Overview

This project is a backend service for browsing a large product catalog (~200,000 products). It supports:

* Fast product browsing
* Category-based filtering
* Cursor-based pagination
* Stable pagination while data changes
* PostgreSQL database
* Express.js REST API

The system is designed to efficiently handle large datasets while ensuring users do not see duplicate products or miss products when new products are added or updated during browsing.

---

## Tech Stack

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL (Neon)

### Hosting

* Render (Backend)
* Neon (Database)

---

## Features

### Product Listing

Retrieve products ordered by newest updates first.

### Category Filtering

Filter products by category.

Example:

GET /products?category=Books

### Cursor Pagination

Efficient pagination using a cursor based on:

(updated_at, id)

This avoids the performance and consistency issues associated with offset-based pagination.

### Health Check Endpoint

GET /products/health

Returns:

{
"status": "healthy"
}

---

## API Endpoints

### Get Products

GET /products

Query Parameters:

| Parameter       | Description                                        |
| --------------- | -------------------------------------------------- |
| limit           | Number of products to return (default 20, max 100) |
| category        | Filter by category                                 |
| cursorUpdatedAt | Cursor timestamp                                   |
| cursorId        | Cursor product ID                                  |

Example:

GET /products?category=Books&limit=20

Response:

{
"products": [...],
"nextCursor": {
"updatedAt": "2026-07-23T04:09:54.805Z",
"id": 10223
}
}

---

## Database Schema

products

| Column     | Type                  |
| ---------- | --------------------- |
| id         | BIGSERIAL PRIMARY KEY |
| name       | TEXT                  |
| category   | TEXT                  |
| price      | NUMERIC(10,2)         |
| created_at | TIMESTAMP             |
| updated_at | TIMESTAMP             |

---

## Indexing Strategy

To support fast filtering and pagination, the following indexes are used:

CREATE INDEX idx_products_cursor
ON products(updated_at DESC, id DESC);

CREATE INDEX idx_products_category_cursor
ON products(category, updated_at DESC, id DESC);

These indexes align with the query pattern used by the API.

---

## Why Cursor Pagination?

A common approach is offset pagination:

SELECT * FROM products
ORDER BY updated_at DESC
LIMIT 20 OFFSET 10000;

This approach has two major problems:

1. Performance degrades as OFFSET increases.
2. Users may see duplicate or missing products if products are inserted or updated while browsing.

Instead, this project uses keyset (cursor) pagination:

WHERE (updated_at, id) < (cursorUpdatedAt, cursorId)

Benefits:

* Faster for large datasets
* Stable pagination
* No duplicate records during traversal
* No skipped records during traversal

---

## Data Generation Strategy

A seed script generates 200,000 products.

Each product contains:

* name
* category
* price
* created_at
* updated_at

To improve insertion performance, products are inserted in batches of 5000 rows rather than inserting one row at a time.

This significantly reduces database round trips and improves seeding speed.

---

## Running Locally

Install dependencies:

npm install

Create a .env file:

DATABASE_URL=your_database_url
PORT=5000

Run development server:

npm run dev

Seed database:

npm run seed

---

## Future Improvements

Given additional time, I would add:

* Product search
* Price range filtering
* Automated testing
* Docker support
* Redis caching
* API documentation using Swagger/OpenAPI
* Simple frontend for browsing products

---

## AI Usage

AI tools were used to discuss pagination approaches, review implementation ideas, and accelerate boilerplate development.

The database design, pagination strategy, indexing decisions, testing, and final implementation were verified and understood before submission.
