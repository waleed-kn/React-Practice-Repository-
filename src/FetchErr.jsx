import { useState, useEffect } from "react";

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true); // 👈 new

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                setLoading(false); // 👈 new
            });
    }, []);

    if (loading) return <p>Loading...</p>; // 👈 new

    return (
        <>
            <h1>Users</h1>
            {users.map((user) => (
                <p key={user.id}>{user.name}</p>
            ))}
        </>
    );
}

export default Users;