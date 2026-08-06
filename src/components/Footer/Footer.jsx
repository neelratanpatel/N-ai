import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">

      <div className="footer-top">

        <div className="footer-brand">

          <h2 className="footer-logo">
            N-AI
          </h2>

          <p>
            AI-powered solutions for sales, HR,
            marketing, finance and more.
          </p>

        </div>

        <div className="footer-links">

          <div className="footer-column">

            <h3>Products</h3>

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

      <div className="footer-bottom">

        <p>© 2026 N-AI. All rights reserved.</p>

      </div>

    </footer>
  );
}

export default Footer;