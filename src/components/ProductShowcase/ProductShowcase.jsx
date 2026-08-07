import "./ProductShowcase.css";

const products = [
  {
    title: "AI Sales Agent",
    desc: "Automate sales conversations and close more deals.",
    icon: "📈",
  },
  {
    title: "AI Marketing Agent",
    desc: "Create campaigns and grow your audience.",
    icon: "🚀",
  },
  {
    title: "AI HR Agent",
    desc: "Hire smarter with AI-powered screening.",
    icon: "👥",
  },
  {
    title: "AI CRM Agent",
    desc: "Manage leads and customers effortlessly.",
    icon: "💼",
  },
  {
    title: "Finance Assist AI",
    desc: "Handle accounting and financial reports.",
    icon: "💰",
  },
  {
    title: "Doctor Assist AI",
    desc: "Simplify clinic management and appointments.",
    icon: "🏥",
  },
  {
    title: "Legal Assist AI",
    desc: "Generate contracts and legal documents.",
    icon: "⚖️",
  },
  {
    title: "Real Estate Assist AI",
    desc: "Manage properties and clients intelligently.",
    icon: "🏠",
  },
];

function ProductShowcase({ colors }) {
  return (
    <section className="product-section" id="products">
      <div className="product-header">
        <p className="product-tag">OUR PRODUCTS</p>

        <h2 className="product-title">
          One AI Platform.
          <br />
          Eight Powerful Products.
        </h2>

        <p className="product-subtitle">
          Designed for sales, marketing, HR, healthcare, finance, legal and real
          estate teams.
        </p>
      </div>

      <div className="product-grid">
        {products.map((product, index) => (
          <div
            className="product-card"
            key={index}
            style={{
              background: colors.card,
              border: `1px solid ${colors.border}`,
            }}
          >
            <div className="product-icon">{product.icon}</div>

            <h3>{product.title}</h3>

            <p>{product.desc}</p>

            <button
              style={{
                background: colors.card,
                color: colors.text,
                border: `1px solid ${colors.border}`,
              }}
            >
              Explore →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductShowcase;
