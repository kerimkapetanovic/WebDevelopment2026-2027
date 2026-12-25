import express from "express";
import cors from "cors";
import studentRoutes from "./routes/students.js";
import studentDbRoutes from "./routes/students-db.js";

const app = express();
const PORT = 3000;

// CORS middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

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