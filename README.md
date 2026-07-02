# Aurora Backend API

RESTful backend API for Aurora Health Companion built with Node.js, Express.js, MongoDB, and Mongoose.

## Features

- User registration
- User login
- Password hashing with bcrypt
- MongoDB data storage
- Health profile save/update
- Hydration, sleep, mood, habits, and nutrition data persistence
- REST API integration for React Native Expo app

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- CORS
- dotenv
- Render

## Live API

https://aurora-backend-7bwl.onrender.com

## API Endpoints

```txt
GET  /
POST /api/auth/register
POST /api/auth/login
POST /api/user/save
GET  /api/user/:name

Installation
git clone https://github.com/rachan-98/aurora-backend.git
cd aurora-backend
npm install
npm start