export default function Success({ order, onNewOrder }) {
  return (
    <main className="success-page">
      <img
        src="/images/iteration-1-images/logo.svg"
        alt="Teknolojik Yemekler"
        className="logo-img"
      />

      <div className="success-content">
        <span className="script-tag">lezzetin yolda</span>
        <h1 className="success-title">SİPARİŞ ALINDI</h1>
        <hr className="success-divider" />

        {order && (
          <section className="order-receipt">
            <h2>Position Absolute Acı Pizza</h2>
            <ul>
              <li><strong>Müşteri:</strong> {order.isim}</li>
              <li><strong>Boyut:</strong> {order.boyut}</li>
              <li><strong>Hamur:</strong> {order.hamur}</li>
              <li><strong>Ek Malzemeler:</strong> {order.malzemeler?.join(", ")}</li>
              {order.ozel && (
                <li><strong>Sipariş Notu:</strong> {order.ozel}</li>
              )}
              <li><strong>Sipariş ID:</strong> {order.id}</li>
              <li><strong>Toplam Tutar:</strong> {order.toplamTutar}₺</li>
            </ul>
          </section>
        )}

        <button type="button" className="btn-yellow" onClick={onNewOrder}>
          ANASAYFAYA DÖN
        </button>
      </div>
    </main>
  );
}