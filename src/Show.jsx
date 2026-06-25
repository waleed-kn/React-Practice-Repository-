import { useState } from "react";
function Show() {
    const [show, setShow] = useState(false);
    const handleClick = () => {
        setShow(!show);
    };
    return (
        <>
            <button onClick={handleClick}>
                Change the Message
            </button>
            {show && <h1> Hello Muhammad Waleed</h1>}
        </>
    );
}
export default Show;