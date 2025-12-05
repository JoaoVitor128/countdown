import './counter.css'

import { useContext } from 'react'
import { CountdownContext } from '../context/CountdownContext'

const Counter = ({text, number}) => {
   const {event} = useContext(CountdownContext)

  return (
    <div className='counter' >
        <p className="counterNumber" style={{background:`${event.newColor}`}}>{number}</p>
        <h3 className="countertext">{text}</h3>
    </div>
  )
}

export default Counter