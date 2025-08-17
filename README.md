# 📝 Todo App (Node.js + Express + MongoDB)

A simple and secure **Todo Application** built with **Node.js, Express, and MongoDB (Mongoose)**.  
This app includes **user authentication (with password hashing using bcrypt)** and CRUD operations for managing todos.

---

## 🚀 Features

- User Registration & Login (with JWT authentication)
- Password hashing using **bcrypt**
- Create, Read, Update, Delete (CRUD) todos
- Secure API endpoints with token-based authentication
- MongoDB database integration
- Clean project structure with Mongoose models

---

## 📂 Project Structure

```
├── config/
│   └── db.js               # DB Connection
├── controllers/
│   └── auth.controller.js  # Auth controller
│   └── todo.controller.js  # Todo controller
├── middlewares/
│   └── auth.middleware.js  # JWT authentication middleware
├── models/
│   └── user.model.js       # User schema & password hashing
│   └── todo.model.js       # Todo schema
├── routes/
│   └── auth.routes.js      # Authentication routes (login/signup)
│   └── todo.routes.js      # Todo CRUD routes
├── utils/
│   └── constants.js        # All static constants
│   └── helper.js           # All utility helper functions
│   └── regex.js            # All validation related regexes
├── server.js               # Entry point
├── .gitignore              # Git ignored files
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/MilanVadhel/TodoApp.git
   cd TodoApp
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Setup environment variables**  
   Create a `.env` file in the root:

   ```env
   PORT=5000
   DB_URL=your_db_url
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES=1d
   ```

4. **Run the server**
   ```bash
   npm run dev
   ```
   Server will run at: `http://localhost:5000`

---

## 📌 API Endpoints

### Auth

- `POST /api/auth/register` → Register user
- `POST /api/auth/login` → Login user

### Todos (Protected)

- `POST /api/create-todo` → Create a new todo
- `GET /api/todo/todos` → Get all todos
- `GET /api/todo/:todoId` → Get a specific todo
- `PUT /api/todo/update-todo/:todoId` → Update a todo
- `DELETE /api/todo/delete-todo/:todoId` → Delete a todo

---

## 🛠️ Tech Stack

- **Node.js** + **Express** → Backend framework
- **MongoDB** + **Mongoose** → Database & ODM
- **bcrypt** → Password hashing
- **JWT** → Authentication

---

## 🧪 Future Improvements

- Add validation with Joi / Yup
- Add role-based access (Admin/User)
- Unit testing with Jest
- Deploy on Render / Vercel / AWS

---

## 📄 License

This project is licensed under the **MIT License**.
