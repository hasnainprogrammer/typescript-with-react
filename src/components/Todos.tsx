import { Todo } from "../App";
import TodoItem from "./TodoItem";

type TodosProps = {
  todos: Todo[];
  onDeleteTodo: (todoId: string) => void;
};

function Todos({ todos, onDeleteTodo }: TodosProps) {
  if (!todos.length) return <p>There is not todos at the moment.</p>;

  return todos.map((todo) => (
    <TodoItem key={todo.id} todo={todo} onDeleteTodo={onDeleteTodo} />
  ));
}

export default Todos;
