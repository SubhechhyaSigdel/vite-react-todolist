import React, { useState } from "react";
import TodoItem from "./TodoItem";
import "./TodoList.css";

function TodoList({ tasks, setTasks }) {
  // <-- tasks and setTasks are props
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
  });

  const addTask = () => {
    if (!newTask.title.trim()) return;

    setTasks([
      ...tasks,
      {
        ...newTask,
        id: Date.now(),
        completed: false,
      },
    ]);

    setNewTask({
      title: "",
      description: "",
      dueDate: "",
      priority: "Medium",
    });
  };

  return (
    <>
      <h1 className="app-title">Vite React To-Do List</h1>

      <div className="todo-container">
        {/* Input Section */}
        <div className="input-section">
          <input
            type="text"
            placeholder="Title"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          />
          <input
            type="text"
            placeholder="Description"
            value={newTask.description}
            onChange={(e) =>
              setNewTask({ ...newTask, description: e.target.value })
            }
          />
          <input
            type="date"
            value={newTask.dueDate}
            onChange={(e) =>
              setNewTask({ ...newTask, dueDate: e.target.value })
            }
          />
          <select
            value={newTask.priority}
            onChange={(e) =>
              setNewTask({ ...newTask, priority: e.target.value })
            }>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <button onClick={addTask}>Add Task</button>
        </div>

        {/* Task List */}
        <ul>
          {tasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              tasks={tasks}
              setTasks={setTasks}
            />
          ))}
        </ul>

        <div className="footer-credit">Designed & Developed by Suv</div>
      </div>
    </>
  );
}

export default TodoList;
