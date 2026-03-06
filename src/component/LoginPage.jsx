import React, { useState } from "react";
import "./Views/LoginPage.css";

// 1. Tambahkan { onLogin } sebagai props agar bisa dipanggil dari App.jsx
const LoginPage = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  // 2. Fungsi untuk menangani klik tombol
  const handleSubmit = (e) => {
    e.preventDefault(); // Mencegah browser refresh halaman
    onLogin(); // Menjalankan fungsi untuk pindah ke Dashboard
  };

  return (
    <div className="auth-container">
      {/* Bagian Kiri (Sidebar Statis) */}
      <div className="auth-sidebar">
        <div className="logo-section">
          <div className="logo-icon">🌐</div>
          <span className="logo-text">Task Assignment</span>
        </div>
        <div className="hero-content">
          <h1>Enterprise task management</h1>
          <ul>
            <li>Role-based access control</li>
            <li>User task assignment with deadline</li>
            <li>Visual boards</li>
          </ul>
        </div>
      </div>

      {/* Bagian Kanan (Form Dinamis) */}
      <div className="auth-form-section">
        <div className="form-box">
          <h2>{isLogin ? "Sign in to your account" : "Create your account"}</h2>
          <p className="subtitle">
            Enter your credentials to access the workspace
          </p>
          
          <div className="tab-group">
            <button 
              type="button" // Tambahkan type="button" agar tidak men-submit form
              className={`tab ${isLogin ? "active" : ""}`} 
              onClick={() => setIsLogin(true)}
            >
              Sign in
            </button>
            <button 
              type="button"
              className={`tab ${!isLogin ? "active" : ""}`} 
              onClick={() => setIsLogin(false)}
            >
              Create Account
            </button>
          </div>

          {/* 3. Hubungkan form ke fungsi handleSubmit */}
          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="input-group">
                <label>Full Name</label>
                <input type="text" placeholder="Enter your name" required />
              </div>
            )}
            
            <div className="input-group">
              <label>Email address</label>
              <input type="email" placeholder="coAs25@cps.telkom" required />
            </div>
            
            <div className="input-group">
              <label>Password</label>
              <input type="password" placeholder="Enter password" required />
            </div>

            <button type="submit" className="btn-primary">
              {isLogin ? "Sign In" : "Register Now"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;