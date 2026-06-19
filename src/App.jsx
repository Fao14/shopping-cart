import { CartProvider } from "./CartContext";
import ProductList from "./ProductList";
import Cart from "./Cart";

function App() {
  return (
    <CartProvider>
      <h1>My Shop</h1>
      <ProductList />
      <Cart />
    </CartProvider>
  );
}

export default App;