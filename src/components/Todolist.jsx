function TodoList({ todos, deleteTodo, editTodo }) {
  return (
    <ul>
      {todos.map((todo, index) => (
        <li key={index}>
          {todo}

          <button onClick={() => editTodo(index)}>
            Edit
          </button>

          <button onClick={() => deleteTodo(index)}>
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;