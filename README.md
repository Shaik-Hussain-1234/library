# 📚 Library Management System - Run Guide

This project consists of two separate parts that must be run in **two different terminals**.

## � STOP! Read this first
- **Backend**: Uses Java/Maven (DO NOT use `npm` here)
- **Frontend**: Uses React/Node.js (DO use `npm` here)

---

## 🚀 How to Launch the Application

### 🟢 Part 1: Start the Backend (Java)
1. Open a terminal and go to the `backend` folder:
   ```bash
   cd c:\Users\SHAIK HUSSAIN\Desktop\library\backend
   ```
2. Run the backend script:
   ```bash
   .\run_backend.bat
   ```
   *Wait until you see "Started LibraryApplication"!*

### 🔵 Part 2: Start the Frontend (React)
1. Open a **SECOND** terminal and go to the `frontend` folder:
   ```bash
   cd c:\Users\SHAIK HUSSAIN\Desktop\library\frontend
   ```
2. Run the frontend script:
   ```bash
   .\run_frontend.bat
   ```
   *This will open the application in your browser at `http://localhost:5173`.*

---

## 🛠️ Troubleshooting
- **Backend Error**: If you see "Port 8080 already in use", you need to close whatever is using that port or restart your computer.
- **Frontend Error**: Ensure you have run `npm install` (though my script does this for you).
