# PMR Interior Decorator Web Application

This is a full-stack MERN (MongoDB, Express, React, Node.js) web application for PMR Interior Decorator.

## Project Structure

- `backend/`: Node.js + Express server with MongoDB.
- `frontend/`: React application (Vite).

## Prerequisites

- Node.js installed.
- MongoDB installed and running locally (or update `.env` with cloud URI).

## Setup Instructions

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:5000`.
   
   *Note: On the first run, it will seed an admin user:*
   - Email: `admin@pmr.com`
   - Password: `adminpassword123`

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The application will run on `http://localhost:5173` (or similar).

## Features

- **Public Website**: Home, About, Services, Gallery, Testimonials, Contact.
- **Admin Dashboard**: Manage Services, Gallery, Enquiries.
- **Authentication**: Secure admin login.
- **Responsive Design**: Mobile-friendly interface.

## Tech Stack

- **Frontend**: React, Vite, React Router, Axios, Framer Motion.
- **Backend**: Node.js, Express, Mongoose, JWT, Bcrypt.
- **Database**: MongoDB.
