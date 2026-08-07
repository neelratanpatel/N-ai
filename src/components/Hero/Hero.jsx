import "./Hero.css";
import Button from "../Button";

function Hero({ colors, isDark }) {
  return (
    <section
      className="hero"
      id="hero"
      style={{
        color: colors.text,
      }}
    >
      {/* Background lines */}

      <div className="hero__line hero__line1" style={{
    background: isDark
      ? "rgba(255,255,255,0.35)"
      : "rgba(0,0,0,0.12)",
  }}></div>
      <div className="hero__line hero__line2" style={{
    background: isDark
      ? "rgba(255,255,255,0.35)"
      : "rgba(0,0,0,0.12)",
  }}></div>
      <div className="hero__line hero__line3" style={{
    background: isDark
      ? "rgba(255,255,255,0.35)"
      : "rgba(0,0,0,0.12)",
  }}></div>
      <div className="hero__line hero__line4" style={{
    background: isDark
      ? "rgba(255,255,255,0.35)"
      : "rgba(0,0,0,0.12)",
  }}></div>

      {/* Blur effects */}

      <div className="hero__blur hero__blur--left"></div>
      <div className="hero__blur hero__blur--right"></div>

      <h1 className="hero__title">
        Build the future
        <br />
        with <span className="hero__gradient">N-Ai</span>
      </h1>

      {/* Description */}

      <p
        className="hero__description"
        style={{
          color: colors.secondaryText,
        }}
      >
        AI Sales, Marketing, HR, Legal and Finance solutions
        designed to automate your business and accelerate growth.
      </p>

      {/* Buttons */}

      <div className="hero__buttons">
        <Button colors={colors} />

        <button
          className="hero__secondary"
          style={{
            background: colors.card,
            color: colors.text,
            border: `2px solid ${colors.border}`,
          }}
        >
          ▶ Watch Demo
        </button>
      </div>

      {/* Stats */}

      <div className="hero__stats">
        <div
          className="hero__card"
          style={{
            background: colors.card,
            border: `1px solid ${colors.border}`,
          }}
        >
          <h3>8+</h3>
          <p>AI Products</p>
        </div>

        <div
          className="hero__card"
          style={{
            background: colors.card,
            border: `1px solid ${colors.border}`,
          }}
        >
          <h3>50K+</h3>
          <p>Automations</p>
        </div>

        <div
          className="hero__card"
          style={{
            background: colors.card,
            border: `1px solid ${colors.border}`,
          }}
        >
          <h3>99%</h3>
          <p>Accuracy</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;