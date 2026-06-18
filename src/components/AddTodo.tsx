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
    status: "",
    createdAt: new Date().toISOString(),
  });

  const handleChange = function (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { id: key, value } = e.target;
    setTodo((prevTodo) => ({ ...prevTodo, [key]: value }));
  };

  const handleSubmit = function (e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const uniqueId = uuidv4();
    onAddTodo({ ...todo, id: uniqueId });

    setTodo({
      id: "",
      text: "",
      status: "",
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div>
      <h2>Add your first Todo</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="text">Todo</label>
          <input
            type="text"
            id="text"
            required
            value={todo.text}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="status">Status</label>
          <select
            id="status"
            required
            value={todo.status}
            onChange={handleChange}
          >
            <option value="" disabled>
              Select Status
            </option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <button type="submit">Add Todo</button>
      </form>
    </div>
  );
}

export default AddTodo;
