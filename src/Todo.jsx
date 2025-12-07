import React, { useState } from 'react'

const Todo = () => {
  const [addTask, setAddTask] = useState('')
  const [uiData, setUiData] = useState([])

  const handleBtn = () => {
    if (addTask.trim() === '') return;
    setUiData(prev => [...prev, { id: Date.now(), text: addTask }])
    setAddTask('')
  }

  const handleDelete = (id) => {
    setUiData(prevData => prevData.filter(item => item.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">

      <h2 className='text-3xl font-bold text-red-500 mb-6'>
        ToDo List App
      </h2>

      {/* Input Section */}
      <div className="flex gap-3 mb-6">
        <input
          onChange={(e) => setAddTask(e.target.value)}
          value={addTask}
          type="text"
          placeholder="Add Task..."
          className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
        />

        <button
          onClick={handleBtn}
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition"
        >
          Add Task
        </button>
      </div>

      {/* Show Data UI */}
      <div className="w-full max-w-md">
        {
          uiData.length === 0 ? (
            <p className="text-gray-500 text-center text-lg">
              Empty Data — Please Write Something
            </p>
          ) : (
            <ul className="space-y-3">
              {uiData.map((item) => (
                <li 
                  key={item.id}
                  className="flex justify-between items-center bg-white border border-gray-300 shadow-sm px-4 py-3 rounded-lg"
                >
                  <p className="font-medium text-gray-700">{item.text}</p>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-4 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )
        }
      </div>
    </div>
  )
}

export default Todo

