import { useState } from "react";
function Add() {
    const [age, setAge] = useState(21);
    const IncreaseAge = () => {
        setAge(age + 1)
    }
    const decreaseAge = () => {
        if (age > 0) {
            setAge(age - 1);
        }
    }
    return (
        <>
            <h1>Age{age}</h1>
            <button onClick={IncreaseAge}
            >
                + increase Age
            </button>
            <button onClick={decreaseAge}>
                - Decrement Age

            </button>
        </>
    );
}
export default Add;