import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiStar, FiShoppingBag, FiTrash2, FiArrowLeft } from 'react-icons/fi';

export default function Wishlist() {
  // Vaqtinchalik sevimlilar ro'yxati (Wishlist)
  const [wishlistItems, setWishlistItems] = useState([
    { 
      id: 1, 
      title: "Universal changyutgich va tozalagich", 
      price: "189 000 so'm", 
      oldPrice: "280 000 so'm", 
      rating: 4.9, 
      reviews: 572, 
      image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=500&auto=format&fit=crop&q=60", 
      action: "Buyurtma berish" 
    },
    { 
      id: 2, 
      title: "Simsiz quloqchinlar Pro Wireless", 
      price: "249 000 so'm", 
      oldPrice: "350 000 so'm", 
      rating: 4.8, 
      reviews: 2542, 
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60", 
      action: "Buyurtma berish" 
    },
    { 
      id: 3, 
      title: "Smartfon Asia Express Phone X12", 
      price: "3 499 000 so'm", 
      oldPrice: "3 999 000 so'm", 
      rating: 5.0, 
      reviews: 120, 
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60", 
      action: "Buyurtma berish" 
    },
    { 
      id: 4, 
      title: "Klassik qora krossovkalar yozgi", 
      price: "299 000 so'm", 
      oldPrice: "450 000 so'm", 
      rating: 4.7, 
      reviews: 89, 
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60", 
      action: "Buyurtma berish" 
    }
  ]);

  // Mahsulotni sevimlilardan o'chirish
  const removeItem = (id) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id));
  };

  return (
    <div className="container py-4 pb-5">

      <style>{`
        .wishlist-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }
        @media (min-width: 768px) {
          .wishlist-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
          }
        }
        @media (min-width: 1200px) {
          .wishlist-grid {
            grid-template-columns: repeat(5, 1fr); /* 1 qatorda 5 tadan */
            gap: 16px;
          }
        }

        .product-card {
          padding: 12px;
          transition: box-shadow 0.2s ease, transform 0.2s ease;
        }
        .product-card:hover {
          box-shadow: 0 8px 24px rgba(0,0,0,0.08) !important;
          transform: translateY(-2px);
        }

        /* O'chirish (savatchadan/wishlistdan olib tashlash) tugmasi */
        .product-remove-btn {
          width: 32px;
          height: 32px;
          margin: 10px;
          z-index: 3;
          background-color: rgba(255, 255, 255, 0.95) !important;
          backdrop-filter: blur(4px);
          color: #dc2626 !important;
          border: none;
        }
        .product-remove-btn:hover {
          background-color: #fee2e2 !important;
        }

        .product-img-wrap {
          width: 100%;
          aspect-ratio: 1 / 1;
          border-radius: 12px;
          margin-bottom: 10px;
        }
        .product-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .product-title {
          font-size: 13px;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 2.8em;
        }
        .product-rating {
          font-size: 12px;
        }
        .product-star {
          width: 13px;
          height: 13px;
        }
        .product-old-price {
          font-size: 11px;
        }
        .product-price {
          font-size: 15px;
        }
        
        .product-order-btn {
          background-color: #dc2626 !important;
          color: #ffffff !important;
          font-size: 12px;
          padding: 8px 0;
          transition: background-color 0.2s;
        }
        .product-order-btn:hover {
          background-color: #b91c1c !important;
        }
      `}</style>

      {/* Sarlavha qismi */}
      <div className="d-flex align-items-center justify-content-between mb-4 px-2">
        <div>
          <h2 className="fw-bold text-black m-0 d-flex align-items-center gap-2">
            Sevimlilar ❤️
          </h2>
          <p className="text-muted m-0 mt-1" style={{ fontSize: '13px' }}>
            Saqlangan mahsulotlar: {wishlistItems.length} ta
          </p>
        </div>
        <Link to="/" className="btn btn-light border rounded-pill px-3 py-2 fw-medium text-black d-flex align-items-center gap-1 shadow-sm" style={{ fontSize: '13px' }}>
          <FiArrowLeft size={16} />
          <span>Xaridni davom ettirish</span>
        </Link>
      </div>

      {/* Agar sevimlilar bo'sh bo'lmasa */}
      {wishlistItems.length > 0 ? (
        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div key={item.id} className="product-col">
              <div className="product-card h-100 border border-opacity-10 shadow-sm rounded-4 position-relative overflow-hidden bg-white d-flex flex-column justify-content-between">

                <div>
                  {/* O'chirish (Trash) tugmasi */}
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="product-remove-btn position-absolute top-0 end-0 btn rounded-circle shadow-sm d-flex align-items-center justify-content-center p-0"
                    title="Sevimlilardan o'chirish"
                  >
                    <FiTrash2 size={16} />
                  </button>

                  {/* Rasm */}
                  <div className="product-img-wrap position-relative overflow-hidden bg-light">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="product-img"
                      loading="lazy"
                    />
                  </div>

                  <div className="product-body">
                    <h6 className="product-title text-black fw-normal mb-2">
                      {item.title}
                    </h6>

                    <div className="product-rating d-flex align-items-center gap-1 mb-2">
                      <FiStar className="product-star" fill="#ffc107" color="#ffc107" />
                      <span className="fw-bold text-black">{item.rating}</span>
                      <span className="text-muted">({item.reviews})</span>
                    </div>
                  </div>
                </div>

                <div className="product-footer">
                  <div className="product-old-price text-muted text-decoration-line-through">
                    {item.oldPrice}
                  </div>

                  <div className="product-price fw-bold text-black mb-2">
                    {item.price}
                  </div>

                  <button className="product-order-btn btn w-100 fw-medium rounded-3 d-flex align-items-center justify-content-center gap-1 shadow-none">
                    <FiShoppingBag size={14} />
                    <span>{item.action}</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Agar sevimlilar bo'sh bo'lsa */
        <div className="text-center py-5 bg-white border border-opacity-10 rounded-4 shadow-sm my-4">
          <div className="d-inline-flex align-items-center justify-content-center bg-danger bg-opacity-10 text-danger rounded-circle p-4 mb-3" style={{ width: '80px', height: '80px' }}>
            <FiHeart size={36} />
          </div>
          <h4 className="fw-bold text-black mb-2">Sevimlilar ro'yxati bo'sh</h4>
          <p className="text-muted mb-4" style={{ fontSize: '14px' }}>
            Hozircha hech qanday mahsulot saqlanmagan. Bosh sahifaga o'tib o'zingizga yoqqan mahsulotlarni qo'shishingiz mumkin.
          </p>
          <Link to="/" className="btn btn-danger rounded-pill px-4 py-2 fw-bold shadow-sm" style={{ backgroundColor: '#dc2626', fontSize: '14px' }}>
            Xarid qilishni boshlash
          </Link>
        </div>
      )}

    </div>
  );
}