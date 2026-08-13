import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

 return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <h1 className="text-5xl font-bold text-blue-500 hover:text-white transition-colors duration-300">
        ApexAuto Parts is Live!
      </h1>
    </div>
  )
}

export default App