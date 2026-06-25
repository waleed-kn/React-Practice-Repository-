import { useState } from "react";
function Controller() {
    const [name, setName] = useState("");

    return (
        <>
            <h1>Write Something in it To Display it  {name}</h1>
            <input type="text"
                value={name}
                onChange={(e) => setName(e.target.value)} />

        </>
    );
}

export default Controller;