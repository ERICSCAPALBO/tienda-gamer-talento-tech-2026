import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export function ItemDetail({ product }) {
  const { cart, addItem } = useCart();

  const cantidadEnCarrito =
    cart.find((item) => item.id === product.id)?.quantity ?? 0;

  const limiteAlcanzado = cantidadEnCarrito >= product.stock;

  const precioFormateado = product.price.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  });

  return (
    <section>
      <Link to="/" className="enlace-volver">
        ← Volver a la tienda
      </Link>

      <article className="detalle-producto">
        <div className="detalle-media">
          {product.image ? (
            <img
              className="producto-imagen"
              src={product.image}
              alt={product.name}
            />
          ) : (
            <div className="producto-imagen producto-sin-imagen">
              Imagen próximamente
            </div>
          )}
        </div>

        <div className="detalle-info">
          <span className="producto-categoria">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <p className="detalle-marca">
            {product.brand}
          </p>

          <strong className="producto-precio detalle-precio">
            {precioFormateado}
          </strong>

          <p className="detalle-descripcion">
            {product.description}
          </p>

          <p className="detalle-stock">
            Stock disponible: {product.stock}
          </p>

          <div className="detalle-acciones">
            <button
              type="button"
              className="boton"
              onClick={() => addItem(product)}
              disabled={limiteAlcanzado}
            >
              {product.stock <= 0
                ? "Sin stock"
                : limiteAlcanzado
                  ? "Stock máximo agregado"
                  : "Agregar al carrito"}
            </button>

            <Link to="/cart" className="boton boton-secundario">
              Ver carrito →
            </Link>
          </div>

          <p className="detalle-cantidad" aria-live="polite">
            Unidades en tu carrito: {cantidadEnCarrito}
          </p>
        </div>
      </article>
    </section>
  );
}