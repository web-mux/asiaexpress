import React, { useState } from 'react';
import { FiHeart, FiShoppingBag, FiInfo, FiCheck, FiX, FiStar } from 'react-icons/fi';

export default function ProductCardCustom() {
  // Slayder / panel holati (buy tugmasi bosilganda o'ngga suriladi)
  const [isClicked, setIsClicked] = useState(false);
  // Like bosilganligini saqlash uchun
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
      
      <style>{`
        body {
          background: #f3f4f6;
          font-family: sans-serif;
        }

        .product-wrapper {
          width: 320px;
          height: 520px;
          background: white;
          margin: auto;
          position: relative;
          overflow: hidden;
          border-radius: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          transform: scale(0.98);
          transition: box-shadow 0.5s, transform 0.5s;
        }
        .product-wrapper:hover {
          transform: scale(1);
          box-shadow: 0 20px 35px rgba(220,38,38,0.12);
        }
        
        .product-container {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        /* Yuqori qism - Rasm va Like tugmasi */
        .product-top {
          height: 75%;
          width: 100%;
          background: url(https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=600&auto=format&fit=crop&q=60) no-repeat center center;
          background-size: cover;
          position: relative;
        }

        .product-like-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(4px);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: none;
          transition: all 0.2s ease;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }
        .product-like-btn:hover {
          transform: scale(1.1);
        }

        /* Pastki qism - Chapda mahsulot, o'ngda savatchaga qo'shildi xabari */
        .product-bottom-wrap {
          width: 200%;
          height: 25%;
          display: flex;
          transition: transform 0.5s ease-in-out;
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
          padding: 0 20px;
        }

        /* Chap tomon: Mahsulot nomi va narxi */
        .panel-left {
          background: #ffffff;
        }
        .panel-left .details h1 {
          font-size: 15px;
          font-weight: 700;
          color: #000;
          margin: 0 0 4px 0;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .panel-left .details p {
          font-size: 15px;
          font-weight: 700;
          color: #dc2626;
          margin: 0;
        }
        .buy-action-btn {
          width: 50px;
          height: 50px;
          background: #dc2626;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
          border: none;
        }
        .buy-action-btn:hover {
          background: #b91c1c;
          transform: translateY(-2px);
        }

        /* O'ng tomon: Savatchaga qo'shildi statusi */
        .panel-right {
          background: #dc2626;
          color: white;
        }
        .panel-right .details h1 {
          font-size: 14px;
          font-weight: 700;
          margin: 0 0 2px 0;
        }
        .panel-right .details p {
          font-size: 12px;
          opacity: 0.9;
          margin: 0;
        }
        .remove-action-btn {
          width: 40px;
          height: 40px;
          background: rgba(255,255,255,0.2);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          border: none;
          transition: background 0.2s;
        }
        .remove-action-btn:hover {
          background: rgba(255,255,255,0.3);
        }

        /* Ichki ma'lumotlar paneli (Info hover) */
        .product-info-overlay {
          z-index: 9;
          background: #111827;
          width: 130px;
          height: 130px;
          position: absolute;
          top: -65px;
          right: -65px;
          border-radius: 0px 0px 150px 150px;
          transition: all 0.5s ease, border-radius 0.5s ease;
          overflow: hidden;
          cursor: pointer;
        }
        .product-info-overlay:hover {
          width: 100%;
          right: 0;
          top: 0;
          border-radius: 0;
          height: 75%;
          cursor: default;
        }
        .info-icon {
          position: absolute;
          right: 75px;
          top: 75px;
          color: white;
          transition: opacity 0.3s;
        }
        .product-info-overlay:hover .info-icon {
          opacity: 0;
        }
        
        .info-contents {
          padding: 24px;
          opacity: 0;
          transform: translateY(-20px);
          transition: opacity 0.3s ease, transform 0.3s ease;
          color: white;
        }
        .product-info-overlay:hover .info-contents {
          opacity: 1;
          transform: translateY(0);
        }
        .info-contents table {
          width: 100%;
          font-size: 12px;
          text-align: left;
          border-collapse: collapse;
        }
        .info-contents th, .info-contents td {
          padding: 6px 0;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
      `}</style>

      <div className="product-wrapper">
        
        {/* Asosiy konteyner */}
        <div className="product-container">
          
          {/* Yuqori qism (Rasm va Like tugmasi o'ng tomonda) */}
          <div className="product-top">
            <button 
              className="product-like-btn"
              onClick={() => setIsLiked(!isLiked)}
              title="Sevimlilarga qo'shish"
            >
              <FiHeart 
                size={20} 
                color={isLiked ? "#dc2626" : "#4b5563"} 
                fill={isLiked ? "#dc2626" : "none"} 
              />
            </button>
          </div>

          {/* Pastki qism (Slayd bo'luvchi panel) */}
          <div className={`product-bottom-wrap ${isClicked ? 'clicked' : ''}`}>
            
            {/* Chap tomon: Mahsulot nomi, narxi va savatchaga qo'shish tugmasi */}
            <div className="product-panel panel-left">
              <div className="details">
                <h1>Universal changyutgich</h1>
                <p>189 000 so'm</p>
              </div>
              <button 
                className="buy-action-btn"
                onClick={() => setIsClicked(true)}
                title="Savatchaga qo'shish"
              >
                <FiShoppingBag size={20} />
              </button>
            </div>

            {/* O'ng tomon: Savatchaga qo'shilgandagi holat */}
            <div className="product-panel panel-right">
              <div className="details">
                <h1>Savatchada</h1>
                <p>Muvaffaqiyatli qo'shildi</p>
              </div>
              <button 
                className="remove-action-btn"
                onClick={() => setIsClicked(false)}
                title="Bekor qilish"
              >
                <FiX size={20} />
              </button>
            </div>

          </div>

        </div>

        {/* O'ng yuqori burchakdagi Info (Ma'lumot) tugmasi va uning hover effekti */}
        <div className="product-info-overlay">
          <div className="info-icon">
            <FiInfo size={22} />
          </div>
          <div className="info-contents">
            <h4 className="fw-bold mb-3" style={{ fontSize: '14px' }}>Xususiyatlari</h4>
            <table>
              <tbody>
                <tr>
                  <th>Eni</th>
                  <th>Bo'yi</th>
                </tr>
                <tr>
                  <td>3000mm</td>
                  <td>4000mm</td>
                </tr>
                <tr>
                  <th>Quvvati</th>
                  <th>Kafolat</th>
                </tr>
                <tr>
                  <td>120W</td>
                  <td>1 yil</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}