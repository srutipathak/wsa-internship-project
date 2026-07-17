# 🍔 Food Order Project

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?logo=mongodb)
![Redux](https://img.shields.io/badge/Redux-Toolkit-purple?logo=redux)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-yellow)

A full-stack Food Ordering web application built using the MERN stack. The platform enables users to browse restaurants, explore menus, add items to the cart, securely place orders, and manage their profiles through an intuitive and responsive interface.

---

## Features

- User Authentication (Register/Login)
- JWT Authentication & Authorization
- Browse Restaurants
- View Menus & Food Items
- Search Functionality
- Shopping Cart
- Place Orders
- Order History
- Profile Management
- Password Reset via Email
- Stripe Payment Integration
- AI-based Features
- Responsive Design
- Redux Toolkit State Management
- RESTful API Architecture

---

## Tech Stack

### Frontend
- React.js
- Vite
- Redux Toolkit
- React Router
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcrypt
- Cloudinary
- Stripe
- Nodemailer

---

## Project Structure

```
Food_Order_Project/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── Backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/
│   ├── services/
│   ├── utils/
│   └── package.json
│
├── Database/
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/srutipathak/Food-Order-Project.git
cd Food-Order-Project
```

### Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend/config` folder and add your environment variables.

Run the backend:

```bash
npm start
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Configure the following variables in your `.env` file:

```
PORT=
MONGO_URI=
JWT_SECRET=
JWT_EXPIRE=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

SMTP_HOST=
SMTP_PORT=
SMTP_EMAIL=
SMTP_PASSWORD=

STRIPE_SECRET_KEY=

GEMINI_API_KEY=
```

---

## API Features

- Authentication APIs
- Restaurant APIs
- Menu APIs
- Food Item APIs
- Cart APIs
- Order APIs
- Payment APIs
- AI APIs

---

## Highlights

- Full MERN Stack Application
- Secure Authentication
- REST API Architecture
- Responsive UI
- Redux Toolkit
- Stripe Payment Gateway
- Cloudinary Image Storage
- Email Notifications
- AI Integration
- Clean Project Structure

---

## Future Improvements

- Admin Dashboard
- Live Order Tracking
- Ratings & Reviews
- Wishlist
- Coupons & Discounts
- Push Notifications
- Docker Deployment
- CI/CD Pipeline

---

## Author

**Sruti Pathak**

- GitHub: https://github.com/srutipathak
- LinkedIn: https://www.linkedin.com/in/pathaksruti2005/

---

## License

This project is licensed under the MIT License.

---

⭐ If you found this project useful, consider giving it a star!
