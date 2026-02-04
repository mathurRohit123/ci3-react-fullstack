# Full-Stack CRUD Application: CI3 REST API + React (Vite)

A professional implementation of a decoupled architecture featuring a **CodeIgniter 3** RESTful backend and a **React 19** frontend. This project demonstrates full CRUD operations, file handling, and environment-driven configuration.

## 📂 Project Structure

- **/CodeIgniter3**: PHP Backend API leveraging a modular controller structure for REST endpoints.
- **/react**: Modern Frontend built with Vite, utilizing Axios for API communication and SWC for fast builds.
- **/Database**: Contains the SQL dump for the application environment.

## 🚀 Key Features

- **RESTful API**: Standardized JSON responses for all CRUD operations using chriskacerguis's REST Library.
- **Multipart Data Handling**: Integrated file upload and retrieval system via REST.
- **Environment Management**: Decoupled configurations using `.env` for both layers.
- **Database Portability**: Included `.sql` dump for rapid environment setup.

## 🛠️ Installation & Setup

### 1. Database Setup
- Import the `.sql` file found in the `/Database` directory into your MySQL instance (XAMPP/WAMP).
- Ensure the database name matches your `.env` configuration.

### 2. Backend (CodeIgniter 3)
- Navigate to `/CodeIgniter3`.
- Configure `application/config/database.php` (or `.env` if using phpdotenv) with your local credentials.
- Ensure the `uploads/` directory has write permissions for file operations.

### 3. Frontend (React + Vite)
- Navigate to `/react`.
- Install dependencies: `npm install`.
- Configure the `VITE_API_BASE_URL` in your `.env` file to point to your local CI3 instance.
- Start the development server: `npm run dev`.

## 📡 API Interaction
The frontend communicates with the backend via the `src/api/api.js` Axios instance. 
- **Base URL**: `http://localhost/codeigniter_tutorials/CodeIgniter3/api`
- **Headers**: `Content-Type: multipart/form-data` (for file uploads).

---
*Developed as part of the CodeIgniter Tutorial series - Focus on Decoupled Architecture.*
