# Dreams Inmobiliaria — demo multipágina

## Estructura
- `index.html`: portada original adaptada a navegación multipágina.
- `casas/`, `departamentos/`, `terrenos/`: categorías independientes con publicaciones ficticias.
- `desarrollos/`, `servicios/`, `nosotros/`, `contacto/`: páginas independientes.
- `assets/css/styles.css`: estilos compartidos extraídos del HTML original.
- `assets/js/main.js`: navegación móvil, animaciones de entrada y parallax GSAP/ScrollTrigger.

## Importante
Este proyecto es una demostración comercial. Los avisos, precios, superficies, ubicaciones y el desarrollo conceptual incluidos en las páginas de categorías son ficticios y deben reemplazarse por datos aprobados por la inmobiliaria antes de publicar el sitio.

## Vista previa
Abrir `index.html` en un navegador. Para una experiencia local más fiable, servir la carpeta con un servidor estático (por ejemplo, Live Server).

## Fichas de propiedades
Las tres tarjetas destacadas de la portada abren páginas internas:
- `propiedades/casa-area-centro-este/index.html`
- `propiedades/departamento-centro-oeste/index.html`
- `propiedades/consulta-personalizada/index.html`

Las fichas comparten `assets/css/styles.css` y `assets/js/main.js`, por lo que conservan el lenguaje visual, las animaciones y el efecto parallax del sitio.
