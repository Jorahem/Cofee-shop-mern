import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product, 1);
    };

    return (
        <Link to={`/product/${product._id}`} className="product-card">
            <div className="product-image">
                <img src={product.image} alt={product.name} />
                {product.featured && <span className="featured-badge">Featured</span>}
                {product.stock === 0 && <span className="out-of-stock-badge">Out of Stock</span>}
            </div>

            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">
                    {product.description.substring(0, 80)}...
                </p>

                <div className="product-rating">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            size={16}
                            fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                        />
                    ))}
                    <span className="rating-text">
                        {product.rating.toFixed(1)} ({product.numReviews})
                    </span>
                </div>

                <div className="product-footer">
                    <span className="product-price">Rs {product.price.toFixed(2)}</span>
                    <button
                        className="add-to-cart-btn"
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                    >
                        <ShoppingCart size={18} />
                        Add
                    </button>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
