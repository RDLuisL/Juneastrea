import { useEffect, useState } from 'react'
import { Estrella } from './Ilustraciones'

export default function Encabezado({ marca, menu, reserva }) {
  const [abierto, setAbierto] = useState(false)
  const rutaActual = window.location.pathname

  useEffect(() => {
    if (!abierto) return
    const alPresionar = (e) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', alPresionar)
    return () => window.removeEventListener('keydown', alPresionar)
  }, [abierto])

  return (
    <header className="encabezado">
      <a className="marca" href="/">
        <img className="marca__estrella" src="/images/juneastrea-logo.png" alt="juneastrea_ico" />
        {marca}
      </a>

      <button
        type="button"
        className="menu-boton"
        aria-expanded={abierto}
        aria-controls="menu-principal"
        aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
        onClick={() => setAbierto(!abierto)}
      >
        <span />
        <span />
      </button>

      <nav
        id="menu-principal"
        className={`menu ${abierto ? 'menu--abierto' : ''}`}
        aria-label="Principal"
        onClick={(e) => e.target.closest('a') && setAbierto(false)}
      >
        <ul className="menu__lista">
          {menu.map(({ texto, href }) => (
            <li key={href}>
              <a href={href} aria-current={href === rutaActual ? 'page' : undefined}>
                {texto}
              </a>
            </li>
          ))}
        </ul>
        <a className="menu__reserva" href={reserva.href}>
          {reserva.texto}
        </a>
      </nav>
    </header>
  )
}
