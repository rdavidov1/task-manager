const mongoose = require("mongoose");
// Import mongoose to define a MongoDB schema and model

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    // Task title (required)

    description: String,
    // Optional task description

    status: {
        type: String,
        default: "pending"
    },
    // Task status (default: pending)

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
    // Reference to the user who owns the task
},
    {
        versionKey: false
    });

module.exports = mongoose.model("Task", taskSchema);
// Export Task model based on the schema
