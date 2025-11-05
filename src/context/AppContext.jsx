import React, { createContext, useContext, useReducer } from 'react';

// Initial state
const initialState = {
    products: [
        {
            id: 1,
            name: 'Antec Gaming PC',
            price: 5000,
            category: 'PC',
            image: 'https://picsum.photos/400/400?random=1',
            thumbnail: 'https://picsum.photos/200/200?random=1',
            description: 'High-performance gaming PC with RGB lighting and latest components',
            specs: ['Intel i7-12700K', 'RTX 4070 Ti', '32GB DDR5', '1TB NVMe SSD', 'RGB Lighting']
        },
        {
            id: 2,
            name: 'MacBook Pro',
            price: 1500,
            category: 'LAPTOP',
            image: 'https://picsum.photos/400/400?random=2',
            thumbnail: 'https://picsum.photos/200/200?random=2',
            description: 'Powerful laptop for work and creative tasks',
            specs: ['M2 Pro Chip', '16GB RAM', '512GB SSD', 'Retina Display', '10-hour battery']
        },
        {
            id: 3,
            name: 'RTX 4080 GPU',
            price: 800,
            category: 'GPU',
            image: 'https://picsum.photos/400/400?random=3',
            thumbnail: 'https://picsum.photos/200/200?random=3',
            description: 'Latest graphics card for 4K gaming',
            specs: ['16GB GDDR6X', 'Ray Tracing', 'DLSS 3.0', '320W TDP', '3-Year Warranty']
        },
        {
            id: 4,
            name: 'Samsung 65" QLED',
            price: 1200,
            category: 'WALL SCREEN',
            image: 'https://picsum.photos/400/400?random=4',
            thumbnail: 'https://picsum.photos/200/200?random=4',
            description: 'Large 4K QLED wall-mounted display',
            specs: ['4K Resolution', 'HDR10+', 'Smart TV', 'Voice Control', 'Wall Mount Included']
        },
        {
            id: 5,
            name: 'AirPods Pro',
            price: 250,
            category: 'AIRPODS',
            image: 'https://picsum.photos/400/400?random=5',
            thumbnail: 'https://picsum.photos/200/200?random=5',
            description: 'Wireless earbuds with active noise cancellation',
            specs: ['Active Noise Cancellation', 'Spatial Audio', '6-hour battery', 'Wireless Charging', 'Water Resistant']
        },
        {
            id: 6,
            name: 'iPhone 15 Pro',
            price: 1000,
            category: 'IPHONE',
            image: 'https://picsum.photos/400/400?random=6',
            thumbnail: 'https://picsum.photos/200/200?random=6',
            description: 'Latest iPhone with titanium design',
            specs: ['A17 Pro Chip', '128GB Storage', 'Pro Camera System', 'Titanium Build', 'USB-C']
        },
        {
            id: 7,
            name: 'Sony WH-1000XM5',
            price: 300,
            category: 'HEADPHONE',
            image: 'https://picsum.photos/400/400?random=7',
            thumbnail: 'https://picsum.photos/200/200?random=7',
            description: 'Premium wireless noise-canceling headphones',
            specs: ['30-hour battery', 'Noise Cancellation', 'Hi-Res Audio', 'Touch Controls', 'Quick Charge']
        },
        {
            id: 8,
            name: 'Realme GT Neo',
            price: 400,
            category: 'REALME',
            image: 'https://picsum.photos/400/400?random=8',
            thumbnail: 'https://picsum.photos/200/200?random=8',
            description: 'Affordable gaming smartphone with flagship features',
            specs: ['Snapdragon 870', '8GB RAM', '128GB Storage', '120Hz Display', '65W Fast Charging']
        }
    ],
    cart: [],
    selectedProduct: null,
    user: null,
    isCartOpen: false,
    toast: null
};

// Action types
export const ACTIONS = {
    SET_SELECTED_PRODUCT: 'SET_SELECTED_PRODUCT',
    ADD_TO_CART: 'ADD_TO_CART',
    REMOVE_FROM_CART: 'REMOVE_FROM_CART',
    UPDATE_CART_QUANTITY: 'UPDATE_CART_QUANTITY',
    CLEAR_CART: 'CLEAR_CART',
    TOGGLE_CART: 'TOGGLE_CART',
    SET_USER: 'SET_USER',
    SHOW_TOAST: 'SHOW_TOAST',
    HIDE_TOAST: 'HIDE_TOAST'
};

// Reducer function
const appReducer = (state, action) => {
    switch (action.type) {
        case ACTIONS.SET_SELECTED_PRODUCT:
            return {
                ...state,
                selectedProduct: action.payload
            };
        case ACTIONS.ADD_TO_CART:
            const existingItem = state.cart.find(item => item.id === action.payload.id);
            if (existingItem) {
                return {
                    ...state,
                    cart: state.cart.map(item =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    )
                };
            }
            return {
                ...state,
                cart: [...state.cart, { ...action.payload, quantity: 1 }]
            };
        case ACTIONS.REMOVE_FROM_CART:
            return {
                ...state,
                cart: state.cart.filter(item => item.id !== action.payload)
            };
        case ACTIONS.UPDATE_CART_QUANTITY:
            return {
                ...state,
                cart: state.cart.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                ).filter(item => item.quantity > 0)
            };
        case ACTIONS.CLEAR_CART:
            return {
                ...state,
                cart: []
            };
        case ACTIONS.TOGGLE_CART:
            return {
                ...state,
                isCartOpen: !state.isCartOpen
            };
        case ACTIONS.SET_USER:
            return {
                ...state,
                user: action.payload
            };
        case ACTIONS.SHOW_TOAST:
            return {
                ...state,
                toast: action.payload
            };
        case ACTIONS.HIDE_TOAST:
            return {
                ...state,
                toast: null
            };
        default:
            return state;
    }
};

// Create context
const AppContext = createContext();

// Context provider component
export const AppProvider = ({ children }) => {
    const [state, dispatch] = useReducer(appReducer, initialState);

    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    );
};

// Custom hook to use the context
export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};