// renderizado condicional: según el estado muestro un mensaje diferente
function Message({ estado, intentos }) {
  if (estado === 'inicio') {
    return <p className="mensaje neutro">Pensé un número del 1 al 100. ¿Cuál es? 🤔</p>
  }
  if (estado === 'invalido') {
    return <p className="mensaje error">Escribe un número entre 1 y 100</p>
  }
  if (estado === 'correcto') {
    return (
      <p className="mensaje ganaste">
        🎉 ¡Correcto! Lo lograste en {intentos} {intentos === 1 ? 'intento' : 'intentos'}
      </p>
    )
  }
  return (
    <p className="mensaje pista">
      {estado === 'mayor' ? '⬆️ El número es mayor' : '⬇️ El número es menor'}
    </p>
  )
}

export default Message
