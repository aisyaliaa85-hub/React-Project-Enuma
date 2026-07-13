import { useState } from 'react'
import TodoItem from './components/TodoItem'
import TodoList from './components/TodoList'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
   const [useTask, addTask] = useState(0)

  return (
    <>
    <nav>
      Navbar
    </nav>

    <h1>Todo App</h1>
    <p>Ini adalah aplikasi todo app</p>

    <div className='form'>
      <input type ="text" ploaceholder='masukan tugas'></input>
      <button> tambah </button>
    </div>

   <TodoFrom/>
   <TodoList/>
   
    </>
  )
}

export default App