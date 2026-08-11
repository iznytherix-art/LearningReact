import Navbar from "./todos/card/Navbar";
import Products from "./todos/card/Products";
import { CartProvider } from "./todos/card/CartContext.jsx";
import "./App.css";

function App() {
    return (
        <CartProvider>
            <Navbar />
            <Products />
        </CartProvider>
    );
}

export default App;