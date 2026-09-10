import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiPhone, FiLock, FiEye, FiEyeOff, FiShield, FiUserPlus, FiTruck, FiCheckCircle } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Muvaffaqiyatli ro'yxatdan o'tdingiz!");
      navigate('/login');
    }, 900);
  };

  const handleGoogleRegister = () => {
    alert("Google orqali ro'yxatdan o'tish amalga oshirilmoqda...");
    navigate('/');
  };

  return (
    <div className="container d-flex justify-content-center align-items-center px-3 py-4" style={{ minHeight: '85vh' }}>

      <style>{`
        .auth-shell {
          width: 900px;
          max-width: 100%;
          min-height: 540px;
          background: #fff;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.12), 0 8px 16px rgba(0,0,0,0.06);
          border: 1px solid rgba(0,0,0,0.05);
          display: flex;
        }

        /* ===== Chap panel: rasm / brend tomoni ===== */
        .auth-visual {
          flex: 0 0 42%;
          background: linear-gradient(160deg, #ef4444 0%, #dc2626 45%, #7f1d1d 100%);
          color: #fff;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 44px 36px;
        }
        .auth-visual-decor {
          position: absolute;
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
          pointer-events: none;
        }
        .auth-visual-decor.d1 { width: 260px; height: 260px; top: -80px; right: -80px; }
        .auth-visual-decor.d2 { width: 160px; height: 160px; bottom: -50px; left: -40px; }
        .auth-visual-decor.d3 { width: 90px; height: 90px; bottom: 60px; right: 30px; background: rgba(255,255,255,0.06); }

        .auth-visual-badge {
          width: 60px;
          height: 60px;
          border-radius: 18px;
          background: rgba(255,255,255,0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          position: relative;
          z-index: 1;
        }

        .auth-visual-title {
          font-size: 26px;
          font-weight: 700;
          margin-bottom: 12px;
          position: relative;
          z-index: 1;
        }

        .auth-visual-text {
          font-size: 14px;
          opacity: 0.85;
          line-height: 1.6;
          margin-bottom: 28px;
          position: relative;
          z-index: 1;
        }

        .auth-visual-feature {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          opacity: 0.9;
          margin-bottom: 12px;
          position: relative;
          z-index: 1;
        }

        /* ===== O'ng panel: forma tomoni ===== */
        .auth-form-side {
          flex: 1 1 58%;
          padding: 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .auth-fade {
          animation: authFadeIn 0.35s ease;
        }
        @keyframes authFadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .auth-btn-red {
          background-color: #dc2626;
          color: #fff;
          border: none;
          transition: background-color 0.2s ease, transform 0.15s ease;
        }
        .auth-btn-red:hover:not(:disabled) {
          background-color: #b91c1c;
          color: #fff;
          transform: translateY(-1px);
        }
        .auth-btn-red:disabled {
          opacity: 0.75;
          cursor: not-allowed;
        }

        .google-btn {
          background-color: #fff;
          color: #374151;
          border: 1px solid #d1d5db;
          transition: background-color 0.2s ease, border-color 0.2s ease;
        }
        .google-btn:hover {
          background-color: #f9fafb;
          border-color: #9ca3af;
        }

        .auth-input:focus {
          border-color: #dc2626 !important;
          box-shadow: 0 0 0 0.2rem rgba(220, 38, 38, 0.15) !important;
        }

        .pass-toggle-btn {
          cursor: pointer;
        }
        .pass-toggle-btn:hover {
          color: #dc2626 !important;
        }

        .spinner-sm {
          width: 14px;
          height: 14px;
          border: 2px solid rgba(255,255,255,0.5);
          border-top-color: #fff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* ===== Mobil versiya ===== */
        @media (max-width: 767.98px) {
          .auth-shell {
            flex-direction: column;
            min-height: auto;
            border-radius: 18px;
          }
          .auth-visual {
            flex: none;
            padding: 28px 24px;
            text-align: center;
            align-items: center;
          }
          .auth-visual-title {
            font-size: 20px;
          }
          .auth-visual-feature {
            justify-content: center;
          }
          .auth-form-side {
            padding: 32px 22px;
          }
        }
      `}</style>

      <div className="auth-shell">

        {/* ===== CHAP PANEL — Brend va afzalliklar ===== */}
        <div className="auth-visual">
          <div className="auth-visual-decor d1" />
          <div className="auth-visual-decor d2" />
          <div className="auth-visual-decor d3" />

          <div className="auth-visual-badge">
            <FiUserPlus size={26} />
          </div>

          <div className="auth-visual-title">
            Asia Express oilasiga qo'shiling
          </div>

          <div className="auth-visual-text">
            Ro'yxatdan o'ting va tezkor yetkazib berish, chegirmalar va shaxsiy takliflardan bahramand bo'ling.
          </div>

          <div className="auth-visual-feature">
            <FiTruck size={16} /> <span>Ertaga yetkazib berish</span>
          </div>
          <div className="auth-visual-feature">
            <FiShield size={16} /> <span>Xavfsiz to'lov</span>
          </div>
          <div className="auth-visual-feature">
            <FiCheckCircle size={16} /> <span>Kafolatlangan sifat</span>
          </div>
        </div>

        {/* ===== O'NG PANEL — Register Formasi ===== */}
        <div className="auth-form-side">

          <form className="auth-fade" onSubmit={handleSubmit}>
            <h4 className="fw-bold text-black mb-3">Hisob yaratish</h4>

            {/* Ism Familiya */}
            <div className="mb-2">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0 text-muted"><FiUser size={16} /></span>
                <input type="text" className="form-control auth-input border-start-0 bg-light py-2" placeholder="F.I.O." required style={{ fontSize: '13px' }} />
              </div>
            </div>

            {/* Telefon raqam */}
            <div className="mb-2">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0 text-muted"><FiPhone size={16} /></span>
                <input type="tel" className="form-control auth-input border-start-0 bg-light py-2" placeholder="+998 90 123 45 67" required style={{ fontSize: '13px' }} />
              </div>
            </div>

            {/* Parol */}
            <div className="mb-3">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0 text-muted"><FiLock size={16} /></span>
                <input type={showPass ? 'text' : 'password'} className="form-control auth-input border-start-0 border-end-0 bg-light py-2" placeholder="Parol" required style={{ fontSize: '13px' }} />
                <span
                  className="input-group-text bg-light border-start-0 text-muted pass-toggle-btn"
                  onClick={() => setShowPass((v) => !v)}
                  role="button"
                  aria-label="Parolni ko'rsatish"
                >
                  {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </span>
              </div>
            </div>

            {/* Tasdiqlash tugmasi */}
            <button type="submit" disabled={loading} className="auth-btn-red btn w-100 py-2 fw-bold rounded-pill shadow-sm d-flex align-items-center justify-content-center gap-2 mb-3" style={{ fontSize: '13px' }}>
              {loading ? <span className="spinner-sm" /> : null}
              {loading ? "Yuborilmoqda..." : "Ro'yxatdan o'tish"}
            </button>

            {/* "Yoki" chiziqchasi endi pastga surildi */}
            <div className="d-flex align-items-center my-3">
              <hr className="flex-grow-1 border-secondary opacity-25" />
              <span className="px-2 text-muted" style={{ fontSize: '11px' }}>yoki ijtimoiy tarmoq orqali</span>
              <hr className="flex-grow-1 border-secondary opacity-25" />
            </div>

            {/* Google orqali kirish tugmasi endi pastda */}
            <button
              type="button"
              onClick={handleGoogleRegister}
              className="google-btn btn w-100 py-2 fw-medium rounded-pill d-flex align-items-center justify-content-center gap-2 shadow-sm mb-3"
              style={{ fontSize: '13px' }}
            >
              <FcGoogle size={18} />
              <span>Google orqali kirish</span>
            </button>

            {/* Login sahifasiga o'tish */}
            <p className="text-center text-muted mt-2 mb-0" style={{ fontSize: '13px' }}>
              Hisobingiz bormi?{' '}
              <Link to="/login" className="text-danger fw-bold text-decoration-none">
                Kirish
              </Link>
            </p>
          </form>

        </div>

      </div>

    </div>
  );
}