import { useState } from "react";
function ProfileCreator() {
    const [name, setName] = useState(" ");
    const [Age, setAge] = useState(" ");
    return (
        <>
            <h1> Profile Creation</h1>
            <input type="text"
                placeholder="Enter Name"
                onChange={(e) => setName(e.target.value)} />
            <input type="text"
                placeholder="Enter Age"
                onChange={(e) => setAge(e.target.value)} />
            <h2>name: {name}</h2>
            <h2>Age: {Age}</h2>

        </>
    )
}
export default ProfileCreator;