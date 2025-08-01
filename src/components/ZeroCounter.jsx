import React, { useContext } from 'react'
import { CounterContext } from '../context/CounterContext'

export default function ZeroCounter() {
    const {setCounter} = useContext(CounterContext)
  return (
    <div>
        <button onClick={()=> setCounter(0)} className='btn btn-warning'>ZERO</button>
    </div>
  )
}
