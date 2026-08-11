import { useContext } from "react";
import { CartContext } from "./CartContext";

const Products = () => {
    const { addToCart } = useContext(CartContext);

    const products = [
        {
            id: 101,
            name: "hell",
            price: 1
        },
        {
            id: 1002,
            name: "heaven",
            price: undefined
        },
        {
            id: 1233,
            name: "country",
            price: 1234567890123456789000001234567890
        },
        {
            id: 4235,
            name: "people",
            price: 2345678900001234567890
        }
    ];

    return (
        <div className="products">
            <h1>Products</h1>

            <div className="product-container">
                {products.map(product => (
                    <div className="product-card" key={product.id}>
                        <h3>{product.name}</h3>
                        <p>${product.price}</p>

                        <button onClick={addToCart}>
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;