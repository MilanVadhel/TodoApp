const { default: mongoose } = require("mongoose");

const TodoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    completed: {
      type: Boolean,
      default: false
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_, obj) => {
        delete obj.user
        delete obj.createdAt
        delete obj.updatedAt
        delete obj.__v
        return obj
      }
    },
    toObject: {
      transform: (_, obj) => {
        delete obj.user
        delete obj.createdAt
        delete obj.updatedAt
        delete obj.__v
        return obj
      }
    },
  }
);

module.exports = mongoose.model("Todo", TodoSchema);
