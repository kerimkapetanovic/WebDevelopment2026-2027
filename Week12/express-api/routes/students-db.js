import express from "express";
import db from "../database.js";

const router = express.Router();


// GET - Retrieve all students
router.get("/", async (req, res) => {
    try {
        const { major } = req.query;

        let students;

        if (major) {
            students = await db.all(
                "SELECT * FROM students WHERE major = ?",
                [major]
            );
        } else {
            students = await db.all(
                "SELECT * FROM students"
            );
        }

        res.json(students);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET - Retrieve a student by ID
router.get("/:id", async (req, res) => {
    try {
        const student = await db.get(
            "SELECT * FROM students WHERE id = ?",
            [req.params.id]
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(student);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// POST - Create a new student
router.post("/", async (req, res) => {
    try {
        const { name, email, major } = req.body;

        if (!name || !email || !major) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const result = await db.run(
            `INSERT INTO students (name, email, major)
             VALUES (?, ?, ?)`,
            [name, email, major]
        );

        const newStudent = await db.get(
            "SELECT * FROM students WHERE id = ?",
            [result.lastID]
        );

        res.status(201).json(newStudent);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// PUT - Update an existing student
router.put("/:id", async (req, res) => {
    try {
        const { name, email, major } = req.body;

        if (!name || !email || !major) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const result = await db.run(
            `UPDATE students
             SET name = ?, email = ?, major = ?
             WHERE id = ?`,
            [name, email, major, req.params.id]
        );

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const updatedStudent = await db.get(
            "SELECT * FROM students WHERE id = ?",
            [req.params.id]
        );

        res.json(updatedStudent);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// DELETE - Remove a student
router.delete("/:id", async (req, res) => {
    try {
        const result = await db.run(
            "DELETE FROM students WHERE id = ?",
            [req.params.id]
        );

        if (result.changes === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

export default router;