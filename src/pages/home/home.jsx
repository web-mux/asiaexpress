import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Banner from '../banner/banner';
import { FiHeart, FiShoppingBag, FiInfo, FiX, FiZap, FiShield, FiStar } from 'react-icons/fi';

export default function Home() {
  const famousProducts = [
    { id: 1, title: "Universal changyutgich va tozalagich", price: "189 000 so'm", oldPrice: "280 000 so'm", rating: 4.9, reviews: 572, image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=600&auto=format&fit=crop&q=60" },
    { id: 2, title: "Simsiz quloqchinlar Pro Wireless", price: "249 000 so'm", oldPrice: "350 000 so'm", rating: 4.8, reviews: 2542, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60" },
    { id: 3, title: "Smartfon Asia Express Phone X12", price: "3 499 000 so'm", oldPrice: "3 999 000 so'm", rating: 5.0, reviews: 120, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=60" },
    { id: 4, title: "Klassik qora krossovkalar yozgi", price: "299 000 so'm", oldPrice: "450 000 so'm", rating: 4.7, reviews: 89, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60" },
    { id: 5, title: "Erkaklar uchun zamonaviy qo'l soati", price: "150 000 so'm", oldPrice: "220 000 so'm", rating: 4.6, reviews: 310, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60" }
  ];

  const cheapProducts = [
    { id: 101, title: "Bolalar partasi va stul to'plami", price: "247 490 so'm", oldPrice: "249 990 so'm", rating: 4.5, reviews: 371, image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=600&auto=format&fit=crop&q=60" },
    { id: 102, title: "Kir yuvish geli Wash&Free 5l", price: "107 910 so'm", oldPrice: "109 110 so'm", rating: 4.9, reviews: 43, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=60" },
    { id: 103, title: "Elektro skuter qulay va zamonaviy", price: "2 820 090 so'm", oldPrice: "3 037 020 so'm", rating: 4.6, reviews: 123, image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&auto=format&fit=crop&q=60" },
    { id: 104, title: "Bimetal radiator 10 talik Dorff", price: "752 400 so'm", oldPrice: "760 000 so'm", rating: 4.9, reviews: 128, image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=60" },
    { id: 105, title: "Oshxona pichoqlari to'plami zanglamas", price: "99 000 so'm", oldPrice: "150 000 so'm", rating: 4.7, reviews: 215, image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=600&auto=format&fit=crop&q=60" }
  ];

  const ProductCard = ({ item }) => {
    const [isClicked, setIsClicked] = useState(false);
    const [isLiked, setIsLiked] = useState(false);

    return (
      <div className="product-wrapper">
        <div className="product-container">
          
          {/* Yuqori qism (Rasm) */}
          <div className="product-top" style={{ backgroundImage: `url(${item.image})` }}>
            {/* O'ng yuqori burchak: Like tugmasi va animatsiya */}
            <button 
              className={`product-like-btn ${isLiked ? 'liked' : ''}`}
              onClick={() => setIsLiked(!isLiked)}
              title="Sevimlilarga qo'shish"
            >
              <FiHeart 
                size={18} 
                color={isLiked ? "#ffffff" : "#dc2626"} 
                fill={isLiked ? "#ffffff" : "none"} 
              />
            </button>
          </div>

          {/* Pastki qism */}
          <div className={`product-bottom-wrap ${isClicked ? 'clicked' : ''}`}>
            
            {/* Chap tomon: Mahsulot nomi va narxi */}
            <div className="product-panel panel-left">
              <div className="details">
                <Link to={`/product/${item.id}`} className="text-decoration-none">
                  <h1 title={item.title}>{item.title}</h1>
                </Link>
                <p>{item.price}</p>
              </div>
              <button 
                className="buy-action-btn"
                onClick={() => setIsClicked(true)}
                title="Savatchaga qo'shish"
              >
                <FiShoppingBag size={18} />
              </button>
            </div>

            {/* O'ng tomon: Savatchaga qo'shildi holati */}
            <div className="product-panel panel-right">
              <div className="details">
                <h1>Savatchada</h1>
                <p>Qo'shildi</p>
              </div>
              <button 
                className="remove-action-btn"
                onClick={() => setIsClicked(false)}
                title="Bekor qilish"
              >
                <FiX size={18} />
              </button>
            </div>

          </div>

        </div>

        {/* Chap yuqori burchakdagi Info (i) tugmasi - Kattalashtirildi */}
        <div className="product-info-overlay">
          <div className="info-icon">
            <FiInfo size={22} />
          </div>
          <div className="info-contents">
            <h4 className="fw-bold mb-3" style={{ fontSize: '15px', color: '#ffffff' }}>Xususiyatlari</h4>
            <table>
              <tbody>
                <tr>
                  <th>Reyting</th>
                  <td>
                    <span className="d-flex align-items-center gap-1">
                      <FiStar size={13} fill="#ffffff" color="#ffffff" /> {item.rating}
                    </span>
                  </td>
                </tr>
                <tr>
                  <th>Sharhlar</th>
                  <td>{item.reviews} ta</td>
                </tr>
                <tr>
                  <th>Eski narx</th>
                  <td>{item.oldPrice}</td>
                </tr>
                <tr>
                  <th>Kafolat</th>
                  <td>1 yil</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    );
  };

  return (
    <div className="pb-5 bg-white product-page" style={{ fontFamily: "'Poppins', 'Segoe UI', sans-serif" }}>

      <style>{`
        .products-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 20px;
          justify-items: center;
        }
        @media (min-width: 576px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 992px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (min-width: 1200px) {
          .products-grid {
            grid-template-columns: repeat(5, 1fr);
            gap: 16px;
          }
        }

        .product-wrapper {
          width: 100%;
          max-width: 235px;
          height: 380px;
          background: #ffffff;
          position: relative;
          overflow: hidden;
          border-radius: 16px;
          box-shadow: 0 4px 15px rgba(220,38,38,0.06);
          border: 1px solid rgba(220,38,38,0.15);
          transition: box-shadow 0.4s, transform 0.4s;
        }
        .product-wrapper:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 25px rgba(220,38,38,0.2);
        }
        
        .product-container {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .product-top {
          height: 75%;
          width: 100%;
          background-repeat: no-repeat;
          background-position: center center;
          background-size: cover;
          position: relative;
        }

        /* Like tugmasi va bosilgandagi animatsiya */
        @keyframes heartPulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.35); }
          100% { transform: scale(1); }
        }

        .product-like-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 38px;
          height: 38px;
          background: #ffffff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: 1px solid rgba(220,38,38,0.2);
          transition: transform 0.2s, background-color 0.2s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.1);
          z-index: 5;
        }
        .product-like-btn:hover {
          transform: scale(1.1);
        }
        .product-like-btn.liked {
          background-color: #dc2626;
          border-color: #dc2626;
          animation: heartPulse 0.4s ease-in-out;
        }

        .product-bottom-wrap {
          width: 200%;
          height: 25%;
          display: flex;
          transition: transform 0.4s ease-in-out;
        }
        .product-bottom-wrap.clicked {
          transform: translateX(-50%);
        }

        .product-panel {
          width: 50%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 14px;
        }

        .panel-left {
          background: #ffffff;
        }
        .panel-left .details h1 {
          font-size: 13px;
          font-weight: 600;
          color: #111111;
          margin: 0 0 2px 0;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .panel-left .details p {
          font-size: 13px;
          font-weight: 700;
          color: #dc2626;
          margin: 0;
        }
        .buy-action-btn {
          width: 38px;
          height: 38px;
          background: #dc2626;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          cursor: pointer;
          transition: background 0.2s;
          border: none;
          flex-shrink: 0;
        }
        .buy-action-btn:hover {
          background: #991b1b;
        }

        .panel-right {
          background: #dc2626;
          color: #ffffff;
        }
        .panel-right .details h1 {
          font-size: 12px;
          font-weight: 700;
          margin: 0 0 1px 0;
          color: #ffffff;
        }
        .panel-right .details p {
          font-size: 11px;
          opacity: 0.9;
          margin: 0;
          color: #ffffff;
        }
        .remove-action-btn {
          width: 34px;
          height: 34px;
          background: rgba(255,255,255,0.2);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          cursor: pointer;
          border: none;
          flex-shrink: 0;
          transition: background 0.2s;
        }
        .remove-action-btn:hover {
          background: rgba(255,255,255,0.4);
        }

        /* Chap yuqori burchakdagi Info qismi - Kengaytirildi */
        .product-info-overlay {
          z-index: 9;
          background: #dc2626;
          width: 170px;
          height: 170px;
          position: absolute;
          top: -85px;
          left: -85px;
          border-radius: 0px 0px 180px 0px;
          transition: all 0.4s ease;
          overflow: hidden;
          cursor: pointer;
          box-shadow: 4px 4px 15px rgba(220,38,38,0.3);
        }
        .product-info-overlay:hover {
          width: 100%;
          left: 0;
          top: 0;
          border-radius: 0;
          height: 75%;
          cursor: default;
        }
        .info-icon {
          position: absolute;
          left: 98px;
          top: 98px;
          color: #ffffff;
          transition: opacity 0.2s;
        }
        .product-info-overlay:hover .info-icon {
          opacity: 0;
        }
        
        .info-contents {
          padding: 28px;
          opacity: 0;
          transform: translateY(-15px);
          transition: opacity 0.3s ease, transform 0.3s ease;
          color: #ffffff;
        }
        .product-info-overlay:hover .info-contents {
          opacity: 1;
          transform: translateY(0);
        }
        .info-contents table {
          width: 100%;
          font-size: 13px;
          text-align: left;
          border-collapse: collapse;
          color: #ffffff;
        }
        .info-contents th, .info-contents td {
          padding: 8px 0;
          border-bottom: 1px solid rgba(255,255,255,0.25);
          color: #ffffff;
        }
      `}</style>

      {/* Banner */}
      <Banner />

      {/* ================= 1. MASHHUR MAHSULOTLAR ================= */}
      <div className="container my-4">
        <div className="d-flex align-items-center justify-content-between mb-3 px-2">
          <h3 className="fw-bold fs-4 m-0 text-dark d-flex align-items-center gap-2" style={{ color: '#dc2626' }}>
            Mashhur mahsulotlar
            <FiZap className="section-icon" color="#dc2626" fill="#dc2626" size={20} />
          </h3>
        </div>

        <div className="products-grid">
          {famousProducts.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>


      {/* ================= 2. ARZON NARXLAR KAFOLATI ================= */}
      <div className="container my-5">
        <div className="d-flex align-items-center justify-content-between mb-3 px-2">
          <h3 className="fw-bold fs-4 m-0 text-dark d-flex align-items-center gap-2" style={{ color: '#dc2626' }}>
            Arzon narxlar kafolati
            <FiShield className="section-icon" color="#dc2626" size={20} />
          </h3>
        </div>

        <div className="products-grid">
          {cheapProducts.map((item) => (
            <ProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>

    </div>
  );
}