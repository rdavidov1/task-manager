const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks");


// Express – used to create the server and define API routes
const express = require("express");

// Mongoose – used to connect and interact with MongoDB
const mongoose = require("mongoose");

// CORS – allows the frontend (React) to communicate with the backend
const cors = require("cors");

// dotenv – loads environment variables from the .env file
require("dotenv").config();

const app = express();

// Enables Cross-Origin Resource Sharing so the React frontend can send requests to the backend
app.use(cors());

// Allows the server to parse incoming JSON data from the request body
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);


app.get("/", (req, res) => {
    res.send("Server is running");
});

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.error(err));


const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

