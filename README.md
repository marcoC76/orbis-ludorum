# Orbis Ludorum

Portafolio web instalable para mostrar videojuegos, mundos y experimentos. Está hecho con HTML, CSS y JavaScript sin dependencias de compilación.

## Personalizar los proyectos

Edita `games.json` para añadir juegos. Lo mínimo es pegar la URL del repositorio:

```json
[
  {
    "repo": "https://github.com/usuario/mi-juego"
  }
]
```

El título se genera a partir del nombre del repositorio. Si quieres personalizar la ficha, también puedes añadir `title`, `description`, `genre`, `status`, `type` (`Juego` o `Experimento`) y `art` (`car`, `moon` o `circuit`). Acepta enlaces públicos con el formato `https://github.com/usuario/repositorio`. Después de guardar y subir el cambio a `main`, el workflow actualiza la página.

El catálogo incluye tres fichas de muestra. Reemplázalas por tus juegos o añade más objetos a la lista.

## Publicación

El workflow de GitHub Actions habilita GitHub Pages y publica automáticamente el contenido de la rama `main`.

La biblioteca se puede instalar como PWA y conserva sus archivos principales para abrirse sin conexión después de la primera visita.
