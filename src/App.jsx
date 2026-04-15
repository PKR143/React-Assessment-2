import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import Dashboard from './layout/Dashboard'
import CounterApp from './components/CounterApp'
import SearchBar from './components/SearchBar'
import SecretMessage from './components/SecretMessage'
import TodoList from './components/Todolist'
import AutoFocusForm from './components/AutoFocusForm'
import './assets/index.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id='main-section'>
        <div id="dashboard-div">
          <Dashboard />
        </div>

        <div id="counter-div">
          <CounterApp />
        </div>

        <div id='searchbar-div'>
          <SearchBar />
        </div>

        <div id="secret-message-div">
          <SecretMessage />
        </div>

        <div id='todo-list-div'>
          <TodoList />
        </div>

        <div id='auto-focus-form-div'>
          <AutoFocusForm />
        </div>

      </section>
    </>
  )
}

export default App
