// Todo el contenido de la vista. Edita aquí textos, enlaces y servicios,
// o devuelve un objeto con esta misma forma desde tu API (ver useInicio.js).
export const contenidoInicial = {
  marca: 'Juneastrea',
  menu: [
    { texto: 'Inicio', href: '/' },
    { texto: 'Servicios', href: '/servicios' },
    { texto: 'Sobre mí', href: '/sobre-mi' },
    { texto: 'Contacto', href: '/contacto' },
  ],
  reserva: { texto: 'Reservar sesión', href: '/reservar' },
  hero: {
    titulo: 'Descifra el lenguaje de los astros.',
    boton: { texto: 'Explorar lecturas', href: '#lecturas' },
  },
  lecturas: {
    titulo: 'Lecturas y consultas',
    // Cada servicio usa `ilustracion` (dibujo SVG de Ilustraciones.jsx)
    // o `imagen` (ruta o URL). `esquina` y `colorEsquina` son opcionales.
    servicios: [
      {
        id: 'carta-natal',
        titulo: 'Carta natal',
        href: '/servicios/carta-natal',
        ilustracion: 'carta-natal',
        esquina: 'arriba-izquierda',
      },
      {
        id: 'revolucion-solar',
        titulo: 'Revolución solar',
        href: '/servicios/revolucion-solar',
        imagen: '/images/revolucion-solar.webp',
        esquina: 'abajo-derecha',
      },
      {
        id: 'carta-horaria',
        titulo: 'Carta horaria',
        href: '/servicios/carta-horaria',
        imagen: '/images/carta-horaria.webp',
        esquina: 'arriba-izquierda',
      },
      {
        id: 'tecnicas',
        titulo: 'Técnicas helenísticas y modernas',
        href: '/servicios/tecnicas',
        imagen: '/images/tecnicas.webp',
        esquina: 'abajo-derecha',
      },
      {
        id: 'tarot',
        titulo: 'Tarot',
        href: '/servicios/tarot',
        imagen: '/images/tarot.webp',
        esquina: 'arriba-izquierda',
        colorEsquina: 'vino',
      },
    ],
  },
}
