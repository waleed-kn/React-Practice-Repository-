function MapObject() {
    const users = [
        { id: 1, name: "ali", age: 20 },
        { id: 2, name: "waleed", age: 21 },
        { id: 3, name: "khan", age: 21 }
    ];
    return (
        <>
            {users.map((user) => (
                <div>
                    <h1>{user.id}</h1>
                    <h2>{user.name}</h2>
                    <h3>{user.age}</h3>
                </div>

            ))}

        </>
    );

}
export default MapObject;