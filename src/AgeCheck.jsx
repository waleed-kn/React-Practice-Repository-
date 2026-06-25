function AgeCheck() {
    const AgeIs = 13;
    return (
        <>
            {AgeIs >= 18 ? <h1> Adult</h1> : <h1>Not Adult</h1>}
        </>
    )
}
export default AgeCheck;