import { useEffect, useState } from "react";
import { ItemList } from "../ItemList/ItemList";
import { getProducts } from "../../services/productsService";

export function ItemListContainer() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargarProductos() {
      try {
        const datos = await getProducts();

        if (activo) {
          setProducts(datos);
        }
      } catch (error) {
        console.error("Error al cargar productos:", error);

        if (activo) {
          setError("No pudimos cargar los productos. Intentá nuevamente.");
        }
      } finally {
        if (activo) {
          setLoading(false);
        }
      }
    }

    cargarProductos();

    return () => {
      activo = false;
    };
  }, []);

  return (
    <section>
      <header className="catalogo-encabezado">
        <h1>Tu setup. Otro nivel.</h1>

        <p>
          Encontrá componentes y periféricos para tu próxima partida.
        </p>
      </header>

      {loading ? (
        <p role="status">Cargando productos...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : products.length === 0 ? (
        <p>Todavía no hay productos disponibles.</p>
      ) : (
        <ItemList products={products} />
      )}
    </section>
  );
}