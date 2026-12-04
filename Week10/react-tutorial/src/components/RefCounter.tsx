import { useState, useRef } from "react";

function RefCounter() {
    const [stateCount, setStateCount] = useState(0);
    const refCount = useRef(0);

    console.log("Component rendered");

    function increaseState() {
        setStateCount(previous => previous + 1);
    }

    function increaseRef() {
        // Updating a ref does not trigger a re-render
        refCount.current += 1;

        console.log("Ref count:", refCount.current);
    }

    function showRef() {
        alert(`Current ref value: ${refCount.current}`);
    }

    function resetCounters() {
        setStateCount(0);
        refCount.current = 0;

        console.log("Counters reset");
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h1 className="text-2xl font-bold mb-4">
                State vs Reference
            </h1>

            <p className="text-3xl font-bold mb-4">
                State count: {stateCount}
            </p>

            <p className="text-3xl font-bold mb-4">
                Ref count: {refCount.current}
            </p>

            <div className="flex flex-wrap gap-3">
                <button
                    onClick={increaseState}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
                >
                    Increase state
                </button>

                <button
                    onClick={increaseRef}
                    className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-800"
                >
                    Increase ref
                </button>

                <button
                    onClick={showRef}
                    className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-800"
                >
                    Show ref value
                </button>

                <button
                    onClick={resetCounters}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-800"
                >
                    Reset
                </button>
            </div>

            <p className="text-gray-500 mt-4">
                Open the browser console to observe the difference
                between state and reference updates.
            </p>
        </div>
    );
}

export default RefCounter;