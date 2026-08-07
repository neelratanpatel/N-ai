import "./Footer.css";

function Footer({ colors }) {
  return (
    <footer
      className="footer"
      id="footer"
      style={{
        background: colors.card,
        borderTop: `1px solid ${colors.border}`,
      }}
    >
      <div className="footer-blur footer-blur-left"></div>
      <div className="footer-blur footer-blur-right"></div>

      <div className="footer-top">
        <div className="footer-brand">
          <h2 className="footer-logo">
            <span className="footer-gradient">N-Ai</span>
          </h2>

          <p
            style={{
              color: colors.secondaryText,
            }}
          >
            AI-powered solutions for sales, HR, marketing,
            finance and more.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h3>Products </h3>

            <a href="#">Sales AI</a>
            <a href="#">Marketing AI</a>
            <a href="#">HR AI</a>
            <a href="#">CRM AI</a>
          </div>

          <div className="footer-column">
            <h3>Company</h3>

            <a href="#">About</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
          </div>

          <div className="footer-column">
            <h3>Social</h3>

            <a href="#">LinkedIn</a>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
          </div>
        </div>
      </div>

      <div
        className="footer-bottom"
        style={{
          borderTop: `1px solid ${colors.border}`,
        }}
      >
        <p>© 2026 N-AI. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;