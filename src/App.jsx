import React, { useState, useMemo } from "react";
import "./App.css";

const FILTERS = {
  ALL: "all",
  COMPLETED: "completed",
  UPCOMING: "upcoming"
};

const TodoManager = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState(FILTERS.ALL);

  const addTask = () => {
    if (!text.trim()) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: text.trim(), completed: false }
    ]);
    setText("");
  };

  const deleteTask = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleTask = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const { total, completed, upcoming } = useMemo(() => ({
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    upcoming: todos.filter((t) => !t.completed).length
  }), [todos]);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case FILTERS.COMPLETED:
        return todos.filter((t) => t.completed);
      case FILTERS.UPCOMING:
        return todos.filter((t) => !t.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  return (
    <div className="todo-app">
      <h1>Todo Application</h1>

      <div className="add-section">
        <input
          className="todo-input"
          placeholder="Add a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button className="btn btn-add" onClick={addTask}>
          Add
        </button>
      </div>

      <div className="counts">
        <span className="count-badge">Total: {total}</span>
        <span className="count-badge">Upcoming: {upcoming}</span>
        <span className="count-badge">Completed: {completed}</span>
      </div>

      <div className="filters">
        {Object.entries(FILTERS).map(([label, value]) => (
          <button
            key={value}
            className={`btn filter-btn ${filter === value ? "active" : ""}`}
            onClick={() => setFilter(value)}
          >
            {label.charAt(0) + label.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <ul className="todo-list">
        {filteredTodos.length === 0 ? (
          <li className="empty-state">No tasks to show</li>
        ) : (
          filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item ${todo.completed ? "completed" : ""}`}
            >
              <span
                className="todo-text"
                onClick={() => toggleTask(todo.id)}
              >
                {todo.text}
              </span>
              <button
                className="btn btn-delete"
                onClick={() => deleteTask(todo.id)}
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default TodoManager;
