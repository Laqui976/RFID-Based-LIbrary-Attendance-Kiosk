import { useState } from 'react'
import Kiosk from './pages/kiosk'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Kiosk/>
  )
}

export default App
