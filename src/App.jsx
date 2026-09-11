import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/home/home';
import NavigationBar from './components/Navbar/navbar';
import Register from './auth/register/register'; 
import Cart from './pages/cart/cart';
import Login from './auth/login/login';
import ForgotPassword from './auth/rest/rest';
import Wishlist from './pages/wishlist/wishlist';
import Checkout from './pages/Checkout/Checkout';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import ProductCardCustom from './pages/ProductCard/ProductCard';
// Vaqtinchalik sahifalar
const Products = () => <div className="container mt-4"><h2>Mahsulotlar ro'yxati</h2></div>;
const Canvas3D = () => <div className="container mt-4"><h2>✨ 3D Mahsulot ko'rinishi</h2></div>;

function App() {
  return (
    <div>
      {/* Navbar har bir sahifada ko'rinib turadi */}
      <NavigationBar />

      {/* Sahifalar almashib turadigan qism */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/canvas3d" element={<Canvas3D />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path='/products' element={<ProductCardCustom/>}/>
      </Routes>
    </div>
  );
}

export default App;