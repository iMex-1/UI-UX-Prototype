import React from 'react';
import { FaSearch, FaUser, FaShoppingCart } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAppContext, ACTIONS } from '../context/AppContext';
import './Header.css';

const Header = () => {
    const navigate = useNavigate();
    const { state, dispatch } = useAppContext();

    const handleCartToggle = () => {
        dispatch({ type: ACTIONS.TOGGLE_CART });
    };

    const getTotalItems = () => {
        return state.cart.reduce((total, item) => total + item.quantity, 0);
    };

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo" onClick={() => navigate('/')}>
                    <div className="logo-icon">⚡</div>
                    <span className="logo-text">ElectroStore</span>
                </div>

                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Search for products..."
                        className="search-input"
                    />
                    <FaSearch className="search-icon" />
                </div>

                <div className="header-actions">
                    <button className="btn-secondary">Sign In</button>
                    <button className="btn-primary">Register</button>
                    <FaUser className="user-icon" />
                    <div className="cart-wrapper" onClick={handleCartToggle}>
                        <FaShoppingCart className="cart-icon" />
                        {getTotalItems() > 0 && (
                            <span className="cart-badge">{getTotalItems()}</span>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;