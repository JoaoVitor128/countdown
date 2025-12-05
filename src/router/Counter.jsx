import { useContext, useState } from 'react'

import Title from '../Components/Title'
import CounterComponent from '../Components/Counter'
import { Navigate } from 'react-router-dom'

import NewYear from "../assets/bg.webp"

//Hook
import useCountdown from "../hook/useCountdown"

import { CountdownContext } from '../context/CountdownContext'

const CounterRouter = () => {
    const {event} = useContext(CountdownContext)
    if(!event) return <Navigate to={"/"}/>

    console.log(event)

    const [day, hour, minute, second] = useCountdown(event.newDate)//Mês dia, ano horário


    return (
        <div>
            <div>
                <Title text={event.newTitle} />
                <div className="countDownContainer">
                    <CounterComponent text={"Dias"} number={day} style={"backgroundColor=`${event.color}`"}/>
                    <CounterComponent text={"Horas"} number={hour} />
                    <CounterComponent text={"Minutos"} number={minute} />
                    <CounterComponent text={"segundos"} number={second} />
                </div>
            </div>
        </div>
    )
}

export default CounterRouter