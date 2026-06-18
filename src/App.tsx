import React, { useState, useEffect } from "react";
import AddTodo from "./components/AddTodo";
import Todos from "./components/Todos";

type TodoStatus = "" | "active" | "completed";

// The Todo interface defines the structure of our todo item.
// In TypeScript, interfaces are excellent for defining public APIs or objects.
export interface Todo {
  id: string;
  text: string;
  status: TodoStatus;
  createdAt?: string;
}

function App() {
  // We use a "lazy initializer" function here.
  // Instead of passing the value directly, passing a function ensures localStorage is read ONLY once when the component mounts.
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem("ts_todos");
    if (savedTodos) {
      try {
        // We cast the parsed JSON as Todo[] using 'as Todo[]' so TypeScript knows its shape.
        return JSON.parse(savedTodos) as Todo[];
      } catch (error) {
        console.error("Failed to parse todos from localStorage", error);
      }
    }
    return [];
  });

  // Keep localStorage in sync with our state.
  // The dependency array [todos] ensures this runs every time the todos list changes.
  useEffect(() => {
    localStorage.setItem("ts_todos", JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = function (newTodo: Todo) {
    const isDuplicatedTodo = todos.find((todo) => todo.id === newTodo.id);
    if (isDuplicatedTodo) {
      alert("Todo has already been added.");
    } else {
      setTodos((prevTodos) => [...prevTodos, newTodo]);
    }
  };

  const handleDeleteTodo = function (todoId: string) {
    if (confirm("Are you sure you want to delete this todo?")) {
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== todoId));
    }
  };

  // Updates an existing todo item by matching its ID.
  const handleUpdateTodo = function (updatedTodo: Todo) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === updatedTodo.id ? updatedTodo : todo))
    );
  };

  return (
    <div>
      <AddTodo onAddTodo={handleAddTodo} />
      <Todos
        todos={todos}
        onDeleteTodo={handleDeleteTodo}
        onUpdateTodo={handleUpdateTodo}
      />
    </div>
  );
}

export default App;
