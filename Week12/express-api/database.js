import sqlite3 from "sqlite3";
import { open } from "sqlite";

// Open or create the database
const db = await open({
    filename: "./students.db",
    driver: sqlite3.Database
});

// Create the students table
await db.exec(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        major TEXT NOT NULL
    )
`);

// Check if the table is empty
const result = await db.get(
    "SELECT COUNT(*) AS count FROM students"
);

// Insert initial data if the table is empty
if (result.count === 0) {
    await db.run(`
        INSERT INTO students (name, email, major)
        VALUES
            ('John Smith', 'john@example.com', 'Computer Science'),
            ('Anna Brown', 'anna@example.com', 'Software Engineering'),
            ('Mark Wilson', 'mark@example.com', 'Computer Science')
    `);

    console.log("Initial students inserted");
}

console.log("Database connected successfully");

export default db;