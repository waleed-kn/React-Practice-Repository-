import { useState, useEffect } from "react";
function Github() {
    const [users, setUser] = useState([]);
    const [waiting, setwaiting] = useState(true);
    useEffect(() => {
        fetch("https://api.github.com/users")
            .then((res) => res.json())
            .then((data) => {
                setUser(data);
                setwaiting(false);
            });

    }, []);
    if (waiting) return <p> Data is Fetching Please Wait</p>
    return (

        <>
            <h1>Github Users</h1>
            {users.map((user) => (
                <h1 key={user.id}>{user.login}</h1>
            ))}



        </>
    );
}
export default Github;