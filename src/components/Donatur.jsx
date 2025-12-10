import React, { useState, useEffect } from "react";
import "../style/Donatur.css";
import imageBackground from "../assets/Closingvisualonline.jpg";

function Donatur() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 480);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const donaturList = [
    "Reno Olii",
    "Hoirotunisa",
    "Lukas Parasian",
    "Yukihiro Ito",
    "Chaplin",
    "Irfan Aditya",
    "George Michael",
    "Calvin Wijaya",
    "Yosep Hutasoit",
    "Siti Ropiah",
    "Fikri Humani",
    "Hilmy Fadhla Ilhami",
    "Maulana Ainul Yaqin",
    "Rahma",
    "Zen Faozan"
  ];

  return (
    <section className="donatur-section">
      {/* Background kiri - hanya tampil di desktop */}
      {!isMobile && (
        <div className="background-left">
          <img src={imageBackground} alt="Background Left" className="background-image" />
        </div>
      )}
      
      {/* Background kanan */}
      <div className="background-right">
        <img src={imageBackground} alt="Background Right" className="background-image" />
      </div>
      
      {/* Bagian tengah dengan warna solid */}
      <div className="center-section"></div>
      
      {/* Overlay gradient */}
      <div className="overlay-gradient"></div>
      
      {/* Clouds animation */}
      <div className="clouds"></div>
      
      {/* Donatur content */}
      <div className="donatur-content">
        <h1 className="donatur-title">Terima Kasih kepada Donatur Kami</h1>
        
        <p className="donatur-description">
          Kami sangat berterima kasih kepada setiap individu yang telah memberikan
          kontribusinya. Tanpa dukungan Anda, kami tidak akan bisa sampai sejauh ini. Berikut
          adalah nama-nama orang yang telah berpartisipasi dalam membantu mereka
          yang sedang berjuang untuk tumbuh dan berkembang.
        </p>

        <div className="donatur-list">
          {donaturList.map((name, index) => (
            <div key={index} className="donatur-badge">
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Donatur;
