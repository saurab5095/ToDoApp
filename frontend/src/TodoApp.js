import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/todos";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  const getTodos = async () => {
    const res = await axios.get(API_BASE);
    setTodos(res.data);
  };

  useEffect(() => {
    getTodos();
  }, []);

  const addTodo = async () => {
    if (!task.trim()) return alert("Enter a task!");
    const res = await axios.post(API_BASE, { task });
    setTodos([res.data, ...todos]);
    setTask("");
  };

  const toggleComplete = async (id, status) => {
    const newStatus = status === "pending" ? "completed" : "pending";
    const res = await axios.put(`${API_BASE}/${id}`, { status: newStatus });

    setTodos(todos.map((t) => (t._id === id ? res.data : t)));
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API_BASE}/${id}`);
    setTodos(todos.filter((t) => t._id !== id));
  };

  const clearCompleted = async () => {
    const completed = todos.filter((t) => t.status === "completed");
    for (let todo of completed) {
      await axios.delete(`${API_BASE}/${todo._id}`);
    }
    getTodos();
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>✔ To-Do App</h1>

        <div style={styles.inputRow}>
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Add a new task..."
            style={styles.input}
          />
          <button style={styles.addBtn} onClick={addTodo}>
            Add
          </button>
        </div>

        <p style={styles.count}>
          Total tasks: <b>{todos.length}</b>
        </p>

        <div style={{ marginTop: 20 }}>
          {todos.length === 0 ? (
            <p style={styles.noTask}>No tasks added yet.</p>
          ) : (
            todos.map((todo) => (
              <div key={todo._id} style={styles.todoRow}>
                <input
                  type="checkbox"
                  checked={todo.status === "completed"}
                  onChange={() => toggleComplete(todo._id, todo.status)}
                />

                <span
                  style={{
                    ...styles.todoText,
                    textDecoration:
                      todo.status === "completed" ? "line-through" : "none",
                    opacity: todo.status === "completed" ? 0.5 : 1,
                  }}
                >
                  {todo.task}
                </span>

                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteTodo(todo._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        {todos.some((t) => t.status === "completed") && (
          <button style={styles.clearBtn} onClick={clearCompleted}>
            Clear Completed
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: "#f3f4f6",
    height: "100vh",
    paddingTop: 50,
  },
  card: {
    maxWidth: 600,
    margin: "auto",
    background: "white",
    padding: 30,
    borderRadius: 20,
    boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
  },
  heading: {
    textAlign: "center",
    fontSize: 32,
    marginBottom: 20,
  },
  inputRow: {
    display: "flex",
    gap: 10,
  },
  input: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    border: "1px solid #ddd",
    fontSize: 16,
  },
  addBtn: {
    background: "#2563eb",
    color: "white",
    padding: "12px 20px",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 16,
    transition: "0.3s",
  },
  count: {
    marginTop: 10,
    color: "#6b7280",
  },
  todoRow: {
    background: "#f9fafb",
    padding: 15,
    marginTop: 10,
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    gap: 15,
    borderLeft: "5px solid #f59e0b",
  },
  todoText: {
    flex: 1,
    fontSize: 18,
  },
  deleteBtn: {
    background: "#dc2626",
    color: "white",
    padding: "8px 12px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
  },
  clearBtn: {
    marginTop: 20,
    width: "100%",
    padding: 12,
    background: "#111827",
    color: "white",
    borderRadius: 10,
    border: "none",
    cursor: "pointer",
  },
  noTask: {
    textAlign: "center",
    color: "gray",
    marginTop: 20,
  },
};

export default TodoApp;
