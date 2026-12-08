# Galería Vertical 9:16 (`/public/galeria/`)

Coloca aquí los archivos de video vertical (`9:16`, `.mp4` o `.webm`) y sus imágenes de portada opcionales (`.jpg` / `.webp`) para mostrarlos en la sección **Experiencia en Riviera Maya + Galería 9:16**.

Después, actualiza `src/data/gallery.ts` descomentando o asignando `videoSrc` (y opcionalmente `posterSrc`):

```ts
videoSrc: "/galeria/recorrido-entorno.mp4",
posterSrc: "/galeria/recorrido-entorno.jpg",
```

Mientras `videoSrc` no esté definido, la galería muestra tarjetas editoriales interactivas con vista previa del guion y estructura de cada pieza audiovisual.
