import { useState } from "react";
import type { SubmitEvent } from "react";
import type { StudentFormData } from "../types/Student";

interface StudentFormProps {
    initialData?: StudentFormData;
    buttonText: string;
    onSubmit: (data: StudentFormData) => Promise<void>;
}

function StudentForm({
    initialData,
    buttonText,
    onSubmit
}: StudentFormProps) {
    const [name, setName] = useState(initialData?.name ?? "");
    const [email, setEmail] = useState(initialData?.email ?? "");
    const [major, setMajor] = useState(initialData?.major ?? "");

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        setError("");
        setSubmitting(true);

        try {
            await onSubmit({
                name: name.trim(),
                email: email.trim(),
                major: major.trim()
            });
        } catch (error) {
            setError((error as Error).message);
        } finally {
            setSubmitting(false);
        }
    }

    const inputStyle =
        "mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-xl border border-slate-200 bg-white p-8 shadow-sm"
        >

            {error && (
                <p className="rounded-lg bg-red-100 p-3 text-sm text-red-700">
                    {error}
                </p>
            )}

            <div>
                <label htmlFor="name" className="text-sm font-medium">
                    Full Name
                </label>

                <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    placeholder="Enter student name"
                    className={inputStyle}
                    required
                />
            </div>

            <div>
                <label htmlFor="email" className="text-sm font-medium">
                    Email Address
                </label>

                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    placeholder="student@example.com"
                    className={inputStyle}
                    required
                />
            </div>

            <div>
                <label htmlFor="major" className="text-sm font-medium">
                    Academic Major
                </label>

                <input
                    id="major"
                    type="text"
                    value={major}
                    onChange={event => setMajor(event.target.value)}
                    placeholder="Enter academic major"
                    className={inputStyle}
                    required
                />
            </div>

            <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:bg-slate-400"
            >
                {submitting ? "Saving..." : buttonText}
            </button>

        </form>
    );
}

export default StudentForm;