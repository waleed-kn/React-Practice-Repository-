function Map() {
    const names = ["Ali ", "khan", "waleed"];
    return (
        <>
            {names.map((name) => (
                <h2>{name}</h2>

            ))}

        </>
    );

}
export default Map;