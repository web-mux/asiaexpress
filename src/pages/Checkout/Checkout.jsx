import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMapPin, FiTruck, FiCreditCard, FiCheckCircle, FiArrowLeft, FiShoppingBag, FiShield } from 'react-icons/fi';

export default function Checkout() {
  const navigate = useNavigate();

  // Formadagi ma'lumotlar holati
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    city: 'Toshkent shahri',
    address: '',
    comment: '',
    paymentMethod: 'card' // 'card' yoki 'cash'
  });

  const [loading, setLoading] = useState(false);

  // Vaqtinchalik savatchadagi mahsulotlar (xulosa uchun)
  const cartItems = [
    { id: 1, title: "Universal changyutgich va tozalagich", price: 189000, quantity: 1, image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=500&auto=format&fit=crop&q=60" },
    { id: 2, title: "Simsiz quloqchinlar Pro Wireless", price: 249000, quantity: 2, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60" }
  ];

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const currentTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = 0; // Bepul
  const grandTotal = currentTotal + deliveryFee;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      alert("Tabriklaymiz! Buyurtmangiz muvaffaqiyatli rasmiylashtirildi va yetkazib berishga tayyorlanmoqda.");
      navigate('/');
    }, 1000);
  };

  return (
    <div className="container py-4 pb-5">

      <style>{`
        .checkout-card {
          border: 1px solid rgba(0, 0, 0, 0.07);
          border-radius: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
        }
        .auth-input:focus {
          border-color: #dc2626 !important;
          box-shadow: 0 0 0 0.2rem rgba(220, 38, 38, 0.15) !important;
        }
        .payment-option {
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 14px 16px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .payment-option.active {
          border-color: #dc2626;
          background-color: #fef2f2;
        }
        .checkout-btn {
          background-color: #dc2626 !important;
          border: none;
          transition: background-color 0.2s ease, transform 0.15s ease;
        }
        .checkout-btn:hover:not(:disabled) {
          background-color: #b91c1c !important;
          transform: translateY(-1px);
        }
        .spinner-sm {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255,255,255,0.5);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Sarlavha qismi */}
      <div className="d-flex align-items-center justify-content-between mb-4 px-1">
        <div>
          <h2 className="fw-bold text-black m-0 d-flex align-items-center gap-2">
            Buyurtmani rasmiylashtirish 📦
          </h2>
          <p className="text-muted m-0 mt-1" style={{ fontSize: '13px' }}>
            Yetkazib berish ma'lumotlarini kiriting va buyurtmani tasdiqlang
          </p>
        </div>
        <Link to="/cart" className="btn btn-light border rounded-pill px-3 py-2 fw-medium text-black d-flex align-items-center gap-1 shadow-sm" style={{ fontSize: '13px' }}>
          <FiArrowLeft size={16} />
          <span>Savatchaga qaytish</span>
        </Link>
      </div>

      <form onSubmit={handleSubmitOrder}>
        <div className="row g-4">
          
          {/* ================= 1. FORMA MA'LUMOTLARI (Chap tomon) ================= */}
          <div className="col-12 col-lg-8">
            
            {/* Olish manzili va shaxsiy ma'lumotlar */}
            <div className="checkout-card bg-white p-4 mb-4">
              <h5 className="fw-bold text-black mb-3 d-flex align-items-center gap-2">
                <FiMapPin className="text-danger" /> Qabul qiluvchi ma'lumotlari
              </h5>

              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label className="form-label text-black fw-medium" style={{ fontSize: '13px' }}>F.I.O. (To'liq ism)</label>
                  <input 
                    type="text" 
                    name="fullName"
                    className="form-control auth-input bg-light py-2" 
                    placeholder="Bahromjon Najmiddinov" 
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    style={{ fontSize: '14px' }}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label text-black fw-medium" style={{ fontSize: '13px' }}>Telefon raqam</label>
                  <input 
                    type="tel" 
                    name="phone"
                    className="form-control auth-input bg-light py-2" 
                    placeholder="+998 90 123 45 67" 
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    style={{ fontSize: '14px' }}
                  />
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label text-black fw-medium" style={{ fontSize: '13px' }}>Viloyat / Shahar</label>
                  <select 
                    name="city"
                    className="form-select auth-input bg-light py-2"
                    value={formData.city}
                    onChange={handleChange}
                    style={{ fontSize: '14px' }}
                  >
                    <option value="Toshkent shahri">Toshkent shahri</option>
                    <option value="Toshkent viloyati">Toshkent viloyati</option>
                    <option value="Samarqand viloyati">Samarqand viloyati</option>
                    <option value="Buxoro viloyati">Buxoro viloyati</option>
                    <option value="Farg'ona viloyati">Farg'ona viloyati</option>
                    <option value="Andijon viloyati">Andijon viloyati</option>
                    <option value="Namangan viloyati">Namangan viloyati</option>
                  </select>
                </div>

                <div className="col-12 col-md-6">
                  <label className="form-label text-black fw-medium" style={{ fontSize: '13px' }}>Yetkazib berish manzili</label>
                  <input 
                    type="text" 
                    name="address"
                    className="form-control auth-input bg-light py-2" 
                    placeholder="Chilonzor tumani, 9-mavze, 12-uy" 
                    value={formData.address}
                    onChange={handleChange}
                    required
                    style={{ fontSize: '14px' }}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label text-black fw-medium" style={{ fontSize: '13px' }}>Kuryer uchun izoh (ixtiyoriy)</label>
                  <textarea 
                    name="comment"
                    className="form-control auth-input bg-light py-2" 
                    rows="2"
                    placeholder="Masalan: Mo'ljal metro yaqinida, kelganda qo'ng'iroq qiling"
                    value={formData.comment}
                    onChange={handleChange}
                    style={{ fontSize: '14px' }}
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Yetkazib berish usuli */}
            <div className="checkout-card bg-white p-4 mb-4">
              <h5 className="fw-bold text-black mb-3 d-flex align-items-center gap-2">
                <FiTruck className="text-danger" /> Yetkazib berish turi
              </h5>
              <div className="p-3 bg-light rounded-3 d-flex align-items-center justify-content-between border border-opacity-10">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-danger bg-opacity-10 text-danger p-2 rounded-circle">
                    <FiTruck size={20} />
                  </div>
                  <div>
                    <h6 className="fw-bold text-black m-0" style={{ fontSize: '14px' }}>Asia Express Kuryerlik xizmati</h6>
                    <p className="text-muted m-0" style={{ fontSize: '12px' }}>Ertaga eshigingizgacha bepul yetkazib beramiz</p>
                  </div>
                </div>
                <span className="badge bg-success bg-opacity-10 text-success fw-bold px-2 py-1">Bepul</span>
              </div>
            </div>

            {/* To'lov usuli */}
            <div className="checkout-card bg-white p-4">
              <h5 className="fw-bold text-black mb-3 d-flex align-items-center gap-2">
                <FiCreditCard className="text-danger" /> To'lov usulini tanlang
              </h5>

              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <div 
                    className={`payment-option d-flex align-items-center gap-3 ${formData.paymentMethod === 'card' ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, paymentMethod: 'card' })}
                  >
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      checked={formData.paymentMethod === 'card'} 
                      onChange={() => setFormData({ ...formData, paymentMethod: 'card' })}
                    />
                    <div>
                      <h6 className="fw-bold text-black m-0" style={{ fontSize: '14px' }}>Plastik karta orqali (Uzcard / Humo)</h6>
                      <p className="text-muted m-0" style={{ fontSize: '12px' }}>Saytning o'zida onlayn to'lov</p>
                    </div>
                  </div>
                </div>

                <div className="col-12 col-md-6">
                  <div 
                    className={`payment-option d-flex align-items-center gap-3 ${formData.paymentMethod === 'cash' ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, paymentMethod: 'cash' })}
                  >
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      checked={formData.paymentMethod === 'cash'} 
                      onChange={() => setFormData({ ...formData, paymentMethod: 'cash' })}
                    />
                    <div>
                      <h6 className="fw-bold text-black m-0" style={{ fontSize: '14px' }}>Naqd pul yoki karta orqali</h6>
                      <p className="text-muted m-0" style={{ fontSize: '12px' }}>Buyurtmani qabul qilib olganda to'lash</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ================= 2. BUYURTMA XULOSASI (O'ng tomon) ================= */}
          <div className="col-12 col-lg-4">
            <div className="checkout-card bg-white p-4 sticky-top" style={{ top: '90px' }}>
              <h5 className="fw-bold text-black mb-3">Sizning buyurtmangiz</h5>

              {/* Qisqa mahsulotlar ro'yxati */}
              <div className="d-flex flex-column gap-2 mb-3 max-h-200 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="d-flex align-items-center gap-2 py-1 border-bottom border-opacity-10">
                    <img src={item.image} alt={item.title} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '6px' }} />
                    <div className="flex-grow-1 text-truncate" style={{ fontSize: '12px' }}>
                      <span className="text-black fw-medium d-block text-truncate">{item.title}</span>
                      <span className="text-muted">{item.quantity} x {item.price.toLocaleString()} so'm</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex justify-content-between mb-2" style={{ fontSize: '14px' }}>
                <span className="text-muted">Mahsulotlar ({totalItemsCount} ta):</span>
                <span className="text-black fw-medium">{currentTotal.toLocaleString()} so'm</span>
              </div>

              <div className="d-flex justify-content-between mb-3" style={{ fontSize: '14px' }}>
                <span className="text-muted">Yetkazib berish:</span>
                <span className="text-success fw-medium">Bepul</span>
              </div>

              <hr className="my-3 border-opacity-10" />

              <div className="d-flex justify-content-between align-items-end mb-4">
                <div>
                  <span className="text-muted d-block" style={{ fontSize: '12px' }}>Jami to'lanadigan summa:</span>
                  <h4 className="fw-bold text-black m-0">{grandTotal.toLocaleString()} so'm</h4>
                </div>
              </div>

              {/* Tasdiqlash tugmasi */}
              <button 
                type="submit" 
                disabled={loading}
                className="checkout-btn btn text-white w-100 py-3 rounded-pill fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm mb-3"
                style={{ fontSize: '14px' }}
              >
                {loading && <span className="spinner-sm" />}
                <span>{loading ? "Rasmiylashtirilmoqda..." : "Buyurtmani tasdiqlash"}</span>
              </button>

              <div className="text-center text-muted" style={{ fontSize: '12px' }}>
                <FiShield className="text-success me-1" />
                Buyurtma berish orqali xarid shartlariga rozilik bildirasiz
              </div>
            </div>
          </div>

        </div>
      </form>

    </div>
  );
}