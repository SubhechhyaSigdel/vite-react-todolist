import React from "react";

function TodoItem({ task, tasks, setTasks }) {
  const toggleComplete = () => {
    const updated = tasks.map((t) =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    );
    setTasks(updated);
  };

  const editTask = (field, value) => {
    const updated = tasks.map((t) =>
      t.id === task.id ? { ...t, [field]: value } : t
    );
    setTasks(updated);
  };

  const deleteTask = () => {
    const updated = tasks.filter((t) => t.id !== task.id);
    setTasks(updated);
  };

  return (
    <li
      className={`task-item ${task.completed ? "completed-task" : ""}`}
      data-priority={task.priority}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={toggleComplete}
      />
      <input
        type="text"
        value={task.title}
        onChange={(e) => editTask("title", e.target.value)}
        className={task.completed ? "completed" : ""}
        placeholder="Title"
      />
      <input
        type="text"
        value={task.description}
        onChange={(e) => editTask("description", e.target.value)}
        placeholder="Description"
      />
      <input
        type="date"
        value={task.dueDate}
        onChange={(e) => editTask("dueDate", e.target.value)}
      />
      <select
        value={task.priority}
        onChange={(e) => editTask("priority", e.target.value)}>
        <option value="High">High</option>
        <option value="Medium">Medium</option>
        <option value="Low">Low</option>
      </select>

      <button className="delete-btn" onClick={deleteTask}>
        ✕
      </button>
    </li>
  );
}

export default TodoItem;
