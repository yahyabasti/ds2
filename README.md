# DS2 – Repair and Reconditioning Management API

## Project Description

This project is a RESTful Backend API developed for a company specialized in the repair and reconditioning of electronic devices.

The application allows the management of users, devices, spare parts, and repair interventions.

## Technologies Used

- **Node.js**
- **NestJS**
- **TypeScript**
- **MySQL**
- **TypeORM**
- **JWT (JSON Web Token)**
- **Bcrypt**
- **Postman**

## Project Modules

### 1. Authentication Module
- User registration.
- User login.
- Password encryption using Bcrypt.
- JWT authentication.
- Role-based access control (ADMIN and TECH).

### 2. Users Module
- User management.
- User information management.
- Access control according to user roles.

### 3. Devices Module
- Create devices.
- Retrieve devices.
- Update device information.
- Delete devices.
- Manage device status.

### 4. Spare Parts Module
- Create spare parts.
- Retrieve spare parts.
- Update spare parts.
- Delete spare parts.
- Manage spare part stock and prices.

### 5. Interventions Module
- Create repair interventions by technicians.
- Automatically assign the authenticated technician.
- Associate interventions with devices and spare parts.
- Check spare part availability.
- Automatically decrease spare part stock.
- Update device status to REPAIRING.
- Use database transactions to ensure data consistency.
- Prevent unauthorized users from creating interventions.

## Database

The application uses MySQL as its relational database and TypeORM for database management.

Main entities:
- User
- Device
- SparePart
- Intervention

The database structure is provided in `DB.sql`.

## Installation and Configuration

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd ds2/backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure the database

- Install