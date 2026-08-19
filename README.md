# CodeAlpha E-Commerce Store

A full-stack e-commerce web application developed as part of the **CodeAlpha Full Stack Development Internship**.

The application provides a simple online shopping experience with product browsing, user authentication, shopping cart functionality, order processing, and order history.

## Features

### Product Management

* View available products
* Product name, description, category, price, stock and image
* Products stored in MongoDB
* REST API for retrieving and managing products

### User Authentication

* User registration
* User login
* Password hashing using bcrypt
* JWT-based authentication
* Protected order APIs

### Shopping Cart

* Add products to cart
* Remove products from cart
* Increase product quantity
* View cart total
* Cart data persists using browser local storage

### Order Processing

* Checkout functionality
* Authenticated users can place orders
* Orders are stored in MongoDB
* Order status is maintained
* Users can view their previous orders

### Order History

* My Orders section
* Order ID
* Order date
* Purchased products
* Quantity
* Total amount
* Order status

## Technology Stack

### Frontend

* HTML5
* CSS3
* JavaScript
* Local Storage
* Fetch API

### Backend

* Node.js
* Express.js
* REST APIs
* JWT
* bcryptjs

### Database

* MongoDB Atlas
* Mongoose

### Development Tools

* Visual Studio Code
* Git
* GitHub
* PowerShell

## Project Structure

```text
CodeAlpha_Ecommerce/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── orderController.js
│   │   └── productController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   └── Order.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   │
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
├── package.json
└── package-lock.json
```

## Application Flow

```text
User
 │
 ▼
Frontend
 │
 ├── Browse Products
 │
 ├── Register / Login
 │        │
 │        ▼
 │      JWT Token
 │
 ├── Add Products to Cart
 │
 └── Checkout
          │
          ▼
     Express REST API
          │
          ▼
      JWT Validation
          │
          ▼
       MongoDB Atlas
          │
          ▼
       Order Created
```

## API Endpoints

### Products

| Method | Endpoint            | Description      |
| ------ | ------------------- | ---------------- |
| GET    | `/api/products`     | Get all products |
| GET    | `/api/products/:id` | Get a product    |
| POST   | `/api/products`     | Create a product |
| DELETE | `/api/products/:id` | Delete a product |

### Authentication

| Method | Endpoint             | Description           |
| ------ | -------------------- | --------------------- |
| POST   | `/api/auth/register` | Register a user       |
| POST   | `/api/auth/login`    | Login and receive JWT |

### Orders

| Method | Endpoint                | Description                   |
| ------ | ----------------------- | ----------------------------- |
| POST   | `/api/orders`           | Create an authenticated order |
| GET    | `/api/orders/my-orders` | Get logged-in user's orders   |

## Security

* Passwords are hashed using bcrypt.
* JWT is used for authentication.
* Protected order routes require a valid Bearer token.
* MongoDB credentials are stored in `.env`.
* `.env` and `node_modules` are excluded from Git using `.gitignore`.

## Running the Project

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd CodeAlpha_Ecommerce
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create:

```text
backend/.env
```

Add your own MongoDB Atlas credentials:

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
```

### 4. Start the backend

```bash
cd backend
node server.js
```

The application runs at:

```text
http://localhost:5000
```

## Testing

The following functionality was tested during development:

* Product retrieval from MongoDB
* Product display on the frontend
* Add/remove cart functionality
* Cart persistence
* User registration
* User login
* JWT authentication
* Checkout
* Order creation
* Order storage
* My Orders / order history

## Internship Task

This project was developed as **CodeAlpha Full Stack Development — Task 1: Simple E-commerce Store**.

The project implements the major requirements specified for the task, including product listings, shopping cart, authentication, order processing, and database integration.

## Author

**Janvi**

Developed for the CodeAlpha Full Stack Development Internship.
