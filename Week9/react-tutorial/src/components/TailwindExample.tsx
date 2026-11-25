export default function TailwindExample() {
    return (
        <div className="bg-red-100 p-8 rounded-lg shadow-md">
            <h2 className="text-3xl font-bold text-blue-600">
                Hello, Tailwind!
            </h2>

            <p className="text-gray-700 mt-4">
                This component is styled using Tailwind CSS.
            </p>

            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg mt-4 hover:bg-blue-800">
                Click me
            </button>
        </div>
    );
}

