const HTTP_CODES = {
    BAD_REQUEST: 400,
    INTERNAL_SERVER_ERROR: 500,
    SUCCESS: 200,
    CREATED: 201,
    NOT_FOUND: 404,
    UNAUTHORIZED: 401,
    RECORD_EXIST: 409
}

const ERROR_MESSAGES = {
    BAD_REQUEST: 'Bad Request',
    INTERNAL_SERVER_ERROR: 'Internal server error',
    EMAIL_OR_PASSWORD_IS_REQUIRED: 'Email or Password is required',
    INVALID_EMAIL: 'Please provide a valid email',
    USER_NOT_EXISTS: 'User does not exists',
    INCORRECT_EMAIL_OR_PASSWORD: 'Email or Password does not match',
    USER_IS_ALREADY_EXISTS: 'User is already exists',
    TITLE_IS_REQUIRED: 'Title is required',
    HEADER_IS_REQUIRED: 'Header is required',
    UNAUTHORIZED: 'Unauthorized',
    TODO_NOT_FOUND: 'Todo not found',
    INVALID_ID: 'Invalid Id'
}

const SUCCESS_MESSAGES = {
    LOGIN_SUCCESS: '',
    TODO_CREATION_SUCCESS: 'Todo created successfully',
    TODO_DELETION_SUCCESS: 'Todo deleted successfully',
    TODO_UPDATION_SUCCESS: 'Todo updated successfully',
}

module.exports = {
    HTTP_CODES,
    ERROR_MESSAGES,
    SUCCESS_MESSAGES
}