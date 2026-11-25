import { useState } from "react";
/*
// Example 1: Using state
function Counter() {
    const [count, setCount] = useState(0);

    return (
        <div className="counter">
            <h2>Counter</h2>
            <h1>{count}</h1>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>

            <button onClick={() => setCount(count - 1)}>
                Decrease
            </button>

            <button onClick={() => setCount(0)}>
                Reset
            </button>
        </div>
    );
}*/


// Example 2: Using a regular variable
function Counter() {
    let count = 0;

    return (
        <div className="counter">
            <h2>Counter</h2>
            <h1>{count}</h1>

            <button onClick={() => {
                count++;
                console.log(count);
            }}>
                Increase
            </button>

            <button onClick={() => {
                count--;
                console.log(count);
            }}>
                Decrease
            </button>

            <button onClick={() => {
                count = 0;
                console.log(count);
            }}>
                Reset
            </button>
        </div>
    );
}


export default Counter;