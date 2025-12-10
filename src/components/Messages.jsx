import React, { useState } from "react";
import "../style/Messages.css";

function Messages() {
  const [nama, setNama] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState("success");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validasi input
    if (!nama.trim()) {
      setModalMessage("Nama tidak boleh kosong!");
      setModalType("error");
      setShowModal(true);
      return;
    }

    if (!message.trim()) {
      setModalMessage("Pesan tidak boleh kosong!");
      setModalType("error");
      setShowModal(true);
      return;
    }

    setIsLoading(true);

    try {
      const url = `https://v2.jkt48connect.my.id/api/admin/create?nama=${encodeURIComponent(nama)}&review=${encodeURIComponent(message)}&username=vzy&password=vzy`;
      
      const response = await fetch(url);
      const data = await response.json();

      if (data.status) {
        setModalMessage("Pesan Anda berhasil dikirim! Terima kasih atas dukungan Anda. Pesan akan tampil setelah moderasi.");
        setModalType("success");
        setShowModal(true);
        
        // Reset form
        setNama("");
        setMessage("");
      } else {
        setModalMessage(data.message || "Terjadi kesalahan saat mengirim pesan.");
        setModalType("error");
        setShowModal(true);
      }
    } catch (error) {
      console.error("Error:", error);
      setModalMessage("Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.");
      setModalType("error");
      setShowModal(true);
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <section className="messages-section">
      <div className="gradient-circle"></div>
      
      <div className="messages-content">
        <h1 className="messages-title">Tinggalkan Pesan & Dukungan Anda</h1>
        

        <form className="message-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="name-input"
            placeholder="Masukkan Nama Anda"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            disabled={isLoading}
          />

          <textarea
            className="message-input"
            placeholder="Masukkan Pesan Kamu"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows="6"
            disabled={isLoading}
          />

          <p className="form-note">
            Pesan Anda akan muncul setelah moderasi. Terima kasih atas dukungan Anda!
          </p>

          <button type="submit" className="submit-button w-100" disabled={isLoading}>
            {isLoading ? "Mengirim..." : "Kirim Pesan"}
          </button>
        </form>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className={`modal-icon ${modalType}`}>
              {modalType === "success" ? "✓" : "✕"}
            </div>
            <p className="modal-message">{modalMessage}</p>
            <button className="modal-button" onClick={closeModal}>
              Tutup
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Messages;
