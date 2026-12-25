import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import StudentForm from "../components/StudentForm";
import type { Student, StudentFormData } from "../types/Student";

function EditStudent() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [student, setStudent] = useState<Student | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch existing student data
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

    // Send a PUT request to update the student
    async function updateStudent(data: StudentFormData) {
        const response = await fetch(
            `http://localhost:3000/api/students-db/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        if (!response.ok) {
            throw new Error("Failed to update student");
        }

        navigate(`/students/${id}`);
    }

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
        <div className="mx-auto max-w-xl space-y-6">

            <Link
                to={`/students/${id}`}
                className="text-sm font-medium text-blue-600 hover:underline"
            >
                ← Back to Student Details
            </Link>

            <div>
                <h1 className="text-3xl font-bold">
                    Edit Student
                </h1>
                <p className="mt-1 text-slate-500">
                    Update the existing student record.
                </p>
            </div>

            <StudentForm
                key={student.id}
                initialData={student}
                buttonText="Save Changes"
                onSubmit={updateStudent}
            />

        </div>
    );
}

export default EditStudent;