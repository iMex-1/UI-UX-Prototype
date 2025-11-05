import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider, useAppContext, ACTIONS } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Cart from './components/Cart';
import Toast from './components/Toast';
import Home from './pages/Home';
import Product from './pages/Product';
import './App.css';

const AppContent = () => {
  const { state, dispatch } = useAppContext();

  const handleCloseToast = () => {
    dispatch({ type: ACTIONS.HIDE_TOAST });
  };

  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product" element={<Product />} />
          </Routes>
        </main>
        <Footer />
        <Cart />
        {state.toast && (
          <Toast
            message={state.toast.message}
            type={state.toast.type}
            onClose={handleCloseToast}
          />
        )}
      </div>
    </Router>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;