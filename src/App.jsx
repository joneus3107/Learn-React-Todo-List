import { useState } from 'react'
import './App.css'

function App() {
  const [todoInput, setTodoInput] = useState('');
  const [todo, setTodo] = useState(['Hello', "ABC"]);

  const addTodo = () => {
    setTodo(list => [todoInput, ...list]);
  }

  const printTodo = () => {
    if (!todo.length) return;

    return todo.map((item,index) => createItem(item, index));
  }

  const createItem = (item, index) => (
    <li className="todo-item">
      <input type="checkbox" id={`task${index}`} />
      <label htmlFor={`task${index}`}>{item}</label>
      <button className="delete-btn">Delete</button>
    </li>
  )
  return (
    <div className="app">
      <div className="todo-container">
        <h1>Todo List</h1>

        <div className="input-row">
          <input id="addInput" type="text" placeholder="Add a new task..." value={todoInput} onChange={(e) => setTodoInput(e.target.value)} />
          <button className="add-btn" onClick={addTodo}>Add</button>
        </div>

        { todo.length?<div>
          <ul className="todo-list">
            {printTodo()}
          </ul>
        </div>:null }
        
      </div>
    </div>
  )
}

export default App
