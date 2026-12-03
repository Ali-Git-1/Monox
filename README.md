
# 🛍️ Monox — Full-Stack E-Commerce

A modern men's clothing e-commerce platform built with Vue 3, TypeScript, Node.js, Express.js, and MongoDB.

Monox is a full-stack web application developed as a portfolio project, featuring a modern shopping experience, RESTful APIs, database integration, and OTP-based authentication.

## ✨ Features

### 🛒 Frontend
- Responsive and modern user interface
- Product listing and product details
- Product search, filtering, and sorting
- Product categories
- Shopping cart
- Favorites / Wishlist
- User account interface
- Login and signup interface
- State management with Pinia
- Client-side routing with Vue Router

### ⚙️ Backend
- RESTful API with Node.js and Express.js
- MongoDB database integration
- Product data management with Mongoose
- OTP-based authentication
- JWT-based authentication
- Password hashing with bcrypt
- Request validation with Zod
- Security middleware and rate limiting

### 🔐 Authentication
Monox includes an OTP-based authentication flow.

The current project supports a demo authentication mode. Real SMS delivery provider integration is not configured yet.

## 🛠️ Tech Stack

### Frontend
- Vue.js 3
- TypeScript
- JavaScript
- Vue Router
- Pinia
- Bootstrap 5
- Vite

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Zod
- Helmet
- Express Rate Limit

### Tools
- Git
- GitHub
- npm

## 📁 Project Structure

```text
Monox/
├── client/          # Vue.js frontend
├── server/          # Node.js backend
└── .github/
    └── workflows/  # GitHub Actions
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB database

### 1. Clone the repository

```bash
git clone https://github.com/Ali-Git-1/Monox.git
cd Monox
```

### 2. Setup the Frontend

```bash
cd client
npm install
npm run dev
```

### 3. Setup the Backend

Open another terminal:

```bash
cd server
npm install
npm run dev
```

Configure the required environment variables in the server's `.env` file before running the backend.

## 🎯 Project Goals

Monox was developed to demonstrate practical full-stack development skills, including:

- Building responsive frontend applications
- Developing backend services and REST APIs
- Integrating MongoDB with Mongoose
- Implementing authentication workflows
- Organizing a full-stack project structure

## 👨‍💻 Developer

**Ali Arabpour**

Full-Stack Web Developer

- GitHub: [Ali-Git-1](https://github.com/Ali-Git-1)
- Portfolio: [Personal Website](https://ali-git-1.github.io/Personal-website/)

---

<p align="center">
  Built with ❤️ by Ali Arabpour
</p>
