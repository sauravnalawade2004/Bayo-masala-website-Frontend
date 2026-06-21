import React, { useState, useEffect, useContext } from 'react';
import './Products.css';
import ProductCard from '../../components/ProductCard/ProductCard';
import axios from 'axios';
import { StoreContext } from '../../context/storecontext';

const Products = () => {
    const { url } = useContext(StoreContext);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedWeights, setSelectedWeights] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);

    const weights = ['50gm', '100gm', '250gm', '500gm', '1kg'];
    const categories = ['Turmeric', 'Red Chilli', 'Garam Masala', 'Coriander', 'Special Blends'];

    useEffect(() => {
        let isMounted = true;
        const controller = new AbortController();

        const fetchProducts = async () => {
            setLoading(true);
            try {
                const params = { isActive: true }; // Only show active products on frontend
                if (searchTerm) params.search = searchTerm;
                if (selectedCategories.length > 0) params.category = selectedCategories.join(',');

                // FIX: Changed from /api/products to /app/food/list to match your backend routes
                const response = await axios.get(`${url}/app/food/list`, {
                    params,
                    signal: controller.signal,
                });

                if (!isMounted) return;

                if (response.data?.success) {
                    let fetched = response.data.products || [];

                    // Client-side filter for weight (not in DB schema, so filter here)
                    if (selectedWeights.length > 0) {
                        fetched = fetched.filter(p =>
                            selectedWeights.some(w => (p.weight || p.name || '').toLowerCase().includes(w.toLowerCase()))
                        );
                    }

                    // Client-side search fallback
                    if (searchTerm) {
                        const term = searchTerm.toLowerCase();
                        fetched = fetched.filter(p =>
                            (p.name || '').toLowerCase().includes(term) ||
                            (p.description || '').toLowerCase().includes(term)
                        );
                    }

                    setProducts(fetched);
                } else {
                    console.error('Failed to fetch products:', response.data?.message);
                    setProducts([]);
                }
            } catch (error) {
                if (error.name === 'CanceledError' || error.name === 'AbortError') return;
                console.error('Error fetching products:', error);
                setProducts([]);
            } finally {
                if (isMounted) setLoading(false);
            }
        };

        const debounce = setTimeout(fetchProducts, 300);
        return () => {
            isMounted = false;
            controller.abort();
            clearTimeout(debounce);
        };
    }, [url, searchTerm, selectedWeights, selectedCategories]);

    const handleWeightChange = (weight) => {
        setSelectedWeights(prev =>
            prev.includes(weight) ? prev.filter(w => w !== weight) : [...prev, weight]
        );
    };

    const handleCategoryChange = (category) => {
        setSelectedCategories(prev =>
            prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
        );
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedWeights([]);
        setSelectedCategories([]);
    };

    const hasFilters = searchTerm || selectedWeights.length > 0 || selectedCategories.length > 0;

    return (
        <div className="products-page">
            <div className="products-container">
                {/* Left Sidebar - Filters */}
                <div className="filters-sidebar">
                    <h3>Filters</h3>

                    <div className="filter-section">
                        <h4>Search Products</h4>
                        <input
                            type="text"
                            placeholder="Search masala products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>

                    <div className="filter-section">
                        <h4>Weight</h4>
                        <div className="checkbox-group">
                            {weights.map(weight => (
                                <label key={weight} className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={selectedWeights.includes(weight)}
                                        onChange={() => handleWeightChange(weight)}
                                    />
                                    {weight}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="filter-section">
                        <h4>Masala Type</h4>
                        <div className="checkbox-group">
                            {categories.map(category => (
                                <label key={category} className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={selectedCategories.includes(category)}
                                        onChange={() => handleCategoryChange(category)}
                                    />
                                    {category}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="filter-actions">
                        <button
                            className="clear-filters"
                            onClick={clearFilters}
                            disabled={!hasFilters}
                        >
                            Clear filters
                        </button>
                    </div>
                </div>

                {/* Right Side - Products */}
                <div className="products-content">
                    <div className="products-header">
                        <h2>Our Premium Masala Collection</h2>
                        <div className="products-header-meta">
                            <p>Showing {products.length} products</p>
                            <button className="clear-all-pill" onClick={clearFilters} disabled={!hasFilters}>
                                Clear all
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <div className="verify">
                            <div className="spinner"></div>
                        </div>
                    ) : (
                        <>
                            <div className="products-grid">
                                {products.map((item) => (
                                    <ProductCard
                                        key={item._id}
                                        id={item._id}
                                        name={item.name}
                                        description={item.description}
                                        // FIX: Use sellingPrice (what the DB stores) with price as fallback
                                        price={item.sellingPrice || item.price}
                                        image={item.image}
                                        weight={item.weight}
                                        size="compact"
                                    />
                                ))}
                            </div>

                            {products.length === 0 && (
                                <div className="no-products">
                                    <p>No products found.</p>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Products;