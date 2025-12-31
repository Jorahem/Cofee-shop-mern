import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Truck, Award, Heart } from 'lucide-react';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import './Home.css';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const data = await productService.getFeaturedProducts();
                if (data.products && data.products.length > 0) {
                    setFeaturedProducts(data.products);
                } else {
                    throw new Error('No featured products found');
                }
            } catch (error) {
                // Use demo products if backend fails or is empty
                console.log('Using demo products fallback for Home:', error.message);
                const { demoProducts } = await import('../data/demoProducts');
                setFeaturedProducts(demoProducts.filter(p => p.featured));
            } finally {
                setLoading(false);
            }
        };
        fetchFeatured();
    }, []);

    return (
        <div className="home">
            <section className="hero">
                <div className="hero-content container">
                    <h1 className="fade-in">Welcome to Coffee Shop</h1>
                    <p className="fade-in">Premium coffee beans and pastries delivered fresh to your door</p>
                    <div className="hero-buttons fade-in">
                        <Link to="/menu" className="btn btn-lg btn-gold">Shop Now</Link>
                        <Link to="/menu" className="btn btn-lg btn-outline">Browse Menu</Link>
                    </div>
                </div>
            </section>

            <section className="features section">
                <div className="container">
                    <div className="grid grid-4">
                        <div className="feature-card">
                            <Coffee size={48} />
                            <h3>Premium Quality</h3>
                            <p>Sourced from the finest coffee farms worldwide</p>
                        </div>
                        <div className="feature-card">
                            <Truck size={48} />
                            <h3>Free Shipping</h3>
                            <p>On orders over $50</p>
                        </div>
                        <div className="feature-card">
                            <Award size={48} />
                            <h3>Award Winning</h3>
                            <p>Recognized for excellence</p>
                        </div>
                        <div className="feature-card">
                            <Heart size={48} />
                            <h3>Made with Love</h3>
                            <p>Crafted with passion and care</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="featured-products section bg-cream">
                <div className="container">
                    <h2 className="text-center">Featured Products</h2>
                    <p className="text-center text-light mb-xl">Handpicked selections from our finest collection</p>

                    {loading ? (
                        <Loading />
                    ) : (
                        <div className="grid grid-4">
                            {featuredProducts.slice(0, 4).map(product => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>
                    )}

                    <div className="text-center mt-xl">
                        <Link to="/menu" className="btn btn-lg btn-primary">View All Products</Link>
                    </div>
                </div>
            </section>

            <section className="cta-section bg-brown section-lg">
                <div className="container text-center">
                    <h2>Experience The Perfect Brew</h2>
                    <p className="mb-lg">Join thousands of coffee lovers who trust us for their daily dose</p>
                    <Link to="/register" className="btn btn-lg btn-gold">Get Started Today</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
