import React, { useEffect, useState } from "react";
import "../style/Teaser2.css";
// import api from "../A PI";
// import AOS from "aos";
import "aos/dist/aos.css";
import bg from "../assets/teaser3/background.jpg";
import foto1 from "../assets/teaser3/QuarterLifeMoment.jpg";
import foto2 from "../assets/teaser3/BlindSpot.jpg";
import foto3 from "../assets/teaser3/EmptyChair.jpg";
import foto4 from "../assets/teaser3/WallOfStruggle.jpg";
import foto5 from "../assets/teaser3/NotesToGrow.jpg";
import foto6 from "../assets/teaser3/FindYourKey.jpg";
import foto7 from "../assets/teaser3/TheFirstBreakthrough.jpg";

function TeaserTiga() {
  const [content, setContent] = useState("");
  const [isEmpty, setIsEmpty] = useState(false);
  // useEffect(() => {
  //   AOS.init({ duration: 800, once: true });
  //   api
  //     .get("/tentang-kami")
  //     .then((response) => {
  //       const data = response.data;
  //       if (Array.isArray(data) && data.length > 0 && data[0].content) {
  //         setContent(data[0].content);
  //       } else if (data && data.content) {
  //         setContent(data.content);
  //       } else {
  //         setIsEmpty(true);
  //       }
  //     })
  //     .catch(() => {
  //       setIsEmpty(true);
  //     });
  // }, []);
  const galeriFoto = [
    { 
      src: foto1, 
      title: "Quarter Life Moment",
      caption: `“Setiap perjalanan dimulai dari pertanyaan: siapa aku sebenarnya?”
 Di ruang pertama ini, luangkan waktu sejenak untuk mengenali dirimu.
 Rasakan suasana hangat dan reflektif yang akan membuka perjalananmu menemukan jati diri.`
    },
    { 
      src: foto2, 
      title: "Blind Spots",
      caption: `“Kadang kita tersesat bukan karena gelap, tapi karena menutup mata.”
Di sini kamu akan diajak merenung lewat musik yang menyentuh.
Biarkan dirimu melihat lagi bagian-bagian hidup yang selama ini mungkin terabaikan.`
    },
    { 
      src: foto3, 
      title: "Empty Chair",
      caption: `Diam sebentar. Di sinilah kamu belajar mendengar dirimu sendiri.”
Duduklah di kursi ini. Bacalah notes dan pesan positif yang ditinggalkan oleh orang lain.
Gunakan momen ini untuk mendengar hatimu dan mengumpulkan kekuatan baru.`
    },
    { 
      src: foto4, 
      title: "Wall Of Struggle",
      caption: `Setiap goresan adalah cerita tentang jatuh dan memilih bangkit lagi.”
Tuliskan perasaanmu di dinding ini apa pun bentuknya: senang, sedih, marah, atau takut.
Kamu tidak sendirian; semua orang pernah melewati fase yang sama.`
    },
    { 
      src: foto5, 
      title: "Notes to Grow",
      caption: `“Hidup tidak datar, kita bertumbuh melalui naik dan turun.”
Naikilah kotak-kotak bertingkat ini yang menggambarkan perjalanan hidup.
Tulislah harapan untuk dirimu di masa depan, atau untuk seseorang yang kamu sayangi.`
    },
    { 
      src: foto6, 
      title: "Find Your Key",
      caption: `“Hanya kamu yang bisa menemukan kunci untuk membuka jalanmu.”
 Sekarang, carilah kunci keberhasilanmu.
 Ikuti intuisi dan pilih kunci yang menurutmu paling menggambarkan cara kamu mewujudkan harapan-harapan tadi.`
    },
    { 
      src: foto7, 
      title: "The First Breakthrough",
      caption: `“Ini langkah pertamamu menembus batas menuju versi terbaik dirimu.”
Gunakan kunci yang kamu pilih untuk membuka dan “menembus” dinding terakhir.
Ini simbol bahwa kamu siap melangkah ke babak baru dalam hidupmu.`
    },
  ];

  const paragraphs = content ? content.split("\n\n") : [];
  return (
    <div className="teaser2-wrapper" style={{backgroundImage: `linear-gradient(rgba(15, 16, 46, 0.8), rgba(15, 16, 46, 0.8)), url(${bg})`}}>
      <div className="container text-center">
        <div className="teaser2-heading" data-aos="fade-up">
          <h2 className="teaser2-title">
            <span className="latin">STAGE EXHIBITION</span>  <span className="japanese"></span>
          </h2>
        </div>
        {galeriFoto.map((foto, index) => (
          <div
            key={index}
            className="teaser2-photo-frame"
            data-aos="fade-up"
            data-aos-delay={150 + index * 100}
          >
            <img src={foto.src} alt="Foto Galeri Nayrakuen" />
            <p className="image-title">{foto.title}</p>
            <p className="image-caption">
              {foto.caption.split("\n").map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  <br />
                </React.Fragment>
              ))}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
export default TeaserTiga;
