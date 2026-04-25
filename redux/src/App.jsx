import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from './slices/CounterSlice'
import Navbar from './components/Navbar'
const App = () => {

  const num = useSelector((state) => state.counter.value)
  const theme = useSelector((state) => state.theme.value)
  const dispatch=useDispatch()
  return (
    <div>
      <h1>{num}</h1>
      <button onClick={()=>dispatch(increment())}>increment</button>
      <button onClick={()=>dispatch(decrement())}>decrement</button>
      <Navbar/>
    </div>
    
  )
}

export default App
