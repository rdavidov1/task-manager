// Import Express framework to define API routes
const express = require("express");

// Import Task model for database operations on tasks
const Task = require("../models/Task");

// Import JWT authentication middleware to protect routes
const auth = require("../middleware/authMiddleware");

// Create a router instance for task-related routes
const router = express.Router();

// Create a new task (protected route)
router.post("/", auth, async (req, res) => {
    try {
        // Create a task using request body data
        const task = await Task.create({
            ...req.body,       // Task fields from client
            user: req.userId   // Associate task with logged-in user
        });

        // Return created task with status 201 (Created)
        res.status(201).json(task);
    } catch (err) {
        // Handle server error
        res.status(500).json({ message: "Failed to create task" });
    }
});

// Get all tasks for the logged-in user (protected route)
router.get("/", auth, async (req, res) => {
    try {
        // Find tasks that belong to the authenticated user
        const tasks = await Task.find({ user: req.userId });

        // Send tasks back to the client
        res.json(tasks);
    } catch (err) {
        // Handle server error
        res.status(500).json({ message: "Failed to fetch tasks" });
    }
});
// Update an existing task by ID (protected route)
router.put("/:id", auth, async (req, res) => {
    try {
        // Find the task by ID and user, then update it with request body
        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.userId }, // Match task ID and owner
            req.body,                                // Updated task data
            { new: true }                            // Return the updated task
        );

        // Send updated task back to client
        res.json(task);
    } catch (err) {
        // Handle server error
        res.status(500).json({ message: "Failed to update task" });
    }
});
// Delete a task by ID (protected route)
router.delete("/:id", auth, async (req, res) => {
    try {
        // Find and delete task that belongs to the authenticated user
        await Task.findOneAndDelete({
            _id: req.params.id,   // Task ID from URL
            user: req.userId      // Ensure task belongs to the user
        });

        // Send success message to client
        res.json({ message: "Task deleted" });
    } catch (err) {
        // Handle server error
        res.status(500).json({ message: "Failed to delete task" });
    }
});

module.exports = router;
