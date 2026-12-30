import "./navbar.css";
import { Link } from "react-router-dom";
import LogoCarrito from "./logocarrito";
import { useCart } from "../hoks/cartcontext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/productos">
          <img src="/src/assets/cart.png" alt="" />
        </Link>
      </div>

      <ul className="navbar-links">
        <li>
          <Link to="/productos">Productos</Link>
        </li>
        <li>
          <Link to="/carrito">Carrito</Link>
        </li>
      </ul>

      <Link to="/carrito">
        <LogoCarrito cantidadProductos={totalItems} />
      </Link>
    </nav>
  );
}

       

    
    
  
    
  