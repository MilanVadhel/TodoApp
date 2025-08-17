const User = require('../models/user.model')
const { HTTP_CODES, ERROR_MESSAGES } = require('../utils/constants')
const { isValidEmail } = require('../utils/helper')
const jwt = require('jsonwebtoken')

const registerUser = async (req, res) => {
    if (!req.body) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.BAD_REQUEST
        })
    }
    const { firstName, lastName, email, password } = req.body
    if (!email || !password) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.EMAIL_OR_PASSWORD_IS_REQUIRED
        })
    }
    if (!isValidEmail(email)) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.INVALID_EMAIL
        })
    }
    const newUser = {}
    if (firstName) newUser.firstName = firstName
    if (lastName) newUser.lastName = lastName
    newUser.email = email.toLowerCase()
    newUser.password = password
    try {
        const isUserExist = await User.findOne({
            email: email.toLowerCase()
        })
        if (isUserExist) {
            return res.status(HTTP_CODES.BAD_REQUEST).json({
                code: HTTP_CODES.RECORD_EXIST,
                message: ERROR_MESSAGES.USER_IS_ALREADY_EXISTS
            })
        }
        const user = await User.create(newUser)
        if (!user) {
            return res.status(HTTP_CODES.INTERNAL_SERVER_ERROR).json({
                code: HTTP_CODES.INTERNAL_SERVER_ERROR,
                message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR
            })
        }

        // Bind the id and email to token 
        const token = jwt.sign({
            _id: user._id,
            email: user.email.toLowerCase()
        }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES || '1d',
        })
        res.status(HTTP_CODES.CREATED).json({
            code: HTTP_CODES.CREATED,
            data: user,
            token
        })
    } catch (error) {
        res.status(HTTP_CODES.INTERNAL_SERVER_ERROR).json({
            code: HTTP_CODES.INTERNAL_SERVER_ERROR,
            message: 'Internal server error'
        })
    }
}

const loginUser = async (req, res) => {
    if (!req.body) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.BAD_REQUEST
        })
    }
    const { email, password } = req.body
    if (!email || !password) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.EMAIL_OR_PASSWORD_IS_REQUIRED
        })
    }
    if (!isValidEmail(email)) {
        return res.status(HTTP_CODES.BAD_REQUEST).json({
            code: HTTP_CODES.BAD_REQUEST,
            message: ERROR_MESSAGES.INVALID_EMAIL
        })
    }
    try {
        const user = await User.findOne({
            email
        })
        if (!user) {
            return res.status(HTTP_CODES.NOT_FOUND).json({
                code: HTTP_CODES.NOT_FOUND,
                message: ERROR_MESSAGES.USER_NOT_EXISTS
            })
        }

        // Compare plain text password with hashed password
        const isPasswordMatched = await user.comparePassword(password)
        if (email !== user.email || !isPasswordMatched) {
            return res.status(HTTP_CODES.UNAUTHORIZED).json({
                code: HTTP_CODES.UNAUTHORIZED,
                message: ERROR_MESSAGES.INCORRECT_EMAIL_OR_PASSWORD
            })
        }

        // Bind the id and email to token 
        const token = jwt.sign({
            _id: user._id,
            email: user.email
        }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES || '1d',
        })

        res.status(HTTP_CODES.SUCCESS).json({
            code: HTTP_CODES.SUCCESS,
            data: user,
            token
        })
    } catch (error) {
        res.status(HTTP_CODES.INTERNAL_SERVER_ERROR).json({
            code: HTTP_CODES.INTERNAL_SERVER_ERROR,
            message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR
        })
    }
}

module.exports = {
    registerUser,
    loginUser
}