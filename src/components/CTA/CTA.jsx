import "./CTA.css";

function CTA({ colors }) {
  return (
    <section className="cta" id="cta">
      <div
        className="cta-box"
        style={{
          background: colors.card,
          border: `1px solid ${colors.border}`,
        }}
      >
        <p className="cta-tag">🚀 READY TO START?</p>

        <h2 className="cta-title">
          Let AI transform
          <span className="cta-gradient"> your business</span>
        </h2>

        <p
          className="cta-description"
          style={{
            color: colors.secondaryText,
          }}
        >
          Join thousands of companies using AI to automate sales,
          marketing, HR, finance and much more.
        </p>

        <div className="cta-buttons">
          <button
            className="cta-primary"
            style={{
              background: `linear-gradient(
                135deg,
                ${colors.primary},
                ${colors.secondary}
              )`,
            }}
          >
            Get Started
          </button>

          <button
            className="cta-secondary"
            style={{
              color: colors.text,
              border: `1px solid ${colors.border}`,
            }}
          >
            Book Demo
          </button>
        </div>
      </div>
    </section>
  );
}

export default CTA;