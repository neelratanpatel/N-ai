import "./HowItWorks.css";

function HowItWorks() {
  return (
    <section className="how" id="how-it-works">

      <p className="how-tag">HOW IT WORKS</p>

      <h2 className="how-title">
        From idea to automation in minutes
      </h2>

      <div className="how-grid">

        <div className="step-card">
          <span className="step-number">01</span>

          <h3>Choose your AI agent</h3>

          <p>
            Select the AI product that matches your business needs.
          </p>
        </div>

        <div className="step-card">
          <span className="step-number">02</span>

          <h3>Connect your workflow</h3>

          <p>
            Integrate your data, customers and business tools.
          </p>
        </div>

        <div className="step-card">
          <span className="step-number">03</span>

          <h3>Scale automatically</h3>

          <p>
            Let AI handle repetitive tasks and grow your business.
          </p>
        </div>

      </div>

    </section>
  );
}

export default HowItWorks;