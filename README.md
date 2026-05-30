# Pet Adoption System

A full-stack web application for pet adoption management, built with Spring Boot, React, and MongoDB.

## Features

- **User Authentication**: Secure signup and login functionality
- **Pet Management**: Browse, search, and filter available pets
- **Adoption Requests**: Submit and track pet adoption applications
- **Donation System**: Make monetary contributions to support the organization
- **Then and Now**: View transformation stories of rescued pets

## Tech Stack

### Backend
- Java 11+
- Spring Boot 2.7.x
- Spring Security with JWT
- MongoDB
- Maven

### Frontend
- React 18
- React Router 6
- Bootstrap 5
- Axios

## Prerequisites

- Java 11 or higher
- Node.js 14 or higher
- npm 6 or higher
- MongoDB 4.4 or higher

## Setup Instructions

### MongoDB Setup

1. Install MongoDB from [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Start MongoDB service
3. Create a database named `pet_adoption_db`

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd pet-adoption-system/backend
   ```

2. Build the project using Maven:
   ```
   mvn clean install
   ```

3. Run the Spring Boot application:
   ```
   mvn spring-boot:run
   ```

The backend server will start on http://localhost:8080

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd pet-adoption-system/frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

The frontend application will start on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Authenticate and get JWT token

### Pets
- `GET /api/pets` - Get all pets
- `GET /api/pets/{id}` - Get pet by ID
- `GET /api/pets/status/{status}` - Get pets by status
- `GET /api/pets/type/{type}` - Get pets by type
- `POST /api/pets` - Create a new pet
- `PUT /api/pets/{id}` - Update a pet
- `DELETE /api/pets/{id}` - Delete a pet

### Adoption Requests
- `POST /api/adoption-requests` - Submit an adoption request
- `GET /api/adoption-requests/user/{userId}` - Get requests by user
- `GET /api/adoption-requests/pet/{petId}` - Get requests for a pet

### Donations
- `POST /api/donations` - Make a donation
- `GET /api/donations` - Get all donations
- `GET /api/donations/user/{userId}` - Get donations by user
- `GET /api/donations/status/{status}` - Get donations by status

## Project Structure

```
pet-adoption-system/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/
│   │   │   │       └── petadoption/
│   │   │   │           ├── controller/
│   │   │   │           ├── model/
│   │   │   │           ├── repository/
│   │   │   │           ├── security/
│   │   │   │           └── PetAdoptionSystemApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   └── pom.xml
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.js
│   │   ├── index.js
│   │   └── ...
│   ├── package.json
│   └── ...
└── README.md
```

## Future Enhancements

- Admin dashboard for managing pets, adoption requests, and donations
- Email notifications for adoption status updates
- Integration with payment gateways for real-time donation processing
- Mobile app version
- Social media sharing functionality

## License

This project is licensed under the MIT License.