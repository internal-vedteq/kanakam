"use client"

import type React from "react"
import { useState } from "react"

export default function Home() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const scrollToCollection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const collectionSection = document.getElementById("collection")
    if (collectionSection) {
      collectionSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const openSearch = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setIsSearchOpen(true)
  }

  const closeSearch = () => {
    setIsSearchOpen(false)
    setSearchQuery("")
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Searching for:", searchQuery)
    // Add actual search logic here
  }

  return (
    <>
      <header>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <nav>
            <ul>
              <li>
                <a href="#">Collections</a>
              </li>
              <li>
                <a href="#">Bridal</a>
              </li>
              <li>
                <a href="#">Heritage</a>
              </li>
            </ul>
          </nav>
          <a href="#" className="logo">
            Kanakam
          </a>
          <div className="header-icons">
            <a href="#" style={{ textDecoration: "none", color: "#6b1e2b" }} onClick={openSearch}>
              Search
            </a>
            <a href="#" style={{ textDecoration: "none", color: "#6b1e2b" }}>
              Account
            </a>
            <a href="#" style={{ textDecoration: "none", color: "#6b1e2b" }}>
              Cart (0)
            </a>
          </div>
        </div>
      </header>

      {isSearchOpen && (
        <div className="search-modal-overlay" onClick={closeSearch}>
          <div className="search-modal" onClick={(e) => e.stopPropagation()}>
            <button className="search-close" onClick={closeSearch}>
              ×
            </button>
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="Search our collection..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
                autoFocus
              />
            </form>
            <div className="search-suggestions">
              <p>Popular searches:</p>
              <div className="search-tags">
                <button onClick={() => setSearchQuery("kundan")}>Kundan</button>
                <button onClick={() => setSearchQuery("polki")}>Polki</button>
                <button onClick={() => setSearchQuery("temple")}>Temple</button>
                <button onClick={() => setSearchQuery("bridal")}>Bridal Sets</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="hero">
        <img
          src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=2070"
          alt="Traditional Indian Gold Jewellery"
          className="hero-img"
        />
        <div className="hero-content reveal">
          <p>The Bridal Collection 2025</p>
          <h1>Timeless Elegance</h1>
          <a href="#collection" className="btn" onClick={scrollToCollection}>
            Explore the Collection
          </a>
        </div>
      </section>

      <div className="container" id="collection">
        <div className="section-title">
          <h2>The Royal Heritage Collection</h2>
        </div>

        <div className="product-grid">
          {/* Product 1 */}
          <div className="product-card">
            <div className="product-image-container">
              <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800" alt="Kundan Necklace" />
            </div>
            <div className="product-info">
              <h3>Rajwada Kundan Haar</h3>
              <p className="product-price">Rs 3,45,000</p>
            </div>
          </div>

          {/* Product 2 */}
          <div className="product-card">
            <div className="product-image-container">
              <img src="https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800" alt="Polki Earrings" />
            </div>
            <div className="product-info">
              <h3>Chandni Polki Jhumkas</h3>
              <p className="product-price">Rs 1,85,000</p>
            </div>
          </div>

          {/* Product 3 */}
          <div className="product-card">
            <div className="product-image-container">
              <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800" alt="Temple Necklace" />
            </div>
            <div className="product-info">
              <h3>Lakshmi Temple Mala</h3>
              <p className="product-price">Rs 2,75,000</p>
            </div>
          </div>

          {/* Product 4 */}
          <div className="product-card">
            <div className="product-image-container">
              <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=800" alt="Gold Bangles" />
            </div>
            <div className="product-info">
              <h3>Meenakari Kadas Set</h3>
              <p className="product-price">Rs 4,25,000</p>
            </div>
          </div>

          {/* Product 5 */}
          <div className="product-card">
            <div className="product-image-container">
              <img src="https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=800" alt="Antique Pendant" />
            </div>
            <div className="product-info">
              <h3>Navratna Pendant</h3>
              <p className="product-price">Rs 5,95,000</p>
            </div>
          </div>

          {/* Product 6 */}
          <div className="product-card">
            <div className="product-image-container">
              <img src="/images/sapphire-ring.jpg" alt="Emerald Ring" />
            </div>
            <div className="product-info">
              <h3>Panna Jadau Ring</h3>
              <p className="product-price">Rs 7,50,000</p>
            </div>
          </div>
        </div>
      </div>

      <section className="story-section">
        <div className="container">
          <div className="feature-block">
            <div className="feature-image">
              <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=1200" alt="Master Karigars at Work" />
            </div>
            <div className="feature-text">
              <h2>&quot;Where tradition meets artistry, every piece tells a story of generations.&quot;</h2>
              <p>
                Each Kanakam creation is handcrafted by our master karigars in Jaipur, using time-honoured techniques 
                passed down through centuries. We work exclusively with 22 karat gold and ethically sourced precious 
                stones, ensuring every piece becomes an heirloom worthy of your legacy.
              </p>
              <a
                href="#"
                className="btn btn-outline"
              >
                Our Legacy
              </a>
            </div>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: "#f7f3eb", padding: "120px 0" }}>
        <div className="container">
          <div className="feature-block">
            <div className="feature-text">
              <h2 style={{ fontStyle: "normal", textTransform: "uppercase", fontSize: "28px", color: "#6b1e2b" }}>Bespoke Bridal Experience</h2>
              <p>
                Your wedding jewellery should be as unique as your love story. Work directly with our design 
                masters to create custom pieces that blend your family traditions with contemporary elegance. 
                From mehendi to reception, we craft complete bridal sets tailored to your vision.
              </p>
              <a href="#" className="btn btn-gold">
                Book Consultation
              </a>
            </div>
            <div className="feature-image">
              <img
                src="https://images.unsplash.com/photo-1512163143273-bde0e3cc7407?q=80&w=1200"
                alt="Bridal Jewellery Design"
              />
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>Kanakam</h4>
              <p style={{ fontSize: "13px", lineHeight: "1.8" }}>
                Since 1952, Kanakam has been the trusted name in heritage Indian jewellery. Three generations of 
                master craftsmen dedicated to preserving the art of traditional goldsmithing.
              </p>
            </div>
            <div className="footer-col">
              <h4>Guest Services</h4>
              <ul>
                <li>
                  <a href="#">Visit Our Boutique</a>
                </li>
                <li>
                  <a href="#">Shipping &amp; Insurance</a>
                </li>
                <li>
                  <a href="#">Gold Rate Today</a>
                </li>
                <li>
                  <a href="#">Jewellery Care</a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Collections</h4>
              <ul>
                <li>
                  <a href="#">Bridal Trousseau</a>
                </li>
                <li>
                  <a href="#">Temple Jewellery</a>
                </li>
                <li>
                  <a href="#">Kundan &amp; Polki</a>
                </li>
                <li>
                  <a href="#">Everyday Gold</a>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Stay Connected</h4>
              <p
                style={{
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  marginBottom: "15px",
                }}
              >
                Join the Kanakam family
              </p>
              <input type="email" placeholder="Your Email Address" className="newsletter-input" />
              <a
                href="#"
                style={{
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  color: "#c9a227",
                  textDecoration: "none",
                  borderBottom: "1px solid #c9a227",
                }}
              >
                Subscribe
              </a>
            </div>
          </div>
          <div className="footer-bottom">© 2025 KANAKAM JEWELLERS. CRAFTED WITH LOVE IN INDIA.</div>
        </div>
      </footer>
    </>
  )
}
