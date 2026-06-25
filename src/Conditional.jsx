function Conditional() {
    const Loggin = true;
    return (
        <>
            {Loggin ? <h1>Welcome Back </h1> : <h1>Please Login</h1>}
        </>
    )
}
export default Conditional;