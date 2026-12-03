# Tienda Gamer

Proyecto final del curso de React JS desarrollado por Eric Capalbo. Es una tienda de componentes y periféricos gamer que permite consultar productos, agregarlos al carrito y administrar el catálogo mediante Firebase.

## Sitio publicado

[Visitar Tienda Gamer](https://tienda-gamer-talento-tech-2026.vercel.app/)

## Funcionalidades

- Catálogo de productos conectado a Firestore.
- Detalle individual de cada producto.
- Carrito con cantidades, subtotales y total.
- Inicio de sesión para administradores.
- Creación, edición y eliminación de productos.
- Diseño adaptable a celulares.

## Tecnologías utilizadas

- React: construcción de la interfaz mediante componentes.
- Vite: entorno de desarrollo y compilación.
- React Router: navegación entre las páginas.
- Context API: estado global del carrito y la sesión.
- Firebase Authentication: inicio de sesión.
- Cloud Firestore: almacenamiento de productos.
- React Icons: iconos de redes sociales.
- CSS: estilos y diseño adaptable.


## Requisitos

- Node.js 22.12 o superior.
- npm.
- Conexión a Internet para acceder a Firebase y las imágenes.

## Instalación y ejecución

1. Clonar el repositorio o descargarlo desde Code → Download ZIP.
2. Abrir una terminal en la carpeta que contiene package.json.
3. Instalar las dependencias:

```bash
npm ci
```

4. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

5. Abrir en el navegador la dirección que indique la terminal.

## Compilación para producción

Para generar la versión de producción:

```bash
npm run build
```

Los archivos compilados se generan en la carpeta dist.

Para revisar esa versión localmente:

```bash
npm run preview
```

Abrir la dirección indicada en la terminal.

## Consideraciones

- La compra es una demostración: no procesa pagos ni descuenta stock en Firestore.
- El carrito conserva sus productos durante la navegación y se reinicia al recargar la página.
- El panel de administración requiere una cuenta con permisos configurados en Firebase.
- La conexión a Firebase se configura en src/firebase/config.js.
- Para subir archivos nuevos a ImgBB se necesita un archivo .env.local con la variable VITE_IMGBB_API_KEY. Los enlaces directos de imágenes funcionan sin esa variable.