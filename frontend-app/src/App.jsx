import { useState, useEffect } from 'react'

function App() {
  const [tareas, setTareas] = useState([])
  const [nuevaTarea, setNuevaTarea] = useState("")

  // 1. Función para obtener tareas del Backend
  const obtenerTareas = async () => {
    const res = await fetch('http://localhost:8080/api/tareas')
    const data = await res.json()
    setTareas(data)
  }

  useEffect(() => { obtenerTareas() }, [])

  // 2. Función para guardar una nueva tarea
  const guardarTarea = async (e) => {
    e.preventDefault()
    await fetch('http://localhost:8080/api/tareas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo: nuevaTarea, completada: false })
    })
    setNuevaTarea("")
    obtenerTareas() // Refrescar la lista
  }

  // 3. Eliminar tarea (opcional, si quieres probar el DELETE)
  const eliminarTarea = async (id) => {
    await fetch(`http://localhost:8080/api/tareas/${id}`, { method: 'DELETE' })
    obtenerTareas() // Refrescar la lista
  }

  // 4. Actualización de tarea (opcional, si quieres probar el PUT)
  const alternarTarea = async (id, completada) => {
    await fetch(`http://localhost:8080/api/tareas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completada })
    })
    obtenerTareas() // Refrescar la lista
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Lista de Tareas (Fullstack Lab)</h1>
      
      <form onSubmit={guardarTarea}>
        <input 
          value={nuevaTarea} 
          onChange={(e) => setNuevaTarea(e.target.value)}
          placeholder="Escribe una tarea..."
        />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {tareas.map(t => (
          <li key={t.id} style={{ marginBottom: '10px' }}>
  <span 
    onClick={() => alternarTarea(t.id)} 
    style={{ cursor: 'pointer', textDecoration: t.completada ? 'line-through' : 'none' }}
  >
    {t.titulo} {t.completada ? "✅" : "⏳"}
  </span>
  <button onClick={() => eliminarTarea(t.id)} style={{ marginLeft: '10px', color: 'red' }}>
    Eliminar
  </button>
</li>
          
          
        ))}
      </ul>
    </div>
  )
}

export default App