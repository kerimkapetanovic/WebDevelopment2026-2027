import { useState, useEffect } from "react";

function Timer() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        console.log("No dependency array useEffect called");
    });
    useEffect(() => {
        console.log("Empty dependency array useEffect called");
    }, []);

    useEffect(() => {
        if (!isRunning) {
            return;
        }

        // Start the interval
        const interval = setInterval(() => {
            setSeconds(previous => previous + 1);
        }, 1000);

        console.log("Interval started");

        // Cleanup function
        return () => {
            clearInterval(interval);
            console.log("Interval cleared");
        };
    }, [isRunning]);

    function resetTimer() {
        setIsRunning(false);
        setSeconds(0);
    }

    return (
        <div className="bg-white p-8 rounded-xl shadow-md text-center">
            <h1 className="text-2xl font-bold">
                Timer
            </h1>

            <p className="text-5xl font-bold my-6">
                {seconds}s
            </p>

            <p className="text-gray-500 mb-4">
                {isRunning ? "Timer is running" : "Timer is stopped"}
            </p>

            <div className="flex justify-center gap-3">
                <button
                    onClick={() => setIsRunning(true)}
                    disabled={isRunning}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg enabled:hover:bg-green-800 disabled:bg-gray-400"
                >
                    Start
                </button>

                <button
                    onClick={() => setIsRunning(false)}
                    disabled={!isRunning}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg enabled:hover:bg-red-800 disabled:bg-gray-400"
                >
                    Stop
                </button>

                <button
                    onClick={resetTimer}
                    className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-800"
                >
                    Reset
                </button>
            </div>
        </div>
    );
}

export default Timer;