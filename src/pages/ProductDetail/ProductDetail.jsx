import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiStar, FiHeart, FiShoppingBag, FiTruck, FiShield, FiCheck, FiArrowLeft, FiPlus, FiMinus } from 'react-icons/fi';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(false);

  // Vaqtinchalik mahsulot ma'lumotlari (keyinchalik id bo'yicha backenddan olinadi)
  const product = {
    id: id || 1,
    title: "Universal changyutgich va tozalagich Pro Max",
    price: "189 000 so'm",
    oldPrice: "280 000 so'm",
    rating: 4.9,
    reviews: 572,
    soldCount: "1,432 ta sotilgan",
    image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800&auto=format&fit=crop&q=60",
    seller: "Asia Express Official Store",
    description: "Ushbu universal tozalagich va changyutgich uyingizni ozoda saqlash uchun eng qulay yechim. Yuqori quvvat, zamonaviy dizayn va uzoq muddat xizmat qilish kafolatiga ega.",
    features: [
      "Quvvati: 120W",
      "Zaryadlash vaqti: 2 soat",
      "Ishlash vaqti: 45 daqiqa uzluksiz",
      "Kafolat: 1 yil"
    ]
  };

  const handleAddToCart = () => {
    alert(`${quantity} ta mahsulot savatchaga qo'shildi!`);
    navigate('/cart');
  };

  return (
    <div className="container py-4 pb-5">

      <style>{`
        .product-detail-img-wrap {
          border-radius: 20px;
          overflow: hidden;
          background: #f8f9fa;
          border: 1px solid rgba(0,0,0,0.06);
          aspect-ratio: 1 / 1;
        }
        .product-detail-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .detail-card {
          border: 1px solid rgba(0, 0, 0, 0.07);
          border-radius: 20px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
        }
        .qty-btn {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: 1px solid #e5e7eb;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
        }
        .qty-btn:hover {
          background: #f3f4f6;
          border-color: #d1d5db;
        }
        .buy-now-btn {
          background-color: #dc2626 !important;
          border: none;
          transition: background-color 0.2s ease, transform 0.15s ease;
        }
        .buy-now-btn:hover {
          background-color: #b91c1c !important;
          transform: translateY(-1px);
        }
        .fav-action-btn {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          border: 1px solid #e5e7eb;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        .fav-action-btn:hover {
          background: #fef2f2;
          border-color: #fca5a5;
          color: #dc2626;
        }
      `}</style>

      {/* Orqaga qaytish */}
      <div className="mb-4">
        <Link to="/" className="btn btn-light border rounded-pill px-3 py-2 fw-medium text-black d-inline-flex align-items-center gap-1 shadow-sm" style={{ fontSize: '13px' }}>
          <FiArrowLeft size={16} />
          <span>Bosh sahifaga qaytish</span>
        </Link>
      </div>

      <div className="row g-4">
        
        {/* Rasm qismi */}
        <div className="col-12 col-lg-5">
          <div className="product-detail-img-wrap position-relative">
            <img src={product.image} alt={product.title} className="product-detail-img" />
          </div>
        </div>

        {/* Asosiy ma'lumotlar va xarid qilish */}
        <div className="col-12 col-lg-7">
          <div className="detail-card bg-white p-4 p-md-5">
            
            <span className="badge bg-light text-muted border mb-2" style={{ fontSize: '11px' }}>
              Sotuvchi: {product.seller}
            </span>

            <h2 className="fw-bold text-black mb-3" style={{ fontSize: '22px', lineHeight: '1.4' }}>
              {product.title}
            </h2>

            {/* Reyting va sotilganlar */}
            <div className="d-flex align-items-center gap-3 mb-3" style={{ fontSize: '13px' }}>
              <div className="d-flex align-items-center gap-1">
                <FiStar fill="#ffc107" color="#ffc107" size={15} />
                <span className="fw-bold text-black">{product.rating}</span>
                <span className="text-muted">({product.reviews} ta sharh)</span>
              </div>
              <span className="text-muted">•</span>
              <span className="text-muted">{product.soldCount}</span>
            </div>

            {/* Narx bloki */}
            <div className="p-3 bg-light rounded-4 mb-4 border border-opacity-10">
              <div className="text-muted text-decoration-line-through" style={{ fontSize: '13px' }}>
                {product.oldPrice}
              </div>
              <div className="fw-bold text-black" style={{ fontSize: '26px' }}>
                {product.price}
              </div>
            </div>

            {/* Tavsif */}
            <p className="text-muted mb-4" style={{ fontSize: '14px', lineHeight: '1.6' }}>
              {product.description}
            </p>

            {/* Xususiyatlari */}
            <div className="mb-4">
              <h6 className="fw-bold text-black mb-2" style={{ fontSize: '14px' }}>Asosiy xususiyatlari:</h6>
              <ul className="list-unstyled d-flex flex-column gap-1 m-0 text-muted" style={{ fontSize: '13px' }}>
                {product.features.map((item, index) => (
                  <li key={index} className="d-flex align-items-center gap-2">
                    <FiCheck className="text-danger" size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <hr className="my-4 border-opacity-10" />

            {/* Miqdor va Tugmalar */}
            <div className="d-flex flex-wrap align-items-center gap-3">
              
              {/* Miqdor tanlash */}
              <div className="d-flex align-items-center gap-2">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="qty-btn text-black shadow-none"
                  disabled={quantity <= 1}
                >
                  <FiMinus size={14} />
                </button>
                <span className="fw-bold px-3 text-black" style={{ fontSize: '16px', minWidth: '30px', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="qty-btn text-black shadow-none"
                >
                  <FiPlus size={14} />
                </button>
              </div>

              {/* Savatchaga qo'shish / Buyurtma berish tugmasi */}
              <button 
                onClick={handleAddToCart}
                className="buy-now-btn btn text-white flex-grow-1 py-3 rounded-pill fw-bold d-flex align-items-center justify-content-center gap-2 shadow-sm"
                style={{ fontSize: '14px' }}
              >
                <FiShoppingBag size={18} />
                <span>Savatchaga qo'shish</span>
              </button>

              {/* Sevimlilarga qo'shish */}
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className={`fav-action-btn shadow-none ${isLiked ? 'text-danger border-danger bg-danger bg-opacity-10' : 'text-secondary'}`}
                title="Sevimlilarga qo'shish"
              >
                <FiHeart size={20} fill={isLiked ? "#dc2626" : "none"} />
              </button>

            </div>

            {/* Kafolatlar */}
            <div className="row g-2 mt-4 pt-3 border-top border-opacity-10">
              <div className="col-12 col-md-6">
                <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize: '12px' }}>
                  <FiTruck className="text-danger" size={16} />
                  <span>Ertaga bepul yetkazib berish</span>
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize: '12px' }}>
                  <FiShield className="text-danger" size={16} />
                  <span>Ishonchli va xavfsiz xarid</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}