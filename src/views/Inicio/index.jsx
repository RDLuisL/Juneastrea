import Encabezado from './Encabezado'
import Hero from './Hero'
import Lecturas from './Lecturas'
import { useInicio } from './useInicio'
import './Inicio.css'

export default function Inicio() {
  const { marca, menu, reserva, hero, lecturas } = useInicio()

  return (
    <div className="inicio">
      <Encabezado marca={marca} menu={menu} reserva={reserva} />
      <main>
        <Hero {...hero} />
        <Lecturas {...lecturas} />
      </main>
    </div>
  )
}
