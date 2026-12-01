import React, { useState } from "react";
import "./App.css";
import UpdateTodo from "./Component/UpdateTodo";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, task: "Learn React", date: "2026-11-26", status: "Pending" },
    { id: 2, task: "Learn Node.js", date: "2026-11-27", status: "Pending" },
    { id: 3, task: "Learn MongoDB", date: "2026-11-28", status: "Completed" },
  ]);

  function toggleStatus(id) {
    // console.log(id);
    const updatedTodos = todos.map((todo) => {
      //console.log(todo);
      if (todo.id === id) {
        return {
          ...todo,
          status: todo.status === "Pending" ? "Completed" : "Pending",
        };
      }
      return todo;
    });
    //console.log(updatedTodos);
    setTodos(updatedTodos);
    //console.log(todos);
  }
  function deleteTodo(id) {
    //setTodostodos = (todos.filter(todo=> todo.id !== id))
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  const [filteredTodo, setFilteredTodo] = useState([]);
  //The below function must have button value to decide what to filter
  function filterTodo(status) {
    if (status === "All") {
      setFilteredTodo(todos);
    } else {
      const todo = todos.filter((todo) => todo.status === status);

      setFilteredTodo(todo);
    }
  }
  const [selectedTodo, setSelectedTodo] = useState(null);

  // Update button click
  function update(todo) {
    setSelectedTodo(todo);
  }
  // console.log(selectedTodo);
  return (
    <div className="container">
      <button onClick={() => filterTodo("All")}>All</button>

      <button onClick={() => filterTodo("Pending")}>Pending</button>

      <button onClick={() => filterTodo("Completed")}>Completed</button>
      <h1>Todo List</h1>

      {todos.map((todo) => (
        <div className="todo" key={todo.id}>
          <h3>{todo.task}</h3>
          <p>{todo.date}</p>
          <button onClick={() => update(todo)}>Update</button>
          <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          <input
            value={todo.status}
            type="checkbox"
            checked={todo.status === "Completed"}
            onChange={() => toggleStatus(todo.id)}
          />
        </div>
      ))}
      <button onClick={() => filterTodo("All")}>All</button>

      <button onClick={() => filterTodo("Pending")}>Pending</button>

      <button className="complete" onClick={() => filterTodo("Completed")}>
        Completed
      </button>
      {filteredTodo.map((todo) => (
        <div key={todo.id}>
          <h3>{todo.task}</h3>
          <p>{todo.date}</p>
          <p>{todo.status}</p>
        </div>
      ))}
      {selectedTodo !== null && (
        <UpdateTodo
          selectedTodo={selectedTodo}
          todos={todos}
          setTodos={setTodos}
          setSelectedTodo={setSelectedTodo}
        />
      )}
    </div>
  );
}

export default App;
