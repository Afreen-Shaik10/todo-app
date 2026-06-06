import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  function addTask(task) {
    const newTask = {
      text: task,
      completed: false,
    };

    setTasks((prevTasks) => [
      ...prevTasks,
      newTask,
    ]);
  }

  function deleteTask(indexToDelete) {
    setTasks(
      tasks.filter(
        (_, index) =>
          index !== indexToDelete
      )
    );
  }

  function toggleTask(index) {
    setTasks((prevTasks) =>
      prevTasks.map((task, i) =>
        i === index
          ? {
            ...task,
            completed: !task.completed,
          }
          : task
      )
    );
  }

  function editTask(index) {
    setEditIndex(index);
  }

  function updateTask(updatedText) {
    const updatedTasks = [...tasks];

    updatedTasks[editIndex].text =
      updatedText;

    setTasks(updatedTasks);
    setEditIndex(null);
  }

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  return (
    <div className="container">
      <h1>Todo App</h1>

      <p>Total Tasks: {tasks.length}</p>
      <p>Completed Tasks: {completedTasks}</p>
      <p>Pending Tasks: {pendingTasks}</p>

      <TodoForm
        addTask={addTask}
        editIndex={editIndex}
        editText={
          editIndex !== null
            ? tasks[editIndex].text
            : ""
        }
        updateTask={updateTask}
      />

      <TodoList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
        editTask={editTask}
      />
    </div>
  );
}

export default App;