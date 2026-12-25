import { NavLink } from "react-router";

function Navbar() {
    const linkStyle = ({ isActive }: { isActive: boolean }) =>
        `rounded-lg px-4 py-2 text-sm font-medium transition ${isActive
            ? "bg-blue-600 text-white"
            : "text-slate-300 hover:bg-slate-700 hover:text-white"
        }`;

    return (
        <nav className="bg-slate-900 text-white shadow-md">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">

                <div>
                    <h1 className="text-xl font-bold">
                        Student Management
                    </h1>
                    <p className="text-xs text-slate-400">
                        Full-Stack Application
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <NavLink to="/" end className={linkStyle}>
                        Home
                    </NavLink>

                    <NavLink to="/students" end className={linkStyle}>
                        Students
                    </NavLink>

                    <NavLink to="/students/add" className={linkStyle}>
                        Add Student
                    </NavLink>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;