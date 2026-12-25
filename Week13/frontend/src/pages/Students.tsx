import { useState, useEffect } from "react";
import { Link } from "react-router";
import StudentCard from "../components/StudentCard";
import type { Student } from "../types/Student";

function Students() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch all students from the backend
    useEffect(() => {
        async function fetchStudents() {
            try {
                const response = await fetch(
                    "http://localhost:3000/api/students-db"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch students");
                }

                const data = await response.json();
                setStudents(data);
            } catch (error) {
                setError((error as Error).message);
            } finally {
                setLoading(false);
            }
        }

        fetchStudents();
    }, []);

    // Delete a student
    async function deleteStudent(id: number) {
        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }

        try {
            setError("");

            const response = await fetch(
                `http://localhost:3000/api/students-db/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete student");
            }

            setStudents(previous =>
                previous.filter(student => student.id !== id)
            );
        } catch (error) {
            setError((error as Error).message);
        }
    }

    if (loading) {
        return <p className="text-slate-500">Loading students...</p>;
    }

    return (
        <div className="space-y-6">

            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Students</h1>
                    <p className="mt-1 text-slate-500">
                        View and manage student records.
                    </p>
                </div>

                <Link
                    to="/students/add"
                    className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
                >
                    + Add Student
                </Link>
            </div>

            {error && (
                <div className="rounded-lg bg-red-100 p-4 text-red-700">
                    {error}
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">
                        Total Students
                    </p>
                    <p className="mt-2 text-3xl font-bold">
                        {students.length}
                    </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">
                        Academic Majors
                    </p>
                    <p className="mt-2 text-3xl font-bold">
                        {new Set(students.map(student => student.major)).size}
                    </p>
                </div>

            </div>

            {students.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500">
                    No students found.
                </div>
            ) : (
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {students.map(student => (
                        <StudentCard
                            key={student.id}
                            student={student}
                            onDelete={deleteStudent}
                        />
                    ))}
                </div>
            )}

        </div>
    );
}

export default Students;