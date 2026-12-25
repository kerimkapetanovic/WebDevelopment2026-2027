import { Link } from "react-router";
import type { Student } from "../types/Student";

interface StudentCardProps {
    student: Student;
    onDelete: (id: number) => void;
}

function StudentCard({ student, onDelete }: StudentCardProps) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">

            <div className="mb-5 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-700">
                    {student.name.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                    <h2 className="text-lg font-semibold">
                        {student.name}
                    </h2>
                    <p className="break-all text-sm text-slate-500">
                        {student.email}
                    </p>
                </div>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                {student.major}
            </span>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4">

                <Link
                    to={`/students/${student.id}`}
                    className="rounded-lg bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700"
                >
                    Details
                </Link>

                <Link
                    to={`/students/${student.id}/edit`}
                    className="rounded-lg bg-slate-100 px-3 py-2 text-sm hover:bg-slate-200"
                >
                    Edit
                </Link>

                <button
                    onClick={() => onDelete(student.id)}
                    className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 hover:bg-red-100"
                >
                    Delete
                </button>

            </div>
        </div>
    );
}

export default StudentCard;