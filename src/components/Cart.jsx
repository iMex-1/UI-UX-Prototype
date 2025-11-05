import React from 'react';
import { FaTimes, FaPlus, FaMinus, FaTrash, FaShoppingBag } from 'react-icons/fa';
import { useAppContext, ACTIONS } from '../context/AppContext';
import './Cart.css';

const Cart = () => {
    const { state, dispatch } = useAppContext();
    const { cart, isCartOpen } = state;

    const handleCloseCart = () => {
        dispatch({ type: ACTIONS.TOGGLE_CART });
    };

    const handleRemoveItem = (id) => {
        dispatch({ type: ACTIONS.REMOVE_FROM_CART, payload: id });
    };

    const handleUpdateQuantity = (id, quantity) => {
        if (quantity <= 0) {
            handleRemoveItem(id);
        } else {
            dispatch({ type: ACTIONS.UPDATE_CART_QUANTITY, payload: { id, quantity } });
        }
    };

    const handleClearCart = () => {
        dispatch({ type: ACTIONS.CLEAR_CART });
    };

    const getTotalPrice = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    const getTotalItems = () => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    };

    if (!isCartOpen) return null;

    return (
        <div className="cart-overlay">
            <div className="cart-sidebar">
                <div className="cart-header">
                    <h2>
                        <FaShoppingBag className="cart-icon" />
                        Shopping Cart ({getTotalItems()})
                    </h2>
                    <button className="close-cart-btn" onClick={handleCloseCart}>
                        <FaTimes />
                    </button>
                </div>

                <div className="cart-content">
                    {cart.length === 0 ? (
                        <div className="empty-cart">
                            <FaShoppingBag className="empty-cart-icon" />
                            <p>Your cart is empty</p>
                            <button className="continue-shopping-btn" onClick={handleCloseCart}>
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="cart-items">
                                {cart.map((item) => (
                                    <div key={item.id} className="cart-item">
                                        <div className="cart-item-image">
                                            <img src={item.thumbnail} alt={item.name} />
                                        </div>
                                        <div className="cart-item-details">
                                            <h4 className="cart-item-name">{item.name}</h4>
                                            <p className="cart-item-category">{item.category}</p>
                                            <div className="cart-item-price">
                                                ${item.price.toLocaleString()}
                                            </div>
                                        </div>
                                        <div className="cart-item-controls">
                                            <div className="quantity-controls">
                                                <button
                                                    className="quantity-btn"
                                                    onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                                                >
                                                    <FaMinus />
                                                </button>
                                                <span className="quantity">{item.quantity}</span>
                                                <button
                                                    className="quantity-btn"
                                                    onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                                                >
                                                    <FaPlus />
                                                </button>
                                            </div>
                                            <button
                                                className="remove-item-btn"
                                                onClick={() => handleRemoveItem(item.id)}
                                            >
                                                <FaTrash />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="cart-footer">
                                <div className="cart-total">
                                    <div className="total-row">
                                        <span>Subtotal:</span>
                                        <span>${getTotalPrice().toLocaleString()}</span>
                                    </div>
                                    <div className="total-row">
                                        <span>Shipping:</span>
                                        <span>Free</span>
                                    </div>
                                    <div className="total-row total-final">
                                        <span>Total:</span>
                                        <span>${getTotalPrice().toLocaleString()}</span>
                                    </div>
                                </div>
                                <div className="cart-actions">
                                    <button className="clear-cart-btn" onClick={handleClearCart}>
                                        Clear Cart
                                    </button>
                                    <button className="checkout-btn">
                                        Proceed to Checkout
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Cart;