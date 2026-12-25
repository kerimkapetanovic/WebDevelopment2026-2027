import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import type { Student } from "../types/Student";

function StudentDetails() {
    const { id } = useParams();

    const [student, setStudent] = useState<Student | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch student using the dynamic route parameter
    useEffect(() => {
        async function fetchStudent() {
            setLoading(true);
            setError("");

            try {
                const response = await fetch(
                    `http://localhost:3000/api/students-db/${id}`
                );

                if (!response.ok) {
                    throw new Error("Student not found");
                }

                const data = await response.json();
                setStudent(data);
            } catch (error) {
                setError((error as Error).message);
            } finally {
                setLoading(false);
            }
        }

        fetchStudent();
    }, [id]);

    if (loading) {
        return <p className="text-slate-500">Loading student...</p>;
    }

    if (error || !student) {
        return (
            <div className="space-y-4">
                <p className="rounded-lg bg-red-100 p-4 text-red-700">
                    {error || "Student not found"}
                </p>

                <Link to="/students" className="text-blue-600">
                    Back to Students
                </Link>
            </div>
        );
    }

    return (
        <div className="mx-auto max-w-2xl space-y-6">

            <Link
                to="/students"
                className="text-sm font-medium text-blue-600 hover:underline"
            >
                ← Back to Students
            </Link>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

                <div className="mb-8 flex items-center gap-5">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
                        {student.name.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h1 className="text-2xl font-bold">
                            {student.name}
                        </h1>
                        <p className="text-slate-500">
                            Student Profile
                        </p>
                    </div>
                </div>

                <div className="divide-y divide-slate-100">

                    <div className="py-4">
                        <p className="text-sm text-slate-500">
                            Student ID
                        </p>
                        <p className="font-medium">{student.id}</p>
                    </div>

                    <div className="py-4">
                        <p className="text-sm text-slate-500">
                            Full Name
                        </p>
                        <p className="font-medium">{student.name}</p>
                    </div>

                    <div className="py-4">
                        <p className="text-sm text-slate-500">
                            Email Address
                        </p>
                        <p className="font-medium">{student.email}</p>
                    </div>

                    <div className="py-4">
                        <p className="text-sm text-slate-500">
                            Academic Major
                        </p>
                        <p className="font-medium">{student.major}</p>
                    </div>

                </div>

                <Link
                    to={`/students/${student.id}/edit`}
                    className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
                >
                    Edit Student
                </Link>

            </div>
        </div>
    );
}

export default StudentDetails;