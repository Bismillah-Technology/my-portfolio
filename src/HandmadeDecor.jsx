
import React, { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "+923045151363";

const categories = [
  "All Products",
  "Artificial Flowers",
  "Decorative Bottles",
  "Miniature Houses",
  "Decorative Birds",
  "Home Decorations",
  "Custom Creations"
];

const products = [
  {
    id: 1,
    name: "Artificial Flower Arrangement",
    category: "Artificial Flowers",
    description:
      "Beautiful handmade artificial flower arrangements to add colour and elegance to your home.",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85",
    tag: "Handmade"
  },
  {
    id: 2,
    name: "Decorative Painted Bottle",
    category: "Decorative Bottles",
    description:
      "Creative decorative bottles transformed with artistic painting, colours and beautiful details.",
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1000&q=85",
    tag: "Artistic Design"
  },
  {
    id: 3,
    name: "Miniature Decorative House",
    category: "Miniature Houses",
    description:
      "Charming handmade miniature houses crafted with decorative materials and creative finishing.",
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1000&q=85",
    tag: "Unique Creation"
  },
  {
    id: 4,
    name: "Handcrafted Decorative Bird",
    category: "Decorative Birds",
    description:
      "Colourful decorative bird creations made to bring a little artistic charm to your space.",
    image:
      "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1000&q=85",
    tag: "Handcrafted"
  },
  {
    id: 5,
    name: "Floral Home Decoration",
    category: "Home Decorations",
    description:
      "Decorative floral pieces designed to make shelves, tables and special corners more beautiful.",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1000&q=85",
    tag: "Home Favourite"
  },
  {
    id: 6,
    name: "Creative Plaster Craft",
    category: "Custom Creations",
    description:
      "Decorative creations made using Plaster of Paris, paint and carefully selected finishing details.",
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1000&q=85",
    tag: "Made with Care"
  }
];

function makeWhatsAppLink(product) {
  const message = `Assalam-o-Alaikum! I am interested in ordering this handmade decoration:

Product: ${product.name}
Category: ${product.category}

Please share the price, available designs and delivery details.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default function HandmadeDecor() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All Products") return products;

    return products.filter(
      (product) => product.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <div className="handmade-page">
      <style>{`
        .handmade-page {
          --handmade-bg: #10100e;
          --handmade-card: #1b1a17;
          --handmade-gold: #d8b77b;
          --handmade-cream: #f3eadb;
          background: var(--handmade-bg);
          color: var(--handmade-cream);
          min-height: 100vh;
          font-family: Inter, system-ui, sans-serif;
          overflow: hidden;
        }

        .handmade-page * {
          box-sizing: border-box;
        }

        .handmade-hero {
          min-height: 570px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 90px 20px;
          background:
            linear-gradient(180deg, rgba(12,12,10,.38), #10100e 100%),
            url("https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=2000&q=90")
            center/cover;
        }

        .handmade-hero-content {
          max-width: 780px;
          position: relative;
          z-index: 1;
        }

        .handmade-eyebrow {
          color: var(--handmade-gold);
          font-size: 12px;
          letter-spacing: 5px;
          font-weight: 800;
          text-transform: uppercase;
          margin-bottom: 22px;
        }

        .handmade-hero h1 {
          font-family: Georgia, serif;
          font-size: clamp(42px, 7vw, 76px);
          font-weight: 500;
          line-height: 1.08;
          margin: 0;
          color: #fff8eb;
        }

        .handmade-hero h1 span {
          color: var(--handmade-gold);
          font-style: italic;
        }

        .handmade-hero p {
          color: #e3d9c8;
          font-size: 16px;
          line-height: 1.9;
          max-width: 590px;
          margin: 25px auto;
        }

        .handmade-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          background: var(--handmade-gold);
          color: #17140f;
          text-decoration: none;
          padding: 15px 25px;
          border-radius: 5px;
          font-weight: 800;
          font-size: 13px;
          transition: .25s;
        }

        .handmade-button:hover {
          background: #f0d5a5;
          transform: translateY(-3px);
        }

        .handmade-section {
          max-width: 1200px;
          margin: auto;
          padding: 85px 22px;
        }

        .handmade-heading {
          text-align: center;
          margin-bottom: 40px;
        }

        .handmade-heading small {
          color: var(--handmade-gold);
          font-size: 11px;
          letter-spacing: 4px;
          text-transform: uppercase;
          font-weight: 800;
        }

        .handmade-heading h2 {
          font-family: Georgia, serif;
          font-weight: 500;
          font-size: clamp(32px, 5vw, 48px);
          margin: 13px 0;
        }

        .handmade-heading p {
          color: #a9a397;
          line-height: 1.8;
          max-width: 600px;
          margin: auto;
          font-size: 14px;
        }

        .handmade-categories {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 38px;
        }

        .handmade-category {
          border: 1px solid #454037;
          background: transparent;
          color: #d6cbb8;
          padding: 11px 17px;
          border-radius: 30px;
          cursor: pointer;
          font-size: 12px;
          transition: .2s;
        }

        .handmade-category:hover,
        .handmade-category.active {
          color: #17140f;
          background: var(--handmade-gold);
          border-color: var(--handmade-gold);
        }

        .handmade-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .handmade-product {
          background: var(--handmade-card);
          border: 1px solid #302d26;
          border-radius: 9px;
          overflow: hidden;
          transition: .3s;
        }

        .handmade-product:hover {
          transform: translateY(-6px);
          border-color: #a78a5b;
          box-shadow: 0 18px 45px rgba(0,0,0,.25);
        }

        .handmade-image {
          height: 260px;
          overflow: hidden;
          position: relative;
          cursor: pointer;
        }

        .handmade-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform .5s;
        }

        .handmade-product:hover .handmade-image img {
          transform: scale(1.06);
        }

        .handmade-tag {
          position: absolute;
          top: 14px;
          left: 14px;
          background: rgba(16,16,14,.85);
          color: var(--handmade-gold);
          font-size: 10px;
          letter-spacing: 1px;
          padding: 8px 11px;
          border-radius: 3px;
        }

        .handmade-product-info {
          padding: 22px;
        }

        .handmade-product-info small {
          color: var(--handmade-gold);
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .handmade-product-info h3 {
          font-family: Georgia, serif;
          font-weight: 500;
          font-size: 22px;
          margin: 11px 0;
          color: #fff5e5;
        }

        .handmade-product-info p {
          font-size: 13px;
          color: #aaa497;
          line-height: 1.8;
          min-height: 70px;
        }

        .handmade-order {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-top: 17px;
          padding-top: 17px;
          border-top: 1px solid #38342c;
        }

        .handmade-price {
          font-size: 12px;
          color: var(--handmade-gold);
        }

        .handmade-order a {
          color: #16130e;
          background: var(--handmade-gold);
          padding: 10px 13px;
          border-radius: 4px;
          text-decoration: none;
          font-size: 11px;
          font-weight: 800;
          white-space: nowrap;
        }

        .handmade-story {
          background: #191813;
          border-top: 1px solid #302b22;
          border-bottom: 1px solid #302b22;
        }

        .handmade-story-inner {
          max-width: 1000px;
          margin: auto;
          padding: 75px 22px;
          text-align: center;
        }

        .handmade-story-inner h2 {
          font-family: Georgia, serif;
          font-size: clamp(30px, 5vw, 44px);
          font-weight: 500;
          margin: 15px 0;
        }

        .handmade-story-inner p {
          max-width: 700px;
          margin: auto;
          color: #b5ad9e;
          font-size: 14px;
          line-height: 2;
        }

        .handmade-custom {
          text-align: center;
          padding: 75px 20px;
          background:
            radial-gradient(ellipse at center, rgba(179,140,82,.12), transparent 70%);
        }

        .handmade-custom h2 {
          font-family: Georgia, serif;
          font-size: clamp(30px, 5vw, 43px);
          font-weight: 500;
        }

        .handmade-custom p {
          color: #aaa397;
          font-size: 14px;
          line-height: 1.8;
          max-width: 580px;
          margin: 15px auto 25px;
        }

        .handmade-footer {
          padding: 27px 20px;
          border-top: 1px solid #302b22;
          text-align: center;
          color: #8f887c;
          font-size: 12px;
          line-height: 2;
        }

        .handmade-footer strong {
          color: var(--handmade-gold);
        }

        .handmade-modal {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(0,0,0,.85);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .handmade-modal-content {
          background: #1b1a17;
          border: 1px solid #78613c;
          border-radius: 10px;
          width: min(520px, 100%);
          padding: 20px;
          position: relative;
        }

        .handmade-modal-content img {
          width: 100%;
          max-height: 280px;
          object-fit: cover;
          border-radius: 6px;
        }

        .handmade-modal-content h3 {
          font-family: Georgia, serif;
          font-size: 25px;
          font-weight: 500;
          margin-bottom: 8px;
        }

        .handmade-modal-content p {
          color: #b8b0a2;
          font-size: 13px;
          line-height: 1.8;
        }

        .handmade-close {
          position: absolute;
          top: 10px;
          right: 10px;
          border: 0;
          border-radius: 50%;
          width: 34px;
          height: 34px;
          background: #29251e;
          color: white;
          cursor: pointer;
          font-size: 20px;
        }

        @media (max-width: 850px) {
          .handmade-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 560px) {
          .handmade-hero {
            min-height: 500px;
          }

          .handmade-grid {
            grid-template-columns: 1fr;
          }

          .handmade-image {
            height: 260px;
          }

          .handmade-section {
            padding: 60px 16px;
          }
        }
      `}</style>

      <section className="handmade-hero">
        <div className="handmade-hero-content">
          <div className="handmade-eyebrow">
            Bismillah Technology Presents
          </div>

          <h1>
            Handmade Art,
            <br />
            <span>Made with Love.</span>
          </h1>

          <p>
            Discover beautiful handmade decorations, artificial
            flowers, painted bottles, miniature houses and
            unique creative pieces made with care.
          </p>

          <a href="#handmade-collection" className="handmade-button">
            Explore Collection <span>→</span>
          </a>
        </div>
      </section>

      <section className="handmade-section" id="handmade-collection">
        <div className="handmade-heading">
          <small>Our Handmade Collection</small>
          <h2>Little Pieces of Art</h2>
          <p>
            Every creation has its own character. Explore our
            decorative collection and find something special
            for your home or as a thoughtful gift.
          </p>
        </div>

        <div className="handmade-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={`handmade-category ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="handmade-grid">
          {filteredProducts.map((product) => (
            <article className="handmade-product" key={product.id}>
              <div
                className="handmade-image"
                onClick={() => setSelectedProduct(product)}
              >
                <img src={product.image} alt={product.name} loading="lazy" />
                <span className="handmade-tag">{product.tag}</span>
              </div>

              <div className="handmade-product-info">
                <small>{product.category}</small>
                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <div className="handmade-order">
                  <span className="handmade-price">Price on request</span>
                  <a
                    href={makeWhatsAppLink(product)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Order Now ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="handmade-story">
        <div className="handmade-story-inner">
          <div className="handmade-eyebrow">The Art of Handmade</div>
          <h2>Creativity in Every Detail</h2>
          <p>
            From colourful artificial flowers to beautifully
            painted bottles, miniature houses, decorative birds
            and Plaster of Paris creations, our collection
            celebrates imagination, patience and the joy of
            handmade craftsmanship.
          </p>
        </div>
      </section>

      <section className="handmade-custom">
        <div className="handmade-eyebrow">Have an Idea?</div>
        <h2>Let's Create Something Special</h2>
        <p>
          Looking for a particular colour, design or decorative
          piece? Contact us to discuss your idea and ask about
          custom handmade creations.
        </p>

        <a
          className="handmade-button"
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            "Assalam-o-Alaikum! I would like to ask about a custom handmade decoration."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Discuss Your Order ↗
        </a>
      </section>

      <footer className="handmade-footer">
        <strong>HANDMADE DECORATIONS</strong>
        <br />
        Presented by Bismillah Technology
        <br />
        Handmade with creativity, patience and love.
        <br />
        © {new Date().getFullYear()} Bismillah Technology
      </footer>

      {selectedProduct && (
        <div
          className="handmade-modal"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="handmade-modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="handmade-close"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close"
            >
              ×
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <h3>{selectedProduct.name}</h3>
            <p>{selectedProduct.description}</p>

            <a
              className="handmade-button"
              href={makeWhatsAppLink(selectedProduct)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Order This Product ↗
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
