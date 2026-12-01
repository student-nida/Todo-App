import React from "react";
import { useState } from "react";
function UpdateTodo({ selectedTodo, todos, setTodos, setSelectedTodo }) {
  // console.log("in Update",selectedTodo)
  const oldVal = selectedTodo.task;
  /*const [editId, setEditId] = useState(null);*/
  const [task, setTask] = useState(oldVal);
  const [date, setDate] = useState(selectedTodo.date);
  console.log("in update task", task);
  // Open popup

  // Update Todo

  function updateTodo() {
    const updatedTodos = todos.map((todo) => {
      if (selectedTodo.id === todo.id) {
        // console.log("in update Function",task)
        return {
          ...todo,

          task: task,
          date: date,
        };
      }

      return todo;
    });

    setTodos(updatedTodos);
    closePopup();
  }

  // Close popup
  function closePopup() {
    setSelectedTodo(null);
    setTask("");
    setDate("");
  }
  return (
    <div>
      <h1>Good</h1>
      {/* POPUP FORM */}

      {selectedTodo.id !== null && (
        <div className="overlay">
          <div className="popup">
            <h2>Update Todo</h2>

            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Enter task"
            />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <div className="buttons">
              <button onClick={updateTodo}>Save Changes</button>

              <button onClick={closePopup}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UpdateTodo;
