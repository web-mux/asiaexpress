import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronLeft, FiChevronRight, FiBox, FiShoppingBag, FiTrendingUp, FiStar } from 'react-icons/fi';

export default function Banner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Trendli kuz",
      subtitle: "Ommabop tovarlar va yangi kolleksiya",
      link: "/deals",
      bgGradient: "linear-gradient(135deg, #b91c1c 0%, #7f1d1d 100%)",
    },
    {
      title: "Super Chegirmalar",
      subtitle: "Barcha turdagi texnika va gadjetlarga",
      link: "/products",
      bgGradient: "linear-gradient(135deg, #111827 0%, #374151 100%)",
    },
    {
      title: "Tezkor yetkazish",
      subtitle: "Poytaxt bo'ylab 1 soat ichida",
      link: "/delivery",
      bgGradient: "linear-gradient(135deg, #991b1b 0%, #450a0a 100%)",
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[currentSlide];

  return (
    <div className="container-fluid px-3 px-lg-5 my-3">
      
      {/* ================= 1. DESKTOP BANNER (Strelkali va nuqtalari pastga surilgan) ================= */}
      <div 
        className="d-none d-lg-flex rounded-4 position-relative overflow-hidden shadow-sm text-white p-5 align-items-center justify-content-center"
        style={{ 
          minHeight: '300px', 
          background: slide.bgGradient,
          transition: 'background 0.8s ease-in-out'
        }}
      >
        {/* Chap strelka */}
        <button 
          onClick={prevSlide}
          className="position-absolute start-0 ms-3 btn btn-light rounded-circle p-2 shadow d-flex align-items-center justify-content-center border-0"
          style={{ width: '40px', height: '40px', zIndex: 10, opacity: 0.85 }}
        >
          <FiChevronLeft size={24} className="text-black" />
        </button>

        {/* Banner matni (Tugmasiz) */}
        <Link to={slide.link} className="w-100 text-center position-relative z-1 text-decoration-none text-white pb-3">
          <h1 className="fw-bold display-4 mb-2 tracking-tight">
            {slide.title}
          </h1>
          <p className="fs-5 mb-0 text-white opacity-90">
            {slide.subtitle}
          </p>
        </Link>

        {/* O'ng strelka */}
        <button 
          onClick={nextSlide}
          className="position-absolute end-0 me-3 btn btn-light rounded-circle p-2 shadow d-flex align-items-center justify-content-center border-0"
          style={{ width: '40px', height: '40px', zIndex: 10, opacity: 0.85 }}
        >
          <FiChevronRight size={24} className="text-black" />
        </button>

        {/* 3 ta nuqta aniq pastga surildi (bottom: 12px) */}
        <div className="position-absolute start-50 translate-middle-x d-flex gap-2 z-1" style={{ bottom: '15px' }}>
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className="border-0 rounded-pill p-0"
              style={{ 
                width: currentSlide === index ? '24px' : '8px', 
                height: '6px', 
                backgroundColor: '#ffffff',
                opacity: currentSlide === index ? '1' : '0.4',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>


      {/* ================= 2. MOBIL BANNER (Ixcham va cho'zilmaydigan) ================= */}
      <div className="d-block d-lg-none">
        <div 
          className="rounded-3 position-relative overflow-hidden shadow-sm text-white p-3 mx-auto"
          style={{ 
            maxWidth: '100%',
            height: '130px', 
            background: slide.bgGradient,
            transition: 'background 0.8s ease-in-out'
          }}
        >
          <Link to={slide.link} className="text-decoration-none text-white d-block h-100 d-flex flex-column justify-content-center">
            <h3 className="fw-bold fs-5 mb-1 text-white">
              {slide.title}
            </h3>
            <p className="text-white opacity-90 m-0" style={{ fontSize: '12px' }}>
              {slide.subtitle}
            </p>
          </Link>

          {/* Mobil nuqtalar */}
          <div className="position-absolute bottom-2 start-50 translate-middle-x d-flex gap-1 z-1">
            {slides.map((_, index) => (
              <span
                key={index}
                className="rounded-pill"
                style={{ 
                  width: currentSlide === index ? '14px' : '4px', 
                  height: '4px', 
                  backgroundColor: '#ffffff',
                  opacity: currentSlide === index ? '1' : '0.4',
                  display: 'inline-block',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </div>
        </div>
      </div>


      {/* ================= 3. PASTDAGI BO'LIMLAR ================= */}
      <div className="row g-2 g-md-3 mt-2">
        <div className="col-6 col-md-3">
          <Link to="/category/electronics" className="text-decoration-none">
            <div className="bg-light rounded-3 p-2 p-md-3 d-flex align-items-center gap-2 gap-md-3 border border-opacity-10 shadow-sm h-100">
              <div className="p-2 bg-white rounded-circle shadow-sm text-danger d-flex align-items-center justify-content-center">
                <FiBox size={18} />
              </div>
              <h6 className="m-0 text-black fw-bold" style={{ fontSize: '13px' }}>Texnika va elektronika</h6>
            </div>
          </Link>
        </div>

        <div className="col-6 col-md-3">
          <Link to="/category/daily" className="text-decoration-none">
            <div className="bg-light rounded-3 p-2 p-md-3 d-flex align-items-center gap-2 gap-md-3 border border-opacity-10 shadow-sm h-100">
              <div className="p-2 bg-white rounded-circle shadow-sm text-danger d-flex align-items-center justify-content-center">
                <FiShoppingBag size={18} />
              </div>
              <h6 className="m-0 text-black fw-bold" style={{ fontSize: '13px' }}>Kundalik ishlatishga</h6>
            </div>
          </Link>
        </div>

        <div className="col-6 col-md-3">
          <Link to="/category/market" className="text-decoration-none">
            <div className="bg-light rounded-3 p-2 p-md-3 d-flex align-items-center gap-2 gap-md-3 border border-opacity-10 shadow-sm h-100">
              <div className="p-2 bg-white rounded-circle shadow-sm text-danger d-flex align-items-center justify-content-center">
                <FiTrendingUp size={18} />
              </div>
              <h6 className="m-0 text-black fw-bold" style={{ fontSize: '13px' }}>Zamonaviy bozor</h6>
            </div>
          </Link>
        </div>

        <div className="col-6 col-md-3">
          <Link to="/category/autumn" className="text-decoration-none">
            <div className="bg-light rounded-3 p-2 p-md-3 d-flex align-items-center gap-2 gap-md-3 border border-opacity-10 shadow-sm h-100">
              <div className="p-2 bg-white rounded-circle shadow-sm text-danger d-flex align-items-center justify-content-center">
                <FiStar size={18} />
              </div>
              <h6 className="m-0 text-black fw-bold" style={{ fontSize: '13px' }}>Trendli kuz</h6>
            </div>
          </Link>
        </div>
      </div>

    </div>
  );
}