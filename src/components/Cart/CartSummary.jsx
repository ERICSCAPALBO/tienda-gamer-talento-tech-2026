import { useCart } from "../../context/CartContext";

export function CartSummary() {
  const {
    totalItems,
    totalPrice,
    clearCart,
    checkout,
  } = useCart();

  const totalFormateado = totalPrice.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  });

  return (
    <aside
      className="carrito-resumen"
      aria-labelledby="resumen-titulo"
    >
      <h2 id="resumen-titulo">Resumen de tu carrito</h2>

      <div className="resumen-fila">
        <span>Unidades seleccionadas</span>
        <span>{totalItems}</span>
      </div>

      <div className="resumen-total">
        <span>Total</span>
        <strong>{totalFormateado}</strong>
      </div>

      <div className="carrito-acciones">
        <button
          type="button"
          className="boton"
          onClick={checkout}
        >
          Finalizar compra de prueba
        </button>

        <p className="resumen-aclaracion">
          Esta compra es una demostración.
        </p>

        <button
          type="button"
          className="boton boton-secundario"
          onClick={clearCart}
        >
          Vaciar carrito
        </button>
      </div>
    </aside>
  );
}