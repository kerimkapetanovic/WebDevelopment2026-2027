import { useReducer } from "react";

type CartState = {
    keyboard: number;
    mouse: number;
};

type Product = "keyboard" | "mouse";

type Action =
    | { type: "add"; product: Product }
    | { type: "remove"; product: Product }
    | { type: "clear" };

const initialState: CartState = {
    keyboard: 0,
    mouse: 0,
};

// Determine the next state based on the action
function cartReducer(
    state: CartState,
    action: Action
): CartState {
    switch (action.type) {
        case "add":
            return {
                ...state,
                [action.product]: state[action.product] + 1,
            };

        case "remove":
            return {
                ...state,
                [action.product]: Math.max(
                    0,
                    state[action.product] - 1
                ),
            };

        case "clear":
            return initialState;

        default:
            return state;
    }
}

function ReducerExample() {
    const [cart, dispatch] = useReducer(
        cartReducer,
        initialState
    );

    const total = cart.keyboard * 49 + cart.mouse * 29;

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h1 className="text-2xl font-bold mb-4">
                Shopping Cart
            </h1>

            <div className="border-b border-gray-200 pb-4 mb-4">
                <p className="font-bold">
                    Keyboard (€49): {cart.keyboard}
                </p>

                <div className="flex gap-2 mt-3">
                    <button
                        onClick={() => dispatch({
                            type: "add",
                            product: "keyboard"
                        })}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                        Add
                    </button>

                    <button
                        onClick={() => dispatch({
                            type: "remove",
                            product: "keyboard"
                        })}
                        disabled={cart.keyboard === 0}
                        className="bg-gray-600 text-white px-4 py-2 rounded-lg disabled:bg-gray-400"
                    >
                        Remove
                    </button>
                </div>
            </div>

            <div className="border-b border-gray-200 pb-4 mb-4">
                <p className="font-bold">
                    Mouse (€29): {cart.mouse}
                </p>

                <div className="flex gap-2 mt-3">
                    <button
                        onClick={() => dispatch({
                            type: "add",
                            product: "mouse"
                        })}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                        Add
                    </button>

                    <button
                        onClick={() => dispatch({
                            type: "remove",
                            product: "mouse"
                        })}
                        disabled={cart.mouse === 0}
                        className="bg-gray-600 text-white px-4 py-2 rounded-lg disabled:bg-gray-400"
                    >
                        Remove
                    </button>
                </div>
            </div>

            <p className="text-2xl font-bold">
                Total: €{total}
            </p>

            <button
                onClick={() => dispatch({ type: "clear" })}
                className="bg-red-600 text-white px-4 py-2 rounded-lg mt-4 hover:bg-red-800"
            >
                Clear cart
            </button>
        </div>
    );
}

export default ReducerExample;