import { useState } from "react";
import "./Form.css";
function Form({ todos, settodos }) {
  const [todo, settodo] = useState({ name: "", done: false });

  function handleChange(e) {
    settodo({ name: e.target.value, done: false });
  }

  function changeSubmit(e) {
    e.preventDefault();
    settodos([...todos, todo]);
    settodo({ name: "", done: false });
  }
  return (
    <>
      <form className="form" onSubmit={(e) => changeSubmit(e)}>
        <div style={{ display: "flex" }}>
          <input
            className="input_box"
            onChange={(e) => handleChange(e)}
            type="text"
            placeholder="Enter the task"
            value={todo.name}
          ></input>
          <button className=" submitBtn" type="submit">
            Submit
          </button>
        </div>
      </form>
    </>
  );
}
export default Form;
