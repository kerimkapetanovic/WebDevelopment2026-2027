import { useState, useCallback, memo } from "react";

type ButtonProps = {
    onClick: () => void;
};

// Memoized child component
const ChildButton = memo(function ChildButton({ onClick }: ButtonProps) {
    console.log("Child component rendered");

    return (
        <button
            onClick={onClick}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
        >
            Increase count
        </button>
    );
});

function CallbackExample() {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("");

    // Preserve the function reference between renders
    const increaseCount = useCallback(() => {
        setCount(previous => previous + 1);
    }, []);

    console.log("Parent component rendered");

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h1 className="text-2xl font-bold mb-4">
                useCallback Example
            </h1>

            <p className="text-3xl font-bold mb-4">
                Count: {count}
            </p>

            <input
                type="text"
                value={name}
                onChange={event => setName(event.target.value)}
                placeholder="Enter your name"
                className="w-full border rounded-lg p-3 mb-4"
            />

            <ChildButton onClick={increaseCount} />

            <p className="text-gray-500 mt-4">
                Open the browser console to observe component rendering.
            </p>
        </div>
    );
}

export default CallbackExample;