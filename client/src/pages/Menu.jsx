import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { productService, categoryService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import Loading from '../components/Loading';
import './Menu.css';

const Menu = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [sortBy, setSortBy] = useState('');

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await categoryService.getAllCategories();
                if (data.categories && data.categories.length > 0) {
                    setCategories(data.categories);
                } else {
                    throw new Error('No categories found');
                }
            } catch (error) {
                // Use demo categories if backend fails or is empty
                console.log('Using demo categories');
                const { demoCategories } = await import('../data/demoProducts');
                setCategories(demoCategories);
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const params = {};
                if (search) params.search = search;
                if (selectedCategory) params.category = selectedCategory;
                if (sortBy) params.sort = sortBy;

                const data = await productService.getAllProducts(params);
                if (data.products && data.products.length > 0) {
                    setProducts(data.products);
                } else {
                    // If backend returns empty array, trigger fallback to demo products
                    // This helps when the database is not seeded
                    throw new Error('No products found in backend');
                }
            } catch (error) {
                // Use demo products if backend fails or is empty
                console.log('Using demo products fallback:', error.message);
                const { demoProducts } = await import('../data/demoProducts');
                let filtered = [...demoProducts];

                // Apply filters
                if (search) {
                    filtered = filtered.filter(p =>
                        p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.description.toLowerCase().includes(search.toLowerCase())
                    );
                }
                if (selectedCategory) {
                    filtered = filtered.filter(p => p.category._id === selectedCategory);
                }

                // Apply sorting
                if (sortBy === 'price-asc') {
                    filtered.sort((a, b) => a.price - b.price);
                } else if (sortBy === 'price-desc') {
                    filtered.sort((a, b) => b.price - a.price);
                } else if (sortBy === 'rating') {
                    filtered.sort((a, b) => b.rating - a.rating);
                }

                setProducts(filtered);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, [search, selectedCategory, sortBy]);

    return (
        <div className="menu-page">
            <div className="menu-header">
                <div className="container">
                    <h1>Our Menu</h1>
                    <p>Discover our premium selection of coffee, pastries, and merchandise</p>
                </div>
            </div>

            <div className="menu-content container section">
                <div className="filters-bar">
                    <div className="search-box">
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat._id} value={cat._id}>{cat.name}</option>
                        ))}
                    </select>

                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="">Sort By</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="rating">Highest Rated</option>
                        <option value="newest">Newest</option>
                    </select>
                </div>

                {loading ? (
                    <Loading />
                ) : products.length === 0 ? (
                    <div className="no-products">
                        <p>No products found. Try adjusting your filters.</p>
                    </div>
                ) : (
                    <div className="grid grid-4">
                        {products.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Menu;
