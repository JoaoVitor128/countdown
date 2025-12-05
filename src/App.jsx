import { useState } from 'react'
import './App.css'
import { Outlet } from 'react-router-dom'

import NewYear from "./assets/bg.webp"


import { useContext } from 'react'
import { CountdownContext } from './context/CountdownContext'

function App() {
  const { event } = useContext(CountdownContext)
  let eventImage = null

  if(event) eventImage = event.newImage

  return (
    <div className='App' style={eventImage ? ({ backgroundImage: `url(${eventImage})` }) : ({ backgroundImage: `url(${NewYear})` })}>
      <div className="container">
        <Outlet className={"route"} />
      </div>
    </div>
  )
}

export default App
