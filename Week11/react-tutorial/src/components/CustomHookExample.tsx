import { useCounter } from "../hooks/useCounter";

type Props = {
    title: string;
    initialValue: number;
};

function Counter({ title, initialValue }: Props) {
    const { count, increase, decrease, reset } =
        useCounter(initialValue);

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold">
                {title}
            </h2>

            <p className="text-4xl font-bold my-4">
                {count}
            </p>

            <div className="flex gap-3">
                <button
                    onClick={increase}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
                >
                    Increase
                </button>

                <button
                    onClick={decrease}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
                >
                    Decrease
                </button>

                <button
                    onClick={reset}
                    className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-800"
                >
                    Reset
                </button>
            </div>
        </div>
    );
}

function CustomHookExample() {
    return (
        <div className="flex flex-wrap gap-6">
            <Counter title="Counter A" initialValue={0} />
            <Counter title="Counter B" initialValue={10} />
        </div>
    );
}

export default CustomHookExample;