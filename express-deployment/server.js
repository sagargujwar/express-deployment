const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");

dotenv.config();

const app = express();

// Environment Variables
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || "development";

// Logging Middleware
app.use(morgan("dev"));

// Routes

// Home Route
app.get("/", (req, res) => {
    res.send("Application Deployed Successfully");
});

// Status Route
app.get("/status", (req, res) => {
    res.json({
        status: "running",
        environment: NODE_ENV
    });
});

// Info Route
app.get("/info", (req, res) => {
    res.json({
        name: "Basic Express App",
        version: "1.0.0",
        author: "Your Name"
    });
});

// 404 Error Handling
app.use((req, res) => {
    res.status(404).json({
        error: "Route Not Found"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});