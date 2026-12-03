import { Link, NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export function Nav() {
  const { totalItems } = useCart();

  return (
    <header className="encabezado">
      <div className="nav-contenido">
        <Link
          to="/"
          className="marca"
          aria-label="Tienda Gamer, inicio"
        >
          <img
            src="/branding/logo-mark.webp"
            alt=""
            className="marca-logo"
          />

          <span className="marca-texto">
            <span>TIENDA</span>
            <strong>GAMER<span className="marca-punto">.</span></strong>
          </span>
        </Link>

        <nav
          className="nav-enlaces"
          aria-label="Navegación principal"
        >
          <NavLink to="/" end className="nav-enlace">
            Catálogo
          </NavLink>

          <NavLink to="/admin" className="nav-enlace">
            Administración
          </NavLink>

          <NavLink
            to="/cart"
            className="nav-enlace nav-carrito"
          >
            Carrito
            <span className="carrito-contador">
              {totalItems}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}