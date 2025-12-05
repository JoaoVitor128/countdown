import { useState } from 'react'


const useCountdown = (date) => {


    const [day, setDay] = useState()
    const [hour, setHour] = useState()
    const [minute, setMinute] = useState()
    const [second, setSecond] = useState()
    const countdown = () => {
        const countDate = new Date(date).getTime()//.getTime() da o valor em segundos
        const now = new Date().getTime() //dia de hoje em segundos
        const remainingTime = countDate - now //intervalo de tempo de hoje até a data em segundos

        const seconds = 1000
        const minute = seconds * 60
        const hour = minute * 60
        const day = hour * 24

        const dayNumber = Math.floor(remainingTime / day)
        const hourNumber = Math.floor((remainingTime % day) / hour)
        const minuteNumber = Math.floor((remainingTime % hour) / minute)
        const secondNumber = Math.floor((remainingTime % minute) / seconds)

        setDay(dayNumber)
        setHour(hourNumber)
        setMinute(minuteNumber)
        setSecond(secondNumber)
    }

    setInterval(countdown, 1000)//Pega o valor do tempo de 1 em 1 segundo

    return [day, hour, minute, second]


}

export default useCountdown