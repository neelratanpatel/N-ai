import "./Testimonials.css";

function Testimonials({ colors }) {
  return (
    <section className="testimonials" id="testimonials">
      <p className="testimonial-tag">⭐ TRUSTED WORLDWIDE</p>

      <h2 className="testimonial-title">
        Teams love working with
        <span className="testimonial-gradient"> N-Ai</span>
      </h2>

      <p className="testimonial-subtitle">
        Thousands of teams trust N-Ai to automate workflows,
        improve productivity and scale faster.
      </p>

      <div className="testimonial-grid">
        <div
          className="testimonial-card"
          style={{
            background: colors.card,
            border: `1px solid ${colors.border}`,
          }}
        >
          <div className="stars">⭐⭐⭐⭐⭐</div>

          <p>
            "Our sales team increased conversions by 35% using
            AI Sales Agent."
          </p>

          <div className="user-info">
            <div className="user-avatar">R</div>

            <div>
              <h4>Rahul Sharma</h4>
              <span>Sales Manager</span>
            </div>
          </div>
        </div>

        <div
          className="testimonial-card"
          style={{
            background: colors.card,
            border: `1px solid ${colors.border}`,
          }}
        >
          <div className="stars">⭐⭐⭐⭐⭐</div>

          <p>
            "Hiring became much faster with the AI HR assistant."
          </p>

          <div className="user-info">
            <div className="user-avatar">P</div>

            <div>
              <h4>Priya Patel</h4>
              <span>HR Lead</span>
            </div>
          </div>
        </div>

        <div
          className="testimonial-card"
          style={{
            background: colors.card,
            border: `1px solid ${colors.border}`,
          }}
        >
          <div className="stars">⭐⭐⭐⭐⭐</div>

          <p>
            "Managing clients and properties has never been
            easier."
          </p>

          <div className="user-info">
            <div className="user-avatar">A</div>

            <div>
              <h4>Aman Verma</h4>
              <span>Real Estate Owner</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;