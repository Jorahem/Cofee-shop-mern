import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="empty-cart">
                <h2>Your cart is empty</h2>
                <p>Add some delicious products to get started!</p>
                <Link to="/menu" className="btn btn-primary">Browse Menu</Link>
            </div>
        );
    }

    const subtotal = getCartTotal();
    const shipping = 5.00;
    const tax = subtotal * 0.1;
    const total = subtotal + shipping + tax;

    return (
        <div className="cart-page">
            <div className="container section">
                <h1>Shopping Cart</h1>

                <div className="cart-layout">
                    <div className="cart-items">
                        {cartItems.map(item => (
                            <div key={item.product._id} className="cart-item">
                                <img src={item.product.image} alt={item.product.name} />

                                <div className="cart-item-details">
                                    <h3>{item.product.name}</h3>
                                    <p className="item-price">Rs {item.product.price.toFixed(2)}</p>
                                </div>

                                <div className="quantity-controls">
                                    <button onClick={() => updateQuantity(item.product._id, item.quantity - 1)}>
                                        <Minus size={16} />
                                    </button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.product._id, item.quantity + 1)}>
                                        <Plus size={16} />
                                    </button>
                                </div>

                                <div className="item-total">
                                    Rs {(item.product.price * item.quantity).toFixed(2)}
                                </div>

                                <button className="remove-btn" onClick={() => removeFromCart(item.product._id)}>
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Order Summary</h3>
                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>Rs {subtotal.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span>Rs {shipping.toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span>Tax</span>
                            <span>Rs {tax.toFixed(2)}</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>Rs {total.toFixed(2)}</span>
                        </div>
                        <Link to="/checkout" className="btn btn-primary btn-block">
                            Proceed to Checkout
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
