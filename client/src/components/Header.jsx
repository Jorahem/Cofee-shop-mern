import { Link } from 'react-router-dom';
import { Coffee, ShoppingCart, User, Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { user, logout, isAdmin } = useAuth();
    const { getCartCount } = useCart();

    return (
        <header className="header">
            <nav className="nav container">
                <Link to="/" className="logo">
                    <Coffee size={32} />
                    <span>Coffee Shop</span>
                </Link>

                <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
                    <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                    <Link to="/menu" onClick={() => setMobileMenuOpen(false)}>Menu</Link>
                    <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
                    <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
                    {isAdmin && (
                        <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>Admin</Link>
                    )}
                </div>

                <div className="nav-actions">
                    {user ? (
                        <>
                            <Link to="/profile" className="nav-icon" title="Profile">
                                <User size={24} />
                            </Link>
                            <button
                                onClick={() => {
                                    if (window.confirm('Are you sure you want to logout?')) {
                                        logout();
                                    }
                                }}
                                className="nav-icon"
                                title="Logout"
                            >
                                <LogOut size={24} />
                            </button>
                        </>
                    ) : (
                        <Link to="/login" className="btn btn-sm btn-primary">Login</Link>
                    )}

                    <Link to="/cart" className="nav-icon cart-icon">
                        <ShoppingCart size={24} />
                        {getCartCount() > 0 && (
                            <span className="cart-badge">{getCartCount()}</span>
                        )}
                    </Link>

                    <button
                        className="mobile-toggle"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Header;
