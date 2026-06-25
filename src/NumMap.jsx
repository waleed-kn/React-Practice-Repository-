function NumMap() {

    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    return (
        <>
            {numbers.map((num) => (
                <h1>{num}</h1>
            ))}

        </>
    )

}
export default NumMap;