import React, { useState } from "react";
import { Todo } from "../App";

// We define the Props interface for our TodoItem component.
// In TypeScript, naming props interfaces/types as ComponentNameProps is a standard convention.
type TodoItemProps = {
  todo: Todo;
  onDeleteTodo: (todoId: string) => void;
  onUpdateTodo: (updatedTodo: Todo) => void;
};

function TodoItem({ todo, onDeleteTodo, onUpdateTodo }: TodoItemProps) {
  // We manage editing state locally.
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editText, setEditText] = useState<string>(todo.text);
  const [editStatus, setEditStatus] = useState<Todo["status"]>(todo.status);

  // Toggles the completed status when the checkbox is clicked
  const handleToggleComplete = () => {
    onUpdateTodo({
      ...todo,
      status: todo.status === "completed" ? "active" : "completed",
    });
  };

  const handleSave = () => {
    if (!editText.trim()) {
      alert("Todo text cannot be empty.");
      return;
    }
    // We update the todo with the edited values and exit edit mode
    onUpdateTodo({
      ...todo,
      text: editText,
      status: editStatus,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    // Revert inputs back to the current todo values
    setEditText(todo.text);
    setEditStatus(todo.status);
    setIsEditing(false);
  };

  // Helper to format creation dates nicely
  const formatDate = (dateStr?: string): string => {
    if (!dateStr) return "";
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className={`todo-item ${todo.status === "completed" ? "completed" : ""}`}>
      {isEditing ? (
        // EDIT MODE
        <div className="todo-item-edit-form">
          <input
            type="text"
            className="todo-edit-input"
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEditText(e.target.value)
            }
            required
            autoFocus
          />
          <select
            className="todo-edit-select"
            value={editStatus}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setEditStatus(e.target.value as Todo["status"])
            }
          >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
          <div className="todo-item-actions">
            <button className="btn-save" onClick={handleSave}>
              Save
            </button>
            <button className="btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        // NORMAL VIEW MODE
        <>
          <div className="todo-item-content">
            <label className="checkbox-container">
              <input
                type="checkbox"
                checked={todo.status === "completed"}
                onChange={handleToggleComplete}
              />
              <span className="checkmark"></span>
            </label>
            <div className="todo-item-details">
              <p className="todo-text">{todo.text}</p>
              <div className="todo-meta">
                <span className={`status-badge ${todo.status}`}>
                  {todo.status}
                </span>
                {todo.createdAt && (
                  <span className="todo-date">{formatDate(todo.createdAt)}</span>
                )}
              </div>
            </div>
          </div>
          <div className="todo-item-actions">
            <button className="btn-edit" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <button
              className="btn-delete"
              onClick={() => onDeleteTodo(todo.id)}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TodoItem;
