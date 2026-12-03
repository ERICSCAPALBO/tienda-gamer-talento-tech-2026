import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { ProductManager } from "../ProductManager/ProductManager";

export function Dashboard() {
  const { user, logout } = useAuth();

  const [error, setError] = useState(null);
  const [saliendo, setSaliendo] = useState(false);

  async function manejarSalida() {
    if (saliendo) return;

    setError(null);
    setSaliendo(true);

    try {
      await logout();
    } catch (error) {
      console.error("Error al cerrar sesión:", error);

      setError(
        "No se pudo cerrar la sesión. Intentá nuevamente."
      );
    } finally {
      setSaliendo(false);
    }
  }

  return (
    <section>
      <header className="admin-encabezado">
        <div>
          <p className="admin-etiqueta">
            TU TIENDA, BAJO CONTROL
          </p>

          <h1>Administración</h1>

          <p className="admin-descripcion">
            Gestioná los productos, sus precios y la
            disponibilidad de tu catálogo.
          </p>
        </div>

        <div className="admin-botones">
          <Link
            to="/admin/products/new"
            className="boton"
          >
            + Agregar producto
          </Link>

          <button
            type="button"
            className="boton boton-secundario"
            onClick={manejarSalida}
            disabled={saliendo}
          >
            {saliendo ? "Cerrando sesión..." : "Cerrar sesión"}
          </button>
        </div>
      </header>

      <div className="admin-sesion">
        <span>Sesión iniciada como:</span>
        <strong>{user?.email}</strong>
      </div>

      {error && (
        <p className="admin-alerta" role="alert">
          {error}
        </p>
      )}

      <ProductManager />
    </section>
  );
}