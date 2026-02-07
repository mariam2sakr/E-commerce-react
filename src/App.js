import './App.css';
import Header from './components/header';
import Home from './pages/home';
import Login from './pages/login';
import Register from './pages/register';
import ProductsPage from './pages/ProductsPage';
import About from './pages/About';
import Contact from './pages/contact';
import Rights from './components/rights';
import Cart from './pages/cart';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

function App() {
  const [cartItems, setCartItems] = useState([]);
const cartCount = cartItems.reduce(
  (total, item) => total + item.quantity,
  0
);

const handleAddToCart = (product) => {
  setCartItems(prevItems => {
    const existing = prevItems.find(item => item.id === product.id);

    if (existing) {
      return prevItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }

    return [...prevItems, { ...product, quantity: 1 }];
  });
};
  return (
    <Router>
      <div className="App">
        <Header cartCount={cartCount} />

        <Routes>
          <Route path="/" element={
              <>
                <Home onAddToCart={handleAddToCart} />
                <ProductsPage onAddToCart={handleAddToCart} />
              </>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />}/>
          <Route path="/contact" element={<Contact />}/>
          <Route
            path="/cart"
            element={<Cart cartItems={cartItems} setCartItems={setCartItems} />}
          />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
