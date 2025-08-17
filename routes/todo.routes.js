const express = require('express')
const router = express.Router()
const { createTodo, getTodos, getTodo, updateTodo, deleteTodo } = require('../controllers/todo.controller')

// API
router.post('/create-todo', createTodo)
router.get('/todos', getTodos)
router.get('/:todoId', getTodo)
router.put('/update-todo/:todoId', updateTodo)
router.delete('/delete-todo/:todoId', deleteTodo)

module.exports = router