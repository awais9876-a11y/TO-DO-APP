import styles from "./TodoItem.module.css";
function Todoitem({ item, todos, settodos }) {
  function handleDelete(item) {
    console.log("button clicked for the item ", item.name);
    settodos(todos.filter((todo) => todo.name !== item));
  }

  function handleClick(name) {
    console.log("item clicked", name);
    settodos(
      todos.map((todo) =>
        todo.name === name
          ? { ...todo, done: !todo.done }
          : { ...todo, done: todo.done },
      ),
    );
  }

  const classStyle = item.done ? styles.completed : "";
  return (
    <>
      <div key={item.name} className="item">
        <div className={styles.itemName}>
          <span className={classStyle} onClick={() => handleClick(item.name)}>
            {item.name}
          </span>
          <span>
            <button
              onClick={() => handleDelete(item.name)}
              className={styles.deleteBtn}
            >
              X
            </button>
          </span>
        </div>
      </div>
    </>
  );
}

export default Todoitem;
