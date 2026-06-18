import React, { useState } from "react";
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
  const [todos, setTodos] = useState<Todo[]>([]);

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

  return (
    <div>
      <AddTodo onAddTodo={handleAddTodo} />
      <Todos todos={todos} onDeleteTodo={handleDeleteTodo} />
    </div>
  );
}

export default App;
