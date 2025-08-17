// Loads env into process.env
require('dotenv').config()
const express = require('express')
const authRoutes = require('./routes/auth.routes')
const todoRoutes = require('./routes/todo.routes')
const authMiddleware = require('./middlewares/auth.middleware')
const connectDB = require('./config/db')

// App instance.
const app = express()

// Connect DB
connectDB()

// Middleware to parce request body to json to avoid get undefined.
app.use(express.json())

// Router
app.use('/api/auth', authRoutes)

// Auth middleware to validate user before access any resource
app.use('/api/todo', authMiddleware, todoRoutes)

// Health check route
app.get('/', (_, res) => {
    res.send('API is working 🚀')
})

const PORT = process.env.PORT || 8000;

// Server Start
app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)
})

