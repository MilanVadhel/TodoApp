const { HTTP_CODES, ERROR_MESSAGES, SUCCESS_MESSAGES } = require('../utils/constants')
const Todo = require('../models/todo.model')
const mongoose = require('mongoose')

const createTodo = async (req, res) => {
    if (!req.body) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.BAD_REQUEST
        })
    }
    const { title, description } = req.body
    if (!title) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.TITLE_IS_REQUIRED
        })
    }
    const newTodo = {
        title,
        user: req.user._id
    }
    if (description) newTodo.description = description
    try {
        const todo = await Todo.create(newTodo)
        if (!todo) {
            return res.status(HTTP_CODES.INTERNAL_SERVER_ERROR).json({
                code: HTTP_CODES.INTERNAL_SERVER_ERROR,
                message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR
            })
        }
        res.status(HTTP_CODES.SUCCESS).json({
            code: HTTP_CODES.SUCCESS,
            message: SUCCESS_MESSAGES.TODO_CREATION_SUCCESS
        })
    } catch (error) {
        res.status(HTTP_CODES.INTERNAL_SERVER_ERROR).json({
            code: HTTP_CODES.INTERNAL_SERVER_ERROR,
            message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR
        })
    }
}

const getTodos = async (req, res) => {
    // Get the user id from the middlware attachment (From token)
    if (!req.user._id) {
        return res.status(HTTP_CODES.NOT_FOUND).json({
            code: HTTP_CODES.NOT_FOUND,
            message: ERROR_MESSAGES.USER_NOT_EXISTS
        })
    }
    try {
        const todos = await Todo.find({
            user: req.user._id
        })
        res.status(HTTP_CODES.SUCCESS).json({
            code: HTTP_CODES.SUCCESS,
            data: todos
        })
    } catch (error) {
        res.status(HTTP_CODES.INTERNAL_SERVER_ERROR).json({
            code: HTTP_CODES.INTERNAL_SERVER_ERROR,
            message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR
        })
    }
}

const getTodo = async (req, res) => {
    // Get todoId from Route params
    if (!req.params.todoId) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.BAD_REQUEST
        })
    }
    if (!mongoose.Types.ObjectId.isValid(req.params.todoId)) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.INVALID_ID
        });
    }
    try {
        const todo = await Todo.findById(req.params.todoId)
        if (!todo) {
            return res.status(HTTP_CODES.NOT_FOUND).json({
                code: HTTP_CODES.NOT_FOUND,
                message: ERROR_MESSAGES.TODO_NOT_FOUND
            })
        }
        res.status(HTTP_CODES.SUCCESS).json({
            code: HTTP_CODES.SUCCESS,
            data: todo
        })
    } catch (error) {
        res.status(HTTP_CODES.INTERNAL_SERVER_ERROR).json({
            code: HTTP_CODES.INTERNAL_SERVER_ERROR,
            message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR
        })
    }
}

const updateTodo = async (req, res) => {
    if (!req.params.todoId) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.BAD_REQUEST
        })
    }
    if (!mongoose.Types.ObjectId.isValid(req.params.todoId)) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.INVALID_ID
        });
    }
    if (!req.body) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.BAD_REQUEST
        })
    }
    const { title, description, completed } = req.body
    const updateTodo = {}
    if (title) updateTodo.title = title
    if (description) updateTodo.description = description
    if (completed !== undefined) updateTodo.completed = completed
    try {
        const updatedTodo = await Todo.findByIdAndUpdate(
            req.params.todoId,
            updateTodo,
            {
                new: true // Return newly updated todo
            })
        if (!updatedTodo) {
            return res.status(HTTP_CODES.NOT_FOUND).json({
                code: HTTP_CODES.NOT_FOUND,
                message: ERROR_MESSAGES.TODO_NOT_FOUND,
            })
        }
        res.status(HTTP_CODES.SUCCESS).json({
            code: HTTP_CODES.SUCCESS,
            message: SUCCESS_MESSAGES.TODO_UPDATION_SUCCESS,
            data: updatedTodo
        })
    } catch (error) {
        res.status(HTTP_CODES.INTERNAL_SERVER_ERROR).json({
            code: HTTP_CODES.INTERNAL_SERVER_ERROR,
            message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR
        })
    }
}

const deleteTodo = async (req, res) => {
    if (!req.params.todoId) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.BAD_REQUEST
        })
    }
    // Validate to check valid todo id with object id rules
    if (!mongoose.Types.ObjectId.isValid(req.params.todoId)) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.INVALID_ID
        });
    }
    try {
        const deletedTodo = await Todo.findByIdAndDelete(req.params.todoId)
        if (!deletedTodo) {
            return res.status(HTTP_CODES.NOT_FOUND).json({
                code: HTTP_CODES.NOT_FOUND,
                message: ERROR_MESSAGES.TODO_NOT_FOUND
            })
        }
        res.status(HTTP_CODES.SUCCESS).json({
            code: HTTP_CODES.SUCCESS,
            message: SUCCESS_MESSAGES.TODO_DELETION_SUCCESS
        })
    } catch (error) {
        res.status(HTTP_CODES.INTERNAL_SERVER_ERROR).json({
            code: HTTP_CODES.INTERNAL_SERVER_ERROR,
            message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR
        })
    }
}

module.exports = {
    createTodo,
    getTodos,
    getTodo,
    updateTodo,
    deleteTodo
}