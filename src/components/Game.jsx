import { useState } from 'react'
import InputNumber from './InputNumber'
import Message from './Message'
import RestartButton from './RestartButton'

const numeroAleatorio = () => Math.floor(Math.random() * 100) + 1

function Game() {
  const [secreto, setSecreto] = useState(numeroAleatorio)
  const [valor, setValor] = useState('')
  const [estado, setEstado] = useState('inicio') // inicio | mayor | menor | correcto | invalido
  const [intentos, setIntentos] = useState(0)
  const [historial, setHistorial] = useState([])
  const [mejor, setMejor] = useState(null)

  const comprobar = () => {
    const n = Number(valor)
    if (!Number.isInteger(n) || n < 1 || n > 100) {
      setEstado('invalido')
      return
    }
    const nuevosIntentos = intentos + 1
    setIntentos(nuevosIntentos)
    setHistorial([...historial, n])
    setValor('')

    if (n === secreto) {
      setEstado('correcto')
      if (mejor === null || nuevosIntentos < mejor) setMejor(nuevosIntentos)
    } else {
      setEstado(n < secreto ? 'mayor' : 'menor')
    }
  }

  const reiniciar = () => {
    setSecreto(numeroAleatorio())
    setValor('')
    setEstado('inicio')
    setIntentos(0)
    setHistorial([])
  }

  const gano = estado === 'correcto'

  return (
    <div className="game">
      <h1>🎯 Adivina el Número</h1>

      <Message estado={estado} intentos={intentos} />

      {/* si ya ganaste ya no se muestra el input, solo el botón de jugar otra vez */}
      {!gano ? (
        <InputNumber valor={valor} onChange={setValor} onSubmit={comprobar} deshabilitado={gano} />
      ) : (
        <RestartButton onRestart={reiniciar} texto="Jugar otra vez" />
      )}

      <div className="stats">
        <span>Intentos: <b>{intentos}</b></span>
        {mejor !== null && <span>Mejor marca: <b>{mejor}</b></span>}
      </div>

      {historial.length > 0 && (
        <div className="historial">
          {historial.map((n, i) => (
            <span key={i} className={n === secreto ? 'ok' : ''}>{n}</span>
          ))}
        </div>
      )}

      {!gano && intentos > 0 && <RestartButton onRestart={reiniciar} />}
    </div>
  )
}

export default Game
