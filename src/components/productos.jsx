import "./productos.css";
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../hoks/cartcontext";

export default function Productos({ id, nombre, precio, imagen, stock }) {
  const [cantidad, setCantidad] = useState(0);
  const { addToCart } = useContext(CartContext);

  const handlecantidadchange = (newCantidad) => {
    if (newCantidad >= 0 && newCantidad <= stock) {
      setCantidad(newCantidad);
    }
  };

  const handleAddToCart = () => {
    if (!addToCart || stock <= 0) return;

    const cantidadAEnviar = cantidad > 0 ? cantidad : 1;

    addToCart(
      {
        id,
        title: nombre,
        price: precio,
        thumbnail: imagen,
        stock,
      },
      cantidadAEnviar
    );

    setCantidad(0);
  };

  const destino = id ? `/producto/${id}` : null;

  return (
    <div className="producto">
      {destino ? (
        <Link to={destino} className="img-container">
          <img src={imagen} alt={nombre} />
          <p className="stock">{stock > 0 ? `Stock: ${stock}` : "Agotado"}</p>
        </Link>
      ) : (
        <div className="img-container">
          <img src={imagen} alt={nombre} />
          <p className="stock">{stock > 0 ? `Stock: ${stock}` : "Agotado"}</p>
        </div>
      )}

      {destino ? (
        <Link to={destino} className="producto-titulo">
          <h3>{nombre}</h3>
        </Link>
      ) : (
        <h3>{nombre}</h3>
      )}

      <p>${precio}</p>
      <p>Stock: {stock}</p>
      <button type="button" onClick={handleAddToCart} disabled={stock <= 0}>
        Agregar al carrito
      </button>
      <div className="cantidad">
        <button
          type="button"
          onClick={() => handlecantidadchange(Math.max(0, cantidad - 1))}
        >
          -
        </button>
        <span>{cantidad}</span>
        <button
          type="button"
          onClick={() => handlecantidadchange(cantidad + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}