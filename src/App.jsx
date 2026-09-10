import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/home/home';
import NavigationBar from './components/Navbar/navbar';

// Vaqtiha sahifalar (keyinchalik ularni alohida fayllarga ajratib qo'yasiz)

const Products = () => <div className="container mt-4"><h2>Mahsulotlar ro'yxati</h2></div>;
const Canvas3D = () => <div className="container mt-4"><h2>✨ 3D Mahsulot ko'rinishi</h2></div>;
const Cart = () => <div className="container mt-4"><h2>🛍️ Savatcha</h2></div>;
const Login = () => <div className="container mt-4"><h2>🔐 Kirish sahifasi</h2></div>;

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
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;