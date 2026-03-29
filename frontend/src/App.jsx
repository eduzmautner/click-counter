import { useState, useEffect } from 'react'
import './App.css'

const API = 'http://localhost:3001/api'

function App() {
  const [count, setCount] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch(`${API}/clicks`)
      .then(r => r.json())
      .then(data => setCount(data.total))
  }, [])

  const handleClick = async () => {
    setLoading(true)
    const res = await fetch(`${API}/clicks`, { method: 'POST' })
    const data = await res.json()
    setCount(data.total)
    setLoading(false)
  }

  const handleReset = async () => {
    setLoading(true)
    const res = await fetch(`${API}/clicks/reset`, { method: 'POST' })
    const data = await res.json()
    setCount(data.total)
    setLoading(false)
  }

  return (
    <div className="container">
      <h1>Click Counter</h1>
      <div className="count">{count === null ? '...' : count}</div>
      <div className="buttons">
        <button onClick={handleClick} disabled={loading}>
          Click me!
        </button>
        <button onClick={handleReset} disabled={loading} className="reset">
          Reset clicks
        </button>
      </div>
    </div>
  )
}

export default App
