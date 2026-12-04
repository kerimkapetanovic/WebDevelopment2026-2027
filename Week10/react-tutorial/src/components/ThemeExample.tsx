import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Header() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <header
            className={`p-6 flex justify-between items-center ${theme === "dark"
                    ? "bg-slate-900 text-white"
                    : "bg-gray-200 text-black"
                }`}
        >
            <h1 className="text-2xl font-bold">
                My Website
            </h1>

            <button
                onClick={toggleTheme}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
            >
                {theme === "light" ? "Dark mode" : "Light mode"}
            </button>
        </header>
    );
}

function Content() {
    const { theme } = useContext(ThemeContext);

    return (
        <main
            className={`flex-1 p-8 ${theme === "dark"
                    ? "bg-slate-800 text-white"
                    : "bg-white text-black"
                }`}
        >
            <h2 className="text-2xl font-bold">
                Welcome to React!
            </h2>

            <p className="mt-4">
                Current theme: {theme}
            </p>

            <div
                className={`p-4 rounded-lg mt-6 ${theme === "dark"
                        ? "bg-slate-700"
                        : "bg-gray-100"
                    }`}
            >
                This component also uses the shared theme.
            </div>
        </main>
    );
}

function Footer() {
    const { theme } = useContext(ThemeContext);

    return (
        <footer
            className={`p-4 text-center ${theme === "dark"
                    ? "bg-slate-900 text-white"
                    : "bg-gray-200 text-black"
                }`}
        >
            © 2026 My Website
        </footer>
    );
}

function ThemeExample() {
    return (
        <div className="min-h-96 flex flex-col rounded-xl overflow-hidden shadow-md">
            <Header />
            <Content />
            <Footer />
        </div>
    );
}

export default ThemeExample;