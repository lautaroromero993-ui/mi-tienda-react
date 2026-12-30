import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../hoks/cartcontext";
import "./carrito.css";

export default function carrito() {
  const {
    cart,
    totalItems,
    totalPrice,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [mostrarCheckout, setMostrarCheckout] = useState(false);
  const [procesando, setProcesando] = useState(false);
  const [errorForm, setErrorForm] = useState("");
  const [compraFinalizada, setCompraFinalizada] = useState(null);

  const [datosCliente, setDatosCliente] = useState({
    nombre: "",
    email: "",
    metodoPago: "tarjeta",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDatosCliente((prev) => ({ ...prev, [name]: value }));
    if (errorForm) setErrorForm("");
  };

  const handleConfirmarCompra = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const nombreLimpio = datosCliente.nombre.trim();
    const emailLimpio = datosCliente.email.trim();

    if (nombreLimpio.length < 2) {
      setErrorForm("Ingresá tu nombre completo.");
      return;
    }

    if (!emailLimpio.includes("@") || !emailLimpio.includes(".")) {
      setErrorForm("Ingresá un correo electrónico válido.");
      return;
    }

    setProcesando(true);
    setErrorForm("");

    // Guardamos una copia exacta antes de vaciar el carrito
    const resumenOrden = {
      codigo: `ORD-${Date.now().toString().slice(-6)}`,
      fecha: new Date().toLocaleString(),
      cliente: nombreLimpio,
      email: emailLimpio,
      metodoPago: datosCliente.metodoPago,
      totalItems,
      totalPrice,
      items: cart.map((item) => ({ ...item })),
    };

    setTimeout(() => {
      setCompraFinalizada(resumenOrden);
      clearCart();
      setProcesando(false);
      setMostrarCheckout(false);
    }, 900);
  };

  if (compraFinalizada) {
    return (
      <section className="ticket-exito">
        <div className="ticket-badge">✓</div>
        <h2>¡Compra confirmada!</h2>
        <p className="ticket-sub">
          Gracias por tu compra, <strong>{compraFinalizada.cliente}</strong>.
        </p>

        <div className="ticket-datos">
          <p>
            <span>Código de orden:</span>
            <strong>{compraFinalizada.codigo}</strong>
          </p>
          <p>
            <span>Fecha:</span>
            <strong>{compraFinalizada.fecha}</strong>
          </p>
          <p>
            <span>Email:</span>
            <strong>{compraFinalizada.email}</strong>
          </p>
          <p>
            <span>Método de pago:</span>
            <strong className="capitalizar">{compraFinalizada.metodoPago}</strong>
          </p>
        </div>

        <div className="ticket-items">
          <h3>Detalle ({compraFinalizada.totalItems} {compraFinalizada.totalItems === 1 ? "unidad" : "unidades"})</h3>
          {compraFinalizada.items.map((item) => (
            <div key={item.id} className="ticket-item-fila">
              <span>
                {item.title} × {item.quantity}
              </span>
              <strong>${(Number(item.price || 0) * item.quantity).toFixed(2)}</strong>
            </div>
          ))}
        </div>

        <div className="ticket-total">
          <span>Total abonado</span>
          <strong>${Number(compraFinalizada.totalPrice).toFixed(2)}</strong>
        </div>

        <Link
          to="/productos"
          className="btn-volver"
          onClick={() => setCompraFinalizada(null)}
        >
          Seguir comprando
        </Link>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="carrito-vacio">
        <h2>Tu carrito está vacío</h2>
        <p>Agregá productos para verlos acá.</p>
        <Link to="/productos" className="btn-volver">
          Ver productos
        </Link>
      </section>
    );
  }

  return (
    <section className="carrito-container">
      <div className="carrito-header">
        <h2>
          Tu carrito ({totalItems} {totalItems === 1 ? "unidad" : "unidades"})
        </h2>
        <button type="button" className="btn-vaciar" onClick={clearCart}>
          Vaciar carrito
        </button>
      </div>

      <div className="carrito-lista">
        {cart.map((item) => {
          const subtotal = Number(item.price || 0) * item.quantity;
          const sinMasStock = item.stock != null && item.quantity >= item.stock;

          return (
            <article key={item.id} className="carrito-item">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="carrito-img"
              />

              <div className="carrito-info">
                <Link to={`/producto/${item.id}`} className="carrito-titulo">
                  {item.title}
                </Link>
                <p className="carrito-precio">${item.price} c/u</p>
                {item.stock != null && (
                  <p className="carrito-stock">Stock disponible: {item.stock}</p>
                )}
              </div>

              <div className="carrito-cantidad">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  disabled={sinMasStock}
                >
                  +
                </button>
              </div>

              <div className="carrito-subtotal">
                <p>${subtotal.toFixed(2)}</p>
                <button
                  type="button"
                  className="btn-quitar"
                  onClick={() => removeFromCart(item.id)}
                >
                  Quitar
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="carrito-resumen">
        <div className="carrito-total">
          <span>Total</span>
          <strong>${totalPrice.toFixed(2)}</strong>
        </div>

        <div className="carrito-acciones-finales">
          <Link to="/productos" className="btn-seguir">
            Seguir comprando
          </Link>
          <button
            type="button"
            className="btn-finalizar"
            onClick={() => setMostrarCheckout((prev) => !prev)}
          >
            {mostrarCheckout ? "Cerrar formulario" : "Finalizar compra"}
          </button>
        </div>
      </div>

      {mostrarCheckout && (
        <form className="checkout-form" onSubmit={handleConfirmarCompra}>
          <h3>Datos para finalizar tu compra</h3>

          <div className="checkout-campo">
            <label htmlFor="nombre">Nombre completo</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              placeholder="Ej: Ana García"
              value={datosCliente.nombre}
              onChange={handleChange}
              disabled={procesando}
            />
          </div>

          <div className="checkout-campo">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="ana@ejemplo.com"
              value={datosCliente.email}
              onChange={handleChange}
              disabled={procesando}
            />
          </div>

          <div className="checkout-campo">
            <label htmlFor="metodoPago">Método de pago</label>
            <select
              id="metodoPago"
              name="metodoPago"
              value={datosCliente.metodoPago}
              onChange={handleChange}
              disabled={procesando}
            >
              <option value="tarjeta">Tarjeta de débito / crédito</option>
              <option value="transferencia">Transferencia bancaria</option>
              <option value="efectivo">Efectivo al retirar</option>
            </select>
          </div>

          {errorForm && <p className="checkout-error">{errorForm}</p>}

          <button
            type="submit"
            className="btn-finalizar btn-confirmar-full"
            disabled={procesando}
          >
            {procesando
              ? "Procesando compra..."
              : `Confirmar y pagar $${totalPrice.toFixed(2)}`}
          </button>
        </form>
      )}
    </section>
  );
}