import { useRef } from "react";

function InputFocus() {
    // Create a reference to the input element
    const inputRef = useRef<HTMLInputElement>(null);

    function focusInput() {
        inputRef.current?.focus();
    }

    function clearInput() {
        if (inputRef.current) {
            inputRef.current.value = "";
            inputRef.current.focus();
        }
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h1 className="text-2xl font-bold mb-4">
                Input Focus Example
            </h1>

            <input
                ref={inputRef}
                type="text"
                placeholder="Enter your name"
                className="w-full border rounded-lg p-3 focus:outline-blue-600"
            />

            <div className="flex gap-3 mt-4">
                <button
                    onClick={focusInput}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
                >
                    Focus input
                </button>

                <button
                    onClick={clearInput}
                    className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-800"
                >
                    Clear input
                </button>
            </div>
        </div>
    );
}

export default InputFocus;