import { useState } from 'react'
import { Routes, Route, NavLink} from 'react-router'
import './App.css'
import Game from './pages/game_page'
import Main_Page from './pages/main_page'

export default function App() {
    const [active, setActive] = useState(0)
    const [count, setCount] = useState(0)
  
    return (
    <>
      <Routes>
        <Route path="/" element = {<Main_Page />} />
        <Route path="/game" element = {<Game />} />
      </Routes>
    </>
  )
}
