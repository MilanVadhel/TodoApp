const jwt = require('jsonwebtoken')
const { HTTP_CODES, ERROR_MESSAGES } = require('../utils/constants')
const User = require('../models/user.model')

const authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(HTTP_CODES.UNAUTHORIZED).json({
                code: HTTP_CODES.UNAUTHORIZED,
                message: ERROR_MESSAGES.UNAUTHORIZED
            })
        }
        const token = authHeader.split(' ')[1]

        // Get the user info from token we saved at time of register
        const decodedUser = jwt.verify(token, process.env.JWT_SECRET)
        const user = await User.findById(decodedUser._id)
        if (!user) {
            return res.status(HTTP_CODES.NOT_FOUND).json({
                code: HTTP_CODES.NOT_FOUND,
                message: ERROR_MESSAGES.USER_NOT_EXISTS
            })
        }

        // Attach user with request to avoid extra queries for future
        req.user = decodedUser

        // Handover to next operation
        next()
    } catch (error) {
        res.status(HTTP_CODES.UNAUTHORIZED).json({
            code: HTTP_CODES.UNAUTHORIZED,
            message: ERROR_MESSAGES.UNAUTHORIZED
        })
    }
}

module.exports = authMiddleware