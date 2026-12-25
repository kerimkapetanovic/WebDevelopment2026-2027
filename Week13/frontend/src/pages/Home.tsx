import { Link } from "react-router";

function Home() {
    return (
        <div className="space-y-8">

            <section className="rounded-2xl bg-slate-900 p-10 text-white">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
                    Student Administration
                </p>

                <h1 className="mb-4 text-4xl font-bold">
                    Student Management System
                </h1>

                <p className="mb-8 max-w-xl text-slate-300">
                    Manage student records, view academic information
                    and update student data through a single application.
                </p>

                <div className="flex flex-wrap gap-3">
                    <Link
                        to="/students"
                        className="rounded-lg bg-blue-600 px-5 py-3 font-medium hover:bg-blue-700"
                    >
                        View Students
                    </Link>

                    <Link
                        to="/students/add"
                        className="rounded-lg border border-slate-600 px-5 py-3 font-medium hover:bg-slate-800"
                    >
                        Add Student
                    </Link>
                </div>
            </section>

            <section className="grid gap-5 md:grid-cols-3">

                <div className="rounded-xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-2 text-lg font-semibold">
                        Student Records
                    </h2>
                    <p className="text-sm text-slate-500">
                        View, add, edit and remove student records.
                    </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-2 text-lg font-semibold">
                        REST API
                    </h2>
                    <p className="text-sm text-slate-500">
                        Communicate with the Express backend using HTTP requests.
                    </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-6">
                    <h2 className="mb-2 text-lg font-semibold">
                        SQLite Database
                    </h2>
                    <p className="text-sm text-slate-500">
                        Store and retrieve persistent student data.
                    </p>
                </div>

            </section>
        </div>
    );
}

export default Home;