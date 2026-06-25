import { useState } from "react";
function Email() {
    const [email, setEmail] = useState(" ");
    return (
        <div>
            <input type="email"
                placeholder="Type Email"
                onChange={(e) => setEmail(e.target.value)} />
            <p>{email}</p>
        </div>
    )
}
export default Email;