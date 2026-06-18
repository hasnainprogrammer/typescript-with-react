import React from "react";
import { Todo } from "../App";

type TodoItemProps = {
  todo: Todo;
  onDeleteTodo: (todoId: string) => void;
};

function TodoItem({ todo, onDeleteTodo }: TodoItemProps) {
  return (
    <div key={todo.id}>
      <div>
        <p>{todo.text}</p>
        <span>{todo.status}</span>
        <p>{todo.createdAt}</p>
      </div>
      <div>
        <button>Edit</button>
        <button onClick={() => onDeleteTodo(todo.id)}>Delete</button>
      </div>
    </div>
  );
}

export default TodoItem;
