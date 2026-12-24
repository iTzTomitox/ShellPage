# ShellPage

Tienda "Menu Shell": pedí online y retirá sin filas. Implementación responsive (web y mobile) del [diseño en Figma](https://www.figma.com/design/Jy82L1oMJK9DITOngl1YCp/SHELL-PAGE).

HTML, CSS y JavaScript sin dependencias ni build. Para verla, abrí `index.html` o serví la carpeta:

```bash
python3 -m http.server 8000
```

## Estructura

- `index.html`: header, footer y contenedor de las vistas.
- `js/productos.js`: catálogo (nombres, precios, textos). La imagen de cada producto es `assets/img/<id>.webp`.
- `js/app.js`: vistas, rutas (`#/`, `#/producto/<id>`, `#/pedido`, `#/confirmado`) y pedido, guardado en `localStorage`.
- `css/styles.css`: estilos. El diseño mobile se aplica por debajo de 768px.

La tipografía es [Montserrat](https://github.com/JulietaUla/Montserrat) (licencia OFL, incluida en `assets/fonts`).
