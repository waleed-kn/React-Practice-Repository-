function MapObject() {
    const users = [
        { id: 1, name: "ali", age: 20 },
        { id: 2, name: "waleed", age: 21 },
        { id: 3, name: "khan", age: 21 }
    ];
    return (
        <>
            {users.map((user) => (
                <div key={user.id}>
                    <h2>{user.name}</h2>
                    <p>Age: {user.age}</p>
                </div>
            ))}
        </>
    );

}
export default MapObject;