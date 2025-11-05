# Electronics Store - React Application

A modern electronics store application built with React, featuring two main pages (Home and Product) with state management using useReducer and useContext.

## Features

- **Home Page**: Electronics showcase with hero section and product categories
- **Product Page**: Detailed product view with recommendations and reviews
- **Shopping Cart**: Full cart functionality with add/remove/quantity controls
- **Toast Notifications**: Success messages when adding items to cart
- **State Management**: Uses React's useReducer and useContext for global state
- **Real Images**: Lorem Picsum integration for product images
- **Responsive Design**: Mobile-friendly layout with professional styling
- **React Icons**: Beautiful icons throughout the application
- **React Router**: Smooth navigation between pages
- **Professional UI**: Modern gradients, animations, and hover effects

## Technologies Used

- React 19.1.1
- React Router DOM 7.9.5
- React Icons 5.5.0
- Vite (build tool)
- CSS3 with modern features

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation header
│   ├── Header.css
│   ├── Footer.jsx          # Footer with social links
│   └── Footer.css
├── pages/
│   ├── Home.jsx            # Home page with product grid
│   ├── Home.css
│   ├── Product.jsx         # Product detail page
│   └── Product.css
├── context/
│   └── AppContext.jsx      # Global state management
├── App.jsx                 # Main app component
├── App.css                 # Global styles
└── main.jsx               # Entry point
```

## State Management

The application uses React's Context API with useReducer for state management:

- **Products**: Array of electronics products
- **Selected Product**: Currently viewed product
- **Cart**: Shopping cart items
- **User**: User authentication state

## Available Actions

- `SET_SELECTED_PRODUCT`: Set the currently viewed product
- `ADD_TO_CART`: Add product to shopping cart (with quantity management)
- `REMOVE_FROM_CART`: Remove product from cart
- `UPDATE_CART_QUANTITY`: Update item quantity in cart
- `CLEAR_CART`: Clear all items from cart
- `TOGGLE_CART`: Open/close cart sidebar
- `SHOW_TOAST`: Display notification message
- `HIDE_TOAST`: Hide notification message
- `SET_USER`: Set user authentication state

## Design Features

- **Modern UI**: Professional gradients and color schemes
- **Smooth Animations**: Hover effects, transitions, and micro-interactions
- **Card-based Layout**: Clean product cards with image zoom effects
- **Shopping Cart**: Slide-out cart with quantity controls and totals
- **Toast Notifications**: Success messages with smooth animations
- **Star Rating System**: Interactive reviews with user avatars
- **Responsive Grid**: Adaptive layouts for all screen sizes
- **Real Images**: Lorem Picsum integration for realistic product photos
- **Professional Typography**: Inter font family for modern look
- **Loading States**: Elegant loading spinners and states