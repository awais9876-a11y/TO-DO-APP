import { useState } from "react";
import Todoitem from "./TodoItem";
import Form from "./Form";
import TodoList from "./TodoList";
import Footer from "./Footer";

function Todo() {
  const [todos, settodos] = useState([]);
  const completedTask = todos.filter((todo) => todo.done === true).length;
  const totalTask = todos.length;
  return (
    <>
      <Form todos={todos} settodos={settodos} />
      <TodoList todos={todos} settodos={settodos} />
      <Footer completedTask={completedTask} totalTask={totalTask}></Footer>
    </>
  );
}

export default Todo;
