const mongoose = require('mongoose')

const connectDB = async () => {
    const dbUrl = process.env.DB_URL
    if (!dbUrl) {
        console.log('Db url is missing in environment')
        // Exit the process without erorr
        process.exit(1)
    }
    try {
        await mongoose.connect(dbUrl)
        console.log('MongoDB Connected')
    } catch (error) {
        console.error('DB Connection error : ', error)
        process.exit(1)
    }
}

module.exports = connectDB