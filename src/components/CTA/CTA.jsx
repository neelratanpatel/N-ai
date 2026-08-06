import "./CTA.css";

function CTA() {
  return (
    <section className="cta" id="cta">
      <div className="cta-box">
        <p className="cta-tag">READY TO START?</p>

        <h2 className="cta-title">
          Let AI transform your business
        </h2>

        <p className="cta-description">
          Join thousands of companies using AI to automate
          sales, marketing, HR, finance and more.
        </p>

        <div className="cta-buttons">
          <button className="cta-primary">
            Get Started
          </button>

          <button className="cta-secondary">
            Book Demo
          </button>
        </div>
      </div>
    </section>
  );
}

export default CTA;