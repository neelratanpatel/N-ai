import "./Hero.css";
import Button from "../Button";

function Hero({ colors }) {
  return (
    <section className="hero" id="hero">
      <div className="hero__blur hero__blur--left"></div>
      <div className="hero__blur hero__blur--right"></div>

      <p className="hero__tag">
        AI-powered solutions for modern businesses
      </p>

      <h1 className="hero__title">
        Build your future with{" "}
        <span className="hero__gradient">N-AI</span>
      </h1>

      <p className="hero__description">
        AI Sales, Marketing, HR, Legal and Finance solutions designed
        to automate your business and accelerate growth.
      </p>

      <div className="hero__buttons">
        <Button colors={colors} />

        <button className="hero__secondary">
          Watch Demo
        </button>
      </div>

      <div className="hero__stats">
        <div>
          <h3>8+</h3>
          <p>AI Products</p>
        </div>

        <div>
          <h3>50K+</h3>
          <p>Automations</p>
        </div>

        <div>
          <h3>99%</h3>
          <p>Accuracy</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;