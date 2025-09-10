import { useState } from 'react'
import './App.css'

function App() {
  const [isFront, setIsfront] = useState(true)

  function flipCard() {
    setIsfront( pState => !pState)
  }

  return (
    <>
    <div className='align'>
      <h2>Click to flip</h2>
      <div onClick={flipCard} className={`card-inner ${isFront ? "flipped" : "" }`}>
        <div className='front'></div>
        <div className='back'></div>
      </div>
    </div>
    </>
  )
}

export default App
