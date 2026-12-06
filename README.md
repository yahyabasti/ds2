# DS2 – Repair and Reconditioning Management API

## 1. Project Description

This project is a RESTful Backend API developed as part of the DS2 Mini-Project.

It is designed for a company specialized in the repair and reconditioning of electronic devices.

The application provides functionalities for managing users, devices, spare parts, and repair interventions through a secure REST API.

## 2. Technologies Used

- Node.js
- NestJS
- TypeScript
- MySQL
- TypeORM
- JWT (JSON Web Token)
- Bcrypt
- Postman

## 3. Project Structure

```text
ds2/
│
├── backend/
│   ├── src/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── devices/
│   │   ├── parts/
│   │   └── interventions/
│   │
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── postmantest_capture/
│
├── DB.sql
├── README.md
└── .gitignore
```

## 4. Main Modules

### Authentication Module
- User registration.
- User login.
- Password encryption using Bcrypt.
- JWT authentication.
- Role-based access control.

### Users Module
- User management.
- User information management.
- Role management (ADMIN and TECH).

### Devices Module
- Create devices.
- Retrieve devices.
- Update device information.
- Delete devices.
- Manage device status.

### Spare Parts Module
- Create spare parts.
- Retrieve spare parts.
- Update spare parts.
- Delete spare parts.
- Manage spare part stock and prices.

### Interventions Module
- Create repair interventions.
- Automatically assign the authenticated technician.
- Associate interventions with devices and spare parts.
- Check spare part availability.
- Automatically decrease spare part stock.
- Update device status to REPAIRING.
- Use database transactions to ensure data consistency.
- Prevent unauthorized users from creating interventions.

## 5. Database

The project uses MySQL as its relational database.

Main entities:
- User
- Device
- SparePart
- Intervention

The database structure and initial SQL script are provided in `DB.sql`.

## 6. Installation and Configuration

### Step 1: Clone the repository

```bash
git clone https://github.com/yahyabasti/ds2.git
cd ds2/backend
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Configure the environment

Create a `.env` file using `.env.example` as a reference.

Configure the MySQL connection and the required environment variables.

Do not share or commit your `.env` file.

### Step 4: Configure the database

- Start the MySQL server.
- Create the project database.
- Import the `DB.sql` file located in the root directory.
- Make sure the database configuration matches the `.env` file.

### Step 5: Run the application

Development mode:

```bash
npm run start:dev
```

## 7. API Testing

The REST API endpoints were tested using Postman.

The tests cover:

- Authentication and JWT validation.
- Role-based authorization.
- Device management.
- Spare part management.
- Intervention creation.
- Automatic technician assignment.
- Spare part stock management.
- Insufficient stock handling.
- Device status updates.
- Transaction rollback.

### Intervention Test Results

| Test | Expected Result | Status |
|---|---|---|
| TECH creates an intervention | Successful creation | PASS |
| ADMIN attempts to create an intervention | 403 Forbidden | PASS |
| TECH requests more spare parts than available | 400 Bad Request | PASS |
| Stock after successful intervention | Decreased from 10 to 9 | PASS |
| Stock after failed intervention | Remains 9 | PASS |
| Device status after intervention | REPAIRING | PASS |

### Postman Screenshots

Screenshots of the API tests and their responses are available in:

[`postmantest_capture/`](./postmantest_capture/)

## 8. Project Team

| Name | Email |
|---|---|
| Yahya Basti | yahyabasti65@gmail.com |
| Chayma Hosni | chayma.hosni009@gmail.com |

## 9. License

This project was developed as part of an academic mini-project (DS2).