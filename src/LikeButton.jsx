import { useState } from "react";
function LikeButton() {
    const [Like, setLike] = useState(0);
    return (
        <div>
            <h1>Like {Like}</h1>
            <button onClick={() => {
                setLike(Like + 1)
            }}>Like It</button>
        </div>
    );

}
export default LikeButton;