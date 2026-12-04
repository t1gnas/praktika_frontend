import { useState } from 'react'
import { Routes, Route, NavLink} from 'react-router'
import './App.css'
import GamePage from './pages/GamePage'
import MainPage from './pages/MainPage'

export default function App() {
    const [active, setActive] = useState(0)
    const [count, setCount] = useState(0)
  
    return (
    <>
      <Routes>
        <Route path="/" element = {<MainPage />} />
        <Route path="/game" element = {<GamePage />} />
      </Routes>
    </>
  )
}
