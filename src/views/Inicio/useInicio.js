import { useEffect, useState } from 'react'
import { contenidoInicial } from './inicio.data'

const API = import.meta.env.VITE_API_URL

// Entrega el contenido local de inmediato. Si existe VITE_API_URL, lo reemplaza
// por la respuesta de la API; si la API falla, la página sigue con el local.
export function useInicio() {
  const [contenido, setContenido] = useState(contenidoInicial)

  useEffect(() => {
    if (!API) return
    const control = new AbortController()

    fetch(`${API}/inicio`, { signal: control.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`)
        return r.json()
      })
      .then((datos) => setContenido({ ...contenidoInicial, ...datos }))
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.warn('No se pudo cargar el contenido remoto:', error)
        }
      })

    return () => control.abort()
  }, [])

  return contenido
}
