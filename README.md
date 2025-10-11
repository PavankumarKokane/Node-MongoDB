# Node + MongoDB Employee Management API

This project is a **Node.js + Express + MongoDB** backend for managing **Employee CRUD operations**.  
It implements a secure **JWT authentication system** and uses MongoDB as the primary database.

## 🚀 Features

- **JWT Authentication** using `jsonwebtoken`
- **Token endpoint** (`/token`) for generating 5-minute access tokens
- **Employee CRUD APIs** (Create, Read, Update, Delete)
- **MongoDB** integration using Mongoose
- **Environment variable-based configuration**
- **Modular architecture** (Controller, Router, Model, Config)
- **Express.js middleware** for request handling and authentication

## 🛠️ Tech Stack

- **Backend**: Node.js + Express  
- **Database**: MongoDB  
- **ODM**: Mongoose  
- **Auth**: JSON Web Token (JWT)  
- **Environment Management**: dotenv  
- **Language**: TypeScript  

## 📂 Project Structure

```
├── src/
│   ├── config/            # MongoDB connection and environment setup
│   ├── controller/        # Contains all controller logic
│   ├── interface/         # TypeScript interfaces for models and requests
│   ├── middleware/        # Middleware (e.g., JWT authentication)
│   ├── model/             # Mongoose models and schemas
│   ├── routes/            # Express route definitions
│   ├── app.ts             # Express app configuration (middleware, routers)
│   └── index.ts           # Entry point – starts the server
│
├── .gitignore             # Ignored files and folders
├── env.txt                # Environment variable template
├── package-lock.json      # Dependency lock file
├── package.json           # Dependencies and npm scripts
├── tsconfig.json          # TypeScript configuration
└── vercel.json            # Deployment configuration for Vercel
```

## ⚙️ Environment Variables

Create a `.env` file in the project root and include the following:

```env
PRIVATE_KEY=your_secret_key
PORT=3000
MONODB_URL=your_mongodb_connection_string
USER_EMAIL=your_login_email
USER_PASSWORD=your_login_password
```

## 📦 Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/PavankumarKokane/Node-MongoDB.git
   ```
2. Navigate to the folder:
   ```bash
   cd Node-MongoDB
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create your `.env` file as shown above.
5. Start the development server:
   ```bash
   npm run dev
   ```

## 🔑 Authentication Flow

Before accessing the employee endpoints, you **must generate a token**.

### 1️⃣ Generate Token

**Endpoint:**
```
POST /token
```

**Request Body:**
```json
{
  "email": "your_login_email",
  "password": "your_login_password"
}
```

**Response:**
```json
{
  "token": "<JWT_TOKEN>",
  "expiresIn": "5m"
}
```

> The token is valid for **5 minutes**. After expiry, generate a new one.

### 2️⃣ Use Token in Other Requests

Add the token in your **Authorization header** for all Employee routes:

```
Authorization: Bearer <JWT_TOKEN>
```

---

## 👩‍💼 Employee CRUD Endpoints

| Method | Endpoint              | Description             | Auth Required |
|--------|-----------------------|-------------------------|---------------|
| POST   | `/employee/insert`    | Add one or multiple employees | ✅ |
| GET    | `/employee`           | Fetch all employees     | ✅ |
| PUT    | `/employee/update/:id`| Update an employee by ID | ✅ |
| DELETE | `/employee/delete/:id`| Delete an employee by ID | ✅ |

### Example Employee Object:
```json
{
  "_id": 101,
  "firstName": "Pavankumar",
  "lastName": "Kokane",
  "email": "pavan.kokane@example.com",
  "position": "Software Engineer",
  "department": "IT",
  "dateOfJoining": "2022-04-15",
  "salary": 95000,
  "isActive": true
}

```

---

## 🧠 Controller Example

```ts
export const insertEmployee = async (req: Request, res: Response) => {
  const data = req.body;
  if (data.length > 0) {
    const result = await EmployeeModel.insertMany(data);
    res.status(201).json({ message: "Employees Added", response: result });
  } else {
    const result = await EmployeeModel.insertOne(data);
    res.status(201).json({ message: "Employee Added", response: result });
  }
};
```
## 🪪 License

This project is open-source and available under the **MIT License**.
