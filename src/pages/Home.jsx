import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext, ACTIONS } from '../context/AppContext';
import './Home.css';

const Home = () => {
    const { state, dispatch } = useAppContext();
    const navigate = useNavigate();

    const handleProductClick = (product) => {
        dispatch({ type: ACTIONS.SET_SELECTED_PRODUCT, payload: product });
        navigate('/product');
    };

    const section1Products = state.products.slice(0, 4);
    const section2Products = state.products.slice(4, 8);

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">Electronics</h1>
                    <p className="hero-subtitle">Explore the World of Innovation with Our Gadgets & Electronics</p>
                </div>
                <div className="hero-background"></div>
            </section>

            {/* Section 1 */}
            <section className="product-section">
                <div className="section-header">
                    <h2>SECTION1/CATEGORIE1</h2>
                </div>
                <div className="products-grid">
                    {section1Products.map((product) => (
                        <div
                            key={product.id}
                            className="product-card"
                            onClick={() => handleProductClick(product)}
                        >
                            <div className="product-image">
                                <img src={product.thumbnail} alt={product.name} />
                            </div>
                            <div className="product-info">
                                <h3 className="product-name">{product.name}</h3>
                                <p className="product-category">{product.category}</p>
                                <p className="product-price">${product.price.toLocaleString()}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Section 2 */}
            <section className="product-section">
                <div className="section-header">
                    <h2>SECTION2/CATEGORIE2</h2>
                </div>
                <div className="products-grid">
                    {section2Products.map((product) => (
                        <div
                            key={product.id}
                            className="product-card"
                            onClick={() => handleProductClick(product)}
                        >
                            <div className="product-image">
                                <img src={product.thumbnail} alt={product.name} />
                            </div>
                            <div className="product-info">
                                <h3 className="product-name">{product.name}</h3>
                                <p className="product-category">{product.category}</p>
                                <p className="product-price">${product.price.toLocaleString()}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;