export default function Home({ onStartOrder }) {
  return (
    <>
      <header className="hero">
        <div className="hero-content">
          <img
            src="/images/iteration-1-images/logo.svg"
            alt="Teknolojik Yemekler Logo"
            className="logo-img"
          />
          <span className="script-tag">fırsatı kaçırma</span>
          <h2 className="hero-title">
            KOD ACIKTIRIR
            <br />
            PİZZA, DOYURUR.
          </h2>
          <button type="button" className="btn-yellow" onClick={onStartOrder}>
            ACIKTIM
          </button>
        </div>
      </header>

      <nav className="category-nav">
        <div className="category-container">
          <a href="#kore" className="cat-item" onClick={(e) => e.preventDefault()}>
            <img src="/images/iteration-2-images/icons/1.svg" alt="YENİ! Kore" />
            <span>YENİ! Kore</span>
          </a>
          <a href="#pizza" className="cat-item active" onClick={(e) => e.preventDefault()}>
            <img src="/images/iteration-2-images/icons/2.svg" alt="Pizza" />
            <span>Pizza</span>
          </a>
          <a href="#burger" className="cat-item" onClick={(e) => e.preventDefault()}>
            <img src="/images/iteration-2-images/icons/3.svg" alt="Burger" />
            <span>Burger</span>
          </a>
          <a href="#kizartmalar" className="cat-item" onClick={(e) => e.preventDefault()}>
            <img src="/images/iteration-2-images/icons/4.svg" alt="Kızartmalar" />
            <span>Kızartmalar</span>
          </a>
          <a href="#fastfood" className="cat-item" onClick={(e) => e.preventDefault()}>
            <img src="/images/iteration-2-images/icons/5.svg" alt="Fast Food" />
            <span>Fast Food</span>
          </a>
          <a href="#icecek" className="cat-item" onClick={(e) => e.preventDefault()}>
            <img src="/images/iteration-2-images/icons/6.svg" alt="Gazlı İçecek" />
            <span>Gazlı İçecek</span>
          </a>
        </div>
      </nav>

      <section className="promo-section">
        <div className="promo-container">
          <article
            className="promo-card card-large"
            style={{ backgroundImage: "url('/images/iteration-2-images/cta/kart-1.png')" }}
          >
            <div className="promo-content">
              <h2>
                Özel
                <br />
                Lezzetus
              </h2>
              <p>Position: Absolute Acı Burger</p>
              <button type="button" className="btn-white-red" onClick={onStartOrder}>
                SİPARİŞ VER
              </button>
            </div>
          </article>

          <div className="promo-right-column">
            <article
              className="promo-card card-small-dark"
              style={{ backgroundImage: "url('/images/iteration-2-images/cta/kart-2.png')" }}
            >
              <div className="promo-content">
                <h3>
                  Hackathlon
                  <br />
                  Burger Menü
                </h3>
                <button type="button" className="btn-white-red" onClick={onStartOrder}>
                  SİPARİŞ VER
                </button>
              </div>
            </article>

            <article
              className="promo-card card-small-cream"
              style={{ backgroundImage: "url('/images/iteration-2-images/cta/kart-3.png')" }}
            >
              <div className="promo-content">
                <h3 className="cream-title">
                  <span>Çoooook</span> hızlı
                  <br />
                  npm gibi kurye
                </h3>
                <button type="button" className="btn-white-red" onClick={onStartOrder}>
                  SİPARİŞ VER
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <main className="products-section">
        <header className="products-header">
          <span className="script-subtitle">en çok paketlenen menüler</span>
          <h2>Acıktıran Kodlara Doyuran Lezzetler</h2>
        </header>

        <div className="product-filters">
          <button type="button" className="filter-btn">
            <img src="/images/iteration-2-images/icons/1.svg" alt="" /> Ramen
          </button>
          <button type="button" className="filter-btn active">
            <img src="/images/iteration-2-images/icons/2.svg" alt="" /> Pizza
          </button>
          <button type="button" className="filter-btn">
            <img src="/images/iteration-2-images/icons/3.svg" alt="" /> Burger
          </button>
          <button type="button" className="filter-btn">
            <img src="/images/iteration-2-images/icons/4.svg" alt="" /> French fries
          </button>
          <button type="button" className="filter-btn">
            <img src="/images/iteration-2-images/icons/5.svg" alt="" /> Fast food
          </button>
          <button type="button" className="filter-btn">
            <img src="/images/iteration-2-images/icons/6.svg" alt="" /> Soft drinks
          </button>
        </div>

        <div className="product-grid">
          <article className="product-card" onClick={onStartOrder}>
            <img src="/images/iteration-2-images/pictures/food-1.png" alt="Terminal Pizza" />
            <h4>Terminal Pizza</h4>
            <div className="product-meta">
              <span className="rating">4.9</span>
              <span className="reviews">(200)</span>
              <span className="price">60₺</span>
            </div>
          </article>

          <article className="product-card" onClick={onStartOrder}>
            <img src="/images/iteration-2-images/pictures/food-2.png" alt="Position Absolute Acı Pizza" />
            <h4>Position Absolute Acı Pizza</h4>
            <div className="product-meta">
              <span className="rating">4.9</span>
              <span className="reviews">(928)</span>
              <span className="price">72₺</span>
            </div>
          </article>

          <article className="product-card" onClick={onStartOrder}>
            <img src="/images/iteration-2-images/pictures/food-3.png" alt="useEffect Tavuklu Burger" />
            <h4>useEffect Tavuklu Burger</h4>
            <div className="product-meta">
              <span className="rating">4.7</span>
              <span className="reviews">(204)</span>
              <span className="price">84₺</span>
            </div>
          </article>
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-container">
          <div className="footer-col">
            <img
              src="/images/iteration-2-images/footer/logo-footer.svg"
              alt="Teknolojik Yemekler"
              className="footer-logo-img"
            />
            <ul className="contact-list">
              <li>
                <img src="/images/iteration-2-images/footer/icons/icon-1.png" alt="" /> 341 Lobachevsky St, İstanbul Türkiye
              </li>
              <li>
                <img src="/images/iteration-2-images/footer/icons/icon-2.png" alt="" /> aciktim@teknolojikyemekler.com
              </li>
              <li>
                <img src="/images/iteration-2-images/footer/icons/icon-3.png" alt="" /> +90 216 123 45 67
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Hot Menu</h3>
            <ul className="menu-list">
              <li><a href="#menu1">Terminal Pizza</a></li>
              <li><a href="#menu2">5 Kişilik Hackathlon Pizza</a></li>
              <li><a href="#menu3">useEffect Tavuklu Burger</a></li>
              <li><a href="#menu4">Beyaz Çoook Fast Pizza</a></li>
              <li><a href="#menu5">Testler Geçti Mutlu Burger</a></li>
              <li><a href="#menu6">Position Absolute Acı Burger</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Instagram</h3>
            <div className="insta-grid">
              <img src="/images/iteration-2-images/footer/insta/li-0.png" alt="Insta 0" />
              <img src="/images/iteration-2-images/footer/insta/li-1.png" alt="Insta 1" />
              <img src="/images/iteration-2-images/footer/insta/li-2.png" alt="Insta 2" />
              <img src="/images/iteration-2-images/footer/insta/li-3.png" alt="Insta 3" />
              <img src="/images/iteration-2-images/footer/insta/li-4.png" alt="Insta 4" />
              <img src="/images/iteration-2-images/footer/insta/li-5.png" alt="Insta 5" />
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2023 Teknolojik Yemekler.</p>
        </div>
      </footer>
    </>
  );
}