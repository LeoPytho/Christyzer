import React, { useEffect, useState } from "react";
import "../style/FanMessages.css";

const FanMessages = () => {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          "https://v2.jkt48connect.my.id/api/admin/all?username=vzy&password=vzy"
        );
        
        if (!response.ok) {
          throw new Error("Gagal mengambil data pesan");
        }

        const data = await response.json();

        if (data.status && data.data) {
          // Reverse untuk menampilkan pesan terbaru terlebih dahulu
          setReviews(data.data.reverse());
        } else {
          throw new Error("Format data tidak sesuai");
        }
      } catch (err) {
        console.error("Error fetching reviews:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchReviews();

    // Optional: Auto refresh setiap 30 detik untuk mendapatkan pesan baru
    const intervalId = setInterval(fetchReviews, 30000);

    // Cleanup interval saat component unmount
    return () => clearInterval(intervalId);
  }, []);

  if (isLoading) {
    return (
      <div className="fan-section">
        <div className="loading-message">Memuat pesan...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fan-section">
        <div className="error-message">Error: {error}</div>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="fan-section">
        <div className="empty-message">Belum ada pesan yang tersedia</div>
      </div>
    );
  }

  return (
    <div className="fan-section">
      {[0, 1].map((rowIndex) => (
        <div
          key={rowIndex}
          className={`fan-row ${
            rowIndex % 2 === 0 ? "scroll-left" : "scroll-right"
          }`}
        >
          <div className="fan-row-content">
            {reviews.map((msg, i) => (
              <div key={`${rowIndex}-${i}`} className="fan-card">
                <p className="fan-from">From: {msg.nama}</p>
                <p className="fan-message">
                  <strong>"</strong>
                  {msg.review}
                  <strong>"</strong>
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FanMessages;
