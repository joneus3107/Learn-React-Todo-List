import { useState } from 'react'
import './App.css'

function App() {
  const [todoInput, setTodoInput] = useState('');
  const [todo, setTodo] = useState([]);

  const addTodo = e => {
    e.preventDefault();
    const newItem = {
      label: todoInput,
      status: 0
    }
    setTodoInput('');
    setTodo(list => [newItem, ...list]);
  }

  const printTodo = () => {
    if (!todo.length) return;

    return todo.map((item,index) => createItem(item, index));
  }

  const updateStatus = id => {
    setTodo(list => list.map((item, index) => 
      index === id
      ? {...item, status: item.status === 1 ? 0 : 1}
      : item
    ))
  }

  const createItem = (item, index) => (
    <li className={`todo-item ${item.status === 1 ? 'completed' : ''}`} key={index}>
      <input type="checkbox" id={`task${index}`} checked={item.status === 1} onChange={() => updateStatus(index)} />
      <label htmlFor={`task${index}`}>{item.label}</label>
      <button className="delete-btn" onClick={() => deleteItem(index)}>Delete</button>
    </li>
  )

  const deleteItem = id => {
    const todoList = document.querySelector('.todo-list');
    const targetItem = todoList.querySelectorAll('.todo-item')[id];

    targetItem.classList.add('removed');

    targetItem.addEventListener('animationend', () => {
      const newTodo = todo.filter((item, index) => index !== id);
      setTodo(newTodo);
      targetItem.classList.remove('removed');
    })
  }
  return (
    <div className="app">
      <div className="todo-container">
        <h1>Todo List</h1>

        <form className="input-row" onSubmit={addTodo}>
          <input id="addInput" type="text" placeholder="Add a new task..." value={todoInput} onChange={(e) => setTodoInput(e.target.value)} />
          <button className="add-btn">Add</button>
        </form>
        <div>
        { todo.length?
        
          <ul className="todo-list">
            {printTodo()}
          </ul>
        :
        <p className='empty-text'>The list is empty!</p>
        }
        </div>
        
      </div>
    </div>
  )
}

export default App
