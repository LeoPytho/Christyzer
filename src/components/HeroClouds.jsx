import React, { useState, useEffect } from "react";
import "../style/HeroClouds.css";
import imageBackground from "../assets/AwanHytam.jpg";
// import "../style/StrugglingGrowingUp.css";

function HeroClouds() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 480);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const scrollToContent = () => {
    const el = document.getElementById("poster-card");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" }); // Smooth scroll
    } else {
      console.error("Elemen yang ditargetkan tidak ditemukan!");
    }
  };

  return (
    <section className="hero-clouds">
      {/* Background kiri - hanya tampil di desktop */}
      {!isMobile && (
        <div className="background-left">
          <img
            src={imageBackground}
            alt="Background Left"
            className="background-image"
          />
        </div>
      )}

      {/* Background kanan - ditampilkan di semua ukuran */}
      <div className="background-right">
        <img
          src={imageBackground}
          alt="Background Right"
          className="background-image"
        />
      </div>

      {/* Bagian tengah dengan warna solid */}
      <div className="center-section"></div>

      {/* Overlay gradient */}
      <div className="overlay-gradient"></div>

      {/* Clouds animation */}
      <div className="clouds"></div>

      {/* Hero content */}
      <div className="hero-content">
        <div className="hero-text">
          <h1>#StruggleWithG20WingUP</h1>
          <div className="main-content">
            <div className="content-text">
              <p>
                Konsep ini ingin menyoroti keraguan, kerumitan, dan ketakutan
                yang sering muncul saat seseorang melangkah menuju kedewasaan.
                Dalam banyak karya lain, tema ini biasanya disajikan dalam
                suasana yang reflektif dan menenangkan. Namun, kali ini
                pendekatan yang digunakan justru sebaliknya menghadirkan semua
                refleksi dan ketakutan manusia untuk menegaskan bahwa rasa takut
                itu nyata dan harus dihadapi, bukan dihindari. Pengalaman yang
                ingin dihadirkan dari karya ini serupa dengan sensasi memasuki
                rumah hantu atau experience room horror, tetapi bukan berisi hal
                mistis. Sebaliknya, ruangan ini akan menghadirkan berbagai
                simbol ketakutan dan keraguan dalam kehidupan nyata kegagalan,
                kehilangan, penolakan, dan tekanan untuk tumbuh. Melalui
                pengalaman ini, diharapkan penonton dapat melihat refleksi
                kehidupan dari sudut pandang baru: bukan lewat kenyamanan yang
                menenangkan jiwa, melainkan melalui teror yang menggugah
                kesadaran dan memacu adrenalin. Christy, yang kini juga tengah
                tumbuh di bawah sorotan publik, menjadi representasi nyata dari
                pergulatan ini seorang gadis yang berusaha tampak kuat, namun
                di balik itu menyimpan banyak ketakutan dan keraguan yang sangat
                manusiawi.
              </p>
            </div>
          </div>
        </div>
        {/* <div className="d-flex justify-content-center">
          <button className="scroll-button" onClick={scrollToContent}>
            <span className="arrow-down">↓</span>
          </button>
        </div> */}
      </div>
    </section>
  );
}

export default HeroClouds;
