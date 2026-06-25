function TodoList() {
    const Todo = [
        "AWS",
        "NExtJS",
        "React"
    ]
    return (
        <>
            <ul>
                {Todo.map((list) => (
                    <li>{list}</li>
                ))}
            </ul>
        </>
    );
}
export default TodoList;