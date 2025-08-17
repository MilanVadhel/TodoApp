const { EMAIL } = require("./regex");

const isValidEmail = (email) => {
    return EMAIL.test(email);
}

module.exports = {
    isValidEmail
}