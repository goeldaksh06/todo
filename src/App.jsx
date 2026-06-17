import { useState } from "react";
import TodoForm from "./components/Todoform";
import TodoList from "./components/Todolist";

function App() {
  const [todos, setTodos] = useState(["Learn React"]);
  const [task, setTask] = useState("");

  const addTodo = () => {
    if (task.trim() === "") return;

    setTodos([...todos, task]);
    setTask("");
  };

  const deleteTodo = (indexToDelete) => {
    setTodos(
      todos.filter((_, index) => index !== indexToDelete)
    );
  };

  const editTodo = (indexToEdit) => {
    const newTask = prompt("Edit Todo:", todos[indexToEdit]);

    if (newTask && newTask.trim() !== "") {
      const updatedTodos = [...todos];
      updatedTodos[indexToEdit] = newTask;
      setTodos(updatedTodos);
    }
  };

  return (
    <>
      <h1>Todo App</h1>

      <TodoForm
        task={task}
        setTask={setTask}
        addTodo={addTodo}
      />

      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        editTodo={editTodo}
      />
    </>
  );
}

export default App;