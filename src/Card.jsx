function Card(props) {
    return (
        <div className="card">
            <h1>Name {props.name}</h1>
            <h1>Age {props.age}</h1>
            <h1>Student {props.isStudent ? "yes" : "no"}</h1>
        </div>

    );
}
export default Card;