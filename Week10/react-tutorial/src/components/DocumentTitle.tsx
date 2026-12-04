import { useState, useEffect } from "react";

function DocumentTitle() {
    const [count, setCount] = useState(0);

    // Update the browser title whenever count changes
    useEffect(() => {
        const previousTitle = document.title;

        document.title = `Count: ${count}`;

        return () => {
            document.title = previousTitle;
        };
    }, [count]);

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h1 className="text-2xl font-bold">
                Document Title Example
            </h1>

            <p className="text-gray-500 mt-2">
                Observe the browser tab title when the count changes.
            </p>

            <p className="text-4xl font-bold my-6">
                {count}
            </p>

            <div className="flex gap-3">
                <button
                    onClick={() => setCount(count + 1)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
                >
                    Increase
                </button>

                <button
                    onClick={() => setCount(count - 1)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
                >
                    Decrease
                </button>

                <button
                    onClick={() => setCount(0)}
                    className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-800"
                >
                    Reset
                </button>
            </div>
        </div>
    );
}

export default DocumentTitle;