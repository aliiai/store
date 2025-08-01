import React, { useContext } from 'react'
import { CounterContext } from '../context/CounterContext'

export default function Counter() {
    const {counter} = useContext(CounterContext)
  return (
    <div>
        <h1>Counter is : {counter}</h1>
    </div>
  )
}
