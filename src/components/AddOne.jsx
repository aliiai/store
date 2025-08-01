import React, { useContext } from 'react'
import { CounterContext } from '../context/CounterContext'

export default function AddOne() {
    const {counter , setCounter} = useContext(CounterContext)
    
  return (
    <div>
        
        <button onClick={()=> setCounter(counter + 1)} className='btn btn-success'>+</button>

    </div>
  )
}
