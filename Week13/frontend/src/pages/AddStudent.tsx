import { Link, useNavigate } from "react-router";
import StudentForm from "../components/StudentForm";
import type { StudentFormData } from "../types/Student";

function AddStudent() {
    const navigate = useNavigate();

    // Send a POST request to the backend
    async function addStudent(data: StudentFormData) {
        const response = await fetch(
            "http://localhost:3000/api/students-db",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        if (!response.ok) {
            throw new Error("Failed to add student");
        }

        // Navigate back to the students page
        navigate("/students");
    }

    return (
        <div className="mx-auto max-w-xl space-y-6">

            <Link
                to="/students"
                className="text-sm font-medium text-blue-600 hover:underline"
            >
                ← Back to Students
            </Link>

            <div>
                <h1 className="text-3xl font-bold">
                    Add Student
                </h1>
                <p className="mt-1 text-slate-500">
                    Create a new student record.
                </p>
            </div>

            <StudentForm
                buttonText="Add Student"
                onSubmit={addStudent}
            />

        </div>
    );
}

export default AddStudent;