import express from "express";
import studentRoutes from "./routes/students.js";
import studentDbRoutes from "./routes/students-db.js";

const app = express();
const PORT = 3000;

// Middleware for parsing JSON request bodies
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to the Student Management API!");
});

// In-memory student routes
app.use("/api/students", studentRoutes);

// SQLite student routes
app.use("/api/students-db", studentDbRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});