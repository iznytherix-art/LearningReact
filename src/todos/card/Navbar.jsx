import { useContext } from "react";
import { CartContext } from "./CartContext";

const Navbar = () => {
    const { cartCount } = useContext(CartContext);

    return (
        <nav className="navbar">
            <h2>My Store</h2>

            <div className="cart">
                🛒 Cart: {cartCount}
            </div>
        </nav>
    );
};

export default Navbar;