import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  deleteProduct,
  getProducts,
} from "../../../services/productsService";

const currencyFormatter = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
  maximumFractionDigits: 0,
});

export function ProductManager() {
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [message, setMessage] = useState(
    location.state?.message || ""
  );

  useEffect(() => {
    let activo = true;

    getProducts()
      .then((datos) => {
        if (activo) {
          setProducts(datos);
        }
      })
      .catch((error) => {
        console.error("Error al cargar productos:", error);

        if (activo) {
          setError("No se pudo cargar la lista de productos.");
        }
      })
      .finally(() => {
        if (activo) {
          setLoading(false);
        }
      });

    return () => {
      activo = false;
    };
  }, []);

  async function handleDelete(product) {
    if (deletingId) return;

    const confirmado = window.confirm(
      `¿Eliminar "${product.name}" del catálogo?`
    );

    if (!confirmado) return;

    setDeletingId(product.id);
    setError(null);
    setMessage("");

    try {
      await deleteProduct(product.id);

      setProducts((anteriores) =>
        anteriores.filter((item) => item.id !== product.id)
      );

      setMessage("Producto eliminado correctamente.");
    } catch (error) {
      console.error("Error al eliminar:", error);
      setError("No se pudo eliminar el producto.");
    } finally {
      setDeletingId(null);
    }
  }

  if (loading) {
    return <p role="status">Cargando productos del panel...</p>;
  }

  return (
    <section className="gestion-productos">
      <div className="admin-tabla-encabezado">
        <h2>Productos del catálogo</h2>

        <span>
          {products.length}{" "}
          {products.length === 1 ? "producto" : "productos"}
        </span>
      </div>

      {message && <p role="status">{message}</p>}

      {error && (
        <p className="mensaje-error" role="alert">
          {error}
        </p>
      )}

      {products.length === 0 && !error && (
        <p>Todavía no hay productos cargados.</p>
      )}

      {products.length > 0 && (
        <div className="tabla-contenedor">
          <table
            className="tabla-admin"
            aria-label="Productos de la tienda"
          >
            <thead>
              <tr>
                <th scope="col">Producto</th>
                <th scope="col">Precio</th>
                <th scope="col">Stock</th>
                <th scope="col">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                  <Link
                    to={`/product/${product.id}`}
                    className="admin-producto"
                  >
                    {product.image ? (
                      <img
                        className="admin-miniatura"
                        src={product.image}
                        alt=""
                        loading="lazy"
                      />
                    ) : (
                      <span className="admin-miniatura admin-sin-imagen">
                        Sin imagen
                      </span>
                    )}

                    <span className="admin-producto-texto">
                      <strong>{product.name}</strong>
                      <small>{product.brand}</small>
                    </span>
                  </Link>
                </td>

                  <td>
                    {currencyFormatter.format(product.price)}
                  </td>

                  <td>
                    <span
                      className={
                        product.stock > 0
                          ? "admin-stock"
                          : "admin-stock agotado"
                      }
                    >
                      {product.stock > 0
                        ? `${product.stock} ${
                            product.stock === 1 ? "unidad" : "unidades"
                          }`
                        : "Sin stock"}
                    </span>
                  </td>

                  <td>
                    <div className="acciones-admin">
                      <Link
                        to={`/admin/products/${product.id}/edit`}
                        className="boton boton-secundario"
                      >
                        Editar
                      </Link>

                      <button
                        type="button"
                        className="boton boton-peligro"
                        disabled={Boolean(deletingId)}
                        onClick={() => handleDelete(product)}
                      >
                        {deletingId === product.id
                          ? "Eliminando..."
                          : "Eliminar"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}