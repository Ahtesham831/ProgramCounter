import { useState } from "react"

function App() {
  const [count, setCount] = useState(0)

  let increase = () => {
    setCount(count + 1);
  }

  let decrease = () => {
    setCount(count - 1);
  }

  let reset = () => {
    setCount(0);
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-blue-200 to-purple-300 ">
      <div className="bg-white shadow-lg text-center w-80 p-8 rounded-2xl">
        <p className="text-5xl text-blue-600 mb-6 font-bold">{count}</p>
        <div className="flex justify-center gap-4">
          <button 
          type="button" 
          onClick={increase}
          className="bg-green-500 text-white px-6 py-2 rounded-md text-xl font-bold mb-4 hover:bg-green-600 transition w-full">
            +
          </button>
          <button 
          type="button" 
          onClick={decrease}
            className="bg-red-500 text-white px-6 py-2 rounded-md text-xl font-bold mb-4 hover:bg-red-600 transition w-full">
            -
          </button>
        </div>
        <div>
          <button 
          type="reset" 
          onClick={reset}
          className="text-xl font-bold px-6 py-2 rounded-md bg-gray-800 hover:bg-black transition text-white w-full">
            Reset
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
