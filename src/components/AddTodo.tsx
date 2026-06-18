import { v4 as uuidv4 } from "uuid";
import React, { useState } from "react";
import { Todo } from "../App";

type AddTodoProps = {
  onAddTodo: (newTodo: Todo) => void;
};

function AddTodo({ onAddTodo }: AddTodoProps) {
  const [todo, setTodo] = useState<Todo>({
    id: "",
    text: "",
    status: "active",
    createdAt: new Date().toISOString(),
  });

  const handleChange = function (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { id: key, value } = e.target;
    
    setTodo((prevTodo) => ({ ...prevTodo, [key]: value }));
  };
  const handleSubmit = function (e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!todo.text.trim()) {
      alert("Please enter a valid todo text.");
      return;
    }

    const uniqueId = uuidv4();
    onAddTodo({ 
      ...todo, 
      id: uniqueId,
      createdAt: new Date().toISOString()
    });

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
