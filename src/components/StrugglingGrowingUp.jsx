import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../style/StrugglingGrowingUp.css";
import "../style/Messages.css";

// Background image URL
const backgroundImage = "http://cdn.jkt48connect.com/J-edbc8ee94mgv.jpg";
// const poster1 = "/img/poster1.jpg";
// const poster2 = "/img/poster2.jpg";
// const poster3 = "/img/poster3.jpg";

// Mock API untuk demo
const mockApi = {
  get: (endpoint) => {
    return Promise.resolve({
      data: {
        content:
          "Konsep ini ingin menyoroti keraguan, kerumitan, dan ketakutan yang sering muncul saat seseorang melangkah menuju kedewasaan. Dalam banyak karya lain, tema ini biasanya disajikan dalam suasana yang reflektif dan menenangkan. Namun, kali ini pendekatan yang digunakan justru sebaliknya — menghadirkan semua refleksi dan ketakutan manusia untuk menegaskan bahwa rasa takut itu nyata dan harus dihadapi, bukan dihindari. Pengalaman yang ingin dihadirkan dari karya ini serupa dengan sensasi memasuki rumah hantu atau experience room horror, tetapi bukan berisi hal mistis. Sebaliknya, ruangan ini akan menghadirkan berbagai simbol ketakutan dan keraguan dalam kehidupan nyata — kegagalan, kehilangan, penolakan, dan tekanan untuk tumbuh. Melalui pengalaman ini, diharapkan penonton dapat melihat refleksi kehidupan dari sudut pandang baru: bukan lewat kenyamanan yang menenangkan jiwa, melainkan melalui teror yang menggugah kesadaran dan memacu adrenalin. Christy, yang kini juga tengah tumbuh di bawah sorotan publik, menjadi representasi nyata dari pergulatan ini — seorang gadis yang berusaha tampak kuat, namun di balik itu menyimpan banyak ketakutan dan keraguan yang sangat manusiawi.",
      },
    });
  },
};

function StrugglingGrowingUp() {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);
  const [description, setDescription] = useState("");

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 480);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    mockApi
      .get("/mini-profile")
      .then((res) => {
        let content = res.data.content || "";
        content = content.replace(/\\n/g, "\n");
        setDescription(content);
      })
      .catch((err) => {
        console.error("Gagal mengambil data:", err);
      });
  }, []);

  const handleNavigate = (path) => {
    navigate(path);
  };

  // Fungsi untuk scroll ke section selanjutnya
  const handleScrollToNext = () => {
    const currentSection = document.querySelector(".campaign-section");
    if (currentSection) {
      const nextSection = currentSection.nextElementSibling;
      if (nextSection) {
        nextSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        // Jika tidak ada next sibling, scroll by window height
        window.scrollBy({
          top: window.innerHeight,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <section
      className="campaign-section"
      id="poster-card"
      style={{ "--bg-image": `url(${backgroundImage})` }}
    >
      <div className="campaign-overlay"></div>
      <div className="overlay-gradient"></div>
      <div className="floating-elements"></div>

      {/* Campaign content dengan poster */}
      <div className="campaign-content">
        <h1 className="messages-title">About Story</h1>
        <div className="content-container">
          {/* Poster Kiri */}
          <div className="poster-card">
            <Link to={"/strugglewithg20wingup"}>
              <img src="/img/poster1.jpg" alt="Poster Left" />
            </Link>
            <button
              onClick={() => handleNavigate("/strugglewithg20wingup")}
              className="poster-button"
            >
              Tampilkan Cerita
            </button>
          </div>

          {/* Poster Kanan */}
          <div className="poster-card">
            <Link to={"/closing"}>
              <img src="/img/poster2.jpg" alt="Poster Right" />
            </Link>
            <button
              onClick={() => handleNavigate("/closing")}
              className="poster-button"
            >
              Tampilkan Cerita
            </button>
          </div>
        </div>

        {/* Konten Tengah */}
        {/* <div className="main-content">
          <div className="content-text">
            <p>{description}</p>
          </div>
        </div> */}

        <h1 className="messages-title">Stage Exhibition</h1>
        <div className="poster-card">
          <Link to={"/stage-exhibition"}>
            <img src="/img/poster3.jpg" alt="Poster Right" />
          </Link>
          <button
            onClick={() => handleNavigate("/stage-exhibition")}
            className="poster-button"
          >
            Selengkapnya
          </button>
        </div>

        {/* <button className="action-button" onClick={handleScrollToNext}>
          Tinggalkan Pesan Anda
        </button> */}
      </div>
    </section>
  );
}

export default StrugglingGrowingUp;
