import { SIGNOS } from './glifos'

// Punto en un círculo. 0° = derecha; los ángulos crecen en sentido antihorario.
const punto = (radio, grados) => {
  const rad = (grados * Math.PI) / 180
  return [+(radio * Math.cos(rad)).toFixed(2), +(-radio * Math.sin(rad)).toFixed(2)]
}

const serie = (n) => Array.from({ length: n }, (_, i) => i)

function Radio({ desde, hasta, grados, ...props }) {
  const [x1, y1] = punto(desde, grados)
  const [x2, y2] = punto(hasta, grados)
  return <line x1={x1} y1={y1} x2={x2} y2={y2} {...props} />
}

export function Estrella({ className }) {
  return (
    <svg className={className} viewBox="-50 -50 100 100" aria-hidden="true">
      <path
        fill="currentColor"
        d="M0-50 4-10 19-19 10-4 50 0 10 4 19 19 4 10 0 50-4 10-19 19-10 4-50 0-10-4-19-19-4-10Z"
      />
    </svg>
  )
}

// Rueda zodiacal: Aries parte en el ascendente (izquierda) y avanza en
// sentido antihorario, como en una carta real.
export function CartaNatal() {
  return (
    <svg viewBox="-148 -112 296 224" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <circle r="129" strokeWidth="1.4" />
        <circle r="125" strokeWidth="0.7" />
        <circle r="90" strokeWidth="1.2" />
        <circle r="63" strokeWidth="1" strokeDasharray="1 4" />
        <circle r="13" />
        <circle r="6" />
        {serie(12).map((i) => (
          <Radio key={i} desde={0} hasta={125} grados={i * 30} strokeWidth="1" />
        ))}
      </g>
      <g fill="currentColor">
        {SIGNOS.map(({ nombre, d }, i) => (
          <path key={nombre} d={d} transform={`translate(${punto(107.5, 195 + i * 30)})`} />
        ))}
      </g>
    </svg>
  )
}

const HORAS = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
const PLANETAS = [
  [57, 125, 5.5],
  [72, 45, 5],
  [72, 318, 5],
  [65, 222, 6.5],
]

export function CartaHoraria() {
  return (
    <svg viewBox="-145 -128 290 224" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="currentColor">
        <circle r="142" />
        <circle r="134" />
        <circle r="98" strokeWidth="1.4" />
        <circle r="66" strokeWidth="0.8" strokeDasharray="1 3" />
        <circle r="37" />
        {serie(4).map((i) => (
          <Radio key={i} desde={0} hasta={98} grados={i * 90} />
        ))}
        {serie(60).map((i) => (
          <Radio key={i} desde={134} hasta={i % 5 ? 138 : 142} grados={i * 6} strokeWidth="0.9" />
        ))}
      </g>
      <g className="horas" fill="currentColor">
        {HORAS.map((hora, i) => {
          const [x, y] = punto(116, 90 - i * 30)
          return (
            <text key={hora} transform={`translate(${x} ${y}) rotate(${i * 30})`} dy="0.34em">
              {hora}
            </text>
          )
        })}
        {PLANETAS.map(([radio, grados, tamano]) => {
          const [cx, cy] = punto(radio, grados)
          return <circle key={grados} cx={cx} cy={cy} r={tamano} />
        })}
        <path d="M0-19 2.5-4 6-6 4-2.5 19 0 4 2.5 6 6 2.5 4 0 19-2.5 4-6 6-4 2.5-19 0-4-2.5-6-6-2.5-4Z" />
      </g>
    </svg>
  )
}

// Las claves son los valores que acepta `ilustracion` en los datos.
export const ILUSTRACIONES = {
  'carta-natal': CartaNatal,
  'carta-horaria': CartaHoraria,
}
