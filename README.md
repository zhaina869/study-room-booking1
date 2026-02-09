# Study Room Booking System
##### Project Description

The Study Room Booking System is a full-stack web application built with Node.js, Express, and MongoDB.
It allows users to view available study rooms and book them for a specific date and time range.

The project follows the MVC (Model–View–Controller) architecture and implements authentication, authorization, and role-based access control (RBAC) using JWT.

This application was developed as the Final Project for the Web Technologies course and is based on previous assignments with extended business logic and deployment readiness.

##### Features

User registration and login with JWT authentication

Role-based access control (user / admin)

Admin can create and delete study rooms

Users can book rooms for a selected date and time range

Time conflict validation (no overlapping bookings)

Each room has price, description, and image

RESTful API with clean MVC structure

Ready for production deployment

## Project Architecture (MVC)
project/
├── server.js
├── .env
│
├── models/
│   ├── User.js
│   ├── Room.js
│   └── Booking.js
│
├── controllers/
│   ├── authController.js
│   ├── roomController.js
│   └── bookingController.js
│
├── routes/
│   ├── authRoutes.js
│   ├── roomRoutes.js
│   └── bookingRoutes.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
└── public/
    └── index.html

#### Data Models
###### User

email (String, unique)

password (hashed using bcrypt)

role (user / admin)

###### Room

name (String)

capacity (Number)

pricePerHour (Number)

description (String)

image (String – image URL)

###### Booking

user (reference to User)

room (reference to Room)

date (YYYY-MM-DD)

startTime (HH:MM)

endTime (HH:MM)

#### Authentication & Authorization

Passwords are hashed using bcrypt

JWT is used to protect private routes

### Role-Based Access Control:

User: can view rooms and create bookings

Admin: can create and delete rooms

### API Endpoints
##### Authentication
Method	Endpoint	Description
POST	/auth/register	Register new user
POST	/auth/login	Login and receive JWT
##### Rooms
Method	Endpoint	Access
GET	/rooms	Public
POST	/rooms	Admin only
DELETE	/rooms/:id	Admin only
#### Bookings
Method	Endpoint	Access
GET	/bookings	Public
POST	/bookings	Authenticated users
### Booking Logic

Users book rooms by selecting a date, start time, and end time

The system checks for time conflicts

If the selected time overlaps with an existing booking, the booking is rejected

#### Installation & Setup
1. Clone the repository
git clone <repository-url>
cd project

2. Install dependencies
npm install

3. Create .env file
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key

4. Run the server
node server.js


### The application will run at:

http://localhost:3000

### Deployment

Backend is deployed using Render

Frontend is served as static files from the Express server

Environment variables are managed securely using .env

Live URLs:

Backend: (Render URL)

Frontend: (same URL or separate if deployed independently)

### Tools & Technologies

Node.js


MongoDB & Mongoose

JWT

bcrypt

HTML, JavaScript

Render (Deployment)

### Final Notes

This project demonstrates a complete full-stack application with real-world booking logic, secure authentication, and production-ready architecture.
It fulfills all requirements of the Final Project, including backend logic, frontend integration, and deployment.