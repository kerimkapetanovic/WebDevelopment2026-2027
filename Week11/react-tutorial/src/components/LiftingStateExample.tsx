import { useState } from "react";

// Counter with its own independent state
function IndependentCounter() {
    const [count, setCount] = useState(0);

    return (
        <div className="bg-gray-100 p-6 rounded-lg">
            <p className="text-3xl font-bold mb-4">
                {count}
            </p>

            <button
                onClick={() => setCount(count + 1)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
            >
                Increase
            </button>
        </div>
    );
}

// Props for the shared counter
type CounterProps = {
    count: number;
    onIncrement: () => void;
};

// Counter controlled by the parent component
function SharedCounter({ count, onIncrement }: CounterProps) {
    return (
        <div className="bg-gray-100 p-6 rounded-lg">
            <p className="text-3xl font-bold mb-4">
                {count}
            </p>

            <button
                onClick={onIncrement}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-800"
            >
                Increase
            </button>
        </div>
    );
}

function LiftingStateExample() {
    // Shared state is stored in the parent component
    const [count, setCount] = useState(0);

    function increment() {
        setCount(previous => previous + 1);
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">

            <h1 className="text-2xl font-bold mb-6">
                Lifting State Up
            </h1>

            {/* Independent state */}
            <h2 className="text-xl font-bold mb-2">
                Independent State
            </h2>

            <p className="text-gray-500 mb-4">
                Each counter manages its own state.
            </p>

            <div className="flex gap-4 mb-8">
                <IndependentCounter />
                <IndependentCounter />
            </div>

            <hr className="border-gray-200 mb-8" />

            {/* Shared state */}
            <h2 className="text-xl font-bold mb-2">
                Shared State
            </h2>

            <p className="text-gray-500 mb-4">
                Both counters receive state from the parent.
            </p>

            <div className="flex gap-4">
                <SharedCounter
                    count={count}
                    onIncrement={increment}
                />

                <SharedCounter
                    count={count}
                    onIncrement={increment}
                />
            </div>

            <button
                onClick={() => setCount(0)}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg mt-4 hover:bg-gray-800"
            >
                Reset shared counters
            </button>

        </div>
    );
}

export default LiftingStateExample;