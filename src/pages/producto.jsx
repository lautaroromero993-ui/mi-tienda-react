import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./producto.css";
export default function Producto() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function cargarProducto() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(`https://dummyjson.com/products/${id}`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(
            res.status === 404
              ? "No se encontró el producto."
              : `Error HTTP: ${res.status}`
          );
        }

        const data = await res.json();
        setProducto(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    cargarProducto();
    return () => controller.abort();
  }, [id]);

  if (loading) return <p>Cargando producto...</p>;
  if (error) return <p>No se pudo cargar: {error}</p>;
  if (!producto) return <p>Producto no disponible.</p>;

  return (
    <section className="producto-detalle">
      <Link to="/productos">← Volver a productos</Link>

      <div className="producto-detalle__grid">
        <img
          src={producto.thumbnail}
          alt={producto.title}
          className="producto-detalle__img"
        />

        <div className="producto-detalle__info">
          <span className="producto-detalle__categoria">{producto.category}</span>
          <h1>{producto.title}</h1>
          <p className="producto-detalle__precio">${producto.price}</p>
          <p className="producto-detalle__stock">
            {producto.stock > 0 ? `Stock: ${producto.stock}` : "Sin stock"}
          </p>
          <p className="producto-detalle__descripcion">{producto.description}</p>
        </div>
      </div>
    </section>
  );
}