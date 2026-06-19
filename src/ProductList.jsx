import { useCart } from "./CartContext";

const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Headphones", price: 199 },
  { id: 3, name: "Phone", price: 699 },
  { id: 4, name: "Keyboard", price: 89 },
];

function ProductList() {
  const { cart, addToCart } = useCart();

  function isInCart(productId) {
    return cart.some(item => item.id === productId);
  }

  return (
    <div>
      <h2>Products</h2>
      {products.map(product => (
        <div key={product.id} style={{ marginBottom: "1rem" }}>
          <span>{product.name} — ${product.price}</span>
          <button
            onClick={() => addToCart(product)}
            disabled={isInCart(product.id)}
            style={{ marginLeft: "1rem" }}
          >
            {isInCart(product.id) ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductList;