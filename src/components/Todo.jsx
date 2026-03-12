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
        className="border px-3 py-1"
        readOnly={!isTodoEditable}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
      />

      <button
        className='bg-yellow-500 px-3 py-1 rounded-lg'
        onClick={handleEdit}
      >
        {isTodoEditable ? "Save" : "Edit"}
      </button>

      <button
        className='bg-red-500 px-3 py-1 rounded-lg'
        onClick={() => removeTodo(index)}
      >
        ❌
      </button>
    </>
  )
}

export default Todo