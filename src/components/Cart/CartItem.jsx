import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export function CartItem({ item }) {
  const { changeQuantity, removeItem } = useCart();

  const formatoMoneda = new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  });

  const precioUnitario = formatoMoneda.format(item.price);
  const subtotal = formatoMoneda.format(item.price * item.quantity);

  return (
    <article className="carrito-item">
      <Link
        to={`/product/${item.id}`}
        className="carrito-imagen"
        aria-label={`Ver detalle de ${item.name}`}
      >
        {item.image ? (
          <img src={item.image} alt="" />
        ) : (
          <span>Sin imagen</span>
        )}
      </Link>

      <div className="carrito-info">
        <h2>
          <Link to={`/product/${item.id}`}>
            {item.name}
          </Link>
        </h2>

        <p className="carrito-marca">{item.brand}</p>

        <p className="carrito-unitario">
          {precioUnitario} por unidad
        </p>

        <div
          className="cantidad-controles"
          role="group"
          aria-label={`Cantidad de ${item.name}`}
        >
          <button
            type="button"
            className="boton"
            onClick={() => changeQuantity(item.id, -1)}
            disabled={item.quantity <= 1}
            aria-label={`Quitar una unidad de ${item.name}`}
          >
            −
          </button>

          <span aria-live="polite">
            {item.quantity}
          </span>

          <button
            type="button"
            className="boton"
            onClick={() => changeQuantity(item.id, 1)}
            disabled={item.quantity >= item.stock}
            aria-label={`Agregar una unidad de ${item.name}`}
          >
            +
          </button>
        </div>
      </div>

      <div className="carrito-item-final">
        <p>
          Subtotal
          <strong>{subtotal}</strong>
        </p>

        <button
          type="button"
          className="carrito-eliminar"
          onClick={() => removeItem(item.id)}
          aria-label={`Eliminar ${item.name} del carrito`}
        >
          Eliminar
        </button>
      </div>
    </article>
  );
}