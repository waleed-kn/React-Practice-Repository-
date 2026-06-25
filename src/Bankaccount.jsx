
import { useState } from 'react';
function Bankaccount() {
    const [balance, setBalance] = useState(0);
    return (
        <div>
            <h1>Balance {balance}</h1>
            <button onClick={() => {
                setBalance(balance + 1000)
            }}>deposit 1000</button>

        </div>
    )
}
export default Bankaccount;