import React, { useEffect, useState } from "react";
import "../style/Teaser1.css";
// import api from "../API";
// import AOS from "aos";
import "aos/dist/aos.css";
import foto1 from "../assets/teaser1/teaser1-Hujan turun.jpg";
import foto2 from "../assets/teaser1/Teaser2-Diam atau Terjang.jpg";
import foto3 from "../assets/teaser1/Teaser3-Refleksi.jpg";

function TeaserSatu() {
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
      title: "Hujan Turun",
      caption: `Hujan turun tanpa permisi, seperti perubahan yang datang sebelum siap tumbuh menjadi seseorang yang “baru”`
    },
    { 
      src: foto2, 
      title: "Diam atau Terjang?",
      caption: `"Di tengah hujan sendirian, Aku lebih mengenal diri sendiri."\nDiamku bukan menyerah, hanya jeda untuk menemukan napas baru. Menerjang hujan pun akan ku lakukan sebab beberapa mimpi hanya bisa dijemput dalam basah dan gemetar` 
    },
    { 
      src: foto3, 
      title: "Refleksi",
      caption: `Di tengah hujan sendirian,aku melihat bayanganku sendiri - Even the RAIN can't wash away who I'm becoming.` 
    },
  ];

  const paragraphs = content ? content.split("\n\n") : [];

  return (
    <div className="teaser1-wrapper">
      <div className="container text-center">
        <div className="teaser1-heading" data-aos="fade-up">
          <h2 className="teaser1-title">
            <span className="latin">#StruggleWithG20WingUP</span>
          </h2>
        </div>
        {galeriFoto.map((foto, index) => (
          <div
            key={index}
            className="teaser1-photo-frame"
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

export default TeaserSatu;
