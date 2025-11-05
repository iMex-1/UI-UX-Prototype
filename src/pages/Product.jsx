import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStar, FaArrowLeft } from 'react-icons/fa';
import { useAppContext, ACTIONS } from '../context/AppContext';
import './Product.css';

const Product = () => {
    const { state, dispatch } = useAppContext();
    const navigate = useNavigate();

    const product = state.selectedProduct || {
        id: 1,
        name: 'Antec Gaming Pc',
        price: 5000,
        category: 'Gaming PC',
        description: 'High-performance gaming PC with RGB lighting'
    };

    const recommendedProducts = state.products.filter(p => p.id !== product.id).slice(0, 4);

    const handleAddToCart = () => {
        dispatch({ type: ACTIONS.ADD_TO_CART, payload: product });
        dispatch({
            type: ACTIONS.SHOW_TOAST,
            payload: {
                message: `${product.name} added to cart!`,
                type: 'success'
            }
        });
    };

    const handleProductClick = (selectedProduct) => {
        dispatch({ type: ACTIONS.SET_SELECTED_PRODUCT, payload: selectedProduct });
    };

    const reviews = [
        {
            id: 1,
            rating: 5,
            title: "Good Prices",
            comment: "These are some good prices",
            author: "Anna Johnson",
            date: "12/12/2023"
        },
        {
            id: 2,
            rating: 5,
            title: "Good Quality",
            comment: "We got a high end product",
            author: "Jack Mitchell",
            date: "11/11/2023"
        },
        {
            id: 3,
            rating: 5,
            title: "I like rgb style on this",
            comment: "Review body",
            author: "mike wilson",
            date: "10/10/2023"
        }
    ];

    return (
        <div className="product-page">
            <div className="product-container">
                <button className="back-button" onClick={() => navigate('/')}>
                    <FaArrowLeft /> Back to Home
                </button>

                <div className="product-main">
                    <div className="product-image-section">
                        <div className="main-product-image">
                            <img src={product.image} alt={product.name} />
                        </div>
                    </div>

                    <div className="product-details">
                        <h1 className="product-title">{product.name}</h1>
                        <div className="product-price-section">
                            <span className="currency">$</span>
                            <span className="price">{product.price?.toLocaleString()}</span>
                        </div>
                        <p className="product-category">Category: {product.category}</p>

                        <div className="product-variants">
                            <label>Variant</label>
                            <select className="variant-select">
                                <option>Variant 1</option>
                                <option>Variant 2</option>
                                <option>Variant 3</option>
                            </select>
                        </div>

                        <button className="add-to-cart-btn" onClick={handleAddToCart}>
                            Add To Cart
                        </button>

                        <div className="product-description">
                            <h3>Description</h3>
                            <p className="description-text">{product.description}</p>
                            <div className="description-content">
                                <h4>Specifications:</h4>
                                {product.specs?.map((spec, index) => (
                                    <p key={index}>• {spec}</p>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="recommended-section">
                    <h2>Recommended Products</h2>
                    <div className="recommended-grid">
                        {recommendedProducts.map((item) => (
                            <div
                                key={item.id}
                                className="recommended-card"
                                onClick={() => handleProductClick(item)}
                            >
                                <div className="recommended-image">
                                    <img src={item.thumbnail} alt={item.name} />
                                </div>
                                <div className="recommended-info">
                                    <p className="recommended-name">{item.name}</p>
                                    <p className="recommended-category">{item.category}</p>
                                    <p className="recommended-price">${item.price.toLocaleString()}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="reviews-section">
                    <h2>Reviews</h2>
                    <div className="reviews-grid">
                        {reviews.map((review) => (
                            <div key={review.id} className="review-card">
                                <div className="review-rating">
                                    {[...Array(5)].map((_, i) => (
                                        <FaStar
                                            key={i}
                                            className={i < review.rating ? 'star-filled' : 'star-empty'}
                                        />
                                    ))}
                                </div>
                                <h4 className="review-title">{review.title}</h4>
                                <p className="review-comment">{review.comment}</p>
                                <div className="review-author">
                                    <div className="author-avatar"></div>
                                    <div className="author-info">
                                        <p className="author-name">{review.author}</p>
                                        <p className="review-date">{review.date}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Product;