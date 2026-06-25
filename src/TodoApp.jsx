import { useState } from "react";

function TodoApp() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    // Add task
    const addTask = () => {
        if (task.trim() === "") return;

        setTasks([...tasks, task]);
        setTask(""); // clear input
    };

    // Delete task
    const deleteTask = (index) => {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Todo App</h1>

            {/* Input */}
            <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter task"
            />

            <button onClick={addTask}>Add</button>

            {/* List */}
            <ul>
                {tasks.map((t, index) => (
                    <li key={index}>
                        {t}{" "}
                        <button onClick={() => deleteTask(index)}>
                            ❌
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoApp;