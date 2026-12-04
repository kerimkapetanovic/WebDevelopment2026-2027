import { useState } from "react";

function UserForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    function clearFields() {
        setName("");
        setEmail("");
    }

    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md">
            <h1 className="text-2xl font-bold mb-4">
                User Profile
            </h1>

            <label className="block mb-2">
                Full name
            </label>

            <input
                type="text"
                value={name}
                onChange={event => setName(event.target.value)}
                placeholder="Enter your name"
                className="w-full border rounded-lg p-3 mb-4"
            />

            <label className="block mb-2">
                Email address
            </label>

            <input
                type="email"
                value={email}
                onChange={event => setEmail(event.target.value)}
                placeholder="Enter your email"
                className="w-full border rounded-lg p-3 mb-4"
            />

            <div className="bg-gray-100 p-4 rounded-lg">
                <h2 className="font-bold mb-2">
                    Live Preview
                </h2>

                <p>Name: {name || "Not entered"}</p>

                <p>Email: {email || "Not entered"}</p>
            </div>

            <button
                onClick={clearFields}
                className="bg-blue-600 text-white w-full p-3 mt-4 rounded-lg hover:bg-blue-800"
            >
                Clear fields
            </button>
        </div>
    );
}

export default UserForm;