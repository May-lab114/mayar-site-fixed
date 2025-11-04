import React, { useState } from 'react'

function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if(input.trim() === "") return
    setMessages([...messages, input])
    setInput("")
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col items-center justify-center p-4">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 rounded-full`}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              backgroundColor: `hsl(${Math.random() * 360}, 70%, 70%)`,
            }}
          ></div>
        ))}
      </div>

      <h1 className="text-4xl font-bold mb-6 animate-bounce text-purple-500 z-10">
        Mayar Akram's Message Board
      </h1>

      <form onSubmit={handleSubmit} className="flex mb-4 z-10">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write a message..."
          className="border rounded-l px-4 py-2 focus:outline-none text-black"
        />
        <button
          type="submit"
          className="bg-purple-500 text-white px-4 py-2 rounded-r hover:bg-purple-600"
        >
          Send
        </button>
      </form>

      <div className="w-full max-w-md z-10">
        {messages.map((msg, index) => (
          <div
            key={index}
            className="bg-gradient-to-r from-pink-500 via-yellow-300 to-blue-500 text-black p-3 mb-2 rounded shadow-lg animate-fadeIn"
          >
            {msg}
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
