import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

function App() {
  const [estado, setEstado] = useState('consultando...')

  useEffect(() => {
    fetch(`${API_URL}/api/health`)
      .then((r) => r.json())
      .then((d) => setEstado(d.status))
      .catch(() => setEstado('ERROR (¿backend caído o CORS?)'))
  }, [])

  return (
    <main style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>Tareas — hola mundo</h1>
      <p>API: {API_URL}</p>
      <p>Backend: {estado}</p>
    </main>
  )
}

export default App
