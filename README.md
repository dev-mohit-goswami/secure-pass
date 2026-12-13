# SecurePass – Password Strength Analyzer

A secure web application to analyze, generate, and manage password strength.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Backend:** Java, Spring Boot
- **Database:** MySQL 8+
- **Authentication:** Spring Security, JWT, BCrypt

## Features

- Password strength analysis
- Secure password generator
- Password security tips
- User registration and login
- User profile and dashboard
- Password analysis history
- Contact form
- Password breach checking

## Project Structure

```text
password-strength-analyzer/
├── backend/
│   ├── src/
│   └── pom.xml
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Database Setup

The project uses MySQL.

Create the database:

```sql
CREATE DATABASE password_analyzer;
```

Configure your database credentials using environment variables.

## Run Backend

Requirements: Java 17+ and Maven.

```bash
cd backend
mvn spring-boot:run
```

Backend runs at:

`http://localhost:8080`

## Run Frontend

Requirements: Node.js 18+.

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## Security and Privacy

- Password analysis is performed in the browser.
- Passwords are not stored in the application database.
- User passwords are hashed using BCrypt.
- JWT is used for authentication.
- Database credentials and secret keys should be configured through environment variables.

## Author

**Mohit Goswami**

Bachelor of Computer Applications  
Sigma University, 2026–27

## License

This project is developed for academic purposes.