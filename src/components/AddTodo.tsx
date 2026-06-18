import { v4 as uuidv4 } from "uuid";
import React, { useState } from "react";
import { Todo } from "../App";

// AddTodoProps defines the type for the props passed to the AddTodo component.
// In TypeScript, we type callbacks as functions that accept specific arguments and return void (or another type).
type AddTodoProps = {
  onAddTodo: (newTodo: Todo) => void;
};

function AddTodo({ onAddTodo }: AddTodoProps) {
  // We initialize the todo state. Defaulting the status to "active" is a common UX pattern
  // so the user can quickly type a task and press enter without having to manually select a status.
  const [todo, setTodo] = useState<Todo>({
    id: "",
    text: "",
    status: "active",
    createdAt: new Date().toISOString(),
  });

  // This function handles changes for BOTH input (HTMLInputElement) and select (HTMLSelectElement) fields.
  // We use a React event type union to cover both event sources.
  const handleChange = function (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { id: key, value } = e.target;
    
    // We update the state dynamically. [key]: value uses JavaScript's dynamic object key assignment,
    // and TypeScript is smart enough to type-check it based on the Todo interface.
    setTodo((prevTodo) => ({ ...prevTodo, [key]: value }));
  };

  // Handles form submission. We type the event parameter as React.FormEvent.
  const handleSubmit = function (e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!todo.text.trim()) {
      alert("Please enter a valid todo text.");
      return;
    }

    const uniqueId = uuidv4();
    // We submit a copy of the todo with the generated unique ID and the current timestamp
    onAddTodo({ 
      ...todo, 
      id: uniqueId,
      createdAt: new Date().toISOString()
    });

    // Reset the state to defaults
    setTodo({
      id: "",
      text: "",
      status: "active",
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div className="add-todo-container">
      <h2 className="section-title">Add New Task</h2>
      <form onSubmit={handleSubmit} className="add-todo-form">
        <div className="input-group text-group">
          <label htmlFor="text" className="input-label">Task Description</label>
          <input
            type="text"
            id="text"
            className="input-field"
            placeholder="What needs to be done?"
            required
            value={todo.text}
            onChange={handleChange}
          />
        </div>
        
        <div className="input-group status-group">
          <label htmlFor="status" className="input-label">Initial Status</label>
          <select
            id="status"
            className="select-field"
            value={todo.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <button type="submit" className="btn-submit">
          Add Task
        </button>
      </form>
    </div>
  );
}

export default AddTodo;
