import { useState } from "react";
function Button() {
    const [Like, setLike] = useState(false);
    return (
        <>
            <button onClick={() => setLike("true")}>
                Click the Button to like it
            </button>
            {Like && <h1>You Liked the video</h1>}
        </>
    )
}
export default Button;