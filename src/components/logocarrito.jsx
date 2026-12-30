import "./logocarrito.css"


export default function logocarrito({ cantidadProductos }) {
  
  return (
     <div className="navbar_cart">
      <img src="/src/assets/carrito-de-compras.png" alt="carrito" className="navbar_cart-img" />
      <span className="navbar_cart-badge">{cantidadProductos}</span>
    </div>
      

  );
}