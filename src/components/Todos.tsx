import { Todo } from "../App";
import TodoItem from "./TodoItem";

type TodosProps = {
  todos: Todo[];
  onDeleteTodo: (todoId: string) => void;
  onUpdateTodo: (updatedTodo: Todo) => void;
};

function Todos({ todos, onDeleteTodo, onUpdateTodo }: TodosProps) {
  if (!todos.length) return <p>There is no todos at the moment.</p>;

  return todos.map((todo) => (
    <TodoItem
      key={todo.id}
      todo={todo}
      onDeleteTodo={onDeleteTodo}
      onUpdateTodo={onUpdateTodo}
    />
  ));
}

export default Todos;
