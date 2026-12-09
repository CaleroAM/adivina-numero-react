// campo para escribir el número; se deshabilita cuando ya ganaste
function InputNumber({ valor, onChange, onSubmit, deshabilitado }) {
  return (
    <form
      className="input-number"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      <input
        type="number"
        min="1"
        max="100"
        placeholder="1 - 100"
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        disabled={deshabilitado}
        autoFocus
      />
      <button type="submit" disabled={deshabilitado || valor === ''}>
        Probar
      </button>
    </form>
  )
}

export default InputNumber
