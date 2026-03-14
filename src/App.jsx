import { useState } from 'react'
import './App.css'
import Todo from './components/Todo';

function App() {

  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (input.trim() === "") return;

    setTodos((prev) => [...prev, input]);
    setInput("");
  }

  const removeTodo = (index) => {
    const updatedTodo = todos.filter((_, i) => i !== index);
    setTodos(updatedTodo);
  }

  const updateTodo = (index, newValue) => {
    const updatedTodos = [...todos];
    updatedTodos[index] = newValue;
    setTodos(updatedTodos);
  }

  return (
    <>
      <main>
        <div className="container">

          <h1 className="title">Todo List</h1>

          <form onSubmit={handleSubmit}>
            <div className="form">

              <input
                type="text"
                placeholder="enter new todo"
                className="input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />

              <button type="submit" className="add-btn">
                Add
              </button>

            </div>
          </form>

          <ul className="todo-list">
            {todos.map((todo, index) => (
              <li key={index} className="todo-item">
                <Todo
                  todo={todo}
                  index={index}
                  removeTodo={removeTodo}
                  updateTodo={updateTodo}
                />
              </li>
            ))}
          </ul>

        </div>
      </main>
    </>
  )
}

export default App