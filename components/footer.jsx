import React from "react";
import "../app/globals.css";

export default function Footer() {
  return (
    <footer
      className="footer-modern"
      style={{
        width: "100%",
        padding: "2.5rem 1rem 2rem 1rem",
        marginTop: "auto",
        fontSize: "1.05rem",
        letterSpacing: "0.01em",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.7rem",
        }}
      >
        <div
          style={{
            fontWeight: 700,
            fontSize: "1.5rem",
            letterSpacing: "0.04em",
            color: "#fff",
            textShadow: "0 2px 8px #18181b55",
            marginBottom: "0.2rem",
          }}
        >
          U market
        </div>
        <div className="footer-info">
          <div className="footer-info-item">
            <span className="footer-info-label">Address</span>
            <span className="footer-info-value">
              123 Main St, City, Country
            </span>
          </div>
          <div className="footer-info-item">
            <span className="footer-info-label">Phone</span>
            <span className="footer-info-value">+998 (90) 036-14-94</span>
          </div>
          <div className="footer-info-item">
            <span className="footer-info-label">Email</span>
            <span className="footer-info-value">umarket@gmail.com</span>
          </div>
          <div className="footer-info-item">
            <span className="footer-info-label">Hours</span>
            <span className="footer-info-value">Mon-Sat: 8:00-20:00</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "1.5rem",
            marginBottom: "0.2rem",
          }}
        >
          <a href="/contacts" className="footer-link">
            Contact
          </a>
          <a href="/products" className="footer-link">
            Products
          </a>
          <a href="/cart" className="footer-link">
            Cart
          </a>
        </div>
        <div style={{ opacity: 0.8, fontSize: "0.98rem" }}>
          © {new Date().getFullYear()} U market. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
