import Todoitem from "./TodoItem";
import "./TodoList.css";
function TodoList({ todos, settodos }) {
  const sortedTodos = todos
    .slice()
    .sort((a, b) => Number(a.done) - Number(b.done));
  return (
    <>
      <div>
        {sortedTodos.map((items) => (
          <h3 key={items.name} className="list">
            <Todoitem item={items} todos={todos} settodos={settodos} />
          </h3>
        ))}
      </div>
    </>
  );
}
export default TodoList;
