# Página de Negocio — Catálogo Web

Aplicación web de catálogo de productos para negocios locales, desarrollada con **React** y **Vite**. Permite mostrar la información del comercio, filtrar productos por categoría, visualizar una galería de imágenes en un modal de detalle y enviar consultas de compra directamente por WhatsApp.

## Funcionalidades

- **Portada e información del local:** Encabezado de navegación, banner principal configurable e información de contacto (dirección, horario y teléfono).
- **Catálogo con filtros:** Grilla responsiva de productos con filtrado por estado/etiqueta (`Todos`, `Oferta`, `Destacado`, `Sin tag`).
- **Vista de detalle (Modal):** Al seleccionar una tarjeta se abre una vista ampliada con descripción extendida y galería interactiva con miniaturas.
- **Compra por WhatsApp:** Generación automática de enlaces `wa.me` con mensaje prearmado que incluye el nombre y el precio del producto seleccionado.
- **Datos centralizados:** Toda la configuración del local y el listado de productos se administran desde `src/datosLocal.js`.

## Tecnologías

- [React](https://react.dev/) 19
- [Vite](https://vitejs.dev/) 8
- CSS3 (Grid y Flexbox)
- [Oxlint](https://oxc.rs/) para linting

## Estructura del proyecto

```text
├── public/
├── src/
│   ├── components/
│   │   ├── DetalleProducto.jsx   # Modal con descripción y galería de fotos
│   │   └── Tarjeta.jsx           # Tarjeta individual de producto
│   ├── App.css                   # Estilos generales, grilla y modal
│   ├── App.jsx                   # Estado de filtros y estructura principal
│   ├── datosLocal.js             # Configuración del local y catálogo
│   └── main.jsx                  # Punto de entrada de React
├── index.html
└── package.json
```

## Cómo ejecutarlo localmente

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/dylanlezcano1113-cloud/pagina-de-negocio-.git
   cd pagina-de-negocio-
   ```

2. Instalar dependencias:
   ```bash
   npm install
   ```

3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Otros scripts disponibles:
   - `npm run build`: genera la versión de producción en `dist/`.
   - `npm run lint`: ejecuta Oxlint sobre el proyecto.
   - `npm run preview`: previsualiza el build de producción.
