function ProductCard({ product }) {
    const addToCart = () => {
        console.log(product.name);
    };

    return (
        <div className="card">
            <img id="productImg" src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p>₹{product.price}</p>

            <p>{product.category}</p>

            <p><img id="rating" src="https://cdn.iconscout.com/icon/free/png-512/free-star-icon-svg-download-png-3387278.png?f=webp&w=512"></img>&nbsp;{product.rating}</p>

            <button onClick={addToCart}>
                Add to Cart
            </button>
        </div >
    );
}

export default ProductCard;