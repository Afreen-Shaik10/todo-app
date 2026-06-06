import { useState, useEffect } from "react";

function TodoForm({
    addTask,
    editIndex,
    editText,
    updateTask,
}) {
    const [task, setTask] = useState("");

    useEffect(() => {
        if (editIndex !== null) {
            setTask(editText);
        }
    }, [editIndex, editText]);

    function handleSubmit(e) {
        e.preventDefault();

        if (!task.trim()) {
            return;
        }

        if (editIndex !== null) {
            updateTask(task);
        } else {
            addTask(task);
        }

        setTask("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter a task"
                value={task}
                onChange={(e) =>
                    setTask(e.target.value)
                }
            />

            <button type="submit">
                {editIndex !== null
                    ? "Update Task"
                    : "Add Task"}
            </button>
        </form>
    );
}

export default TodoForm;