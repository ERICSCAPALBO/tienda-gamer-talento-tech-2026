import { Link } from "react-router-dom";

export function Item({ product }) {
  const precioFormateado = product.price.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  });

  const tieneStock = product.stock > 0;

  return (
    <article className="producto">
      {product.image ? (
        <img
          className="producto-imagen"
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
      ) : (
        <div className="producto-imagen producto-sin-imagen">
          Imagen próximamente
        </div>
      )}

      <div className="producto-info">
        <span className="producto-categoria">
          {product.category}
        </span>

        <h2>{product.name}</h2>

        <p className="producto-marca">
          {product.brand}
        </p>

        <p className="producto-descripcion">
          {product.description}
        </p>

        <div className="producto-pie">
          <strong className="producto-precio">
            {precioFormateado}
          </strong>

          <span
            className={
              tieneStock
                ? "producto-disponibilidad"
                : "producto-disponibilidad sin-stock"
            }
          >
            {tieneStock ? "En stock" : "Sin stock"}
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="boton"
          aria-label={`Ver detalle de ${product.name}`}
        >
          Ver detalle
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}