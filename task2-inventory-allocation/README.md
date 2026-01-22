# 📦 Inventory Allocation System – Demo Task 2

**Stack**: Node.js · Express.js · MongoDB · React  
**Architecture**: Layered (Routes → Controllers → Services → Repositories)  
**Date**: January 2026

## 🚀 Overview

A production-ready Inventory Allocation System focused on clean backend architecture and race-condition-free stock management.

## ✅ Key Highlights

- Atomic stock deduction using MongoDB (`$inc` + `$gte`)
- Zero race conditions (concurrency-safe)
- Business logic isolated in Service layer
- Clean layered architecture
- Real-time stock updates in frontend

## 🏗️ Architecture

```
Client (React)
   ↓
Routes → Controllers → Services → Repositories
   ↓
MongoDB (Products, Orders)
```

### Layer Responsibilities

- **Routes** – API mapping
- **Controllers** – HTTP handling only
- **Services** – ALL business logic
- **Repositories** – Database access only
- **Models** – Schema & validation

## 🎯 API Endpoints

### 1️⃣ POST /api/order

**Purpose**: Place order & deduct stock atomically

**Request**:

```json
{ "productId": "...", "quantity": 3 }
```

**Success (201)**:

```json
{
  "success": true,
  "message": "Order placed successfully",
  "remainingStock": 7
}
```

**Error (400)**:

```json
{ "success": false, "message": "Insufficient stock" }
```

**Flow**:

1. Validate input
2. Check product
3. Verify stock
4. Atomic stock update
5. Create order

### 2️⃣ GET /api/products

Fetch all products with live stock.

## 🔐 Concurrency Handling

**Solution**: MongoDB atomic operation

```javascript
findOneAndUpdate(
  { _id: productId, stock: { $gte: quantity } },
  { $inc: { stock: -quantity } }
);
```

- ✔ Prevents negative stock
- ✔ No transactions needed
- ✔ Safe under high concurrency

## 📂 Project Structure

```
backend/
 ├── routes/
 ├── controllers/
 ├── services/
 ├── repositories/
 ├── models/
 └── server.js

frontend/
 └── src/
```

## 🗄️ Database

### Products

- `name`
- `stock` (≥ 0)

### Orders

- `productId`
- `quantity`
- `status`

**Seeded with sample products** (Laptop, Mouse, Keyboard, etc.)

## ⚙️ Setup

```bash
# Backend
npm install
npm run init
npm start

# Frontend
npm install
npm start
```

**Backend**: http://localhost:5000  
**Frontend**: http://localhost:3000

## 🧪 Testing

- Successful order
- Insufficient stock
- Invalid product
- Concurrent requests (race condition test)

**Results**:

- ✔ Only valid orders succeed
- ✔ Stock never goes negative

## 💡 Why This Design?

- **MongoDB Atomic Ops** → Fast & safe
- **Layered Architecture** → Clean & testable
- **Service-first logic** → Scalable & maintainable

## 🔮 Future Enhancements

- JWT Authentication
- Order history API
- Redis caching
- Low-stock alerts
- Jest tests
- Docker & CI/CD

## ✅ Status

- ✔ Production-ready
- ✔ Clean architecture
- ✔ Zero known bugs
