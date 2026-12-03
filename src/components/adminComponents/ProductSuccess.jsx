import { Link, useParams } from "react-router-dom";

export function ProductSuccess() {
  const { id } = useParams();

  return (
    <section>
      <h1>Producto creado correctamente</h1>

      <p>El producto ya está disponible en el catálogo.</p>

      <div className="acciones-admin">
        <Link to={`/product/${id}`} className="boton">
          Ver producto
        </Link>

        <Link
          to="/admin/products/new"
          className="boton boton-secundario"
        >
          Agregar otro
        </Link>

        <Link to="/admin" className="enlace-volver">
          Volver al panel
        </Link>
      </div>
    </section>
  );
}