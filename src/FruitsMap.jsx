function FruitsMap() {
    const Fruits = ["Orange", "Mango", "Banana"]
    return (
        <>
            <ul>
                {Fruits.map((Names) => (
                    <li>{Names}</li>
                ))}
            </ul>
        </>
    );

}
export default FruitsMap;