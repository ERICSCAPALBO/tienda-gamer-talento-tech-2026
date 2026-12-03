import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { getProductById } from "../../services/productsService";

export function ItemDetailContainer() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    setLoading(true);
    setError(null);

    getProductById(id)
      .then((datos) => {
        if (activo) {
          setProduct(datos);
        }
      })
      .catch((error) => {
        if (activo) {
          setError(error.message);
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
  }, [id]);

  if (loading) {
    return <p role="status">Cargando producto...</p>;
  }

  if (error) {
    return (
      <section>
        <p role="alert">{error}</p>
        <Link to="/">Volver al catálogo</Link>
      </section>
    );
  }

  if (!product) {
    return (
      <section>
        <h1>Producto no encontrado</h1>
        <Link to="/">Volver al catálogo</Link>
      </section>
    );
  }

  return <ItemDetail product={product} />;
}