import "./HowItWorks.css";

function HowItWorks({ colors }) {
  return (
    <section className="how" id="how-it-works">
      <p className="how-tag">✨ HOW IT WORKS</p>

      <h2 className="how-title">
        From idea to
        <span className="how-gradient"> automation </span>
        in minutes
      </h2>

      <p className="how-subtitle">
        Transform your business workflow with intelligent AI agents
        in just three simple steps.
      </p>

      <div className="how-grid">
        <div
          className="step-card"
          style={{
            background: colors.card,
            border: `1px solid ${colors.border}`,
          }}
        >
          <span className="step-number">01</span>

          <h3>Choose your AI agent</h3>

          <p>
            Select the perfect AI solution that matches your
            business requirements.
          </p>
        </div>

        <div
          className="step-card"
          style={{
            background: colors.card,
            border: `1px solid ${colors.border}`,
          }}
        >
          <span className="step-number">02</span>

          <h3>Connect your workflow</h3>

          <p>
            Integrate your customers, databases and business tools
            in seconds.
          </p>
        </div>

        <div
          className="step-card"
          style={{
            background: colors.card,
            border: `1px solid ${colors.border}`,
          }}
        >
          <span className="step-number">03</span>

          <h3>Scale automatically</h3>

          <p>
            Let AI automate repetitive tasks and accelerate your
            company's growth.
          </p>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;