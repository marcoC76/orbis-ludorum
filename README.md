# Orbis Ludorum

Portafolio web instalable para mostrar videojuegos, mundos y experimentos. Está hecho con HTML, CSS y JavaScript sin dependencias de compilación.

## Personalizar los proyectos

Edita la lista `games` al inicio de `app.js`. Cada proyecto puede definir:

- `title`, `type` (`Juego` o `Experimento`), `genre`, `status` y `description`
- `art` (`car`, `moon` o `circuit`) y los colores de portada en `cover`
- `link`, con la URL pública del juego o su página de proyecto

Duplica uno de los objetos existentes y usa un `id` único. Los proyectos de ejemplo se pueden reemplazar o eliminar.

## Publicación

El workflow de GitHub Actions publica automáticamente el contenido de la rama `main` en GitHub Pages. En **Settings → Pages**, selecciona **GitHub Actions** como fuente de despliegue.

La biblioteca se puede instalar como PWA y conserva sus archivos principales para abrirse sin conexión después de la primera visita.
