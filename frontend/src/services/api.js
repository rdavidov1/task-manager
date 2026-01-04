// Base URL for all backend API requests
const API_URL = "http://localhost:5000/api";

// Register a new user with email and password
export const register = async (email, password) => {
    const res = await fetch(`${API_URL}/auth/register`, {
        method: "POST", // HTTP method for creating data
        headers: { "Content-Type": "application/json" }, // Send JSON data
        body: JSON.stringify({ email, password }) // Request payload
    });
    return res.json(); // Parse response JSON
};

// Login an existing user and receive JWT token
export const login = async (email, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST", // HTTP method for authentication
        headers: { "Content-Type": "application/json" }, // Send JSON data
        body: JSON.stringify({ email, password }) // Request payload
    });
    return res.json(); // Parse response JSON
};

// Fetch all tasks for the authenticated user
export const getTasks = async (token) => {
    const res = await fetch(`${API_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` } // Attach JWT token
    });
    return res.json(); // Parse response JSON
};
// Create a new task
export const createTask = async (task, token) => {
    const res = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(task)
    });
    return res.json();
};

// Delete a task by id
export const deleteTask = async (id, token) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return res.json();
};

// Update existing task
export const updateTask = async (id, task, token) => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(task)
    });
    return res.json();
};
