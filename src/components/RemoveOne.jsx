import React, { useContext } from 'react'
import { CounterContext } from '../context/CounterContext'

export default function RemoveOne() {
    const {counter ,setCounter} = useContext(CounterContext)
  return (
    <div>
        <button onClick={()=> setCounter(counter - 1)} className='btn btn-danger'>-</button>
    </div>
  )
}
