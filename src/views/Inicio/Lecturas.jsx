import { Estrella, ILUSTRACIONES } from './Ilustraciones'

function Tarjeta({ titulo, href, imagen, ilustracion, esquina, colorEsquina = 'cobre' }) {
  const Ilustracion = ILUSTRACIONES[ilustracion]

  return (
    <li className="tarjeta">
      <a href={href}>
        <div className="tarjeta__arte">
          {Ilustracion ? <Ilustracion /> : imagen && <img src={imagen} alt="" loading="lazy" />}
          {esquina && (
            <span className={`esquina esquina--${esquina} esquina--${colorEsquina}`} />
          )}
        </div>
        <h3>{titulo}</h3>
      </a>
    </li>
  )
}

export default function Lecturas({ titulo, servicios }) {
  return (
    <section className="lecturas" id="lecturas" aria-labelledby="lecturas-titulo">
      <div className="lecturas__cabecera">
        <h2 id="lecturas-titulo">{titulo}</h2>
        <img className="lecturas__estrella" src="/images/juneastrea-logo.png" alt="" />
      </div>
      <ul className="lecturas__lista">
        {servicios.map((servicio) => (
          <Tarjeta key={servicio.id} {...servicio} />
        ))}
      </ul>
    </section>
  )
}
