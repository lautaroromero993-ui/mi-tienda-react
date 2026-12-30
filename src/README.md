# 🛒 Mi Tienda — E-commerce en React + Vite

Aplicación web de comercio electrónico desarrollada con **React** y **Vite**, conectada a la API pública de **DummyJSON**. Permite explorar productos con scroll infinito, filtrar y ordenar el catálogo, ver el detalle de cada artículo, gestionar un carrito de compras global con control de stock y simular un proceso completo de checkout con ticket de confirmación.

---

## ✨ Funcionalidades implementadas

- **Catálogo con paginación y scroll infinito:** carga progresiva de productos desde DummyJSON (`?limit=12&skip=...`) utilizando `IntersectionObserver` y prevención de duplicados por ID.
- **Filtros y ordenamiento dinámico:** filtrado por categoría y rango de precios (mínimo / máximo), más ordenamiento por nombre, precio o stock disponible.
- **Vista de detalle de producto:** navegación a `/producto/:id` con React Router DOM.
- **Carrito global (`CartContext` / `useCart`):**
  - Agregar productos con cantidad personalizada respetando el stock disponible.
  - Incrementar, disminuir o eliminar artículos individuales.
  - Vaciar el carrito completo.
  - Cálculo reactivo de unidades totales (`totalItems`) y precio total (`totalPrice`).
  - Contador sincronizado en tiempo real en la barra de navegación (`Navbar`).
- **Checkout y confirmación de orden (`/carrito`):**
  - Formulario desplegable de datos del comprador (nombre, email y método de pago).
  - Validación de campos y simulación de procesamiento.
  - Generación de un ticket de compra con código de orden, fecha, detalle de artículos y total abonado.
- **Estilos modulares con variables CSS:** paleta unificada y reutilizable entre `navbar.css`, `productos.css` y `compras.css`.

---

## 🛠️ Tecnologías utilizadas

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [React Router DOM](https://reactrouter.com/)
- [DummyJSON API](https://dummyjson.com/docs/products)
- CSS3 (variables personalizadas, Flexbox y CSS Grid)

---

## 📂 Estructura principal del proyecto

```text
├── public/
├── src/
│   ├── components/
│   │   ├── Filtro.jsx
│   │   ├── logocarrito.jsx
│   │   ├── navbar.jsx
│   │   ├── navbar.css
│   │   ├── productos.jsx
│   │   └── productos.css
│   ├── hoks/
│   │   └── cartcontext.jsx
│   ├── pages/
│   │   ├── compras.jsx
│   │   ├── compras.css
│   │   ├── listproducts.jsx
│   │   ├── listproducts.css
│   │   └── producto.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js