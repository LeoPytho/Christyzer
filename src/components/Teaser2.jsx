import React, { useEffect, useState } from "react";
import "../style/Teaser2.css";
// import api from "../A PI";
// import AOS from "aos";
import "aos/dist/aos.css";
import foto1 from "../assets/teaser2/Closingvisualonline.jpg";

function TeaserDua() {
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
      title: "",
      caption: `Di antara langkah yang perlahan matang, kalian hadir sebagai cahaya kecil yang menuntun,
menghangatkan setiap sudut perjalanan yang semula terasa sunyi.\nSetiap senyum yang kalian bagi, setiap dukungan yang kalian kirimkan,menjelma menjadi nafas baru yang membuat perayaan ini terasa lebih hidup daripada yang mampu kami bayangkan. Kehadiran kalian bukan sekadar jejak di linimasa, melainkan bagian dari cerita yang tumbuh bersama harapan kami.\nSemoga perjalanan ini tidak berhenti di sini, sebab proses tumbuh dewasa selalu lebih lembut, lebih bermakna, dan lebih indah ketika dijalani bersama orang-orang yang percaya pada langkah yang sama.`
    },
  ];
  const paragraphs = content ? content.split("\n\n") : [];
  return (
    <div className="teaser2-wrapper">
      <div className="container text-center">
        <div className="teaser2-heading" data-aos="fade-up">
          <h2 className="teaser2-title">
            <span className="latin">CLOSING</span>  <span className="japanese"></span>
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
export default TeaserDua;
