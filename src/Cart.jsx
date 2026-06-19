import { useCart } from "./CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ borderTop: "2px solid #ccc", marginTop: "2rem", paddingTop: "1rem" }}>
      <h2>Cart 🛒 ({cart.length} items)</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} style={{ marginBottom: "0.5rem" }}>
              <span>{item.name} — ${item.price}</span>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{ marginLeft: "1rem", color: "red" }}
              >
                Remove
              </button>
            </div>
          ))}
          <p><strong>Total: ${total}</strong></p>
          <button onClick={clearCart}>Clear Cart</button>
        </>
      )}
    </div>
  );
}

export default Cart;