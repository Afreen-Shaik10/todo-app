function TodoItem({
    task,
    index,
    deleteTask,
    toggleTask,
    editTask,
}) {
    return (
        <div className="task">
            <div>
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(index)}
                />

                <span
                    className={
                        task.completed
                            ? "completed"
                            : ""
                    }
                >
                    {task.text}
                </span>
            </div>

            <div>
                <button
                    onClick={() => editTask(index)}
                >
                    Edit
                </button>

                <button
                    onClick={() => deleteTask(index)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TodoItem;