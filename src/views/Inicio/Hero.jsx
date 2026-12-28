export default function Hero({ titulo, boton }) {
  return (
    <section className="hero">
      <div className="hero__reticula" aria-hidden="true" />
      <img className="hero__sol" src="/images/sol-grabado.webp" alt="" width="720" height="276" />
      <img
        className="hero__collage"
        src="/images/collage.webp"
        srcSet="/images/collage-sm.webp 1136w, /images/collage.webp 2272w"
        sizes="(max-width: 600px) 135vw, (max-width: 860px) 108vw, 74vw"
        alt=""
        width="2272"
        height="1092"
        fetchPriority="high"
      />

      <div className="hero__texto">
        <h1>{titulo}</h1>
        <a className="hero__boton" href={boton.href}>
          {boton.texto}
          <svg viewBox="0 0 36 36" aria-hidden="true">
            <path d="M2 34 33 3M7 3h26v26" />
          </svg>
        </a>
      </div>
    </section>
  )
}
