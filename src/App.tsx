import React, { useState, useEffect } from "react";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

type TodoStatus = "" | "active" | "completed";

export interface Todo {
  id: string;
  text: string;
  status: TodoStatus;
  createdAt?: string;
}

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem("ts_todos");
    if (savedTodos) {
      try {
        return JSON.parse(savedTodos) as Todo[];
      } catch (error) {
        console.error("Failed to parse todos from localStorage", error);
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem("ts_todos", JSON.stringify(todos));
  }, [todos]);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleAddTodo = function (newTodo: Todo) {
    const isDuplicatedTodo = todos.find(
      (todo) => todo.text.toLowerCase().trim() === newTodo.text.toLowerCase().trim()
    );
    if (isDuplicatedTodo) {
      alert("A task with the same text already exists.");
    } else {
      setTodos((prevTodos) => [...prevTodos, newTodo]);
    }
  };

  const handleDeleteTodo = function (todoId: string) {
    if (confirm("Are you sure you want to delete this todo?")) {
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== todoId));
    }
  };

  const handleUpdateTodo = function (updatedTodo: Todo) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo))
    );
  };

  const handleClearCompleted = function () {
    if (confirm("Are you sure you want to clear all completed todos?")) {
      setTodos((prevTodos) =>
        prevTodos.filter((todo) => todo.status !== "completed")
      );
    }
  };

  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.status === "completed").length;
  const activeCount = totalCount - completedCount;
  const completionPercentage =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const filteredAndSortedTodos = todos
    .filter((todo) => {
      if (filter === "active") return todo.status === "active";
      if (filter === "completed") return todo.status === "completed";
      return true;
    })
    .filter((todo) => {
      return todo.text.toLowerCase().includes(searchQuery.toLowerCase());
    })
    .sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA;
    });

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">TaskFlow</h1>
        <p className="app-subtitle">A Premium TypeScript-powered Task Manager</p>
      </header>

      {/* Stats Dashboard Card */}
      <section className="stats-card">
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-value">{totalCount}</span>
            <span className="stat-label">Total Tasks</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{activeCount}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{completedCount}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        {totalCount > 0 && (
          <div className="progress-section">
            <div className="progress-bar-container">
              <div
                className="progress-bar-fill"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
            <div className="progress-meta">
              <span>Progress</span>
              <span>{completionPercentage}% completed</span>
            </div>
          </div>
        )}
      </section>

      {/* Todo Form Section */}
      <section className="form-section">
        <AddTodo onAddTodo={handleAddTodo} />
      </section>

      {/* Filters and Controls */}
      <section className="controls-section">
        <div className="search-wrapper">
          <input
            type="text"
            placeholder="Search tasks..."
            className="search-input"
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearchQuery(e.target.value)
            }
          />
        </div>

        <div className="filters-wrapper">
          <div className="tabs-container">
            <button
              className={`tab-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All
            </button>
            <button
              className={`tab-btn ${filter === "active" ? "active" : ""}`}
              onClick={() => setFilter("active")}
            >
              Active
            </button>
            <button
              className={`tab-btn ${filter === "completed" ? "active" : ""}`}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
          </div>

          {completedCount > 0 && (
            <button className="btn-clear" onClick={handleClearCompleted}>
              Clear Completed
            </button>
          )}
        </div>
      </section>

      {/* Todos List Section */}
      <main className="list-section">
        <Todos
          todos={filteredAndSortedTodos}
          onDeleteTodo={handleDeleteTodo}
          onUpdateTodo={handleUpdateTodo}
        />
      </main>
    </div>
  );
}

export default App;
