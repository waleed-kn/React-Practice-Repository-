import { useState } from "react";


function ShoppingCard() {
    const [items, setItems] = useState([]);

    return (
        <div>
            <h1>Cart Items</h1>

            <p>{items.join(", ") || "Cart is empty"}</p>

            <button onClick={() => setItems([...items, "Laptop"])}>
                Add Laptop
            </button>
        </div>
    );
}

export default ShoppingCard;