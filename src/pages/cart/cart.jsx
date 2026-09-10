import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus, FiShoppingBag, FiArrowLeft, FiShield, FiTruck, FiCheck } from 'react-icons/fi';

export default function Cart() {
  // Vaqtinchalik savatchadagi mahsulotlar
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      title: "Universal changyutgich va tozalagich",
      price: 189000,
      oldPrice: 280000,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=500&auto=format&fit=crop&q=60",
      seller: "Asia Express Official"
    },
    {
      id: 2,
      title: "Simsiz quloqchinlar Pro Wireless",
      price: 249000,
      oldPrice: 350000,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
      seller: "Tech Store"
    }
  ]);

  // Miqdorni o'zgartirish (+ / -)
  const updateQuantity = (id, delta) => {
    setCartItems(cartItems.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  // Savatchadan o'chirish
  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  // Hisob-kitoblar
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const rawTotal = cartItems.reduce((acc, item) => acc + (item.oldPrice * item.quantity), 0);
  const currentTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountAmount = rawTotal - currentTotal;
  const deliveryFee = 0; // Bepul yetkazish

  return (
    <div className="container py-4 pb-5">

      <style>{`
        .cart-item-card {
          border: 1px solid rgba(0, 0, 0, 0.07);
          border-radius: 18px;
          transition: box-shadow 0.2s ease;
        }
        .cart-item-card:hover {
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.05);
        }
        .cart-img-wrap {
          width: 90px;
          height: 90px;
          border-radius: 12px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .cart-qty-btn {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
        }
        .cart-qty-btn:hover {
          background: #f3f4f6;
          border-color: #d1d5db;
        }
        .summary-card {
          border: 1px solid rgba(0, 0, 0, 0.07);
          border-radius: 20px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
          position: sticky;
          top: 90px;
        }
        .checkout-btn {
          background-color: #dc2626 !important;
          border: none;
          transition: background-color 0.2s ease, transform 0.15s ease;
        }
        .checkout-btn:hover {
          background-color: #b91c1c !important;
          transform: translateY(-1px);
        }
      `}</style>

      {/* Sarlavha qismi */}
      <div className="d-flex align-items-center justify-content-between mb-4 px-1">
        <div>
          <h2 className="fw-bold text-black m-0 d-flex align-items-center gap-2">
            Savatcha <FiShoppingBag className="text-danger" size={24} />
          </h2>
          <p className="text-muted m-0 mt-1" style={{ fontSize: '13px' }}>
            {totalItemsCount} ta tovar tanlangan
          </p>
        </div>
        <Link to="/" className="btn btn-light border rounded-pill px-3 py-2 fw-medium text-black d-flex align-items-center gap-1 shadow-sm" style={{ fontSize: '13px' }}>
          <FiArrowLeft size={16} />
          <span>Xaridni davom ettirish</span>
        </Link>
      </div>

      {cartItems.length > 0 ? (
        <div className="row g-4">
          
          {/* ================= 1. MAHSULOTLAR RO'YXATI (Chap tomon) ================= */}
          <div className="col-12 col-lg-8">
            <div className="d-flex flex-column gap-3">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-card bg-white p-3 p-md-4">
                  <div className="d-flex gap-3 align-items-start">
                    
                    {/* Mahsulot rasmi */}
                    <div className="cart-img-wrap bg-light">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-100 h-100 object-fit-cover" 
                      />
                    </div>

                    {/* Ma'lumotlar */}
                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between align-items-start gap-2">
                        <div>
                          <span className="badge bg-light text-muted border mb-1" style={{ fontSize: '10px' }}>
                            {item.seller}
                          </span>
                          <h6 className="fw-semibold text-black mb-1" style={{ fontSize: '14px', lineHeight: '1.4' }}>
                            {item.title}
                          </h6>
                        </div>

                        {/* O'chirish tugmasi */}
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="btn btn-light rounded-circle p-2 text-secondary border-0 shadow-none"
                          title="Savatchadan olib tashlash"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>

                      {/* Narx va Sanoq (Quantity) */}
                      <div className="d-flex flex-wrap align-items-center justify-content-between mt-3 pt-2 border-top border-opacity-10 gap-2">
                        
                        {/* Miqdor hisoblagich */}
                        <div className="d-flex align-items-center gap-2">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="cart-qty-btn text-black shadow-none"
                            disabled={item.quantity <= 1}
                          >
                            <FiMinus size={13} />
                          </button>
                          <span className="fw-bold px-2 text-black" style={{ fontSize: '14px', minWidth: '24px', textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="cart-qty-btn text-black shadow-none"
                          >
                            <FiPlus size={13} />
                          </button>
                        </div>

                        {/* Narx ko'rsatkichlari */}
                        <div className="text-end">
                          <div className="text-muted text-decoration-line-through" style={{ fontSize: '11px' }}>
                            {(item.oldPrice * item.quantity).toLocaleString()} so'm
                          </div>
                          <div className="fw-bold text-black" style={{ fontSize: '16px' }}>
                            {(item.price * item.quantity).toLocaleString()} so'm
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Qo'shimcha xavfsizlik va yetkazib berish kafolatlari */}
            <div className="row g-2 mt-3">
              <div className="col-12 col-md-6">
                <div className="p-3 bg-light rounded-3 d-flex align-items-center gap-2 border border-opacity-10">
                  <FiTruck className="text-danger" size={20} />
                  <span className="text-black fw-medium" style={{ fontSize: '13px' }}>Tezkor va bepul yetkazib berish</span>
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="p-3 bg-light rounded-3 d-flex align-items-center gap-2 border border-opacity-10">
                  <FiShield className="text-danger" size={20} />
                  <span className="text-black fw-medium" style={{ fontSize: '13px' }}>100% xavfsiz to'lov tizimi</span>
                </div>
              </div>
            </div>
          </div>

          {/* ================= 2. BUYURTMA XULOSASI (O'ng tomon) ================= */}
          <div className="col-12 col-lg-4">
            <div className="summary-card bg-white p-4">
              <h5 className="fw-bold text-black mb-3">Buyurtma xulosasi</h5>

              <div className="d-flex justify-content-between mb-2" style={{ fontSize: '14px' }}>
                <span className="text-muted">Tovarlar ({totalItemsCount}):</span>
                <span className="text-black fw-medium">{rawTotal.toLocaleString()} so'm</span>
              </div>

              <div className="d-flex justify-content-between mb-2" style={{ fontSize: '14px' }}>
                <span className="text-muted">Tejalgan mablag':</span>
                <span className="text-danger fw-medium">-{discountAmount.toLocaleString()} so'm</span>
              </div>

              <div className="d-flex justify-content-between mb-3" style={{ fontSize: '14px' }}>
                <span className="text-muted">Yetkazib berish:</span>
                <span className="text-success fw-medium">Bepul</span>
              </div>

              <hr className="my-3 border-opacity-10" />

              <div className="d-flex justify-content-between align-items-end mb-4">
                <div>
                  <span className="text-muted d-block" style={{ fontSize: '12px' }}>Jami to'lov:</span>
                  <h4 className="fw-bold text-black m-0">{currentTotal.toLocaleString()} so'm</h4>
                </div>
              </div>

              {/* Buyurtmani rasmiylashtirish tugmasi */}
              <button 
                onClick={() => alert("Buyurtmani rasmiylashtirish boshlandi!")}
                className="checkout-btn btn text-white w-100 py-3 rounded-pill fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm mb-3"
                style={{ fontSize: '14px' }}
              >
                <span>Buyurtmani rasmiylashtirish</span>
              </button>

              <div className="text-center text-muted" style={{ fontSize: '12px' }}>
                <FiCheck className="text-success me-1" />
                Yetkazib berish 1 kun ichida amalga oshiriladi
              </div>
            </div>
          </div>

        </div>
      ) : (
        /* ================= 3. SAVATCHA BO'SH HOLATI ================= */
        <div className="text-center py-5 bg-white border border-opacity-10 rounded-4 shadow-sm my-4">
          <div className="d-inline-flex align-items-center justify-content-center bg-danger bg-opacity-10 text-danger rounded-circle p-4 mb-3" style={{ width: '80px', height: '80px' }}>
            <FiShoppingBag size={36} />
          </div>
          <h4 className="fw-bold text-black mb-2">Savatchangiz hozircha bo'sh</h4>
          <p className="text-muted mb-4" style={{ fontSize: '14px' }}>
            Bosh sahifadagi mahsulotlarni ko'rib chiqing va o'zingizga yoqqanlarini qo'shing.
          </p>
          <Link to="/" className="btn checkout-btn text-white rounded-pill px-4 py-2 fw-bold shadow-sm" style={{ fontSize: '14px' }}>
            Xarid qilishni boshlash
          </Link>
        </div>
      )}

    </div>
  );
}