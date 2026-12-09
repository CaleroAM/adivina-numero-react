function RestartButton({ onRestart, texto = 'Reiniciar juego' }) {
  return (
    <button className="restart" onClick={onRestart}>
      🔄 {texto}
    </button>
  )
}

export default RestartButton
