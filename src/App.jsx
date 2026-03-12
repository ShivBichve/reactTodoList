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
      <main className='h-100'>
        <div className='container mx-auto'>
          
          <h1 className='text-5xl text-white text-center'>Todo List</h1>

          <form onSubmit={handleSubmit}>
            <div className='flex justify-center gap-4'>
              
              <input 
                type="text" 
                placeholder='enter new todo'
                className='bg-gray-400 py-3 outline-none px-4 text-xl my-5'
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />

              <button 
                type='submit'
                className='bg-red-700 my-5 px-4 cursor-pointer'
              >
                Add
              </button>

            </div>
          </form>

          <div className='flex justify-center'>
            <ul>
              {todos.map((todo, index) => (
                <li key={index} className='flex justify-between w-100 bg-white px-5 py-4 rounded-lg my-4 gap-3'>
                  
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

        </div>
      </main>
    </>
  )
}

export default App