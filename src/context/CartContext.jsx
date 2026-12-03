import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const CartContext = createContext(null);

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart debe usarse dentro de CartProvider");
  }

  return context;
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  function addItem(product) {
    if (product.stock <= 0) return;

    setCart((anterior) => {
      const existente = anterior.find(
        (item) => item.id === product.id
      );

      if (existente) {
        return anterior.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + 1,
                  product.stock
                ),
              }
            : item
        );
      }

      return [...anterior, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(id, cambio) {
    setCart((anterior) =>
      anterior.map((item) => {
        if (item.id !== id) return item;

        const nuevaCantidad = item.quantity + cambio;

        if (nuevaCantidad < 1 || nuevaCantidad > item.stock) {
          return item;
        }

        return { ...item, quantity: nuevaCantidad };
      })
    );
  }

  function removeItem(id) {
    setCart((anterior) =>
      anterior.filter((item) => item.id !== id)
    );
  }

  function clearCart() {
    setCart([]);
  }

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function checkout() {
    if (cart.length === 0) return;

    window.alert("Compra de prueba finalizada. ¡Gracias!");

    clearCart();
    navigate("/");
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        changeQuantity,
        removeItem,
        clearCart,
        totalItems,
        totalPrice,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}