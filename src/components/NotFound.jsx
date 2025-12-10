import React from "react";
import { Link } from "react-router-dom";
import "../style/NotFound.css";

function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Oops! Halaman yang kamu cari tidak ditemukan.</p>
      <Link to="/" className="home-link">Kembali ke Beranda</Link>
    </div>
  );
}

export default NotFound;
