const { default: mongoose } = require("mongoose");
const bcrypt = require('bcrypt')

const UserSchema = new mongoose.Schema({
    firstName: {
        type: String,
        trim: true // Remove space from start and end
    },
    lastName: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true, // No duplicate emails allowed.
        index: true, // Improves search performance (faster queries).
        lowercase: true // Automatically converts to lowercase
    },
    password: {
        type: String,
        required: true
    }
}, {
    timestamps: true,
    toJSON: { // Avoid some information when it sends to client in json format
        transform: (_, obj) => {
            delete obj.password
            delete obj.createdAt
            delete obj.updatedAt
            delete obj.__v
            return obj
        }
    },
    toObject: { // Avoid some information when it prints as an object in console.
        transform: (_, obj) => {
            delete obj.password
            delete obj.createdAt
            delete obj.updatedAt
            delete obj.__v
            return obj
        }
    },
})

/**
 * Password hashing middleware
 * Hash password before save it to DB
 */
UserSchema.pre('save', async function (next) { // Arrow function will not allow here
    if (!this.isModified('password')) return next() // Avoid hashing if password is not changed
    try {
        // Creates a "salt" (random string) to make hash unique. 10 is salt rounds (good balance of security & performance).
        const salt = await bcrypt.genSalt(10)

        // Hash password with salt ans store it
        this.password = await bcrypt.hash(this.password, salt)

        // Handover to next call
        next();
    } catch (error) {
        next(error)
    }
})

UserSchema.methods.comparePassword = async function (plainPassword) {
    return bcrypt.compare(plainPassword, this.password)
}

module.exports = mongoose.model('User', UserSchema)