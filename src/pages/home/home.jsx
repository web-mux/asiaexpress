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
    { id: 5, title: "Erkaklar uchun zamonaviy qo'l soati", price: "150 000 so'm", oldPrice: "220 000 so'm", rating: 4.6, reviews: 310, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60" },
    { id: 6, title: "Sport ryukzagi suv o'tkazmaydigan", price: "199 000 so'm", oldPrice: "300 000 so'm", rating: 4.9, reviews: 412, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=60" },
    { id: 7, title: "Stol chirog'i LED sensorli va qulay", price: "120 000 so'm", oldPrice: "180 000 so'm", rating: 4.5, reviews: 95, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=60" },
    { id: 8, title: "Termo krujka zanglamaydigan po'lat", price: "95 000 so'm", oldPrice: "140 000 so'm", rating: 4.8, reviews: 620, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=60" },
    { id: 9, title: "Kompyuter sichqonchasi Wireless RGB", price: "110 000 so'm", oldPrice: "160 000 so'm", rating: 4.7, reviews: 154, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=600&auto=format&fit=crop&q=60" },
    { id: 10, title: "Quyoshdan saqlovchi ko'zoynak", price: "85 000 so'm", oldPrice: "130 000 so'm", rating: 4.4, reviews: 78, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=60" }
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
    const [isInfoOpen, setIsInfoOpen] = useState(false);

    return (
      <div className="product-wrapper">
        <div className="product-container">
          
          {/* Yuqori qism (Rasm - Bosganda ProductDetail ga o'tadi) */}
          <div className="product-top" style={{ backgroundImage: `url(${item.image})` }}>
            <Link to={`/product/${item.id}`} className="position-absolute w-100 h-100 top-0 start-0 z-1"></Link>
            
            {/* Like tugmasi */}
            <button 
              className={`product-like-btn ${isLiked ? 'liked' : ''}`}
              onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
              title="Sevimlilarga qo'shish"
            >
              <FiHeart 
                size={16} 
                color={isLiked ? "#ffffff" : "#dc2626"} 
                fill={isLiked ? "#ffffff" : "none"} 
              />
            </button>
          </div>

          {/* Pastki qism (Slayd panel) */}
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
                <FiShoppingBag size={16} />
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
                <FiX size={16} />
              </button>
            </div>

          </div>

        </div>

        {/* Chap yuqori burchakdagi Info qismi */}
        <div 
          className={`product-info-overlay ${isInfoOpen ? 'active' : ''}`}
          onClick={() => { if (!isInfoOpen) setIsInfoOpen(true); }}
        >
          
          {isInfoOpen && (
            <button 
              className="info-close-btn"
              onClick={(e) => { e.stopPropagation(); setIsInfoOpen(false); }}
              title="Yopish"
            >
              <FiX size={16} color="#ffffff" />
            </button>
          )}

          <div className="info-icon">
            <FiInfo size={18} />
          </div>

          <div className="info-contents">
            <h4 className="fw-bold mb-3" style={{ fontSize: '13px', color: '#ffffff' }}>Xususiyatlari</h4>
            <table>
              <tbody>
                <tr>
                  <th>Reyting</th>
                  <td>
                    <span className="d-flex align-items-center gap-1">
                      <FiStar size={11} fill="#ffffff" color="#ffffff" /> {item.rating}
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
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          justify-items: center;
          padding: 0 8px;
        }
        @media (min-width: 768px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }
        }
        @media (min-width: 1200px) {
          .products-grid {
            grid-template-columns: repeat(5, 1fr);
            gap: 20px;
          }
        }

        /* MOBIL UCHUN: Kichikroq va ixcham o'lcham */
        .product-wrapper {
          width: 100%;
          max-width: 175px;
          height: 280px;
          background: #ffffff;
          position: relative;
          overflow: hidden;
          border-radius: 14px;
          box-shadow: 0 4px 12px rgba(220,38,38,0.08);
          border: 1px solid rgba(220,38,38,0.15);
          display: flex;
          flex-direction: column;
          transition: box-shadow 0.4s, transform 0.4s;
        }

        /* KOMPYUTER (DESKTOP) UCHUN: Sal kattaroq va kengroq o'lcham */
        @media (min-width: 992px) {
          .product-wrapper {
            max-width: 220px;
            height: 350px;
            border-radius: 18px;
          }
          .panel-left .details h1 {
            font-size: 13px !important;
          }
          .panel-left .details p {
            font-size: 13px !important;
          }
        }

        .product-wrapper:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 22px rgba(220,38,38,0.2);
        }
        
        .product-container {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .product-top {
          height: 74%;
          width: 100%;
          background-repeat: no-repeat;
          background-position: center center;
          background-size: cover;
          position: relative;
        }

        @keyframes heartPulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.3); }
          100% { transform: scale(1); }
        }

        .product-like-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 32px;
          height: 32px;
          background: #ffffff;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: 1px solid rgba(220,38,38,0.2);
          transition: transform 0.2s, background-color 0.2s;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          z-index: 3;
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
          height: 26%;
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
          padding: 0 10px;
        }

        .panel-left {
          background: #ffffff;
        }
        .panel-left .details h1 {
          font-size: 11px;
          font-weight: 600;
          color: #111111;
          margin: 0 0 2px 0;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .panel-left .details p {
          font-size: 11px;
          font-weight: 700;
          color: #dc2626;
          margin: 0;
        }
        .buy-action-btn {
          width: 32px;
          height: 32px;
          background: #dc2626;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          cursor: pointer;
          transition: background 0.2s;
          border: none;
          flex-shrink: 0;
          z-index: 2;
        }
        .buy-action-btn:hover {
          background: #991b1b;
        }

        .panel-right {
          background: #dc2626;
          color: #ffffff;
        }
        .panel-right .details h1 {
          font-size: 10px;
          font-weight: 700;
          margin: 0 0 1px 0;
          color: #ffffff;
        }
        .panel-right .details p {
          font-size: 9px;
          opacity: 0.9;
          margin: 0;
          color: #ffffff;
        }
        .remove-action-btn {
          width: 28px;
          height: 28px;
          background: rgba(255,255,255,0.2);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          cursor: pointer;
          border: none;
          flex-shrink: 0;
          transition: background 0.2s;
          z-index: 2;
        }
        .remove-action-btn:hover {
          background: rgba(255,255,255,0.4);
        }

        /* Info qismi */
        .product-info-overlay {
          z-index: 9;
          background: #dc2626;
          width: 150px;
          height: 150px;
          position: absolute;
          top: -75px;
          left: -75px;
          border-radius: 0px 0px 160px 0px;
          transition: all 0.4s ease;
          overflow: hidden;
          cursor: pointer;
          box-shadow: 2px 2px 10px rgba(220,38,38,0.3);
        }
        .product-info-overlay.active {
          width: 100%;
          left: 0;
          top: 0;
          border-radius: 0;
          height: 74%;
          cursor: default;
        }
        .info-icon {
          position: absolute;
          left: 78px;
          top: 78px;
          color: #ffffff;
          transition: opacity 0.2s;
        }
        .product-info-overlay.active .info-icon {
          opacity: 0;
        }
        
        .info-close-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          background: rgba(255,255,255,0.25);
          border: none;
          border-radius: 50%;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: background 0.2s;
        }
        .info-close-btn:hover {
          background: rgba(255,255,255,0.45);
        }

        .info-contents {
          padding: 22px;
          opacity: 0;
          transform: translateY(-8px);
          transition: opacity 0.3s ease, transform 0.3s ease;
          color: #ffffff;
        }
        .product-info-overlay.active .info-contents {
          opacity: 1;
          transform: translateY(0);
        }
        .info-contents table {
          width: 100%;
          font-size: 11px;
          text-align: left;
          border-collapse: collapse;
          color: #ffffff;
        }
        .info-contents th, .info-contents td {
          padding: 5px 0;
          border-bottom: 1px solid rgba(255,255,255,0.2);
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