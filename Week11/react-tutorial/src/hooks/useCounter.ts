import { useState } from "react";

export function useCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue);

    function increase() {
        setCount(previous => previous + 1);
    }

    function decrease() {
        setCount(previous => previous - 1);
    }

    function reset() {
        setCount(initialValue);
    }

    return {
        count,
        increase,
        decrease,
        reset,
    };
}