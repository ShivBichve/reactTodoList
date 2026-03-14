import React, { useState } from 'react'

function Todo({ todo, index, removeTodo, updateTodo }) {

  const [todoMsg, setTodoMsg] = useState(todo);
  const [isTodoEditable, setIsTodoEditable] = useState(false);

  const handleEdit = () => {
    if (isTodoEditable) {
      updateTodo(index, todoMsg);
    }
    setIsTodoEditable(!isTodoEditable);
  }

  return (
    <>
      <input
        type="text"
        className="todo-input"
        readOnly={!isTodoEditable}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
      />

      {/* <button
        className="edit-btn"
        onClick={handleEdit}
      >
        {isTodoEditable ? "Save" : "Edit"}
      </button>

      <button
        className="delete-btn"
        onClick={() => removeTodo(index)}
      >
        ❌
      </button> */}
      <div className="btn-group">
        <button
          className="edit-btn"
          onClick={handleEdit}
        >
          {isTodoEditable ? "Save" : "Edit"}
        </button>

        <button
          className="delete-btn"
          onClick={() => removeTodo(index)}
        >
          ❌
        </button>
      </div>
    </>
  )
}

export default Todo