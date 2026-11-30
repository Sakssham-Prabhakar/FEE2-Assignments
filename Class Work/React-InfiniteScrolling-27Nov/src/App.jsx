import { useState } from 'react'
import Infinitescrolling from './Infinitescrolling'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Infinitescrolling/>
    </>
  )
}

export default App
