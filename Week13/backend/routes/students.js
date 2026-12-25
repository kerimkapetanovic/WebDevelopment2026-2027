import express from "express";

const router = express.Router();

// In-memory student data
let students = [
    {
        id: 1,
        name: "John Smith",
        email: "john@example.com",
        major: "Computer Science"
    },
    {
        id: 2,
        name: "Anna Brown",
        email: "anna@example.com",
        major: "Software Engineering"
    },
    {
        id: 3,
        name: "Mark Wilson",
        email: "mark@example.com",
        major: "Computer Science"
    }
];

let nextId = 4;

//http://localhost:3000/api/students?major=Computer%20Science
// GET - Retrieve all students
router.get("/", (req, res) => {
    const { major } = req.query;

    if (major) {
        const filteredStudents = students.filter(
            student => student.major.toLowerCase() === major.toLowerCase()
        );

        return res.json(filteredStudents);
    }

    res.json(students);
});


// GET - Retrieve a student by ID
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});


// POST - Create a new student
router.post("/", (req, res) => {
    const { name, email, major } = req.body;

    if (!name || !email || !major) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const newStudent = {
        id: nextId++,
        name,
        email,
        major
    };

    students.push(newStudent);

    res.status(201).json(newStudent);
});


// PUT - Update an existing student
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, email, major } = req.body;

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    if (!name || !email || !major) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    student.name = name;
    student.email = email;
    student.major = major;

    res.json(student);
});


// DELETE - Remove a student
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(student => student.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students = students.filter(student => student.id !== id);

    res.json({
        message: "Student deleted successfully"
    });
});

export default router;