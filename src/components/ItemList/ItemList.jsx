import { Item } from "../Item/Item";

export function ItemList({ products }) {
  return (
    <div className="productos-grid">
      {products.map((product) => (
        <Item
          key={product.id}
          product={product}
        />
      ))}
    </div>
  );
}