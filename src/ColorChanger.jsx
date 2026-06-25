import { useState } from "react";
function ColorChanger() {
    const [color, setColor] = useState("Red");

    return (
        <>
            <h1>{color}</h1>
            <button onClick={() => setColor("blue")}>
                blue

            </button>

            <button onClick={() => setColor("green")}>
                Green
            </button>
            <button onClick={() => setColor("Yellow")}>
                Yellow
            </button>
            <button onClick={() => setColor("Aronge")}>Orange</button>
        </>
    );
}
export default ColorChanger;