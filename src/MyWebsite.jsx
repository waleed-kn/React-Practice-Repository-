import { useEffect } from "react";

function MyWebsite() {
    useEffect(() => {
        alert("The Client visited the Website")
    }, []);
    return (
        <>
            <h1 >My Website</h1>
        </>

    );
}
export default MyWebsite;