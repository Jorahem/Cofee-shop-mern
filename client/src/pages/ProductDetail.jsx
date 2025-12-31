import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Truck, Shield, ArrowLeft, Heart } from 'lucide-react';
import { productService } from '../services/productService';
import { useCart } from '../context/CartContext';
import Loading from '../components/Loading';
import SuccessMessage from '../components/SuccessMessage';
import ErrorMessage from '../components/ErrorMessage';
import './ProductDetail.css';

// Demo product for when backend isn't connected
const demoProduct = {
    _id: 'demo-1',
    name: 'Premium Ethiopian Yirgacheffe',
    description: 'Experience the exquisite flavors of our Premium Ethiopian Yirgacheffe, sourced from the birthplace of coffee. This single-origin masterpiece offers a complex flavor profile with bright citrus notes, delicate floral aromas, and a smooth, tea-like body. Hand-picked at peak ripeness and expertly roasted to highlight its natural sweetness, this coffee delivers a truly exceptional cup every time.',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800',
    images: [
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800',
        'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800',
        'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800',
        'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800'
    ],
    category: { name: 'Coffee' },
    rating: 4.8,
    numReviews: 127,
    stock: 45,
    featured: true,
    roastLevel: 'Medium',
    origin: 'Ethiopia',
    processingMethod: 'Washed',
    tastingNotes: ['Citrus', 'Blueberry', 'Jasmine', 'Honey'],
    reviews: [
        {
            _id: '1',
            user: { name: 'Sarah Johnson' },
            rating: 5,
            comment: 'Absolutely incredible! The floral notes are prominent without being overwhelming. Best Ethiopian coffee I\'ve had.',
            createdAt: '2024-01-15'
        },
        {
            _id: '2',
            user: { name: 'Mike Chen' },
            rating: 5,
            comment: 'The citrus notes are so vibrant! Perfect for morning brewing. Will definitely order again.',
            createdAt: '2024-01-10'
        },
        {
            _id: '3',
            user: { name: 'Emma Davis' },
            rating: 4,
            comment: 'Great coffee with complex flavors. Very smooth and clean. Slightly pricey but worth it for the quality.',
            createdAt: '2024-01-05'
        }
    ]
};

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await productService.getProductById(id);
                setProduct(data.product);
                setLoading(false);
            } catch (err) {
                // If backend fails, use demo product
                console.log('Using demo product');
                setProduct(demoProduct);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        setSuccess(`Added ${quantity} ${product.name} to cart!`);
        setTimeout(() => setSuccess(''), 3000);
    };

    if (loading) return <Loading />;
    if (!product) return <div className="container section"><h2>Product not found</h2></div>;

    return (
        <div className="product-detail-page">
            {success && <SuccessMessage message={success} onClose={() => setSuccess('')} />}
            {error && <ErrorMessage message={error} onClose={() => setError('')} />}

            <div className="container section">
                <Link to="/menu" className="back-link">
                    <ArrowLeft size={20} />
                    Back to Menu
                </Link>

                <div className="product-detail-grid">
                    {/* Image Gallery */}
                    <div className="product-gallery">
                        <div className="main-image">
                            <img
                                src={product.images?.[selectedImage] || product.image}
                                alt={product.name}
                            />
                            <button className="wishlist-btn">
                                <Heart size={24} />
                            </button>
                        </div>

                        {product.images && (
                            <div className="thumbnail-grid">
                                {product.images.map((img, idx) => (
                                    <img
                                        key={idx}
                                        src={img}
                                        alt={`${product.name} ${idx + 1}`}
                                        className={selectedImage === idx ? 'active' : ''}
                                        onClick={() => setSelectedImage(idx)}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="product-info-detail">
                        <div className="product-badges">
                            {product.featured && <span className="badge badge-gold">Featured</span>}
                            {product.stock > 0 ? (
                                <span className="badge badge-green">In Stock</span>
                            ) : (
                                <span className="badge badge-red">Out of Stock</span>
                            )}
                        </div>

                        <h1>{product.name}</h1>

                        <div className="product-rating-detail">
                            <div className="stars">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        size={20}
                                        fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                                    />
                                ))}
                            </div>
                            <span className="rating-text">
                                {product.rating.toFixed(1)} ({product.numReviews} reviews)
                            </span>
                        </div>

                        <div className="product-price-detail">
                            <span className="price">Rs {product.price.toFixed(2)}</span>
                            <span className="price-note">Free shipping on orders over Rs 50</span>
                        </div>

                        <p className="product-description-detail">{product.description}</p>

                        {/* Product Details */}
                        <div className="product-specs">
                            <h3>Product Details</h3>
                            <div className="specs-grid">
                                {product.origin && (
                                    <div className="spec-item">
                                        <span className="spec-label">Origin:</span>
                                        <span className="spec-value">{product.origin}</span>
                                    </div>
                                )}
                                {product.roastLevel && (
                                    <div className="spec-item">
                                        <span className="spec-label">Roast Level:</span>
                                        <span className="spec-value">{product.roastLevel}</span>
                                    </div>
                                )}
                                {product.processingMethod && (
                                    <div className="spec-item">
                                        <span className="spec-label">Processing:</span>
                                        <span className="spec-value">{product.processingMethod}</span>
                                    </div>
                                )}
                                <div className="spec-item">
                                    <span className="spec-label">Category:</span>
                                    <span className="spec-value">{product.category?.name || 'Coffee'}</span>
                                </div>
                            </div>
                        </div>

                        {/* Tasting Notes */}
                        {product.tastingNotes && (
                            <div className="tasting-notes">
                                <h3>Tasting Notes</h3>
                                <div className="notes-pills">
                                    {product.tastingNotes.map((note, idx) => (
                                        <span key={idx} className="note-pill">{note}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Add to Cart */}
                        <div className="add-to-cart-section">
                            <div className="quantity-selector">
                                <label>Quantity:</label>
                                <div className="quantity-controls-detail">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                                    <span>{quantity}</span>
                                    <button onClick={() => setQuantity(quantity + 1)}>+</button>
                                </div>
                            </div>

                            <button
                                className="btn btn-primary btn-lg add-to-cart-btn-detail"
                                onClick={handleAddToCart}
                                disabled={product.stock === 0}
                            >
                                <ShoppingCart size={20} />
                                Add to Cart - Rs {(product.price * quantity).toFixed(2)}
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="trust-badges">
                            <div className="trust-item">
                                <Truck size={24} />
                                <div>
                                    <strong>Free Shipping</strong>
                                    <p>On orders over Rs 50</p>
                                </div>
                            </div>
                            <div className="trust-item">
                                <Shield size={24} />
                                <div>
                                    <strong>Quality Guarantee</strong>
                                    <p>100% satisfaction or refund</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="reviews-section">
                    <h2>Customer Reviews</h2>
                    <div className="reviews-summary">
                        <div className="summary-rating">
                            <h3>{product.rating.toFixed(1)}</h3>
                            <div className="stars">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={24} fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} />
                                ))}
                            </div>
                            <p>Based on {product.numReviews} reviews</p>
                        </div>
                    </div>

                    <div className="reviews-list">
                        {product.reviews?.map((review) => (
                            <div key={review._id} className="review-card">
                                <div className="review-header">
                                    <div className="reviewer-info">
                                        <strong>{review.user.name}</strong>
                                        <div className="review-stars">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={16} fill={i < review.rating ? 'currentColor' : 'none'} />
                                            ))}
                                        </div>
                                    </div>
                                    <span className="review-date">
                                        {new Date(review.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <p className="review-comment">{review.comment}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
