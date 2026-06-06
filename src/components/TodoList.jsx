import TodoItem from "./TodoItem";

function TodoList({
    tasks,
    deleteTask,
    toggleTask,
    editTask,
}) {
    if (tasks.length === 0) {
        return <h3>No Tasks Found</h3>;
    }

    return (
        <div>
            <h2>Tasks</h2>

            {tasks.map((task, index) => (
                <TodoItem
                    key={index}
                    task={task}
                    index={index}
                    deleteTask={deleteTask}
                    toggleTask={toggleTask}
                    editTask={editTask}
                />
            ))}
        </div>
    );
}

export default TodoList;