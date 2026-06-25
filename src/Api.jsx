import { useState, useEffect } from 'react';
function Api() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true); // 

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading...</p>;

    return (
        <>
            <h1>Users</h1>
            {users.map((user) => (
                <p key={user.id}>{user.name}</p>
            ))}
        </>
    );
}
export default Api;