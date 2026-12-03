import { useCart } from "../../context/CartContext";
import { CartItem } from "./CartItem";

export function CartList() {
  const { cart } = useCart();

  return (
    <div className="carrito-lista">
      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}