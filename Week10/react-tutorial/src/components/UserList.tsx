import { useState, useEffect } from "react";

type User = {
    id: number;
    name: string;
    email: string;
};

function UserList() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function fetchUsers() {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users",
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }

                const data: User[] = await response.json();

                if (!controller.signal.aborted) {
                    setUsers(data);
                }
            } catch {
                if (!controller.signal.aborted) {
                    setError("Failed to load users.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchUsers();

        // Cancel the request when the component unmounts
        return () => controller.abort();
    }, []);

    if (loading) {
        return (
            <p className="text-gray-500">
                Loading users...
            </p>
        );
    }

    if (error) {
        return (
            <p className="text-red-600">
                {error}
            </p>
        );
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h1 className="text-2xl font-bold mb-4">
                Users
            </h1>

            {users.map(user => (
                <div
                    key={user.id}
                    className="border-b border-gray-200 p-4"
                >
                    <h2 className="font-bold">
                        {user.name}
                    </h2>

                    <p className="text-gray-600">
                        {user.email}
                    </p>
                </div>
            ))}
        </div>
    );
}

export default UserList;