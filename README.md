# Juneastrea · vista de inicio

    npm install
    npm run dev

- **Vista:** `src/views/Inicio/`
- **Textos, enlaces y servicios:** `src/views/Inicio/inicio.data.js`
- **Imágenes:** `public/images/`

## Conectar una API

Copia `.env.example` como `.env` y define `VITE_API_URL`. La vista pedirá
`GET {VITE_API_URL}/inicio`, que debe responder un JSON con la misma forma que
`contenidoInicial`. Si la API falla, se muestra el contenido local.

## Integrarla en un proyecto existente

Copia `src/views/Inicio/` y `public/images/`, instala `@fontsource-variable/archivo`
e importa `@fontsource-variable/archivo/wdth.css` una vez.
