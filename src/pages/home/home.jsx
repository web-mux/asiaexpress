import React from 'react';
import { Link } from 'react-router-dom';
import Banner from '../banner/banner';
import { FiHeart, FiStar, FiShoppingBag, FiZap, FiShield } from 'react-icons/fi';

export default function Home() {
  const famousProducts = [
    { id: 1, title: "Universal changyutgich va tozalagich", price: "189 000 so'm", oldPrice: "280 000 so'm", rating: 4.9, reviews: 572, image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 2, title: "Simsiz quloqchinlar Pro Wireless", price: "249 000 so'm", oldPrice: "350 000 so'm", rating: 4.8, reviews: 2542, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 3, title: "Smartfon Asia Express Phone X12", price: "3 499 000 so'm", oldPrice: "3 999 000 so'm", rating: 5.0, reviews: 120, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 4, title: "Klassik qora krossovkalar yozgi", price: "299 000 so'm", oldPrice: "450 000 so'm", rating: 4.7, reviews: 89, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 5, title: "Erkaklar uchun zamonaviy qo'l soati", price: "150 000 so'm", oldPrice: "220 000 so'm", rating: 4.6, reviews: 310, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 6, title: "Sport ryukzagi suv o'tkazmaydigan", price: "199 000 so'm", oldPrice: "300 000 so'm", rating: 4.9, reviews: 412, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 7, title: "Stol chirog'i LED sensorli va qulay", price: "120 000 so'm", oldPrice: "180 000 so'm", rating: 4.5, reviews: 95, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 8, title: "Termo krujka zanglamaydigan po'lat", price: "95 000 so'm", oldPrice: "140 000 so'm", rating: 4.8, reviews: 620, image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 9, title: "Kompyuter sichqonchasi Wireless RGB", price: "110 000 so'm", oldPrice: "160 000 so'm", rating: 4.7, reviews: 154, image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 10, title: "Quyoshdan saqlovchi ko'zoynak", price: "85 000 so'm", oldPrice: "130 000 so'm", rating: 4.4, reviews: 78, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" }
  ];

  const cheapProducts = [
    { id: 101, title: "Bolalar partasi va stul to'plami", price: "247 490 so'm", oldPrice: "249 990 so'm", rating: 4.5, reviews: 371, image: "https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 102, title: "Kir yuvish geli Wash&Free 5l", price: "107 910 so'm", oldPrice: "109 110 so'm", rating: 4.9, reviews: 43, image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 103, title: "Elektro skuter qulay va zamonaviy", price: "2 820 090 so'm", oldPrice: "3 037 020 so'm", rating: 4.6, reviews: 123, image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 104, title: "Bimetal radiator 10 talik Dorff", price: "752 400 so'm", oldPrice: "760 000 so'm", rating: 4.9, reviews: 128, image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" },
    { id: 105, title: "Oshxona pichoqlari to'plami zanglamas", price: "99 000 so'm", oldPrice: "150 000 so'm", rating: 4.7, reviews: 215, image: "https://images.unsplash.com/photo-1593618998160-e34014e67546?w=500&auto=format&fit=crop&q=60", action: "Buyurtma berish" }
  ];

  const ProductCard = ({ item }) => (
    <div className="product-col">
      <div className="product-card h-100 border border-opacity-10 shadow-sm rounded-4 position-relative overflow-hidden bg-white d-flex flex-column justify-content-between">

        <div>
          {/* Dumaloq oq fondagi like (yurakcha) tugmasi */}
          <button className="product-fav-btn position-absolute top-0 end-0 btn btn-light rounded-circle shadow-sm d-flex align-items-center justify-content-center text-secondary border-0 p-0">
            <FiHeart className="product-fav-icon" />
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

          {/* Qizil / Bardoviy rangdagi Buyurtma berish tugmasi */}
          <button className="product-order-btn btn w-100 fw-medium rounded-3 d-flex align-items-center justify-content-center gap-1 shadow-none">
            <FiShoppingBag className="product-order-icon" />
            <span>{item.action}</span>
          </button>
        </div>

      </div>
    </div>
  );

  return (
    <div className="pb-5 bg-white product-page">

      <style>{`
        /* 5 tadan chiqadigan moslashuvchan Grid */
        .products-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
        }
        @media (min-width: 768px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
          }
        }
        @media (min-width: 1200px) {
          .products-grid {
            grid-template-columns: repeat(5, 1fr); /* Vebda aniq 5 tadan */
            gap: 14px;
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

        /* Dumaloq to'la turadigan like tugmasi */
        .product-fav-btn {
          width: 32px;
          height: 32px;
          margin: 10px;
          z-index: 3;
          background-color: rgba(255, 255, 255, 0.95) !important;
          backdrop-filter: blur(4px);
        }
        .product-fav-icon {
          width: 16px;
          height: 16px;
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
        
        /* Qizil / Bardoviy rangdagi tugma dizayni */
        .product-order-btn {
          background-color: #dc2626 !important; /* Bardoviy / Qizil rang */
          color: #ffffff !important;
          font-size: 12px;
          padding: 8px 0;
          transition: background-color 0.2s;
        }
        .product-order-btn:hover {
          background-color: #b91c1c !important;
        }
        .product-order-icon {
          width: 14px;
          height: 14px;
        }

        .section-icon {
          width: 20px;
          height: 20px;
        }
      `}</style>

      {/* Banner */}
      <Banner />

      {/* ================= 1. MASHHUR MAHSULOTLAR ================= */}
      <div className="container my-4">
        <div className="d-flex align-items-center justify-content-between mb-3 px-2">
          <h3 className="fw-bold fs-4 m-0 text-black d-flex align-items-center gap-2">
            Mashhur mahsulotlar
            <FiZap className="section-icon" color="#f59e0b" fill="#f59e0b" />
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
          <h3 className="fw-bold fs-4 m-0 text-black d-flex align-items-center gap-2">
            Arzon narxlar kafolati
            <FiShield className="section-icon" color="#dc2626" />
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