import './Home.css'

import { useState, useContext } from 'react' 
import { useNavigate } from 'react-router-dom'

import { CountdownContext } from '../context/CountdownContext'


const Home = () => {
    const { event, setEvent } = useContext(CountdownContext)

    const [newDate, setDate] = useState("")
    const [newTitle, setTitle] = useState("")
    const [newImage, setImage] = useState("")
    const [newColor, setColor] = useState("")

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        if (!newTitle || !newDate) return

        e.preventDefault()

        const eventObject = {
            newTitle,
            newDate,
            newColor,
            newImage
        }

        setEvent(eventObject)
        navigate("/countdown")
    }

    return (
        <div className='home'>
            <h2>Monte sua contaem regressiva</h2>

            <form className="countdownForm">
                <div className="inputsContainer">

                    <label>
                        <span>Título <span className="required">*</span>:</span>
                        <input type="text" placeholder='Coloque um título para seu evento'
                            required
                            onChange={(e) => { setTitle(e.target.value) }}
                        />
                    </label>
                    <label>
                        <span>Data <span className="required">*</span>:</span>
                        <input type="date"
                            required
                            onChange={(e) => { setDate(e.target.value) }} />
                    </label>
                    <label>
                        <span>Imagem:</span>
                        <input type="url" placeholder='Insira a URL da imagem de seu evento'
                            onChange={(e) => { setImage(e.target.value) }} />
                    </label>
                    <label>
                        <span>Cor:</span>
                        <input type="color" className='colorInput'
                            required
                            onChange={(e) => { setColor(e.target.value) }} />
                    </label>
                </div>
                <button onClick={(e) => handleSubmit(e)}>Enviar</button>
            </form>
        </div>
    )
}

export default Home