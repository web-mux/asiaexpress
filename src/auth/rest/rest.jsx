import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiPhone, FiLock, FiEye, FiEyeOff, FiShield, FiKey, FiCheckCircle, FiArrowLeft } from 'react-icons/fi';

export default function ForgotPassword() {
  const [step, setStep] = useState(1); // 1: Raqam kiritish, 2: Kodni tasdiqlash va yangi parol
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 1-qadam: SMS kod yuborish
  const handleSendCode = (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Tasdiqlash kodi raqamingizga yuborildi!");
      setStep(2); // 2-qadamga o'tish
    }, 800);
  };

  // 2-qadam: Parolni yangilash
  const handleResetPassword = (e) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Parol muvaffaqiyatli o'zgartirildi!");
      navigate('/login');
    }, 900);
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
            <FiKey size={26} />
          </div>

          <div className="auth-visual-title">
            Parolni tiklash
          </div>

          <div className="auth-visual-text">
            Akkauntingiz xavfsizligi biz uchun muhim. Telefon raqamingiz orqali parolni osongina tiklashingiz mumkin.
          </div>

          <div className="auth-visual-feature">
            <FiShield size={16} /> <span>Xavfsiz tasdiqlash</span>
          </div>
          <div className="auth-visual-feature">
            <FiCheckCircle size={16} /> <span>Tezkor tiklash</span>
          </div>
        </div>

        {/* ===== O'NG PANEL — Parolni tiklash formasi ===== */}
        <div className="auth-form-side">

          {step === 1 ? (
            /* 1-QADAM: Telefon raqamni kiritish */
            <form className="auth-fade" onSubmit={handleSendCode}>
              <h4 className="fw-bold text-black mb-2">Parolni tiklash</h4>
              <p className="text-muted mb-4" style={{ fontSize: '13px' }}>
                Ro'yxatdan o'tgan telefon raqamingizni kiriting, biz sizga tasdiqlash kodi yuboramiz.
              </p>

              <div className="mb-3">
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 text-muted"><FiPhone size={16} /></span>
                  <input 
                    type="tel" 
                    className="form-control auth-input border-start-0 bg-light py-2" 
                    placeholder="+998 90 123 45 67" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required 
                    style={{ fontSize: '13px' }} 
                  />
                </div>
              </div>

              <button type="submit" disabled={loading} className="auth-btn-red btn w-100 py-2 fw-bold rounded-pill shadow-sm d-flex align-items-center justify-content-center gap-2 mb-3" style={{ fontSize: '13px' }}>
                {loading ? <span className="spinner-sm" /> : null}
                {loading ? "Yuborilmoqda..." : "Kod yuborish"}
              </button>

              <div className="text-center">
                <Link to="/login" className="text-muted text-decoration-none d-inline-flex align-items-center gap-1" style={{ fontSize: '13px' }}>
                  <FiArrowLeft size={14} />
                  <span>Kirish sahifasiga qaytish</span>
                </Link>
              </div>
            </form>
          ) : (
            /* 2-QADAM: SMS kod va yangi parol kiritish */
            <form className="auth-fade" onSubmit={handleResetPassword}>
              <h4 className="fw-bold text-black mb-2">Yangi parol o'rnatish</h4>
              <p className="text-muted mb-4" style={{ fontSize: '13px' }}>
                <b>{phone}</b> raqamiga yuborilgan tasdiqlash kodi va yangi parolni kiriting.
              </p>

              <div className="mb-2">
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 text-muted"><FiShield size={16} /></span>
                  <input 
                    type="text" 
                    className="form-control auth-input border-start-0 bg-light py-2" 
                    placeholder="SMS kod (masalan: 1234)" 
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    required 
                    style={{ fontSize: '13px' }} 
                  />
                </div>
              </div>

              <div className="mb-3">
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 text-muted"><FiLock size={16} /></span>
                  <input 
                    type={showPass ? 'text' : 'password'} 
                    className="form-control auth-input border-start-0 border-end-0 bg-light py-2" 
                    placeholder="Yangi parol" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required 
                    style={{ fontSize: '13px' }} 
                  />
                  <span
                    className="input-group-text bg-light border-start-0 text-muted pass-toggle-btn"
                    onClick={() => setShowPass((v) => !v)}
                    role="button"
                  >
                    {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </span>
                </div>
              </div>

              <button type="submit" disabled={loading} className="auth-btn-red btn w-100 py-2 fw-bold rounded-pill shadow-sm d-flex align-items-center justify-content-center gap-2 mb-3" style={{ fontSize: '13px' }}>
                {loading ? <span className="spinner-sm" /> : null}
                {loading ? "Saqlanmoqda..." : "Parolni tasdiqlash"}
              </button>

              <div className="text-center">
                <button 
                  type="button" 
                  onClick={() => setStep(1)} 
                  className="btn btn-link text-muted p-0 text-decoration-none" 
                  style={{ fontSize: '13px' }}
                >
                  Raqamni o'zgartirish
                </button>
              </div>
            </form>
          )}

        </div>

      </div>

    </div>
  );
}