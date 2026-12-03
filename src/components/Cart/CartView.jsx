import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { CartList } from "./CartList";
import { CartSummary } from "./CartSummary";

export function CartView() {
  const { cart } = useCart();

  return (
    <section>
      <h1>Tu carrito</h1>

      {cart.length === 0 ? (
        <>
          <p>Tu carrito está vacío.</p>

          <Link to="/" className="boton">
            Explorar productos
          </Link>
        </>
      ) : (
        <>
          <CartList />
          <CartSummary />
        </>
      )}
    </section>
  );
}