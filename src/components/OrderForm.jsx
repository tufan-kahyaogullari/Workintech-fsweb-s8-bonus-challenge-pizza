import { useState } from "react";
import axios from "axios";

const MALZEMELER = [
  "Pepperoni", "Sosis", "Kanada Jambonu", "Tavuk Izgara", "Soğan",
  "Domates", "Mısır", "Sucuk", "Jalepeno", "Sarımsak",
  "Biber", "Ananas", "Kabak"
];

const BOYUTLAR = ["Küçük", "Orta", "Büyük"];

export default function OrderForm({ onBackHome, onOrderSuccess }) {
  const [formData, setFormData] = useState({
    isim: "",
    boyut: "",
    hamur: "Normal",
    malzemeler: [],
    ozel: "",
  });

  const [adet, setAdet] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  const isNameValid = formData.isim.trim().length >= 3;
  const isSizeValid = formData.boyut !== "";
  const isToppingsValid =
    formData.malzemeler.length >= 4 && formData.malzemeler.length <= 10;
  const isFormValid = isNameValid && isSizeValid && isToppingsValid;

  const basePrice = 85.5;
  const toppingsPrice = formData.malzemeler.length * 5;
  const totalPrice = ((basePrice + toppingsPrice) * adet).toFixed(2);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToppingChange = (malzeme) => {
    setFormData((prev) => {
      const exists = prev.malzemeler.includes(malzeme);
      const updated = exists
        ? prev.malzemeler.filter((item) => item !== malzeme)
        : [...prev.malzemeler, malzeme];
      return { ...prev, malzemeler: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid || submitting) return;

    setSubmitting(true);
    setApiError("");

    const payload = {
      ...formData,
      adet,
      toplamTutar: totalPrice,
    };

    try {
      const response = await axios.post(
        "https://reqres.in/api/pizza",
        payload,
        {
          headers: {
            "x-api-key": "reqres-free-v1",
          },
        }
      );
      console.log("Sipariş Özeti (API Yanıtı):", response.data);
      onOrderSuccess(response.data);
    } catch (error) {
      console.warn("API hatası, yerel sipariş özetiyle devam ediliyor:", error);
      const fallbackOrder = {
        ...payload,
        id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      };
      onOrderSuccess(fallbackOrder);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="order-page">
      <header className="order-header">
        <img
          src="/images/iteration-1-images/logo.svg"
          alt="Teknolojik Yemekler"
          className="logo-img"
          onClick={onBackHome}
          style={{ cursor: "pointer" }}
        />
        <nav className="breadcrumb" aria-label="Sayfa Yolu">
          <button type="button" className="link-btn" onClick={onBackHome}>
            Anasayfa
          </button>
          <span> - </span>
          <strong>Sipariş Oluştur</strong>
        </nav>
      </header>

      <main className="order-container">
        <section className="pizza-info">
          <h2>Position Absolute Acı Pizza</h2>
          <div className="pizza-price-row">
            <span className="pizza-price">{basePrice.toFixed(2)}₺</span>
            <span className="pizza-rating">4.9 (200)</span>
          </div>
          <p className="pizza-desc">
            Frontent Dev olarak hala position:absolute kullanıyorsan bu çok acı
            pizza tam sana göre. Pizza, domates, peynir ve genellikle çeşitli
            diğer malzemelerle kaplanmış lezzetli bir yemektir.
          </p>
        </section>

        <form onSubmit={handleSubmit} className="pizza-form">
          <div className="size-dough-row">
            <fieldset className="form-group">
              <legend>
                Boyut Seç <span className="required">*</span>
              </legend>
              <div className="radio-group">
                {BOYUTLAR.map((boyut) => (
                  <label key={boyut} htmlFor={`boyut-${boyut}`} className="radio-label">
                    <input
                      id={`boyut-${boyut}`}
                      type="radio"
                      name="boyut"
                      value={boyut}
                      checked={formData.boyut === boyut}
                      onChange={handleChange}
                    />
                    <span>{boyut}</span>
                  </label>
                ))}
              </div>
              {!isSizeValid && (
                <p className="error-text">Lütfen pizza boyutunu seçiniz.</p>
              )}
            </fieldset>

            <div className="form-group">
              <label htmlFor="hamur-select">
                Hamur Seç <span className="required">*</span>
              </label>
              <select
                id="hamur-select"
                name="hamur"
                value={formData.hamur}
                onChange={handleChange}
                className="select-input"
              >
                <option value="İnce">İnce Hamur</option>
                <option value="Normal">Normal Hamur</option>
                <option value="Kalın">Kalın Hamur</option>
              </select>
            </div>
          </div>

          <fieldset className="form-group">
            <legend>Ek Malzemeler</legend>
            <p className="helper-text">
              En az 4, en fazla 10 malzeme seçebilirsiniz. (5₺)
            </p>
            <div className="toppings-grid">
              {MALZEMELER.map((malzeme) => {
                const isChecked = formData.malzemeler.includes(malzeme);
                const isMaxReached =
                  !isChecked && formData.malzemeler.length >= 10;

                return (
                  <label
                    key={malzeme}
                    htmlFor={`malzeme-${malzeme}`}
                    className="checkbox-label"
                  >
                    <input
                      id={`malzeme-${malzeme}`}
                      type="checkbox"
                      checked={isChecked}
                      disabled={isMaxReached}
                      onChange={() => handleToppingChange(malzeme)}
                    />
                    <span>{malzeme}</span>
                  </label>
                );
              })}
            </div>
            {!isToppingsValid && (
              <p className="error-text">
                En az 4, en fazla 10 malzeme seçmelisiniz (Şu an:{" "}
                {formData.malzemeler.length}).
              </p>
            )}
          </fieldset>

          <div className="form-group">
            <label htmlFor="isim-input">
              Adınız Soyadınız <span className="required">*</span>
            </label>
            <input
              id="isim-input"
              type="text"
              name="isim"
              placeholder="En az 3 karakter giriniz"
              value={formData.isim}
              onChange={handleChange}
              className="text-input"
            />
            {!isNameValid && (
              <p className="error-text">İsim en az 3 karakter olmalıdır.</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="ozel-not">Sipariş Notu</label>
            <textarea
              id="ozel-not"
              name="ozel"
              rows="3"
              placeholder="Siparişine eklemek istediğin bir not var mı?"
              value={formData.ozel}
              onChange={handleChange}
              className="textarea-input"
            />
          </div>

          <hr className="form-divider" />

          <div className="order-footer-grid">
            <div className="quantity-box">
              <button
                type="button"
                onClick={() => setAdet((prev) => Math.max(1, prev - 1))}
              >
                -
              </button>
              <span>{adet}</span>
              <button
                type="button"
                onClick={() => setAdet((prev) => prev + 1)}
              >
                +
              </button>
            </div>

            <div className="summary-card">
              <h3>Sipariş Toplamı</h3>
              <div className="summary-line">
                <span>Seçimler</span>
                <span>{(toppingsPrice * adet).toFixed(2)}₺</span>
              </div>
              <div className="summary-line total">
                <span>Toplam</span>
                <span>{totalPrice}₺</span>
              </div>
              {apiError && <p className="error-text">{apiError}</p>}
              <button
                type="submit"
                className="btn-submit"
                disabled={!isFormValid || submitting}
              >
                {submitting ? "GÖNDERİLİYOR..." : "SİPARİŞ VER"}
              </button>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}